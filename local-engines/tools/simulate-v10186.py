"""Run the real baseline SPA with synthetic lili state and no outbound access."""

import argparse
import functools
import http.server
import json
from pathlib import Path
import threading

from playwright.sync_api import sync_playwright


class LocalHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

    def do_GET(self):
        if any(part.startswith(".") for part in self.path.split("/")):
            self.send_error(404)
            return
        super().do_GET()


def exercise(root, pack):
    with http.server.ThreadingHTTPServer(
        ("127.0.0.1", 0), functools.partial(LocalHandler, directory=root)
    ) as server, sync_playwright() as playwright:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        origin = f"http://127.0.0.1:{server.server_port}"
        browser = playwright.chromium.launch(executable_path="/usr/bin/chromium")
        context = browser.new_context(service_workers="block")
        context.route("**/*", lambda route: route.continue_()
                      if route.request.url.startswith(origin + "/") else route.abort())
        page = context.new_page()
        page.add_init_script("""
            localStorage.setItem('swa_cloud_session_v1', JSON.stringify({
              username: 'lili', role: 'admin',
              sessionToken: btoa(JSON.stringify({exp: Date.now() + 3600000})) + '.local-fixture'
            }));
        """)
        page.goto(origin + "/index.html#dash", wait_until="domcontentloaded")
        report = page.evaluate("""async conjugation => {
          const { createLocalEngines } = await import('/local-engines/index.mjs');
          if (window.swVer !== 'v101.86-20261217232726') throw Error('Unexpected site version');
          const session = JSON.parse(localStorage.getItem('swa_cloud_session_v1'));
          if (session.username !== 'lili' || !window._sieleTokenAlive(session.sessionToken)) {
            throw Error('Local lili fixture unavailable');
          }

          const bank = [
            {id: 'r1', section: 'reading', kind: 'single', accepted: ['A'], points: 1},
            {id: 'r2', section: 'reading', kind: 'single', accepted: ['B'], points: 1},
            {id: 'l1', section: 'listening', kind: 'text', accepted: ['sí'], points: 2},
          ];
          window.__localEngines = createLocalEngines({
            objective: {version: 'simulation', bank, blueprints: [
              {id: 'demo', quotas: [
                {section: 'reading', count: 1}, {section: 'listening', count: 1},
              ]},
            ]},
            srs: {version: 'simulation', intervalsMs: [0, 1000, 2000]},
            conjugation,
          });
          let gradeCalls = 0;
          const { grading } = window.__localEngines;
          const { scoreV10186Option } = grading;
          grading.scoreV10186Option = (question, key) => {
            gradeCalls++;
            return scoreV10186Option(question, key);
          };

          // Replace only delivery of the verb usage bank. Invoke the real site loader.
          window.__TOPIC_BUNDLES.verb = [];
          await window.ensureIndexData('verb');
          if (window.verbConj !== window.__localEngines.conjugation) {
            throw Error('Site did not load the injected conjugation engine');
          }

          const network = [window.fetch, XMLHttpRequest.prototype.open, navigator.sendBeacon];
          let attempts = 0;
          const blocked = () => { attempts++; throw Error('Network called by local action'); };
          window.fetch = XMLHttpRequest.prototype.open = navigator.sendBeacon = blocked;
          try {
            const { exam, srs } = window.__localEngines;
            const conjugated = window.verbConj.conj('ser').forms.presente[0];
            if (conjugated !== 'soy') throw Error('Conjugation failed');

            const sheet = exam.assemble('demo', 123);
            const readingKey = bank.find(item => item.id === sheet.itemIds[0]).accepted[0];
            const score = exam.score(sheet, new Map([[sheet.itemIds[0], readingKey], ['l1', 'sí']]));
            if (score.earned !== 3 || score.possible !== 3) throw Error('Exam scoring failed');

            const event = {id: 'local-review', at: 100, expectedRevision: 0, correct: true};
            const next = srs.review(srs.newCard('l1', 100), event);
            if (next.dueAt !== 1100 || srs.due([next], 1099).length ||
                srs.due([next], 1100).length !== 1) throw Error('SRS scheduling failed');

            const match = {modelo: 'local-demo', prueba: 1, tarea: 1, q: 1, answer: 'A',
              altAnswers: ['B'], options: [{key: 'A', text: 'uno'}, {key: 'B', text: 'dos'}]};
            const stateKey = window._deleLk('local-demo_P1_T1_Q1');
            window._deleA1V5Answers = {[stateKey]: {key: 'B', _submitted: true}};
            const html = _renderDeleA1V5Choice(match);
            if (gradeCalls !== 3 || !html.includes('答对了')) throw Error('Site grading did not run');
            if (attempts) throw Error('Outbound attempts in local actions');
            return {version: window.swVer, profile: session.username, auth: 'synthetic-local',
              objectiveItems: sheet.itemIds.length, earned: score.earned, possible: score.possible,
              nextDueAt: next.dueAt, conjugated, siteGradingCalls: gradeCalls,
              localNetworkAttempts: attempts};
          } finally {
            [window.fetch, XMLHttpRequest.prototype.open, navigator.sendBeacon] = network;
          }
        }""", pack)
        print(json.dumps(report))
        context.close()
        browser.close()
        server.shutdown()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("conjugation_pack", type=Path)
    arguments = parser.parse_args()
    exercise(Path(__file__).resolve().parents[2], json.loads(arguments.conjugation_pack.read_text()))

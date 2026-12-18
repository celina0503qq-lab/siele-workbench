"""Exercise actual shadowing entry points with local ASR stubs."""

import argparse
import functools
import http.server
import json
from pathlib import Path
import threading

from playwright.sync_api import sync_playwright

from importlib import import_module

LocalHandler = import_module("simulate-v10186").LocalHandler


def exercise(root, fixture, conjugation):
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
        page.goto(origin + "/index.html", wait_until="domcontentloaded")
        report = page.evaluate("""async ({fixture, conjugation}) => {
          const {createLocalEngines} = await import('/local-engines/index.mjs');
          const task = fixture.after.tasks[0];
          task.id = 'shadow:0';
          window.__localEngines = createLocalEngines({
            oral: fixture.after, conjugation,
            objective: {version: 'local', bank: [], blueprints: []},
            srs: {version: 'local', intervalsMs: fixture.intervals},
          });
          // Simulate a pilot with the synthetic reference in the real renderer.
          _shadowIdx = 0;
          SHADOW_SENTENCES[0] = {...SHADOW_SENTENCES[0], es: task.siteTarget};
          const host = document.createElement('section');
          document.body.append(host);
          host.innerHTML = renderShadow();
          const feedback = host.querySelector('#shadowFeedback');
          const circle = host.querySelector('#scoreCircle');
          const button = host.querySelector('#recBtn');

          let stubsCalled = 0;
          let unexpected = 0;
          window._deleCloudCall = async (action) => {
            if (action !== 'asrSentence') throw Error('Unexpected action ' + action);
            stubsCalled++;
            return {ok: true, data: {text: fixture.samples.accurate.text,
              wordTimes: fixture.samples.accurate.wordTimes}};
          };
          window._wbAsrPick = () => 'tencent';
          window._wbAsrDecode16k = async () =>
            new Float32Array(fixture.samples.accurate.duration.ms * 16);
          window._wbAsrBlobToB64 = async () => 'synthetic-local';
          window._wbAsrCloudRecordStartSafe = callback => {
            callback(null, new Blob());
            return () => {};
          };

          // Check the existing output contract for other cloud-ASR callers.
          if (typeof await window._wbCloudAsrRun(new Blob(), {}) !== 'string') {
            throw Error('Legacy ASR return type changed');
          }
          const deny = () => { unexpected++; throw Error('Outbound scoring request'); };
          window.fetch = XMLHttpRequest.prototype.open = navigator.sendBeacon = deny;

          let adapter;
          window.SpeechRecognition = class {
            constructor() { adapter = this; }
            start() {}
          };
          ST.shadowAsrSrc = 'google';
          startRecord(button);
          adapter.onresult({results: [[{transcript: fixture.samples['wrong-verb'].text,
            confidence: fixture.samples['wrong-verb'].confidence}]]});
          if (!feedback.textContent.includes('证据 text') ||
              !feedback.textContent.includes('重音：不可判') ||
              !feedback.textContent.includes('preparo → preparas')) {
            throw Error('Web Speech result failed evidence downgrade or feedback');
          }
          const browserScore = circle.textContent;
          startRecordCloud(button);
          for (let i = 0; i < 100 && !feedback.textContent.includes('证据 duration'); i++) {
            await new Promise(resolve => setTimeout(resolve, 10));
          }
          if (!feedback.textContent.includes('证据 duration ') ||
              !feedback.textContent.includes('停顿：不可判') ||
              !feedback.textContent.includes('语速：130 词/分钟') || unexpected || stubsCalled !== 2) {
            throw Error('Cloud adapter did not retain duration only');
          }
          return {browserScore, cloudScore: circle.textContent, asrStubCalls: stubsCalled,
            scoringNetworkAttempts: unexpected, stress: 'unavailable', cloudPauses: 'unavailable'};
        }""", {"fixture": fixture, "conjugation": conjugation})
        print(json.dumps(report))
        context.close()
        browser.close()
        server.shutdown()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("fixture", type=Path)
    parser.add_argument("conjugation", type=Path)
    args = parser.parse_args()
    fixture = json.loads(args.fixture.read_text())
    exercise(Path(__file__).resolve().parents[2], fixture, json.loads(args.conjugation.read_text()))

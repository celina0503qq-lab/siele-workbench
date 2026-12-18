import { readFile } from 'node:fs/promises';
import { createConjugationEngine } from '../conjugation-engine.mjs';
import { createSpeechEngine } from '../speech/engine.mjs';

export async function loadSpeechFixture(fixturePath, conjugationPath) {
  if (!fixturePath || !conjugationPath) throw new Error('Expected private calibration and conjugation paths');
  const json = async path => JSON.parse(await readFile(path, 'utf8'));
  const [fixture, conjugationPack] = await Promise.all([json(fixturePath), json(conjugationPath)]);
  const conjugation = createConjugationEngine(conjugationPack);
  return { ...fixture, conjugationPack,
    initial: createSpeechEngine(fixture.before, { conjugation }),
    revised: createSpeechEngine(fixture.after, { conjugation }) };
}

const [mode, fixturePath, conjugationPath] = process.argv.slice(2);
if (mode === '--compare') {
  const { initial, revised, samples, after } = await loadSpeechFixture(fixturePath, conjugationPath);
  const task = after.tasks[0].id;
  for (const [sample, transcript] of Object.entries(samples)) {
    for (const [stage, engine] of [['before', initial], ['after', revised]]) {
      const score = engine.score(task, transcript);
      console.log(JSON.stringify({ sample, stage, profile: score.profile,
        ...Object.fromEntries(Object.entries(score.dimensions).map(([id, result]) => [id, result.score])),
        total: score.total }));
    }
  }
}

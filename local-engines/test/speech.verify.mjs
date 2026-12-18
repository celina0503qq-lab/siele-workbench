import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLocalEngines } from '../index.mjs';
import { createSpeechEngine, polishSpeechFeedback } from '../speech/engine.mjs';
import { loadSpeechFixture } from '../tools/speech-calibration.mjs';

const { initial, revised, samples, after, conjugationPack } = await loadSpeechFixture(
  process.env.SIELE_SPEECH_FIXTURE, process.env.SIELE_CONJ_FIXTURE);
const id = after.tasks[0].id;
const score = sample => revised.score(id, samples[sample]);

test('accurate reading gets full reference coverage and no false pause penalty at punctuation', () => {
  const result = score('accurate');
  assert.equal(result.total, 100);
  assert.equal(result.profile, 'duration+gaps');
  assert.equal(result.dimensions.stress.score, null);
  assert.equal(result.dimensions.pauses.count, 1);
  assert.equal(result.dimensions.pauses.events[0].boundary, true);
  assert.equal(result.dimensions.pauses.events[0].excessMs, 0);
  assert.ok(initial.score(id, samples.accurate).total < result.total);
});

test('omissions have segment and word offsets while replacements preserve original accents', () => {
  const omitted = score('omitted-sentence');
  assert.equal(omitted.dimensions.accuracy.score, 100);
  assert.equal(omitted.dimensions.completeness.coverage[1].covered, 0);
  assert.ok(omitted.total < initial.score(id, samples['omitted-sentence']).total);
  assert.equal(score('omitted-word').feedback.defects[0].target.text, 'mis');
  const accent = score('written-accent').feedback.defects[0];
  assert.equal(accent.target.text, 'café');
  assert.equal(accent.spelling, 'written-acute-accent-difference');
  assert.equal(score('written-accent').dimensions.stress.score, null);
});

test('an annotated form substitution uses the P0 conjugator and retains candidate readings', () => {
  const defect = score('wrong-verb').feedback.defects[0];
  assert.equal(defect.verb.expected.verb, 'preparar');
  assert.equal(defect.verb.category, 'person-mismatch');
  assert.ok(defect.verb.alternatives.some(slot => slot.tense === 'presente' && slot.personIndex === 1));
});

test('duration, word positions and repeat/repair signals contribute independently', () => {
  const pause = score('long-mid-sentence-pause');
  assert.ok(pause.dimensions.pauses.events.some(event => event.ms === 3000 &&
    event.after.text === 'preparo' && !event.boundary));
  assert.ok(pause.dimensions.fluency.score < initial.score(id, samples['long-mid-sentence-pause']).dimensions.fluency.score);
  assert.equal(score('fast').dimensions.speechRate.band, 'fast');
  assert.equal(score('slow').dimensions.speechRate.band, 'slow');
  assert.deepEqual(new Set(score('repeat-and-repair').feedback.disfluency.map(event => event.kind)),
    new Set(['repeated-phrase', 'repair-marker']));
});

test('missing or inconsistent evidence degrades without fabricated results', () => {
  assert.equal(score('text-only').profile, 'text');
  assert.equal(score('text-only').dimensions.fluency.score, null);
  assert.equal(score('empty').total, null);
  const invalid = structuredClone(samples.accurate);
  invalid.wordTimes[1].startMs = 0;
  assert.equal(revised.score(id, invalid).profile, 'duration');
  invalid.wordTimes[1].startMs = samples.accurate.wordTimes[1].startMs;
  invalid.wordTimes[1].text = 'mismatch';
  assert.equal(revised.score(id, invalid).dimensions.pauses.score, null);
  assert.equal(revised.score(id, { text: invalid.text, duration: { ms: 6000, source: 'timer' } }).profile, 'text');
  const { duration, ...onlyGaps } = samples.accurate;
  assert.equal(revised.score(id, onlyGaps).profile, 'gaps');
});

test('pack limits and ambiguous or missing configuration fail explicitly', () => {
  assert.throws(() => revised.score('absent', samples.accurate), /Unknown speech task/);
  assert.throws(() => revised.score(id, { text: 'x '.repeat(1000) }), /word limit/);
  assert.throws(() => createSpeechEngine({ ...after, schema: 2 }), /schema/);
  assert.throws(() => createSpeechEngine(after), /verb annotation/);
  assert.throws(() => createSpeechEngine({ ...after, policy: {
    ...after.policy, weights: { ...after.policy.weights, stress: 0.1 },
  } }), /weights/);
});

function p0() {
  return createLocalEngines({
    objective: { version: 'mixed-verify', bank: [
      { id: 'q', section: 'reading', kind: 'single', points: 2, accepted: ['A'] },
      { id: 'oral', section: 'speaking', kind: 'oralTranscript', points: 10, oralTaskId: id },
    ], blueprints: [{ id: 'sample', quotas: [{ section: 'reading', count: 1 }, { section: 'speaking', count: 1 }] }] },
    conjugation: conjugationPack, oral: after, srs: { version: 'review-fixture', intervalsMs: [0, 10] },
  });
}

test('P0 grading and mixed exam preserve score provenance, versions and unavailable items', () => {
  const { grading, exam } = p0();
  const sheet = exam.assemble('sample', 0);
  const input = new Map([['q', 'A'], ['oral', samples['long-mid-sentence-pause']]]);
  const record = grading.grade('oral', input.get('oral'));
  assert.equal(record.earned, 9);
  assert.equal(sheet.oralVersion, after.version);
  assert.equal(record.oral.version, after.version);
  assert.deepEqual(exam.score(sheet, input), {
    earned: 11, possible: 12, items: [grading.grade('q', 'A'), record],
  });
  assert.throws(() => exam.score({ ...sheet, oralVersion: 'wrong' }, input), /Oral pack version/);
  input.set('oral', samples.empty);
  assert.deepEqual(exam.score(sheet, input).unavailable, ['oral']);
});

test('oral result schedules a due card only with eligible evidence and valid revision', () => {
  const { speech, srs } = p0();
  const card = srs.newCard('oral', 100);
  const event = { id: 'event', at: 100, expectedRevision: 0 };
  const passed = speech.reviewOral(card, { ...event, transcript: samples.accurate });
  assert.equal(passed.card.dueAt, 110);
  assert.equal(speech.reviewOral(passed.card, { ...event, transcript: samples.accurate }).card, passed.card);
  const retry = speech.reviewOral(card, { ...event, transcript: samples['omitted-sentence'] });
  assert.equal(retry.decision.correct, false);
  assert.equal(retry.card.dueAt, 100);
  const text = speech.reviewOral(card, { ...event, transcript: samples['text-only'] });
  assert.equal(text.decision.reason, 'evidence-profile');
  assert.equal(text.card, card);
  const unknown = speech.reviewOral(card, { ...event, transcript: { ...samples.accurate, confidence: undefined } });
  assert.equal(unknown.decision.reason, 'confidence');
});

test('local score and feedback survive a failing or mutating optional wording adapter', async () => {
  const result = score('wrong-verb');
  assert.equal(await polishSpeechFeedback(result), null);
  assert.equal(await polishSpeechFeedback(result, () => { throw Error('offline'); }), null);
  assert.equal(await polishSpeechFeedback(result, feedback => {
    feedback.defects.length = 0;
    return '可重读该动词';
  }), '可重读该动词');
  assert.equal(result.feedback.defects.length, 1);
  assert.equal(result.total, 94);
});

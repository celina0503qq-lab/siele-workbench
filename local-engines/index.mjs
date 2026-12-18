import { createGrading } from './grading.mjs';
import { createExamEngine } from './exam.mjs';
import { createSrsEngine } from './srs-engine.mjs';
import { createConjugationEngine } from './conjugation-engine.mjs';
import { createSpeechEngine } from './speech/engine.mjs';
import { shadowAdapter } from './speech/shadow.mjs';

export function createLocalEngines({ objective, srs, conjugation, oral }) {
  const conjugator = createConjugationEngine(conjugation);
  const speech = oral && createSpeechEngine(oral, { conjugation: conjugator });
  const exam = createExamEngine(objective, speech);
  const scheduler = createSrsEngine(srs);

  function reviewOral(card, { id, at, expectedRevision, transcript }) {
    const record = exam.grade(card.id, transcript);
    const decision = record.oral ? speech.reviewDecision(record.oral) :
      { eligible: false, reason: 'no-oral-result' };
    const next = decision.eligible
      ? scheduler.review(card, { id, at, expectedRevision, correct: decision.correct }) : card;
    return { card: next, decision, record };
  }
  return {
    grading: { grade: exam.grade, scoreV10186Option },
    exam: { assemble: exam.assemble, score: exam.score },
    srs: scheduler,
    conjugation: conjugator,
    ...(speech ? { speech: { ...shadowAdapter(speech), score: speech.score, reviewOral } } : {}),
  };
}

// Host may activate shadowing before the exam and SRS packs are available.
export function createShadowSpeech(oral, options) {
  return shadowAdapter(createSpeechEngine(oral, options));
}

export function scoreV10186Option(question, selected) {
  if (!question?.answer || !selected) return false;
  const option = value => String(value).toUpperCase();
  const { grade } = createGrading([{
    id: 'item', section: 'objective', kind: 'single', points: 1,
    accepted: [question.answer, ...(question.altAnswers ?? [])].map(option),
  }]);
  return grade('item', option(selected)).status === 'correct';
}

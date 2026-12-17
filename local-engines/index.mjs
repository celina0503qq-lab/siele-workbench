import { createGrading } from './grading.mjs';
import { createExamEngine } from './exam.mjs';
import { createSrsEngine } from './srs-engine.mjs';
import { createConjugationEngine } from './conjugation-engine.mjs';

export function createLocalEngines({ objective, srs, conjugation }) {
  const exam = createExamEngine(objective);
  return {
    grading: { grade: exam.grade, scoreV10186Option },
    exam: { assemble: exam.assemble, score: exam.score },
    srs: createSrsEngine(srs),
    conjugation: createConjugationEngine(conjugation),
  };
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

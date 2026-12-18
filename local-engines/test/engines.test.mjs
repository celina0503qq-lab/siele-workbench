import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createGrading } from '../grading.mjs';
import { createExamEngine } from '../exam.mjs';
import { createSrsEngine } from '../srs-engine.mjs';
import { scoreV10186Option } from '../index.mjs';

const objective = {
  version: 'synthetic-v1',
  bank: [
    { id: 'a', section: 'reading', kind: 'single', accepted: ['A', 'B'], points: 4 },
    { id: 'b', section: 'reading', kind: 'multiple', accepted: [['C', 'D']], points: 3 },
    { id: 'c', section: 'listening', kind: 'text', accepted: ['sí, claro'], ignoreCase: true, points: 2 },
    { id: 'd', section: 'reading', kind: 'single', accepted: ['D'], points: 1 },
  ],
  blueprints: [{ id: 'practice', quotas: [
    { section: 'reading', count: 2 }, { section: 'listening', count: 1 },
  ] }],
};

test('objective scoring supports alternate answers, exact sets and unanswered items', () => {
  const { grade } = createGrading(objective.bank);
  assert.deepEqual(grade('a', 'B'), { id: 'a', status: 'correct', earned: 4, possible: 4 });
  assert.equal(grade('a', null).status, 'unanswered');
  assert.equal(grade('b', ['D', 'C']).status, 'correct');
  assert.equal(grade('b', ['C']).status, 'incorrect');
  assert.throws(() => grade('b', ['C', 'C']), /unique/);
  assert.throws(() => grade('missing', 'A'), /Unknown/);
  assert.throws(() => createGrading([...objective.bank, objective.bank[0]]), /Invalid item/);
});

test('text accepts canonical Unicode and whitespace and distinguishes Spanish accents', () => {
  const { grade } = createGrading(objective.bank);
  assert.equal(grade('c', ' SI\u0301,  CLARO ').status, 'correct');
  assert.equal(grade('c', 'si, claro').status, 'incorrect');
  assert.equal(grade('c', 'sí claro').status, 'incorrect');
  assert.equal(grade('c', ' ').status, 'unanswered');
  assert.throws(() => grade('c', new ArrayBuffer(8)), /Answer/);
  assert.equal(scoreV10186Option({ answer: 'A', altAnswers: ['b'] }, 'B'), true);
});

test('exam seeds reproduce quotas without replacement and score the assigned version', () => {
  const exam = createExamEngine(objective);
  const assembled = exam.assemble('practice', 0);
  assert.deepEqual(assembled, createExamEngine({
    ...objective, bank: [...objective.bank].reverse(),
  }).assemble('practice', 0));
  const orders = new Set();
  for (let seed = 0; seed < 100; seed++) {
    const { itemIds } = exam.assemble('practice', seed);
    assert.equal(new Set(itemIds).size, 3);
    assert.equal(itemIds[2], 'c');
    orders.add(itemIds.join(','));
  }
  assert.equal(orders.size, 6);
  const result = exam.score(assembled, new Map([['c', 'sí, claro']]));
  assert.equal(result.earned, 2);
  assert.equal(result.items.filter(item => item.status === 'unanswered').length, 2);
  assert.equal(result.possible, assembled.itemIds.reduce((total, id) =>
    total + objective.bank.find(item => item.id === id).points, 0));
});

test('exam rejects tampered sessions, foreign responses and impossible quotas', () => {
  const exam = createExamEngine(objective);
  const assembled = exam.assemble('practice', 0xffffffff);
  assert.throws(() => exam.score({ ...assembled, itemIds: [...assembled.itemIds].reverse() },
    new Map()), /Invalid exam/);
  assert.throws(() => exam.score({ ...assembled, version: 'old' }, new Map()), /version/);
  assert.throws(() => exam.score(assembled, new Map([['other', 'A']])), /outside/);
  assert.throws(() => exam.assemble('practice', -1), /seed/);
  assert.throws(() => createExamEngine({ ...objective, blueprints: [
    { id: 'impossible', quotas: [{ section: 'listening', count: 2 }] },
  ] }), /unfillable/);
});

test('SRS advances, caps and resets intervals with exact due-time boundaries', () => {
  const srs = createSrsEngine({ version: 'synthetic-v1', intervalsMs: [0, 10, 50] });
  const initial = srs.newCard('b', 0);
  assert.deepEqual(srs.due([initial, srs.newCard('a', 0)], 0).map(card => card.id), ['a', 'b']);
  const first = srs.review(initial, { id: 'evt-1', at: 0, correct: true, expectedRevision: 0 });
  assert.deepEqual(srs.due([first], 9), []);
  assert.deepEqual(srs.due([first], 10), [first]);
  const second = srs.review(first, { id: 'evt-2', at: 10, correct: true, expectedRevision: 1 });
  const third = srs.review(second, { id: 'evt-3', at: 60, correct: true, expectedRevision: 2 });
  assert.equal(third.level, 2);
  assert.equal(third.dueAt, 110);
  assert.equal(srs.review(third, {
    id: 'evt-4', at: 110, correct: false, expectedRevision: 3,
  }).level, 0);
  assert.equal(initial.revision, 0);
});

test('SRS is idempotent on the latest event and rejects conflicting writes or versions', () => {
  const srs = createSrsEngine({ version: 'synthetic-v1', intervalsMs: [0, 10] });
  const event = { id: 'evt', at: 0, correct: true, expectedRevision: 0 };
  const first = srs.review(srs.newCard('a', 0), event);
  assert.equal(srs.review(first, event), first);
  assert.throws(() => srs.review(first, { ...event, correct: false }), /Conflicting/);
  assert.throws(() => srs.review(first, { ...event, id: 'stale', at: 10 }), /Stale/);
  assert.throws(() => srs.review(first, { ...event, id: 'early', expectedRevision: 1 }), /due/);
  assert.throws(() => srs.due([{ ...first, version: 'old' }], 10), /version/);
  assert.throws(() => createSrsEngine({ version: 'broken', intervalsMs: [0, 10, 10] }), /increasing/);
});

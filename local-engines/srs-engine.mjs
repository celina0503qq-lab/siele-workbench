import { requireId } from './grading.mjs';

function integer(value, label, minimum = 0) {
  if (!Number.isSafeInteger(value) || value < minimum) throw new RangeError(label);
}

export function createSrsEngine({ version, intervalsMs }) {
  requireId(version, 'SRS policy version');
  if (!Array.isArray(intervalsMs) || intervalsMs.length < 2 || intervalsMs[0] !== 0) {
    throw new TypeError('Expected intervals starting at zero with at least one review level');
  }
  const intervals = [...intervalsMs];
  for (let index = 1; index < intervals.length; index++) {
    integer(intervals[index], 'Intervals must be strictly increasing', intervals[index - 1] + 1);
  }

  function newCard(id, now) {
    requireId(id, 'Card id');
    integer(now, 'Invalid timestamp');
    return { id, version, level: 0, dueAt: now, revision: 0, lastReview: null };
  }

  function validate(card) {
    requireId(card.id, 'Card id');
    if (card.version !== version) throw new RangeError('SRS policy version mismatch');
    integer(card.level, 'Invalid card level');
    integer(card.dueAt, 'Invalid due date');
    integer(card.revision, 'Invalid revision');
    if (card.level >= intervals.length) throw new RangeError('Invalid card level');
    if (card.revision === 0) {
      if (card.level !== 0 || card.lastReview !== null) throw new RangeError('Invalid new card');
      return;
    }
    requireId(card.lastReview?.id, 'Last review id');
    integer(card.lastReview.at, 'Last review time');
    if (typeof card.lastReview.correct !== 'boolean' ||
        card.dueAt !== card.lastReview.at + intervals[card.level]) {
      throw new RangeError('Invalid review state');
    }
  }

  function review(card, { id, at, correct, expectedRevision }) {
    validate(card);
    requireId(id, 'Review event id');
    integer(at, 'Invalid review time');
    integer(expectedRevision, 'Invalid expected revision');
    if (typeof correct !== 'boolean') throw new TypeError('Expected an objective review result');
    if (card.lastReview?.id === id) {
      if (card.lastReview.at !== at || card.lastReview.correct !== correct ||
          expectedRevision !== card.revision - 1) throw new RangeError('Conflicting review event');
      return card;
    }
    if (expectedRevision !== card.revision) throw new RangeError('Stale review revision');
    if (at < card.dueAt) throw new RangeError('Review is not due');
    const level = correct ? Math.min(card.level + 1, intervals.length - 1) : 0;
    const dueAt = at + intervals[level];
    integer(dueAt, 'Due date overflow');
    integer(card.revision + 1, 'Revision overflow');
    return { id: card.id, version, level, dueAt, revision: card.revision + 1,
      lastReview: { id, at, correct } };
  }

  function due(cards, now) {
    integer(now, 'Invalid timestamp');
    for (const card of cards) validate(card);
    return cards.filter(card => card.dueAt <= now).sort((a, b) =>
      a.dueAt - b.dueAt || Number(a.id > b.id) - Number(a.id < b.id));
  }

  return { newCard, review, due };
}

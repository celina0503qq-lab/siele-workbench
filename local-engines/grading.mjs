export function requireId(value, label) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError(label);
}

function normalize(value, ignoreCase) {
  const text = value.normalize('NFC').trim().replace(/\s+/gu, ' ');
  return ignoreCase ? text.toLocaleLowerCase('es').normalize('NFC') : text;
}

export function createOralGrade(id, points, oral) {
  return { id, status: oral.total === null ? 'unavailable' : 'graded',
    earned: oral.total === null ? 0 : Math.round(points * (oral.total / 100)),
    possible: points, oral };
}

export function createGrading(bank, speech) {
  if (!Array.isArray(bank)) throw new TypeError('Expected item bank');
  const keys = new Map();
  for (const { id, section, kind, points, accepted, ignoreCase = false, oralTaskId } of bank) {
    requireId(id, 'Item id');
    requireId(section, 'Section');
    if (keys.has(id) || !Number.isSafeInteger(points) || points < 1 ||
        !['single', 'multiple', 'text', 'oralTranscript'].includes(kind) || typeof ignoreCase !== 'boolean') {
      throw new TypeError('Invalid item');
    }
    if (kind === 'oralTranscript') {
      if (!speech?.hasTask(oralTaskId)) throw new TypeError('Missing oral transcript task');
      keys.set(id, { kind, points, oralTaskId });
      continue;
    }
    if (!Array.isArray(accepted) || accepted.length === 0) throw new TypeError('Missing answer key');
    if (kind === 'multiple') {
      for (const answer of accepted) {
        if (!Array.isArray(answer) || !answer.length || new Set(answer).size !== answer.length) {
          throw new TypeError('Invalid multiple-choice key');
        }
        for (const option of answer) requireId(option, 'Option id');
      }
    } else {
      for (const answer of accepted) requireId(answer, 'Accepted answer');
    }
    const canonical = kind === 'text'
      ? accepted.map(answer => normalize(answer, ignoreCase))
      : structuredClone(accepted);
    keys.set(id, { kind, points, accepted: canonical, ignoreCase });
  }

  function grade(id, response) {
    const key = keys.get(id);
    if (!key) throw new RangeError('Unknown item');
    const { kind, points, accepted, ignoreCase } = key;
    if (kind === 'oralTranscript' && response != null) {
      return createOralGrade(id, points, speech.score(key.oralTaskId, response));
    }
    const unanswered = response == null || (kind === 'text' && typeof response === 'string' &&
      normalize(response, ignoreCase) === '') || (kind === 'multiple' &&
      Array.isArray(response) && response.length === 0);
    if (unanswered) return { id, status: 'unanswered', earned: 0, possible: points };

    let correct;
    if (kind === 'multiple') {
      if (!Array.isArray(response) || new Set(response).size !== response.length) {
        throw new TypeError('Expected unique option ids');
      }
      for (const option of response) requireId(option, 'Option id');
      const selected = new Set(response);
      correct = accepted.some(answer => answer.length === selected.size &&
        answer.every(option => selected.has(option)));
    } else {
      requireId(response, 'Answer');
      correct = accepted.includes(kind === 'text' ? normalize(response, ignoreCase) : response);
    }
    return { id, status: correct ? 'correct' : 'incorrect', earned: correct ? points : 0,
      possible: points };
  }

  return { grade };
}

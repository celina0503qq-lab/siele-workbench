import { createGrading, requireId } from './grading.mjs';

function seededRandom(seed) {
  let state = seed;
  return limit => {
    // Advance a 32-bit PCG state and reject values that would bias the range.
    const ceiling = 0x100000000 - (0x100000000 % limit);
    let value;
    do {
      state = (Math.imul(state, 747796405) + 2891336453) >>> 0;
      const word = Math.imul(((state >>> ((state >>> 28) + 4)) ^ state), 277803737);
      value = ((word >>> 22) ^ word) >>> 0;
    } while (value >= ceiling);
    return value % limit;
  };
}

export function createExamEngine({ version, bank, blueprints }, speech) {
  requireId(version, 'Pack version');
  const { grade } = createGrading(bank, speech);
  const oralIds = new Set(bank.filter(item => item.kind === 'oralTranscript').map(item => item.id));
  const sections = new Map();
  for (const { id, section } of bank) {
    if (!sections.has(section)) sections.set(section, []);
    sections.get(section).push(id);
  }
  for (const items of sections.values()) items.sort();

  if (!Array.isArray(blueprints)) throw new TypeError('Expected exam blueprints');
  const plans = new Map();
  for (const { id, quotas } of blueprints) {
    requireId(id, 'Blueprint id');
    if (plans.has(id) || !Array.isArray(quotas) || !quotas.length) {
      throw new TypeError('Invalid blueprint');
    }
    const used = new Set();
    for (const { section, count } of quotas) {
      const pool = sections.get(section);
      if (!pool || used.has(section) || !Number.isSafeInteger(count) || count < 1 ||
          count > pool.length) throw new RangeError('Invalid or unfillable section quota');
      used.add(section);
    }
    plans.set(id, structuredClone(quotas));
  }

  function assemble(blueprint, seed) {
    if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
      throw new RangeError('Expected unsigned 32-bit seed');
    }
    const quotas = plans.get(blueprint);
    if (!quotas) throw new RangeError('Unknown blueprint');
    const draw = seededRandom(seed);
    const itemIds = [];
    for (const { section, count } of quotas) {
      const pool = [...sections.get(section)];
      for (let index = 0; index < count; index++) {
        const position = index + draw(pool.length - index);
        [pool[index], pool[position]] = [pool[position], pool[index]];
        itemIds.push(pool[index]);
      }
    }
    return { version, blueprint, seed, itemIds,
      ...(itemIds.some(id => oralIds.has(id)) ? { oralVersion: speech.version } : {}) };
  }

  function score(exam, responses) {
    if (exam?.version !== version) throw new RangeError('Exam pack version mismatch');
    const { itemIds, oralVersion } = assemble(exam.blueprint, exam.seed);
    if (exam.oralVersion !== oralVersion) throw new RangeError('Oral pack version mismatch');
    if (!Array.isArray(exam.itemIds) || exam.itemIds.length !== itemIds.length ||
        itemIds.some((id, index) => id !== exam.itemIds[index])) throw new RangeError('Invalid exam');
    if (!(responses instanceof Map)) throw new TypeError('Expected Map of responses');
    const assigned = new Set(itemIds);
    for (const id of responses.keys()) {
      if (!assigned.has(id)) throw new RangeError('Response outside this exam');
    }
    const items = itemIds.map(id => grade(id, responses.get(id)));
    const { earned, possible } = items.reduce((total, item) => ({
      earned: total.earned + item.earned, possible: total.possible + item.possible,
    }), { earned: 0, possible: 0 });
    if (!Number.isSafeInteger(possible)) throw new RangeError('Exam total exceeds integer limit');
    const unavailable = items.filter(item => item.status === 'unavailable').map(item => item.id);
    return { earned, possible, items, ...(unavailable.length ? { unavailable } : {}) };
  }

  return { assemble, score, grade };
}

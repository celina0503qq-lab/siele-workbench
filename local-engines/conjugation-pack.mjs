function text(value) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError('Invalid conjugation text');
  return value;
}

function list(value, size, read) {
  if (!Array.isArray(value) || (size !== undefined && value.length !== size)) {
    throw new TypeError('Invalid conjugation list');
  }
  return Array.from(value, read);
}

function object(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError('Invalid conjugation dictionary');
  }
  return value;
}

function dictionary(value, read) {
  const entries = Object.entries(object(value)).map(([key, entry]) => [text(key), read(entry)]);
  return Object.assign(Object.create(null), Object.fromEntries(entries));
}

const simple = ['presente', 'indefinido', 'imperfecto', 'futuro', 'condicional', 'subjPresente'];
const compound = ['perfecto', 'pluscuamperfecto', 'subjPluscuamperfecto'];
const imperatives = ['imperativoAf', 'imperativoNeg'];
const nonFinite = ['gerundio', 'participio'];
const expectedRows = new Map([
  ...simple.map(key => [key, 6]), ...compound.map(key => [key, 6]),
  ['subjImperfecto', 6], ...imperatives.map(key => [key, 4]),
  ...nonFinite.map(key => [key, 1]),
]);

function forms(value, includeTips) {
  const entry = object(value);
  const result = Object.fromEntries([...simple, ...imperatives].map(key =>
    [key, list(entry[key], expectedRows.get(key), text)]));
  const dual = object(entry.subjImperfecto);
  result.subjImperfecto = { ra: list(dual.ra, 6, text), se: list(dual.se, 6, text) };
  for (const key of nonFinite) result[key] = text(entry[key]);
  if (includeTips && entry.tips !== undefined) result.tips = list(entry.tips, undefined, text);
  return result;
}

function flag(value) {
  if (value !== 1) throw new TypeError('Invalid conjugation flag');
  return value;
}

export function readTables(pack) {
  if (pack?.schema !== 1) throw new RangeError('Unsupported conjugation pack schema');
  text(pack.version);
  const source = object(pack.tables);
  const tenses = list(source.TENSES, expectedRows.size, row => {
    const { k, zh, n, dual } = object(row);
    const expectedDual = k === 'subjImperfecto' || k === 'subjPluscuamperfecto';
    if (!expectedRows.has(k) || n !== expectedRows.get(k) ||
        (dual !== undefined && typeof dual !== 'boolean') || Boolean(dual) !== expectedDual) {
      throw new TypeError('Invalid conjugation row');
    }
    return expectedDual ? { k, zh: text(zh), n, dual: true } : { k, zh: text(zh), n };
  });
  if (new Set(tenses.map(row => row.k)).size !== expectedRows.size) {
    throw new TypeError('Duplicate conjugation row');
  }

  const tables = {
    TENSES: tenses,
    PERSONS: list(source.PERSONS, 6, text),
    PERSONS_IMP: list(source.PERSONS_IMP, 4, text),
    HABER: Object.fromEntries(['presente', 'imperfecto', 'subjImperfectoRa', 'subjImperfectoSe']
      .map(key => [key, list(object(source.HABER)[key], 6, text)])),
    IRREGULAR: dictionary(source.IRREGULAR, value => forms(value, true)),
    RULE_TEMPLATES: Object.assign(Object.create(null), Object.fromEntries(['ar', 'er', 'ir']
      .map(key => [key, forms(object(source.RULE_TEMPLATES)[key], false)]))),
    FUT_STEM_DER: list(source.FUT_STEM_DER, undefined, entry => list(entry, 2, text)),
    GO_CH: dictionary(source.GO_CH, value => {
      const entry = object(value);
      const strings = ['yo', 't2', 't3', 't6', 'subj', 'imp0', 'ger'];
      const flags = ['siY', 'gerY', 'siE'];
      return Object.fromEntries([
        ...strings.filter(key => Object.hasOwn(entry, key)).map(key => [key, text(entry[key])]),
        ...flags.filter(key => Object.hasOwn(entry, key)).map(key => [key, flag(entry[key])]),
      ]);
    }),
  };
  for (const key of ['FUT_STEM', 'STEM_CH', 'STEM_CH_ALT', 'STEM_CH_NOS', 'ACC_CH',
    'GU_CH', 'STRONG_PRET', 'PART_IRREG']) tables[key] = dictionary(source[key], text);
  for (const key of ['FUT_REGULAR_EXCEPT', 'STEM_CH_FULL', 'UIR_CH', 'ZC_SKIP']) {
    tables[key] = dictionary(source[key], flag);
  }
  return tables;
}

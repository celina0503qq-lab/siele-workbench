import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { createConjugationEngine } from '../conjugation-engine.mjs';

const [mode, packPath, oraclePath] = process.argv.slice(2);
if (!['baseline', 'official'].includes(mode) || !packPath || !oraclePath) {
  throw new Error('Usage: node conjugation-regression.mjs <baseline|official> <pack.json> <oracle>');
}
const pack = JSON.parse(await readFile(packPath, 'utf8'));
const engine = createConjugationEngine(pack);
const oracle = await readFile(oraclePath, 'utf8');
let rows;

function cells(verb, result) {
  return Object.entries(result.forms).flatMap(([tense, value]) => {
    if (typeof value === 'string') return [{ verb, tense, index: 0, expected: value }];
    if (Array.isArray(value)) return value.map((expected, index) => ({ verb, tense, index, expected }));
    return ['ra', 'se'].flatMap(variant =>
      value[variant].map((expected, index) => ({ verb, tense, variant, index, expected })));
  });
}

if (mode === 'baseline') {
  const window = {};
  vm.runInNewContext(oracle, { window }, { timeout: 2000 });
  // Coverage selection for compatibility, independently of the project's private corpus.
  const verbs = [
    'hablar', 'trabajar', 'comer', 'vivir', 'ser', 'estar', 'haber', 'ir', 'tener', 'hacer',
    'venir', 'poder', 'decir', 'salir', 'reír', 'sonreír', 'huir', 'leer', 'ver', 'dar',
    'pensar', 'dormir', 'vestirse', 'levantarse', 'sentir', 'preferir', 'pedir', 'jugar',
    'construir', 'averiguar', 'buscar', 'llegar', 'empezar', 'enviar', 'seguir', 'elegir',
    'cocer', 'torcer', 'mantener', 'proponer', 'prevenir', 'rehacer', 'bendecir', 'predecir',
    'caer', 'traer', 'traducir', 'creer', 'poseer', 'andar', 'abrir', 'escribir', 'volver',
    'conocer', 'morir', 'dormirse',
  ];
  rows = verbs.flatMap(verb => {
    const expected = window.verbConj.conj(verb);
    const actual = engine.conj(verb);
    const { forms: expectedForms, ...expectedMetadata } = expected;
    const { forms: actualForms, ...actualMetadata } = actual;
    assert.deepEqual(actualMetadata, JSON.parse(JSON.stringify(expectedMetadata)));
    assert.deepEqual(engine.tableOf(actual), JSON.parse(JSON.stringify(window.verbConj.tableOf(expected))));
    return cells(verb, { forms: expectedForms });
  });
} else {
  rows = JSON.parse(oracle);
}
assert.ok(Array.isArray(rows), 'Expected an array of oracle forms');
const expectedCount = mode === 'official' ? 2650 : 4592;
assert.equal(rows.length, expectedCount, 'Unexpected number of reference forms');
const verbs = new Set();
const seen = new Set();
const found = new Map();
let mismatches = 0;
for (const { verb, tense, variant, index, expected } of rows) {
  assert.ok(typeof verb === 'string' && verb === verb.normalize('NFC') && verb.length > 0);
  assert.ok(typeof tense === 'string' && typeof expected === 'string' && expected.length > 0);
  assert.ok(variant === undefined || variant === 'ra' || variant === 'se');
  assert.ok(Number.isSafeInteger(index) && index >= 0);
  verbs.add(verb);
  const key = JSON.stringify([verb, tense, variant, index]);
  assert.ok(!seen.has(key), 'Duplicate oracle form');
  seen.add(key);
  if (!found.has(verb)) found.set(verb, engine.conj(verb)?.forms);
  const forms = found.get(verb);
  const value = Object.hasOwn(forms ?? {}, tense) ? forms[tense] : undefined;
  const series = variant !== undefined ? value?.[variant] : value;
  const actual = Array.isArray(series) ? series[index] :
    typeof series === 'string' && index === 0 ? series : undefined;
  if (actual !== expected.normalize('NFC')) mismatches++;
}
assert.equal(verbs.size, 56, 'Unexpected number of verbs');
console.log(JSON.stringify({ mode, verbs: verbs.size, forms: rows.length,
  passed: rows.length - mismatches, failed: mismatches }));
process.exitCode = mismatches ? 1 : 0;

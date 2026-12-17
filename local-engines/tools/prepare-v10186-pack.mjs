import { readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';

// Only run against a trusted checkout of the baseline. Never commit the result.
const [legacyPath, outputPath] = process.argv.slice(2);
if (!legacyPath || !outputPath) {
  throw new Error('Usage: node prepare-v10186-pack.mjs <baseline verbconj.js> <private output.json>');
}
const legacy = await readFile(legacyPath, 'utf8');
const marker = '  window.verbConj = {';
if (!legacy.includes(marker)) throw new Error('Expected the v101.86 legacy implementation');
const exported = legacy.replace(marker, `  window.tables = {
    TENSES, PERSONS, PERSONS_IMP, HABER, IRREGULAR, RULE_TEMPLATES,
    FUT_STEM, FUT_STEM_DER: FUT_STEM_DER.map(([pattern, stem]) => [
      pattern.source.slice(0, -1), stem,
    ]), FUT_REGULAR_EXCEPT, STEM_CH, STEM_CH_FULL, STEM_CH_ALT, STEM_CH_NOS,
    ACC_CH, UIR_CH, ZC_SKIP, GU_CH, GO_CH, STRONG_PRET, PART_IRREG,
  };
${marker}`);
const window = {};
vm.runInNewContext(exported, { window }, { timeout: 2000 });
await writeFile(outputPath, JSON.stringify({
  schema: 1, version: 'v101.86-20261217232726-simulation', tables: window.tables,
}), { mode: 0o600, flag: 'wx' });

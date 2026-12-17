import { readTables } from './conjugation-pack.mjs';

// The v101.86 morphology rules take versioned tables supplied by the caller.
export function createConjugationEngine(pack) {
  const {
    TENSES, PERSONS, PERSONS_IMP, HABER, IRREGULAR, RULE_TEMPLATES,
    FUT_STEM, FUT_STEM_DER, FUT_REGULAR_EXCEPT, STEM_CH, STEM_CH_FULL,
    STEM_CH_ALT, STEM_CH_NOS, ACC_CH, UIR_CH, ZC_SKIP, GU_CH, GO_CH,
    STRONG_PRET, PART_IRREG,
  } = readTables(pack);

  function futStemOf(verb) {
    if (FUT_REGULAR_EXCEPT[verb]) return verb;
    if (Object.prototype.hasOwnProperty.call(FUT_STEM, verb)) return FUT_STEM[verb];
    for (var i = 0; i < FUT_STEM_DER.length; i++) {
      var suffix = FUT_STEM_DER[i][0];
      if (verb.endsWith(suffix) && verb.length > suffix.length) {
        return verb.slice(0, -suffix.length) + FUT_STEM_DER[i][1];
      }
    }
    return verb;
  }

  function orthAr(st, suf) {
    var c0 = suf.charAt(0);
    if (c0 === 'e' || c0 === '\u00e9') {
      if (/c$/.test(st)) return st.slice(0, -1) + 'qu' + suf;
      if (/g$/.test(st)) return st.slice(0, -1) + 'gu' + suf;
      if (/z$/.test(st)) return st.slice(0, -1) + 'c' + suf;
    }
    return st + suf;
  }

  function stemOf(verb) { return verb.slice(0, -2); }
  function endingOf(verb) { return verb.slice(-2); }

  function isIrregular(verb) {
    var v = stripPronoun(verb);
    return Object.prototype.hasOwnProperty.call(IRREGULAR, v);
  }
  // B6 (v1.6): 不规则类型标记 full=完全精校 / partial=局部不规则(词干变化/yo增音/强变化/分词/拼写适配) / null=纯规则
  function irregularTypeOf(verb) {
    var v = stripPronoun(verb);
    if (Object.prototype.hasOwnProperty.call(IRREGULAR, v)) return 'full';
    if (STEM_CH[v] || GO_CH[v] || STRONG_PRET[v] || PART_IRREG[v] || ACC_CH[v] || UIR_CH[v] || GU_CH[v]) return 'partial';
    var end = endingOf(v);
    if ((end === 'er' && /cer$/.test(v) && !ZC_SKIP[v]) || (end === 'ir' && /cir$/.test(v))) return 'partial';
    return null;
  }
  // 提取代词式动词原形: dormirse -> dormir, se 前缀保留在返回的 meta
  function stripPronoun(verb) {
    var prons = ['me', 'te', 'se', 'nos', 'os'];
    for (var i = 0; i < prons.length; i++) {
      var suf = prons[i];
      if (verb.length > suf.length + 2 && verb.slice(-suf.length) === suf) {
        var core = verb.slice(0, -suf.length);
        // 只认以 ar/er/ir 结尾的原形(如 dormirse -> dormir)
        if (/[aeiou]n?[aeiou]$/.test(core) || /(ar|er|ir|\u00edr)$/.test(core)) {
          return core;
        }
      }
    }
    return verb;
  }

  // 规则生成: 模板后缀替换
  function conjRegular(verb) {
    var stem = stemOf(verb);
    var end = endingOf(verb);
    var tpl = RULE_TEMPLATES[end];
    if (!tpl) return null;
    // 模板后缀用连字符作占位标记（如 '-o'），拼接时去掉，产出真实变位（vivo 而非 viv-o）
    var glue = function (suf) { return stem + suf.replace(/^-/, ''); };
    // B3 (v1.2): -ar 虚拟式/命令式(usted 系)拼写适配 (busque/llegue/empiece/no busques/busquéis)
    var glueE = function (suf) {
      suf = suf.replace(/^-/, '');
      if (end === 'ar') return orthAr(stem, suf);
      return stem + suf;
    };
    // A2 修复 (v1.1 2026-09-28): futuro/condicional 用「原形/不规则词干」而非「词干」。
    // indefinido 的 -é 仍是词干+后缀（hablé 正确），勿混淆。
    var futStem = futStemOf(verb);
    var glueFut = function (suf) { return futStem + suf.replace(/^-/, ''); };
    var glueFor = function (tk) { return (tk === 'futuro' || tk === 'condicional') ? glueFut : glue; };
    var out = {};
    Object.keys(tpl).forEach(function (tk) {
      var val = tpl[tk];
      var g = (tk === 'subjPresente' || tk === 'imperativoAf' || tk === 'imperativoNeg') ? glueE : glueFor(tk);
      if (Array.isArray(val)) out[tk] = val.map(g);
      else if (val && typeof val === 'object') {
        out[tk] = { ra: val.ra.map(g), se: val.se.map(g) };
      } else out[tk] = g(val);
    });
    // B3 (v1.2): 词干变化/重音断裂/y插入 动词覆盖 presente/subjPresente/imperativo
    var sc = STEM_CH[verb];
    var ac = ACC_CH[verb];
    var ui = UIR_CH[verb];
    var gu = GU_CH[verb];
    if (sc) {
      var fam = sc.indexOf('ie') >= 0 ? 'e' : (sc.indexOf('ue') >= 0 ? 'o' : 'i');
      var fullSubj = (end === 'ir') || STEM_CH_FULL[verb] === 1;
      var nosStem = (STEM_CH_NOS[verb] || (fullSubj ? (fam === 'e' ? sc.replace('ie', 'i') : fam === 'o' ? sc.replace('ue', 'u') : sc) : stem));
      var pS = [tpl.presente[0], tpl.presente[1], tpl.presente[2], tpl.presente[5]].map(function (s) { return s.replace(/^-/, ''); });
      var sS = tpl.subjPresente.map(function (s) { return s.replace(/^-/, ''); });
      var chE = STEM_CH_ALT[verb] || sc;
      out.presente = [sc + pS[0], chE + pS[1], chE + pS[2], stem + tpl.presente[3].replace(/^-/, ''), stem + tpl.presente[4].replace(/^-/, ''), chE + pS[3]];
      out.subjPresente = [orthAr(sc, sS[0]), orthAr(sc, sS[1]), orthAr(sc, sS[2]), orthAr(nosStem, sS[3]), orthAr(nosStem, sS[4]), orthAr(sc, sS[5])];
      out.imperativoAf = [out.presente[1].slice(0, -1), stem + (end === 'ar' ? 'ad' : (end === 'er' ? 'ed' : 'id')), out.subjPresente[2], out.subjPresente[5]];
      out.imperativoNeg = ['no ' + out.subjPresente[1], 'no ' + out.subjPresente[4], 'no ' + out.subjPresente[2], 'no ' + out.subjPresente[5]];
    } else if (ac) {
      var pS2 = [tpl.presente[0], tpl.presente[1], tpl.presente[2], tpl.presente[5]].map(function (s) { return s.replace(/^-/, ''); });
      var sS2 = tpl.subjPresente.map(function (s) { return s.replace(/^-/, ''); });
      out.presente = [ac + pS2[0], ac + pS2[1], ac + pS2[2], stem + tpl.presente[3].replace(/^-/, ''), stem + tpl.presente[4].replace(/^-/, ''), ac + pS2[3]];
      out.subjPresente = [ac + sS2[0], ac + sS2[1], ac + sS2[2], stem + sS2[3], stem + sS2[4], ac + sS2[5]];
      out.imperativoAf = [out.presente[1].slice(0, -1), stem + (end === 'ar' ? 'ad' : (end === 'er' ? 'ed' : 'id')), out.subjPresente[2], out.subjPresente[5]];
      out.imperativoNeg = ['no ' + out.subjPresente[1], 'no ' + out.subjPresente[4], 'no ' + out.subjPresente[2], 'no ' + out.subjPresente[5]];
    } else if (ui) {
      var ys = stem + 'y', us2 = stem;
      out.presente = [ys + 'o', ys + 'es', ys + 'e', us2 + 'imos', us2 + '\u00eds', ys + 'en'];
      out.subjPresente = [ys + 'a', ys + 'as', ys + 'a', ys + 'amos', ys + '\u00e1is', ys + 'an'];
      out.imperativoAf = [out.presente[1].slice(0, -1), us2 + 'id', out.subjPresente[2], out.subjPresente[5]];
      out.imperativoNeg = ['no ' + out.subjPresente[1], 'no ' + out.subjPresente[4], 'no ' + out.subjPresente[2], 'no ' + out.subjPresente[5]];
    } else if (gu) {
      var sS3 = tpl.subjPresente.map(function (s) { return s.replace(/^-/, ''); });
      out.subjPresente = [gu + sS3[0], gu + sS3[1], gu + sS3[2], gu + sS3[3], gu + sS3[4], gu + sS3[5]];
      out.imperativoAf = [out.presente[1].slice(0, -1), stem + (end === 'ar' ? 'ad' : (end === 'er' ? 'ed' : 'id')), out.subjPresente[2], out.subjPresente[5]];
      out.imperativoNeg = ['no ' + out.subjPresente[1], 'no ' + out.subjPresente[4], 'no ' + out.subjPresente[2], 'no ' + out.subjPresente[5]];
    }
    // B4 (v1.4): -cer/-cir yo zc 自动规则 (词干末 c→zc; 例外 c→z 组在 GO_CH)
    var isCeCi = (end === 'er' && /cer$/.test(verb)) || (end === 'ir' && /cir$/.test(verb));
    if (isCeCi && !STEM_CH[verb] && !IRREGULAR[verb] && !GO_CH[verb] && !ZC_SKIP[verb]) {
      var zst = stem.slice(0, -1) + 'zc';
      var sS4 = tpl.subjPresente.map(function (s) { return s.replace(/^-/, ''); });
      out.presente[0] = zst + 'o';
      out.subjPresente = sS4.map(function (s) { return zst + s; });
      out.imperativoAf[2] = out.subjPresente[2];
      out.imperativoAf[3] = out.subjPresente[5];
      out.imperativoNeg = ['no ' + out.subjPresente[1], 'no ' + out.subjPresente[4], 'no ' + out.subjPresente[2], 'no ' + out.subjPresente[5]];
    }
    // B4 (v1.4): GO_CH yo 增音族覆盖
    var gch = GO_CH[verb];
    if (gch) {
      if (gch.yo) out.presente[0] = gch.yo;
      if (gch.t2) out.presente[1] = gch.t2;
      if (gch.t3) out.presente[2] = gch.t3;
      if (gch.t6) out.presente[5] = gch.t6;
      if (gch.subj) {
        var sS5 = tpl.subjPresente.map(function (s) { return s.replace(/^-/, ''); });
        out.subjPresente = sS5.map(function (s) { return gch.subj + s; });
        out.imperativoAf[2] = out.subjPresente[2];
        out.imperativoAf[3] = out.subjPresente[5];
        out.imperativoNeg = ['no ' + out.subjPresente[1], 'no ' + out.subjPresente[4], 'no ' + out.subjPresente[2], 'no ' + out.subjPresente[5]];
      }
      if (gch.imp0) out.imperativoAf[0] = gch.imp0;
      else if (gch.t2) out.imperativoAf[0] = out.presente[1].slice(0, -1);
      var ayFix = function (x) { return String(x).replace(/ai(?=[o\u00f3e\u00e9])/g, 'ay'); };
      if (gch.ger) out.gerundio = gch.ger;
      if (gch.siY) {
        out.gerundio = ayFix(out.gerundio);
        out.indefinido = [stem + '\u00ed', stem + '\u00edste', ayFix(stem + 'i\u00f3'), stem + '\u00edmos', stem + '\u00edsteis', ayFix(stem + 'ieron')];
        out.subjImperfecto = { ra: out.subjImperfecto.ra.map(ayFix), se: out.subjImperfecto.se.map(ayFix) };
      }
      if (gch.gerY) out.gerundio = ayFix(out.gerundio);
    }
    // B5 (v1.5): 强变化过去式 + 不规则分词 + -eer 组
    var sp = STRONG_PRET[verb];
    if (sp) {
      // B5b: -j 词干 RAE 为 trajera/trajeron (无 i); 其余词干 mantuviera/mantuvieron
      var jEnd = sp.charAt(sp.length - 1) === 'j';
      out.indefinido = [sp + 'e', sp + 'iste', sp + 'o', sp + 'imos', sp + 'isteis', jEnd ? sp + 'eron' : sp + 'ieron'];
      var srA = (jEnd ? ['era', 'eras', 'era', '\u00e9ramos', 'erais', 'eran'] : ['iera', 'ieras', 'iera', 'i\u00e9ramos', 'ierais', 'ieran']).map(function (s) { return sp + s; });
      var srS = (jEnd ? ['ese', 'eses', 'ese', '\u00e9semos', 'eseis', 'esen'] : ['iese', 'ieses', 'iese', 'i\u00e9semos', 'ieseis', 'iesen']).map(function (s) { return sp + s; });
      out.subjImperfecto = { ra: srA, se: srS };
    }
    var pir = PART_IRREG[verb];
    if (pir) out.participio = pir;
    if (gch && gch.siE) {
      out.gerundio = stem + 'yendo';
      out.indefinido = [stem + '\u00ed', stem + '\u00edste', stem + 'y\u00f3', stem + '\u00edmos', stem + '\u00edsteis', stem + 'yeron'];
      out.subjImperfecto = { ra: [stem + 'yera', stem + 'yeras', stem + 'yera', stem + 'y\u00e9ramos', stem + 'yerais', stem + 'yeran'], se: [stem + 'yese', stem + 'yeses', stem + 'yese', stem + 'y\u00e9semos', stem + 'yeseis', stem + 'yesen'] };
    }
    // B4 (v1.4): -ar indefinido 1sg 拼写适配 (busqué/llegué/empecé/apacigüé)
    if (end === 'ar') {
      if (/c$/.test(stem)) out.indefinido[0] = stem.slice(0, -1) + 'qu\u00e9';
      else if (/g$/.test(stem)) out.indefinido[0] = stem.slice(0, -1) + 'gu\u00e9';
      else if (/z$/.test(stem)) out.indefinido[0] = stem.slice(0, -1) + 'c\u00e9';
      else if (/gu$/.test(stem)) out.indefinido[0] = stem.slice(0, -2) + 'g\u00fc\u00e9';
    }
    // P7: 规则动词否定命令式补 no 前缀 (覆盖块路径已自带 no; IRREGULAR 内置表不受此路径影响)
    if (out.imperativoNeg && String(out.imperativoNeg[0]).indexOf('no ') !== 0) {
      out.imperativoNeg = out.imperativoNeg.map(function (x) { return 'no ' + x; });
    }
    return out;
  }

  // 复合时态拼接: perfecto/pluscuamperfecto/subjPluscuamperfecto
  function buildCompound(forms) {
    var part = forms.participio;
    forms.perfecto = HABER.presente.map(function (h) { return h + ' ' + part; });
    forms.pluscuamperfecto = HABER.imperfecto.map(function (h) { return h + ' ' + part; });
    forms.subjPluscuamperfecto = {
      ra: HABER.subjImperfectoRa.map(function (h) { return h + ' ' + part; }),
      se: HABER.subjImperfectoSe.map(function (h) { return h + ' ' + part; })
    };
    return forms;
  }

  // ---------- 对外主接口 ----------
  // 返回 { verb, original, pronominal, forms, irregular, source }
  // forms: { presente:[6], ..., gerundio:'', participio:'' }
  function conj(verb) {
    if (typeof verb !== 'string') throw new TypeError('Expected an infinitive');
    verb = verb.normalize('NFC');
    if (!/^\p{L}+$/u.test(verb)) return null;
    var original = verb;
    var pronominal = false;
    // 代词式检测: dormirse/vestirse/levantarse
    var core = stripPronoun(verb);
    if (core !== verb) pronominal = true;
    var forms;
    var tipsArr = null;
    if (isIrregular(core)) {
      forms = JSON.parse(JSON.stringify(IRREGULAR[core]));
      tipsArr = forms.tips || null;
      delete forms.tips; // tips 单独返回，不进 forms
      forms = buildCompound(forms);
    } else {
      forms = conjRegular(core);
      if (!forms) return null;
      forms = buildCompound(forms);
    }
    return { verb: original, core: core, pronominal: pronominal, forms: forms, irregular: isIrregular(core), irregularType: irregularTypeOf(core), source: isIrregular(core) ? 'irregular-builtin' : 'engine-regular', tips: tipsArr };
  }

  // 组装完整展示结构: [{t:{k,zh,n,dual}, cells:[...]}]
  function tableOf(result) {
    var rows = [];
    TENSES.forEach(function (t) {
      var cells;
      if (t.k === 'gerundio') cells = [result.forms.gerundio];
      else if (t.k === 'participio') cells = [result.forms.participio];
      else if (t.dual) {
        cells = result.forms[t.k].ra; // 默认显示 -ra 行, 渲染层可切 -se
        rows.push({ t: { ...t }, ra: result.forms[t.k].ra, se: result.forms[t.k].se });
        return;
      } else cells = result.forms[t.k];
      rows.push({ t: { ...t }, cells: cells });
    });
    return rows;
  }

  return {
    TENSES: structuredClone(TENSES), PERSONS: [...PERSONS], PERSONS_IMP: [...PERSONS_IMP],
    conj, tableOf, isIrregular, irregularList: Object.keys(IRREGULAR),
  };
}

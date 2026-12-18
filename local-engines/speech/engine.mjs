import { requireId } from '../grading.mjs';
import { align, words } from './alignment.mjs';
import { finite, readSpeechPack } from './policy.mjs';
import { blend, dimension, disfluency, pauses, speechRate, wordTimes } from './metrics.mjs';

const noAccent = word => word.normalize('NFD').replace(/\u0301/gu, '').normalize('NFC');

function boundedWords(text, limits) {
  if (typeof text !== 'string' || text.length > limits.maxChars) throw new TypeError('Invalid speech text');
  const tokens = words(text);
  if (tokens.length > limits.maxWords) throw new RangeError('Speech text exceeds the word limit');
  return tokens;
}

function verbIndex(annotations, target, conjugation) {
  if (!Array.isArray(annotations)) throw new TypeError('Expected verb annotations');
  const result = new Map();
  for (const { wordIndex, verb, tense, variant, personIndex } of annotations) {
    requireId(verb, 'Verb lemma');
    if (!conjugation || !Number.isSafeInteger(personIndex) || personIndex < 0 ||
        !target[wordIndex] || result.has(wordIndex)) throw new TypeError('Invalid verb annotation');
    const forms = conjugation.conj(verb)?.forms;
    const entries = Object.entries(forms ?? {}).flatMap(([key, value]) => {
      const make = (series, form) => (Array.isArray(series) ? series : [series])
        .map((text, index) => ({ tense: key, variant: form, personIndex: index, words: words(text) }));
      return typeof value === 'object' && !Array.isArray(value)
        ? [...make(value.ra, 'ra'), ...make(value.se, 'se')] : make(value);
    });
    const single = entries.filter(entry => entry.words.length === 1);
    const intended = single.find(entry => entry.tense === tense && entry.variant === variant &&
      entry.personIndex === personIndex);
    if (!Number.isSafeInteger(wordIndex) || !intended ||
        intended.words[0].key !== target[wordIndex].key) throw new RangeError('Verb slot does not match reference');
    result.set(wordIndex, { verb, tense, variant, personIndex, candidates: single });
  }
  return result;
}

function compileTask(task, limits, conjugation) {
  const { id, segments, verbs = [], siteTarget } = task;
  requireId(id, 'Speech task id');
  if (!Array.isArray(segments) || !segments.length) throw new TypeError('Missing reference segments');
  if (new Set(segments.map(segment => segment.id)).size !== segments.length) {
    throw new TypeError('Duplicate reference segment');
  }
  let text = '';
  const target = [];
  const punctuationAfter = new Set();
  const groups = [];
  for (const { id: segmentId, text: segment } of segments) {
    requireId(segmentId, 'Reference segment id');
    const tokens = boundedWords(segment, limits);
    if (!tokens.length) throw new TypeError('Reference segment has no words');
    const offset = text.length;
    const first = target.length;
    tokens.forEach((token, index) => {
      const position = target.length;
      const gap = segment.slice(token.end, tokens[index + 1]?.start);
      if (/[.!?;:,]/u.test(gap) || index === tokens.length - 1) punctuationAfter.add(position);
      target.push({ ...token, index: position, segmentId,
        start: offset + token.start, end: offset + token.end });
    });
    groups.push({ id: segmentId, start: first, end: target.length });
    text += segment + ' ';
    if (target.length > limits.maxWords || text.length - 1 > limits.maxChars) {
      throw new RangeError('Reference exceeds speech limits');
    }
  }
  if (siteTarget !== undefined) {
    const siteTokens = boundedWords(siteTarget, limits);
    if (siteTokens.length !== target.length || siteTokens.some((word, i) => word.key !== target[i].key)) {
      throw new TypeError('Site target does not match reference segments');
    }
  }
  return { id, siteTarget, target, punctuationAfter, groups, verbs: verbIndex(verbs, target, conjugation) };
}

function verbError(edit, annotation) {
  if (!annotation) return null;
  const { candidates, ...expected } = annotation;
  const alternatives = candidates.filter(entry => entry.words[0].key === edit.spoken?.key)
    .map(({ words: _, ...entry }) => entry);
  const onlyPerson = alternatives.length > 0 && alternatives.every(entry =>
    entry.tense === expected.tense && entry.variant === expected.variant);
  return { expected, alternatives, category: !edit.spoken ? 'verb-omission' :
    onlyPerson ? 'person-mismatch' : alternatives.length ? 'other-form-of-lemma' : 'unrecognized-form' };
}

export function createSpeechEngine(pack, { conjugation } = {}) {
  const { version, policy, tasks } = readSpeechPack(pack);
  const byId = new Map();
  for (const task of tasks) {
    const entry = compileTask(task, policy.limits, conjugation);
    if (byId.has(entry.id)) throw new TypeError('Duplicate speech task');
    byId.set(entry.id, entry);
  }

  function score(id, transcript) {
    const task = byId.get(id);
    if (!task) throw new RangeError('Unknown speech task');
    const spoken = boundedWords(transcript?.text, policy.limits);
    const duration = transcript.duration?.source === 'decoded-audio' &&
      finite(transcript.duration.ms, 1) ? transcript.duration : null;
    const confidence = finite(transcript.confidence, 0, 1) ? transcript.confidence : null;
    const timings = wordTimes({ ...transcript, duration }, spoken);
    const edits = align(task.target, spoken);
    const defects = edits.filter(edit => edit.kind !== 'match').map(edit => ({
      ...edit,
      ...(edit.kind === 'substitution' && noAccent(edit.target.key) === noAccent(edit.spoken.key)
        ? { spelling: 'written-acute-accent-difference' } : {}),
      verb: verbError(edit, task.verbs.get(edit.target?.index)),
    }));
    const matched = new Set(edits.filter(edit => edit.kind === 'match').map(edit => edit.target.index));
    const coverage = task.groups.map(group => ({
      segmentId: group.id, total: group.end - group.start,
      covered: task.target.slice(group.start, group.end).filter(word => matched.has(word.index)).length,
    }));
    const rate = speechRate(spoken, { duration }, policy.rate);
    const pause = pauses(timings, spoken, edits, task.punctuationAfter, policy.pauses);
    const repeat = disfluency(spoken, edits, policy.disfluency);
    const timingEvidence = rate.score !== null || pause.score !== null;
    const profile = rate.score !== null ? (pause.score !== null ? 'duration+gaps' : 'duration') :
      pause.score !== null ? 'gaps' : 'text';
    const dimensions = {
      accuracy: dimension(spoken.length ? 100 * matched.size / spoken.length : null,
        'reference-alignment', { matched: matched.size, observed: spoken.length }),
      completeness: dimension(spoken.length ? 100 * matched.size / task.target.length : null,
        'reference-coverage', { coverage, targetWords: task.target.length }),
      fluency: dimension(timingEvidence ? blend({
        speechRate: rate, pauses: pause, disfluency: repeat,
      }, policy.fluencyWeights) : null, timingEvidence ? 'timing-and-text-proxies' : 'insufficient-timing'),
      stress: dimension(null, 'no-syllable-level-acoustic-evidence'),
      speechRate: rate,
      pauses: pause,
    };
    const total = blend(dimensions, policy.weights);
    return { taskId: id, version, profile, total: total === null ? null : Math.round(total),
      dimensions, feedback: { defects, disfluency: repeat.events }, confidence };
  }

  function reviewDecision(result) {
    if (result.total === null) return { eligible: false, reason: 'no-score' };
    if (policy.review.minConfidence > 0 &&
        (result.confidence === null || result.confidence < policy.review.minConfidence)) {
      return { eligible: false, reason: 'confidence' };
    }
    const threshold = policy.review.pass[result.profile];
    if (threshold === undefined) return { eligible: false, reason: 'evidence-profile' };
    return { eligible: true, correct: result.total >= threshold, threshold };
  }

  return {
    version, score, reviewDecision,
    hasTask: id => byId.has(id),
    matchesSite(id, reference) {
      const task = byId.get(id);
      return Boolean(task && task.siteTarget !== undefined && task.siteTarget === reference);
    },
  };
}

// Optional presentation-layer operation. The adapter receives a copy of the local feedback only.
export async function polishSpeechFeedback(result, polish, signal) {
  if (!polish) return null;
  try {
    const wording = await polish(structuredClone(result.feedback), signal);
    return typeof wording === 'string' && wording.trim() ? wording : null;
  } catch {
    return null;
  }
}

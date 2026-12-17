import { requireId } from '../grading.mjs';
import { words } from './alignment.mjs';

export function finite(value, min, max = Infinity) {
  return Number.isFinite(value) && value >= min && value <= max;
}

export const profiles = ['text', 'duration', 'gaps', 'duration+gaps'];

function weightMap(input, names) {
  if (!input || Object.keys(input).length !== names.length ||
      !names.every(name => Object.hasOwn(input, name) && finite(input[name], 0, 1)) ||
      Math.abs(names.reduce((total, key) => total + input[key], 0) - 1) > 1e-9) {
    throw new TypeError('Expected nonnegative weights summing to 1');
  }
}

export function readSpeechPack(pack) {
  if (pack?.schema !== 1) throw new RangeError('Unsupported speech pack schema');
  requireId(pack.version, 'Speech pack version');
  const { policy, tasks } = structuredClone(pack);
  if (!policy || !Array.isArray(tasks)) throw new TypeError('Missing speech policy or tasks');
  weightMap(policy.weights, ['accuracy', 'completeness', 'fluency']);
  weightMap(policy.fluencyWeights, ['speechRate', 'pauses', 'disfluency']);
  if (policy.weights.accuracy + policy.weights.completeness <= 0) {
    throw new TypeError('Text evidence must contribute to score');
  }
  const { rate, pauses, disfluency, review, limits } = policy;
  if (!rate || !Array.isArray(rate.wpm) || rate.wpm.length !== 4 ||
      rate.wpm.some((value, index) => !finite(value, 0) || (index && value <= rate.wpm[index - 1])) ||
      !finite(rate.minDurationMs, 1) || !Number.isSafeInteger(rate.minWords) || rate.minWords < 1) {
    throw new TypeError('Invalid speech rate policy');
  }
  if (!pauses || !finite(pauses.minGapMs, 1) || !finite(pauses.boundaryGapMs, pauses.minGapMs) ||
      !finite(pauses.excessMsPerWordAtZero, 1)) throw new TypeError('Invalid pause policy');

  if (!limits || !Number.isSafeInteger(limits.maxWords) || !finite(limits.maxWords, 1, 600) ||
      !Number.isSafeInteger(limits.maxChars) || !finite(limits.maxChars, limits.maxWords, 48000) ||
      !disfluency || !Number.isSafeInteger(disfluency.maxRepeatWords) ||
      !finite(disfluency.maxRepeatWords, 1, limits.maxWords) ||
      !finite(disfluency.eventsPerWordAtZero, Number.MIN_VALUE) ||
      !Array.isArray(disfluency.repairMarkers)) throw new TypeError('Invalid speech bounds');
  disfluency.repairMarkers = disfluency.repairMarkers.map(text => {
    const marker = words(text).map(word => word.key);
    if (!marker.length || marker.length > limits.maxWords) throw new TypeError('Invalid repair marker');
    return marker;
  }).sort((a, b) => b.length - a.length);

  if (!review || !finite(review.minConfidence, 0, 1) ||
      !review.pass || typeof review.pass !== 'object' || Array.isArray(review.pass) ||
      Object.keys(review.pass).some(key =>
        !profiles.includes(key) || !finite(review.pass[key], 0, 100))) {
    throw new TypeError('Invalid speech SRS policy');
  }
  return { version: pack.version, policy, tasks };
}

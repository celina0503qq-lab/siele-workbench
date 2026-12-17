import { finite } from './policy.mjs';
import { words } from './alignment.mjs';

export const dimension = (score, basis, detail = {}) => ({
  score: score === null ? null : Math.round(Math.max(0, Math.min(100, score))), basis, ...detail,
});

export function blend(dimensions, weights) {
  let total = 0;
  let used = 0;
  for (const [key, weight] of Object.entries(weights)) {
    if (dimensions[key]?.score == null) continue;
    total += dimensions[key].score * weight;
    used += weight;
  }
  return used ? total / used : null;
}

export function speechRate(spoken, evidence, policy) {
  if (!evidence.duration || spoken.length < policy.minWords ||
      evidence.duration.ms < policy.minDurationMs) return dimension(null, 'insufficient-duration-or-words');
  const wpm = spoken.length * 60000 / evidence.duration.ms;
  const [floor, lower, upper, ceiling] = policy.wpm;
  const fraction = wpm < lower ? (wpm - floor) / (lower - floor) :
    wpm > upper ? (ceiling - wpm) / (ceiling - upper) : 1;
  return dimension(100 * fraction, evidence.duration.source, {
    wpm: Math.round(wpm), durationMs: evidence.duration.ms,
    band: wpm < lower ? 'slow' : wpm > upper ? 'fast' : 'target',
  });
}

export function wordTimes(evidence, spoken) {
  if (evidence.timingSource !== 'asr-word' || !Array.isArray(evidence.wordTimes) ||
      evidence.wordTimes.length !== spoken.length || spoken.length < 2) return null;
  const limit = evidence.duration?.ms ?? Infinity;
  let previous = 0;
  const timings = [];
  for (let i = 0; i < spoken.length; i++) {
    const entry = evidence.wordTimes[i];
    if (typeof entry?.text !== 'string' ||
        !finite(entry.startMs, previous, limit) || !finite(entry.endMs, entry.startMs, limit) ||
        entry.endMs === entry.startMs) return null;
    const tokens = words(entry.text);
    if (tokens.length !== 1 || tokens[0].key !== spoken[i].key) return null;
    timings.push({ startMs: entry.startMs, endMs: entry.endMs });
    previous = entry.endMs;
  }
  return timings;
}

export function pauses(timings, spoken, edits, punctuationAfter, policy) {
  if (!timings) return dimension(null, 'no-verified-word-timing');
  const targets = new Map(edits.filter(edit => edit.kind === 'match')
    .map(edit => [edit.spoken.index, edit.target.index]));
  const events = [];
  for (let i = 1; i < timings.length; i++) {
    const left = targets.get(i - 1);
    const boundary = left !== undefined && targets.get(i) === left + 1 && punctuationAfter.has(left);
    const startMs = timings[i - 1].endMs;
    const endMs = timings[i].startMs;
    const ms = endMs - startMs;
    const allowance = boundary ? policy.boundaryGapMs : policy.minGapMs;
    if (ms >= policy.minGapMs) {
      events.push({ after: spoken[i - 1], before: spoken[i], startMs, endMs, ms,
        boundary, excessMs: Math.max(0, ms - allowance) });
    }
  }
  const sum = field => events.reduce((total, event) => total + event[field], 0);
  const excessMs = sum('excessMs');
  return dimension(100 * (1 - excessMs / (spoken.length * policy.excessMsPerWordAtZero)),
    'inter-word-asr-gaps', { events, count: events.length, totalMs: sum('ms'), excessMs });
}

export function disfluency(spoken, edits, policy) {
  const extra = new Set(edits.filter(edit => edit.kind === 'insertion').map(edit => edit.spoken.index));
  const keys = spoken.map(word => word.key);
  const events = [];
  const matches = (start, pattern) => pattern.every((key, offset) => keys[start + offset] === key);
  const containsExtra = (start, size) => spoken.slice(start, start + size).some(word => extra.has(word.index));
  let index = 0;
  while (index < spoken.length) {
    const repair = policy.repairMarkers.find(marker =>
      matches(index, marker) && containsExtra(index, marker.length));
    if (repair) {
      events.push({ kind: 'repair-marker', words: spoken.slice(index, index + repair.length) });
      index += repair.length;
      continue;
    }
    let size = Math.min(policy.maxRepeatWords, Math.floor((spoken.length - index) / 2));
    while (size && (!matches(index + size, keys.slice(index, index + size)) ||
        !containsExtra(index, size * 2))) size--;
    if (size) {
      events.push({ kind: 'repeated-phrase', words: spoken.slice(index, index + size * 2) });
      index += size * 2;
    } else index++;
  }
  return dimension(spoken.length ? 100 * (1 - events.length /
    (spoken.length * policy.eventsPerWordAtZero)) : null, 'text-proxy', { events });
}

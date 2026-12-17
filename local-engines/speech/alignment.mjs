export function words(text) {
  if (typeof text !== 'string') throw new TypeError('Expected transcript text');
  return Array.from(text.matchAll(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu), (match, index) => ({
    index, text: match[0], key: match[0].normalize('NFC').toLocaleLowerCase('es'),
    start: match.index, end: match.index + match[0].length,
  }));
}

export function align(target, spoken) {
  const width = spoken.length + 1;
  const costs = new Uint32Array((target.length + 1) * width);
  for (let j = 0; j < width; j++) costs[j] = j;
  for (let i = 1; i <= target.length; i++) {
    costs[i * width] = i;
    for (let j = 1; j < width; j++) {
      const position = i * width + j;
      costs[position] = Math.min(costs[position - width] + 1, costs[position - 1] + 1,
        costs[position - width - 1] + Number(target[i - 1].key !== spoken[j - 1].key));
    }
  }

  const edits = [];
  let i = target.length;
  let j = spoken.length;
  while (i || j) {
    const cost = costs[i * width + j];
    const equal = i > 0 && j > 0 && target[i - 1].key === spoken[j - 1].key;
    if (equal || (i && j && cost === costs[(i - 1) * width + j - 1] + 1)) {
      edits.push({ kind: equal ? 'match' : 'substitution', target: target[--i], spoken: spoken[--j] });
    } else if (i && cost === costs[(i - 1) * width + j] + 1) {
      edits.push({ kind: 'omission', target: target[--i] });
    } else {
      edits.push({ kind: 'insertion', spoken: spoken[--j], beforeTarget: i });
    }
  }
  return edits.reverse();
}

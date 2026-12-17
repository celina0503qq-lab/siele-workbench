import { createOralGrade } from '../grading.mjs';

export function shadowAdapter(engine) {
  return {
    matchesSite: engine.matchesSite,
    gradeSite(id, reference, transcript) {
      return engine.matchesSite(id, reference)
        ? createOralGrade(id, 100, engine.score(id, transcript)) : null;
    },
    renderShadowTranscript,
  };
}

function renderShadowTranscript(elements, record, text) {
  const { result, circle, recognized, feedback } = elements;
  const { total, dimensions, feedback: details, profile, version } = record.oral;
  const labels = {
    accuracy: '转录准确', completeness: '内容完整', fluency: '流利',
    stress: '重音', speechRate: '语速', pauses: '停顿',
  };
  const node = (tag, value) => {
    const item = feedback.ownerDocument.createElement(tag);
    item.textContent = value;
    return item;
  };
  const dims = feedback.ownerDocument.createElement('ul');
  for (const [key, label] of Object.entries(labels)) {
    const score = dimensions[key].score;
    dims.append(node('li', label + '：' + (score === null ? '不可判' : score + ' / 100')));
  }
  if (dimensions.speechRate.wpm !== undefined) {
    dims.append(node('li', '语速：' + dimensions.speechRate.wpm + ' 词/分钟'));
  }
  const locations = feedback.ownerDocument.createElement('ul');
  for (const edit of details.defects) {
    const location = edit.target ? '第 ' + (edit.target.index + 1) + ' 个目标词' :
      '第 ' + (edit.spoken.index + 1) + ' 个转录词';
    const text = edit.kind === 'omission' ? '缺 ' + edit.target.text :
      edit.kind === 'insertion' ? '多出 ' + edit.spoken.text : edit.target.text + ' → ' + edit.spoken.text;
    locations.append(node('li', location + ' · ' + text));
  }
  for (const event of details.disfluency) {
    locations.append(node('li', '检测到' + (event.kind === 'repair-marker' ? '修正提示词' : '重复片段') +
      ' · ' + event.words.map(word => word.text).join(' ')));
  }
  for (const event of dimensions.pauses.events ?? []) {
    locations.append(node('li', event.after.text + ' → ' + event.before.text + ' · ' +
      event.ms + ' ms 词间隔'));
  }
  circle.textContent = total === null ? '—' : total + '%';
  circle.className = 'sc';
  recognized.textContent = text;
  feedback.replaceChildren(node('b', '本地转录评分'), dims,
    node('p', '评分证据 ' + profile + ' · ' + version), locations);
  const actions = feedback.ownerDocument.createElement('div');
  for (const [label, action] of [['下一句', elements.next], ['重新录音', elements.retry]]) {
    const button = node('button', label);
    button.className = 'btn sm';
    button.addEventListener('click', action);
    actions.append(button);
  }
  feedback.append(actions);
  result.classList.add('show');
}

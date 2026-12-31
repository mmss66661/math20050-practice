'use strict';

const main = document.querySelector('#main-content');
const storageKey = 'digital-electronics-review:v1';
const lessonsById = Object.fromEntries(lessons.map(lesson => [lesson.id, lesson]));
const exercisesById = Object.fromEntries(exercises.map(exercise => [exercise.id, exercise]));
const letters = 'ABCD';
const progress = loadProgress();
let route = { page: 'home', chapter: '' };
let pulse = 0;

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return { reviewed: stored?.reviewed ?? {}, answers: stored?.answers ?? {} };
  } catch {
    return { reviewed: {}, answers: {} };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // The current session remains usable when the browser blocks local storage.
  }
}

function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
}

function link(label, href, kind = 'secondary') {
  return '<a class="button button-' + kind + '" href="' + href + '">' + escapeHtml(label) + '</a>';
}

function selectedExercises(chapter = '') {
  return chapter ? exercises.filter(exercise => exercise.chapter === chapter) : exercises;
}

function completed(exercise) {
  return ['solved', 'worked'].includes(progress.answers[exercise.id]?.status);
}

function exerciseProgress(chapter) {
  const rows = selectedExercises(chapter);
  return '已完成 ' + rows.filter(completed).length + ' / ' + rows.length + ' 道例题';
}

function sectionList(page, selected) {
  const names = { chapter: '复习章节', practice: '按章节练习', formulas: '按章节查公式' };
  const anchor = (id, title, note) =>
    '<li><a href="#' + page + (id ? '/' + id : '') + '"' +
    (id === selected ? ' aria-current="page"' : '') + '><span>' +
    escapeHtml(title) + '</span><span>' + escapeHtml(note) + '</span></a></li>';
  const overall = page === 'chapter' ? '' : anchor('', '全部章节', '');
  return '<aside class="chapter-nav" aria-label="' + names[page] + '"><h2>' + names[page] + '</h2><ul>' +
    overall + lessons.map(row => {
      const note = page === 'chapter' ? (progress.reviewed[row.id] ? '已复习' : '') :
        page === 'practice' ? selectedExercises(row.id).length + ' 题' : '';
      return anchor(row.id, row.title, note);
    }).join('') + '</ul></aside>';
}

function sourceRow(lesson) {
  return '<div class="source-row">' + lesson.sources.map(source =>
    '<span class="tag">' + escapeHtml(source) + '</span>').join('') + '</div>';
}

function renderHome() {
  pulse = 0;
  const reviewed = lessons.filter(lesson => progress.reviewed[lesson.id]).length;
  const cards = lessons.map(lesson => '<a class="lesson-card" href="#chapter/' + lesson.id +
    '"><h3>' + escapeHtml(lesson.title) + '</h3><p>' + escapeHtml(lesson.summary) +
    '</p><div class="lesson-meta"><span>' + escapeHtml(lesson.sources[0]) + '</span><span>' +
    (progress.reviewed[lesson.id] ? '已复习' : selectedExercises(lesson.id).length + ' 道例题') + '</span></div></a>').join('');
  main.innerHTML = '<section class="hero"><div><h1>数字电子技术<span>期末复习</span></h1>' +
    '<p>按串讲重点复习，用第六版教材核对公式和电路，再用原创例题练解法。</p>' +
    '<div class="button-row">' + link('开始章节复习', '#chapter/' + lessons[0].id, 'primary') +
    link('练原创例题', '#practice') + '</div>' +
    '<div class="scope-note">' + lessons.length + ' 个专题 · ' + exercises.length + ' 道原创例题</div></div>' +
    '<section class="wave-panel" aria-label="T′ 触发器分频演示"><div class="wave-title">' +
    '<strong>T′ 触发器分频</strong><span>Q 初态为 0</span></div>' +
    '<canvas id="pulse-wave" role="img" aria-label="时钟 CP 的每个上升沿使 Q 翻转，Q 的频率为时钟的一半。"></canvas>' +
    '<div class="wave-controls"><span id="pulse-state" aria-live="polite">第 0 拍 · Q = 0</span>' +
    '<button type="button" class="button button-quiet" data-action="pulse" id="pulse-button">下一拍</button></div></section></section>' +
    '<section aria-labelledby="lessons-title"><div class="section-heading"><h2 id="lessons-title">复习专题</h2>' +
    '<p>已复习 ' + reviewed + ' / ' + lessons.length + ' 章</p></div><div class="overview-grid">' + cards +
    '</div></section>';
  drawPulse();
}

function drawPulse() {
  const canvas = document.querySelector('#pulse-wave');
  if (!canvas) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(dpr, dpr);
  const x0 = 33;
  const x1 = width - 10;
  const span = (x1 - x0) / 4;
  const clock = [[x0, 0]];
  const output = [[x0, 0]];
  for (let i = 0; i < 4; i++) {
    const edge = x0 + span * (i + .23);
    const fall = x0 + span * (i + .67);
    ctx.strokeStyle = i === pulse - 1 ? '#769a57' : '#315063';
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.moveTo(edge, 11);
    ctx.lineTo(edge, 137);
    ctx.stroke();
    clock.push([edge, 0], [edge, 1], [fall, 1], [fall, 0]);
    output.push([edge, i % 2], [edge, (i + 1) % 2]);
  }
  clock.push([x1, 0]);
  output.push([x1, 0]);
  ctx.setLineDash([]);
  ctx.fillStyle = '#c3d7e4';
  ctx.font = '12px Consolas, monospace';
  ctx.fillText('CP', 3, 47);
  ctx.fillText('Q', 8, 104);

  const raised = pulse === 4 ? x1 : x0 + span * (pulse - .25);
  for (const [points, offset, color] of [[clock, 54, '#85c3e3'], [output, 113, '#d2efa0']]) {
    ctx.globalAlpha = .34;
    trace(points, offset, color);
    ctx.globalAlpha = 1;
    if (pulse) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0 - 2, 0, raised - x0 + 4, height);
      ctx.clip();
      trace(points, offset, color);
      ctx.restore();
    }
  }

  function trace(points, offset, color) {
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0][0], offset);
    for (const [x, value] of points.slice(1)) ctx.lineTo(x, offset - value * 25);
    ctx.stroke();
  }
}

function renderTable(table) {
  const header = '<thead><tr>' + table.columns.map(col => '<th scope="col">' + escapeHtml(col) + '</th>').join('') + '</tr></thead>';
  const rows = table.rows.map(([label, ...cells]) =>
    '<tr><th scope="row">' + escapeHtml(label) + '</th>' +
    cells.map(cell => '<td>' + escapeHtml(cell) + '</td>').join('') + '</tr>').join('');
  return '<section class="block"><h2>' + escapeHtml(table.title) +
    '</h2><div class="table-wrap"><table>' + header + '<tbody>' + rows + '</tbody></table></div></section>';
}

function renderFormulaCards(lesson) {
  return '<div class="formula-grid">' + lesson.formulas.map(([name, expression, note]) =>
    '<article class="formula"><h3>' + escapeHtml(name) + '</h3><code>' + escapeHtml(expression) +
    '</code><p>' + escapeHtml(note) + '</p></article>').join('') + '</div>';
}

function renderChapter(lesson) {
  const concepts = lesson.concepts.map(([name, content]) =>
    '<div><dt>' + escapeHtml(name) + '</dt><dd>' + escapeHtml(content) + '</dd></div>').join('');
  const methods = lesson.method.map(step => '<li>' + escapeHtml(step) + '</li>').join('');
  const pitfalls = lesson.pitfalls.map(note => '<li>' + escapeHtml(note) + '</li>').join('');
  const reviewed = Boolean(progress.reviewed[lesson.id]);
  main.innerHTML = '<a class="crumb" href="#home">← 全部专题</a><div class="study-layout">' +
    sectionList('chapter', lesson.id) + '<div class="study-main"><header class="page-heading"><h1>' +
    escapeHtml(lesson.title) + '</h1><p>' + escapeHtml(lesson.summary) + '</p>' + sourceRow(lesson) + '</header>' +
    '<section class="block"><h2>核心考点</h2><dl class="concept-list">' + concepts + '</dl></section>' +
    renderTable(lesson.table) + '<section class="block"><h2>解题顺序</h2><ol class="method">' + methods + '</ol></section>' +
    '<section class="block"><h2>常用公式</h2>' + renderFormulaCards(lesson) + '</section>' +
    '<section class="block pitfall-block"><h2>易错点</h2><ul class="pitfalls">' + pitfalls + '</ul></section>' +
    '<div class="button-row study-actions"><button class="button button-secondary" type="button" data-action="review" aria-pressed="' +
    reviewed + '">' + (reviewed ? '已复习' : '标记已复习') + '</button>' +
    link('练本章 ' + selectedExercises(lesson.id).length + ' 题', '#practice/' + lesson.id, 'primary') + '</div></div></div>';
}

function resultBadge(status) {
  if (status === 'solved' || status === 'worked') return '<span class="tag tag-green" data-result>已完成</span>';
  if (status === 'retry') return '<span class="tag tag-bad" data-result>待巩固</span>';
  return '<span class="tag" data-result hidden></span>';
}

function renderExercise(exercise) {
  const saved = progress.answers[exercise.id];
  const type = exercise.choices ? '单选' : exercise.numeric ? '计算填空' : '解答题';
  let entry = '';
  if (exercise.choices) {
    const choices = exercise.choices.map((choice, i) => '<label class="choice"><input type="radio" name="answer" value="' + i +
      '"' + (saved?.value === String(i) ? ' checked' : '') + '><span class="choice-letter">' + letters[i] +
      '</span><span>' + escapeHtml(choice) + '</span></label>').join('');
    entry = '<fieldset><legend class="sr-only">选择一个正确答案</legend><div class="choices">' + choices + '</div></fieldset>';
  } else if (exercise.numeric) {
    entry = '<label class="number-answer">只填数值（' + escapeHtml(exercise.numeric.unit) +
      '）<input name="answer" inputmode="decimal" autocomplete="off" value="' + escapeHtml(saved?.value) + '"></label>';
  }
  const form = entry ? '<form data-exercise="' + exercise.id + '">' + entry +
    '<button type="submit" class="button button-secondary">核对答案</button><p class="feedback" role="status"></p></form>' : '';
  const steps = exercise.steps.map(step => '<li>' + escapeHtml(step) + '</li>').join('');
  const doneButton = entry ? '' : '<button type="button" class="button button-quiet" data-action="worked">' +
    (saved?.status === 'worked' ? '取消已练标记' : '标记已练') + '</button>';
  return '<article class="exercise" data-question="' + exercise.id + '" id="q-' + exercise.id +
    '"><div class="exercise-meta"><span class="tag">' + escapeHtml(lessonsById[exercise.chapter].title) +
    '</span><span class="tag tag-amber">' + escapeHtml(exercise.level) + '</span><span class="tag">' +
    type + '</span>' + resultBadge(saved?.status) + '</div><h2>' + escapeHtml(exercise.title) +
    '</h2><p class="exercise-stem">' + escapeHtml(exercise.prompt) + '</p>' + form +
    '<details class="solution"><summary>查看答案与步骤</summary><div class="solution-body"><p>' +
    escapeHtml(exercise.result) + '</p><ol>' + steps + '</ol></div></details>' + doneButton + '</article>';
}

function renderPractice(chapter) {
  const lesson = lessonsById[chapter];
  main.innerHTML = '<header class="page-heading"><h1>原创例题</h1><p>' +
    (lesson ? escapeHtml(lesson.title) + ' · ' : '') +
    '选择题和计算题可在线核对，解答题附逐步解析。</p></header><div class="study-layout">' +
    sectionList('practice', chapter) + '<div class="study-main"><p class="practice-progress" data-practice-progress>' +
    exerciseProgress(chapter) + '</p><div class="exercise-list">' +
    selectedExercises(chapter).map(renderExercise).join('') + '</div></div></div>';
}

function renderFormulas(chapter) {
  const rows = chapter ? [lessonsById[chapter]] : lessons;
  const blocks = rows.map(lesson => '<section class="block"><div class="section-heading formula-heading"><h2>' +
    escapeHtml(lesson.title) + '</h2><a class="crumb" href="#chapter/' + lesson.id +
    '">查看考点 →</a></div>' + renderFormulaCards(lesson) + '</section>').join('');
  main.innerHTML = '<header class="page-heading"><h1>公式速查</h1><p>按章节查看公式、题设条件和取值口径。</p></header>' +
    '<div class="study-layout">' + sectionList('formulas', chapter) + '<div class="study-main">' + blocks + '</div></div>';
}

function render() {
  const [page = '', chapter = ''] = location.hash.slice(1).split('/');
  const knownChapter = Object.hasOwn(lessonsById, chapter) ? chapter : '';
  route = { page, chapter: knownChapter };
  if (page === 'chapter' && knownChapter) renderChapter(lessonsById[knownChapter]);
  else if (page === 'practice') renderPractice(knownChapter);
  else if (page === 'formulas') renderFormulas(knownChapter);
  else {
    route = { page: 'home', chapter: '' };
    renderHome();
  }
  const nav = route.page === 'chapter' ? 'home' : route.page;
  document.querySelectorAll('nav [data-nav]').forEach(anchor => {
    if (anchor.dataset.nav === nav) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  main.focus({ preventScroll: true });
}

function updateExerciseResult(card, status) {
  const badge = card.querySelector('[data-result]');
  if (!status) {
    badge.hidden = true;
  } else {
    badge.hidden = false;
    badge.className = status === 'retry' ? 'tag tag-bad' : 'tag tag-green';
    badge.textContent = status === 'retry' ? '待巩固' : '已完成';
  }
  const indicator = main.querySelector('[data-practice-progress]');
  if (indicator) indicator.textContent = exerciseProgress(route.chapter);
}

main.addEventListener('submit', event => {
  const form = event.target.closest('form[data-exercise]');
  if (!form) return;
  event.preventDefault();
  const exercise = exercisesById[form.dataset.exercise];
  const feedback = form.querySelector('.feedback');
  const value = String(new FormData(form).get('answer') ?? '').trim().normalize('NFKC').replace('−', '-');
  const numberFormat = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  if (!value || (exercise.numeric && !numberFormat.test(value))) {
    feedback.classList.add('bad');
    feedback.textContent = exercise.numeric ? '请填写一个数值。' : '请先选择一项。';
    return;
  }
  const answer = Number(value);
  const correct = exercise.numeric
    ? Math.abs(answer - exercise.numeric.answer) <= (exercise.numeric.tolerance ?? 0)
    : answer === exercise.correct;
  const status = correct ? 'solved' : 'retry';
  progress.answers[exercise.id] = { value, status };
  saveProgress();
  feedback.classList.toggle('bad', !correct);
  feedback.textContent = correct ? '答对了。可以展开解法核对步骤。' : '这次答案有误。可以再算一遍，或查看步骤。';
  updateExerciseResult(form.closest('[data-question]'), status);
});

main.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  switch (button.dataset.action) {
    case 'pulse':
      pulse = (pulse + 1) % 5;
      document.querySelector('#pulse-state').textContent = '第 ' + pulse + ' 拍 · Q = ' + (pulse % 2);
      button.textContent = pulse === 4 ? '重置' : '下一拍';
      drawPulse();
      break;
    case 'review': {
      const reviewed = !progress.reviewed[route.chapter];
      progress.reviewed[route.chapter] = reviewed;
      saveProgress();
      button.setAttribute('aria-pressed', String(reviewed));
      button.textContent = reviewed ? '已复习' : '标记已复习';
      const current = main.querySelector('.chapter-nav a[aria-current="page"] span:last-child');
      if (current) current.textContent = reviewed ? '已复习' : '';
      break;
    }
    case 'worked': {
      const card = button.closest('[data-question]');
      const id = card.dataset.question;
      const marked = progress.answers[id]?.status === 'worked';
      if (marked) delete progress.answers[id];
      else progress.answers[id] = { status: 'worked' };
      saveProgress();
      button.textContent = marked ? '标记已练' : '取消已练标记';
      updateExerciseResult(card, marked ? '' : 'worked');
      break;
    }
  }
});

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
window.addEventListener('hashchange', render);
window.addEventListener('resize', drawPulse);
render();

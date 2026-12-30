'use strict';

const main = document.querySelector('#main');
const dialog = document.querySelector('#confirm-dialog');
const sprint = BANK.sprint;
const sprintSets = sprint?.sets ?? [];
const sprintQuestions = sprintSets.flatMap(set => set.questions);
const sprintSetsById = Object.fromEntries(sprintSets.map(set => [set.id, set]));
const allQuestions = [...BANK.questions, ...sprintQuestions];
const byId = Object.fromEntries(allQuestions.map(question => [question.id, question]));
const chapters = Object.fromEntries(BANK.chapters.map(chapter => [chapter.id, chapter]));
const papers = Object.fromEntries(BANK.papers.map(paper => [paper.id, paper]));
const frequentSections = BANK.frequentSections ?? [];
const frequentGroups = Object.fromEntries(frequentSections.flatMap(section =>
  section.groups.map(group => [group.id, group])
));
const frequentIds = [...new Set(Object.values(frequentGroups).flatMap(group => group.questionIds))];
const letters = 'ABCDE';
const site = {
  title: '复变函数与积分变换',
  course: 'MATH20050',
  storageKey: 'math20050-practice:v1',
  searchExample: '例如 洛朗、留数、2021',
  paperInstructions: '模拟时先答题，交卷后统一看解析。填空、计算和证明题可以分题自评。',
  ...globalThis.practiceSite,
};
const storageKey = site.storageKey;
const bankPageSize = 12;
const defaultFilters = { query: '', chapter: '', paper: '', type: '', status: '' };
const bankFilters = { ...defaultFilters };
let bankPage = 0;
let state = loadState();
let selected = null;
let revealed = false;
let confirmAction;
let clockId;
let current = {};

function loadState() {
  const defaults = { results: {}, exams: {}, last: null, review: [], queue: [], favorites: {} };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(storageKey)) };
  } catch {
    return defaults;
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    document.querySelector('.footer span:last-child').textContent = '浏览器未允许存储，关闭页面前请完成当前练习';
  }
}

function esc(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
}

function math(value) {
  return String(value ?? '').split('$').map((part, index) => {
    if (index % 2 === 0) return esc(part);
    return globalThis.katex ? katex.renderToString(part, { throwOnError: false, strict: 'ignore' }) : esc(part);
  }).join('');
}

function button(label, action, value = '', kind = 'secondary', disabled = false) {
  return '<button type="button" class="btn ' + kind + '" data-action="' + action +
    '" data-value="' + esc(value) + '"' + (disabled ? ' disabled' : '') + '>' + label + '</button>';
}

function link(label, route, kind = 'secondary') {
  return '<a class="btn ' + kind + '" href="#' + route + '">' + label + '</a>';
}

function go(route) {
  const hash = '#' + route;
  if (location.hash !== hash) location.hash = hash;
  else render(false);
}

function examQuestions(paper) {
  return BANK.questions.filter(question => question.paper === paper);
}

function questionSource(question) {
  return question.source || papers[question.paper].name + ' · ' + question.number;
}

function frequentSource(question) {
  const shortTypes = { 单项选择题: '单选', 多项选择题: '多选', 判断并说明理由: '判断' };
  const type = shortTypes[question.type] || question.type.replace(/题$/, '');
  const number = question.number.split('·').at(-1);
  return papers[question.paper].name + ' · ' + type + ' ' + number;
}

function paperSpec(paperId) {
  const rows = examQuestions(paperId);
  return rows.length + ' 题 · ' + paperPoints(rows) + ' 分 · ' + paperMinutes(paperId) + ' 分钟';
}

function paperPoints(questions) {
  return questions.reduce((sum, question) => sum + question.points, 0);
}

function paperMinutes(paperId) {
  return papers[paperId].minutes ?? 120;
}

function choiceIsCorrect(question, answer) {
  if (!Array.isArray(question.correct)) return answer === question.correct;
  return Array.isArray(answer) && answer.length === question.correct.length &&
    question.correct.every(index => answer.includes(index));
}

function questionStatus(id) {
  return state.results[id]?.status;
}

function mistakes() {
  return allQuestions.filter(question => questionStatus(question.id) === 'missed');
}

function count(questions, status) {
  return questions.filter(question => status ? questionStatus(question.id) === status : questionStatus(question.id)).length;
}

function setStatus(question, correct, answer) {
  state.results[question.id] = { status: correct ? 'solved' : 'missed', answer };
  saveState();
  refreshNav();
}

function refreshNav() {
  const active = current.mode === 'frequent' || isFrequentScope(current.scope) ? 'frequent' :
    current.mode === 'sprint' || isSprintScope(current.scope) ? 'sprint' :
    current.mode === 'exam' || current.mode === 'result' ? 'papers' :
    current.mode === 'mistakes' || current.scope === 'review' ? 'mistakes' :
      current.mode === 'papers' ? 'papers' :
        current.mode === 'bank' || current.scope === 'queue' ? 'bank' : 'home';
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const badge = document.querySelector('#mistake-count');
  badge.textContent = mistakes().length;
  badge.hidden = !mistakes().length;
}

function heroGraphic() {
  const canvas = document.querySelector('.hero-figure');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  const w = canvas.width / 2, h = canvas.height / 2;
  const x = w * .51, y = h * .5, r = 81, theta = .9;
  const px = x + r * Math.cos(theta), py = y - r * Math.sin(theta);

  ctx.strokeStyle = '#d9d1f7';
  ctx.lineWidth = .7;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 24, 0);
    ctx.lineTo(x + i * 24, h);
    ctx.moveTo(0, y + i * 24);
    ctx.lineTo(w, y + i * 24);
    ctx.stroke();
  }

  ctx.strokeStyle = '#9585cb';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(28, y);
  ctx.lineTo(w - 29, y);
  ctx.moveTo(x, 21);
  ctx.lineTo(x, h - 20);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.strokeStyle = '#6855c9';
  ctx.fillStyle = '#d6cdf64a';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#ff805c';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(px, py);
  ctx.moveTo(x + 26, y);
  ctx.arc(x, y, 26, 0, -theta, true);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.strokeStyle = '#a28dcc';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(px, y);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#ff805c';
  ctx.beginPath();
  ctx.arc(px, py, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#493a86';
  ctx.font = 'italic 18px Georgia';
  ctx.fillText('z = eⁱᶿ', px + 10, py - 7);
  ctx.font = 'italic 13px Georgia';
  ctx.fillText('Im', x + 6, 30);
  ctx.fillText('Re', w - 46, y - 9);
  ctx.fillText('θ', x + 29, y - 8);
  ctx.fillText('0', x - 14, y + 15);
  ctx.fillText('1', x + r - 4, y + 17);
}

function renderHome() {
  const seen = count(BANK.questions);
  const remembered = state.last && byId[state.last.id];
  const start = remembered ? 'practice/all/' + remembered.id : 'practice/all';
  const chapterCards = BANK.chapters.map(chapter => {
    const questions = BANK.questions.filter(question => question.chapter === chapter.id);
    return '<a class="chapter" href="#practice/' + chapter.id + '">' +
      '<span class="chapter-icon" aria-hidden="true">' + chapter.symbol + '</span><span class="chapter-text"><strong>' +
      chapter.name + '</strong><small>已评 ' + count(questions) + ' / ' + questions.length + ' 题</small></span>' +
      '<span class="arrow" aria-hidden="true">›</span></a>';
  }).join('');
  const paperCards = BANK.papers.map(paper =>
    '<a class="paper-card" href="#papers/' + paper.id + '"><span><strong>' + paper.name +
    '</strong><small>' + paperSpec(paper.id) + '</small></span><span class="arrow" aria-hidden="true">›</span></a>'
  ).join('');
  const figure = site.homeDescription ? '' :
    '<canvas class="hero-figure" width="840" height="560" role="img" aria-label="单位圆上复数的极坐标表示"></canvas>';
  const description = site.homeDescription || BANK.questions.length + ' 道真题，覆盖 ' +
    BANK.papers.length + ' 套期末卷和历年选练。按章刷题，或计时做一整卷。';
  const frequentEntry = frequentIds.length ? link('高频题练习', 'frequent') : '';
  const sprintEntry = sprintQuestions.length ? link(sprint.name, 'sprint') : '';
  main.innerHTML = '<section class="hero' + (figure ? '' : ' text-hero') +
    '"><div class="hero-copy"><div class="hero-label">重庆大学　/　' + esc(site.course) + '</div>' +
    '<h1>' + esc(site.title) + '</h1><p>' + esc(description) + '</p><div class="button-row">' +
    link(remembered ? '继续刷题　→' : '开始刷题　→', start, 'primary') +
    frequentEntry + sprintEntry + link('浏览题库', 'bank') + '</div></div>' +
    figure + '</section>' +
    '<div class="dashboard"><section><div class="section-title"><h2>按章节练习</h2><span>' +
    BANK.questions.length + ' 道真题</span></div><div class="chapter-list">' + chapterCards +
    '</div></section><aside class="card progress-card"><h2>' + (sprintQuestions.length ? '真题练习进度' : '练习进度') + '</h2><div class="overall-line"><strong>' +
    seen + '</strong><span class="muted">/ ' + BANK.questions.length + ' 已评</span></div><progress aria-label="总练习进度" max="' +
    BANK.questions.length + '" value="' + seen + '"></progress><div class="stat-divider"><span class="muted">掌握 <strong>' +
    count(BANK.questions, 'solved') + '</strong> 题</span><a class="text-button" href="#mistakes">错题 ' +
    mistakes().length + '　›</a></div></aside></div>' +
    '<section class="jump-papers"><div class="section-title"><h2>期末真题</h2></div><div class="paper-grid">' +
    paperCards + '</div></section>';
  heroGraphic();
}

function practiceOverview(summary, label, questions, scope) {
  const rated = count(questions);
  const total = questions.length;
  return '<section class="card practice-overview" aria-label="' + esc(label) + '进度"><div class="practice-progress">' +
    '<p>' + esc(summary) + ' · ' + total + ' 题 · 已评 ' + rated + ' 题</p><progress value="' + rated +
    '" max="' + total + '" aria-label="' + esc(label) + '已评进度"></progress></div>' +
    link('练全部 ' + total + ' 题', 'practice/' + scope, 'primary') + '</section>';
}

function renderFrequent() {
  const sections = frequentSections.map(section => {
    const cards = section.groups.map(group => {
      const route = 'practice/frequent-' + group.id;
      const questions = group.questionIds.map(id => byId[id]);
      const sources = questions.map(question =>
        '<li><a href="#' + route + '/' + question.id + '">' + esc(frequentSource(question)) + '</a></li>'
      ).join('');
      return '<article class="card frequent-group"><div class="section-title"><h3>' + esc(group.title) +
        '</h3><span>已评 ' + count(questions) + ' / ' + questions.length + '</span></div>' +
        '<ul class="frequent-sources">' + sources + '</ul><div class="button-row">' +
        link('练本组', route) + '</div></article>';
    }).join('');
    return '<section class="frequent-section"><div class="section-title"><h2>' + esc(section.title) +
      '</h2><span>' + section.groups.length + ' 组</span></div><div class="paper-grid">' + cards + '</div></section>';
  }).join('');
  main.innerHTML = '<div class="page-heading"><h1>高频题练习</h1><p>对照六套真题里的相近问法。可以按组练习，也可以从题号直接进入。</p></div>' +
    practiceOverview(Object.keys(frequentGroups).length + ' 组', '高频题练习', practiceQuestions('frequent'), 'frequent') + sections;
}

function renderSprint() {
  const cards = sprintSets.map(set => {
    const single = set.questions.filter(question => !Array.isArray(question.correct)).length;
    const multi = set.questions.length - single;
    return '<article class="paper-card"><div class="eyebrow">' + esc(set.name) + '</div><h2>' +
      esc(set.title) + '</h2><small>' + single + ' 道单选 · ' + multi + ' 道多选 · 已评 ' +
      count(set.questions) + ' / ' + set.questions.length + '</small><div class="paper-actions">' +
      link('练本次作业', 'practice/sprint-' + set.id) + '</div></article>';
  }).join('');
  main.innerHTML = '<section class="papers-page"><div class="page-heading"><h1>' + esc(sprint.name) +
    '</h1><p>' + esc(sprint.description) + '题目见' + esc(sprint.source) + '。</p></div>' +
    practiceOverview(sprintSets.length + ' 次作业', sprint.name, sprintQuestions, 'sprint') +
    '<div class="paper-grid sprint-grid">' + cards + '</div></section>';
}

function renderPapers(focus) {
  const items = focus ? [papers[focus]] : BANK.papers;
  main.innerHTML = '<section class="papers-page"><div class="page-heading"><h1>期末试卷</h1>' +
    '<p>' + esc(site.paperInstructions) + '</p></div>' +
    '<div class="paper-grid">' + items.map(paper => {
      const exam = state.exams[paper.id];
      const answered = exam ? examQuestions(paper.id).filter(question => hasAnswer(exam, question)).length : 0;
      const progress = answered + ' / ' + examQuestions(paper.id).length + ' 已答';
      const info = exam ? (exam.submitted ? '已交卷 · ' : '作答中 · ') + progress : paperSpec(paper.id);
      const source = paper.source ? '<small class="paper-source">' + paper.source + '</small>' : '';
      const action = exam?.submitted ? link('查看成绩', 'result/' + paper.id, 'primary') :
        exam ? link('继续模拟', 'exam/' + paper.id + '/' + (exam.last || ''), 'primary') :
          button('开始模拟', 'start-exam', paper.id, 'primary');
      return '<article class="paper-card"><div class="eyebrow">' + paper.subtitle + '</div><h2>' +
        paper.name + '</h2><small>' + info + '</small>' + source + '<div class="paper-actions">' + action +
        link('逐题练习', 'practice/paper-' + paper.id) + '</div></article>';
    }).join('') + '</div></section>';
}

function renderMistakes() {
  const list = mistakes();
  const heading = '<div class="page-heading"><h1>错题本</h1><p>重做答对后，题目会从错题本移除。</p></div>';
  if (!list.length) {
    main.innerHTML = heading + '<section class="card empty"><h2>暂无待重做题目</h2><p class="muted">做错的选择题和标记「再练」的题会出现在这里。</p>' +
      '<div class="button-row">' + link('去刷题', 'practice/all', 'primary') + '</div></section>';
    return;
  }
  main.innerHTML = heading + button('重练 ' + list.length + ' 道错题', 'start-review', '', 'primary') +
    '<div class="mistake-list">' + list.map(q => '<article class="card mistake-row"><div><h3>' +
      chapters[q.chapter].name + '</h3><p>' + esc(questionSource(q)) + ' · ' + q.type + '</p></div>' +
      button('重做', 'start-review', q.id) + '</article>').join('') + '</div>';
}

function filterSelect(key, label, choices) {
  return '<label class="filter-field">' + label + '<select data-filter="' + key + '">' +
    choices.map(([value, text]) => '<option value="' + esc(value) + '"' +
      (bankFilters[key] === value ? ' selected' : '') + '>' + esc(text) + '</option>').join('') + '</select></label>';
}

function filteredQuestions() {
  const words = bankFilters.query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  return allQuestions.filter(q => {
    const status = questionStatus(q.id) || 'new';
    if (bankFilters.chapter && q.chapter !== bankFilters.chapter) return false;
    if (bankFilters.paper && q.paper !== bankFilters.paper) return false;
    if (bankFilters.type && q.type !== bankFilters.type) return false;
    if (bankFilters.status === 'favorites' && !state.favorites[q.id]) return false;
    if (bankFilters.status && bankFilters.status !== 'favorites' && status !== bankFilters.status) return false;
    if (!words.length) return true;
    const haystack = [q.stem, q.number, questionSource(q), chapters[q.chapter].name, q.type].join(' ').toLocaleLowerCase();
    return words.every(word => haystack.includes(word));
  });
}

function favoriteButton(q) {
  const marked = !!state.favorites[q.id];
  return '<button type="button" class="favorite' + (marked ? ' marked' : '') +
    '" data-action="favorite" data-value="' + q.id + '" aria-pressed="' + marked +
    '" aria-label="' + (marked ? '取消收藏' : '收藏此题') + '" title="' + (marked ? '取消收藏' : '收藏此题') + '">' +
    (marked ? '★' : '☆') + '</button>';
}

function renderBankList() {
  const list = filteredQuestions();
  const count = list.length;
  const totalPages = Math.max(1, Math.ceil(count / bankPageSize));
  bankPage = Math.min(bankPage, totalPages - 1);
  const excerpt = list.slice(bankPage * bankPageSize, (bankPage + 1) * bankPageSize);
  const summary = '<div class="bank-summary"><p role="status">找到 <strong>' + count + '</strong> 道题</p><div class="button-row">' +
    button('顺序刷题', 'start-bank', 'ordered', 'primary', !count) +
    button('随机刷题', 'start-bank', 'shuffle', 'secondary', !count) + '</div></div>';
  const rows = excerpt.map(q => {
    const status = questionStatus(q.id);
    const flag = status === 'solved' ? '已掌握' : status === 'missed' ? '待重做' : '未练';
    return '<article class="card bank-row"><div><div class="bank-labels"><span class="tag">' + q.type +
      '</span><span class="muted">' + esc(questionSource(q)) + '　·　' + chapters[q.chapter].name +
      '</span><span class="bank-status ' + (status || '') + '">' + flag + '</span></div>' +
      '<div class="bank-stem math-scroll">' + math(q.stem) + '</div></div><div class="bank-row-actions">' +
      favoriteButton(q) + button('练习', 'start-bank', q.id) + '</div></article>';
  }).join('');
  const paging = totalPages < 2 ? '' : '<div class="bank-pages">' +
    button('← 上一页', 'bank-page', '-1', 'secondary', bankPage === 0) +
    '<span>第 ' + (bankPage + 1) + ' / ' + totalPages + ' 页</span>' +
    button('下一页 →', 'bank-page', '1', 'secondary', bankPage === totalPages - 1) + '</div>';
  document.querySelector('#bank-list').innerHTML = summary + (count ? '<div class="bank-rows">' + rows + '</div>' + paging :
    '<div class="card empty"><h2>没有匹配的题目</h2><p class="muted">换个关键词，或清空筛选再试。</p></div>');
}

function renderBank() {
  const extraPapers = BANK.questions.some(q => q.paper === 'old') ? [['old','历年选练']] : [];
  if (sprintQuestions.length) extraPapers.push(['sprint', sprint.name]);
  const sourceLabel = sprintQuestions.length ? '来源' : '试卷';
  const types = [...new Set(allQuestions.map(q => q.type))];
  main.innerHTML = '<div class="page-heading"><h1>题库</h1><p>从历年卷中挑出你想练的题，再顺序或随机作答。</p></div>' +
    '<section class="card bank-filters" aria-label="题库筛选"><div class="bank-search"><label class="filter-field">搜索题目' +
    '<input type="search" data-filter="query" placeholder="' + esc(site.searchExample) + '" value="' + esc(bankFilters.query) + '">' +
    '</label>' + button('清空筛选', 'clear-bank', '', 'subtle') + '</div><div class="filter-grid">' +
    filterSelect('paper', sourceLabel, [['','全部' + sourceLabel], ...BANK.papers.map(p => [p.id,p.name]), ...extraPapers]) +
    filterSelect('chapter', '章节', [['','全部章节'], ...BANK.chapters.map(ch => [ch.id,ch.name])]) +
    filterSelect('type', '题型', [['','全部题型'], ...types.map(type => [type, type])]) +
    filterSelect('status', '练习状态', [['','全部状态'], ['new','未练'], ['solved','已掌握'], ['missed','待重做'], ['favorites','已收藏']]) +
    '</div></section><section id="bank-list" aria-label="筛选结果"></section>';
  renderBankList();
}

function startBank(order) {
  const ids = filteredQuestions().map(q => q.id);
  if (!ids.length) return;
  if (order === 'shuffle') {
    for (let j = ids.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [ids[j], ids[k]] = [ids[k], ids[j]];
    }
  }
  state.queue = ids;
  saveState();
  go('practice/queue/' + (ids.includes(order) ? order : ids[0]));
}

function practiceQuestions(scope) {
  if (scope === 'queue') return state.queue.map(id => byId[id]).filter(Boolean);
  if (scope === 'review') return state.review.map(id => byId[id]).filter(Boolean);
  if (scope === 'all') return BANK.questions;
  if (scope === 'sprint') return sprintQuestions;
  if (isSprintScope(scope)) return sprintSetsById[scope.slice(7)]?.questions ?? [];
  if (isFrequentScope(scope)) {
    const ids = scope === 'frequent' ? frequentIds : frequentGroups[scope.slice(9)]?.questionIds ?? [];
    return ids.map(id => byId[id]);
  }
  if (scope.startsWith('paper-')) return examQuestions(scope.slice(6));
  return BANK.questions.filter(question => question.chapter === scope);
}

function practiceTitle(scope) {
  if (scope === 'all') return '全部真题';
  if (scope === 'review') return '重练错题';
  if (scope === 'queue') return '题库选练';
  if (isSprintScope(scope)) {
    const set = sprintSetsById[scope.slice(7)];
    return set ? set.name + ' · ' + set.title : sprint.name;
  }
  if (isFrequentScope(scope)) return frequentGroups[scope.slice(9)]?.title || '高频题练习';
  if (scope.startsWith('paper-')) return papers[scope.slice(6)].name + ' · 逐题练习';
  return chapters[scope].name;
}

function isFrequentScope(scope) {
  return scope === 'frequent' || scope.startsWith('frequent-');
}

function isSprintScope(scope) {
  return scope === 'sprint' || scope.startsWith('sprint-');
}

function navigator(list, currentIndex, exam) {
  const statusFor = question => {
    if (!exam) return questionStatus(question.id) || '';
    if (!exam.submitted) return hasAnswer(exam, question) ? 'entered' : '';
    if (question.options.length) return choiceIsCorrect(question, exam.answers[question.id]) ? 'solved' : 'missed';
    return exam.grades[question.id] === true ? 'solved' : exam.grades[question.id] === false ? 'missed' : 'entered';
  };
  const rated = list.filter(question => {
    if (exam && !exam.submitted) return hasAnswer(exam, question);
    return ['solved', 'missed'].includes(statusFor(question));
  }).length;
  return '<aside class="card navigator" aria-label="答题卡"><div class="section-title"><h2>答题卡</h2><span>' +
    rated + ' / ' + list.length + '</span></div><progress max="' + list.length + '" value="' + rated +
    '" aria-label="答题卡进度"></progress><div class="nav-grid">' +
    list.map((item, i) => '<button type="button" class="nav-number ' + statusFor(item) +
      '" data-action="jump" data-value="' + item.id + '" aria-label="第 ' + (i + 1) + ' 题' +
      (statusFor(item) === 'solved' ? '，已掌握' : statusFor(item) === 'missed' ? '，待重做' :
        statusFor(item) === 'entered' ? '，已作答或待自评' : '') + '"' +
      (i === currentIndex ? ' aria-current="step"' : '') + '>' + (i + 1) + '</button>').join('') + '</div>' +
    '<div class="nav-legend">' + (exam && !exam.submitted ? '紫色 · 已作答' : '绿色 · 已掌握　红色 · 待重做') + '</div></aside>';
}

function optionsFor(q, answer, showSolution) {
  const multiple = Array.isArray(q.correct);
  const correct = multiple ? q.correct : [q.correct];
  const chosen = multiple ? (answer || []) : [answer];
  const instruction = multiple ? '<p class="choice-instruction">可选多项，点按已选选项可取消。</p>' : '';
  return instruction + '<div class="option-list">' + q.options.map((option, index) => {
    const active = chosen.includes(index);
    const style = showSolution && correct.includes(index) ? ' correct' :
      showSolution && active ? ' incorrect' : active ? ' selected' : '';
    return '<button class="option' + style + '" type="button" data-action="choose" data-value="' + index +
      '" aria-pressed="' + active + '"' + (showSolution ? ' disabled' : '') +
      '><span class="option-letter">' + letters[index] + '</span><span>' + math(option) + '</span></button>';
  }).join('') + '</div>';
}

function solution(q, status = '') {
  const title = status === 'solved' ? '已掌握' : status === 'missed' ? '待重做' : '参考解析';
  const correct = Array.isArray(q.correct) ? q.correct.map(index => letters[index]).join('、') : letters[q.correct];
  const source = q.answerSource || (q.paper === 'sprint' ? sprint.answerSource : papers[q.paper]?.answerSource);
  return '<section class="answer-panel ' + (status === 'solved' ? 'good' : status === 'missed' ? 'bad' : '') +
    '" aria-live="polite"><h3>' + title + (q.options.length ? ' · 答案 ' + correct : '') + '</h3>' +
    (q.options.length && source ? '<p class="muted">' + esc(source) + '</p>' : '') +
    (q.detail ? '<p class="math-scroll">' + math(q.detail) + '</p>' : '') +
    (q.answer ? '<p class="math-scroll">' + math(q.answer) + '</p>' : '') + '</section>';
}

function showQuestion(list, q, title, exam) {
  current.list = list;
  current.q = q;
  const index = list.indexOf(q);
  const record = state.results[q.id];
  const status = exam ? (q.options.length ? choiceIsCorrect(q, exam.answers[q.id]) ? 'solved' : 'missed' :
    exam.grades[q.id] === true ? 'solved' : exam.grades[q.id] === false ? 'missed' : '') : record?.status;
  const answer = exam ? exam.answers[q.id] : selected;
  const showSolution = exam ? exam.submitted : revealed;
  const optionList = q.options.length ? optionsFor(q, answer, showSolution) : '';
  const material = (q.material || []).map(item =>
    '<section class="reading-material"><h2>' + esc(item.label) + '</h2><p>' + esc(item.body) + '</p></section>'
  ).join('');
  let area = '';
  if (exam && !q.options.length) {
    area = '<label for="written" class="text-label">作答草稿</label><textarea id="written" data-answer="' + q.id + '"' +
      (exam.submitted ? ' readonly' : '') + ' placeholder="可输入答案或在纸上作答">' +
      esc(exam.answers[q.id] ?? '') + '</textarea>' +
      (!exam.submitted ? '<div class="button-row">' + button(exam.onPaper[q.id] ? '取消纸上作答标记' : '标记纸上已答', 'on-paper') + '</div>' : '');
  }
  const frequent = current.mode === 'practice' && isFrequentScope(current.scope);
  const source = frequent ? frequentSource(q) : questionSource(q);
  const returnRoute = frequent ? 'frequent' : isSprintScope(current.scope) ? 'sprint' :
    ({ review: 'mistakes', queue: 'bank' }[current.scope] || 'home');
  const returnLabel = {
    frequent: '返回高频题练习', sprint: '返回考前冲刺', mistakes: '返回错题本', bank: '返回题库', home: '返回大厅'
  }[returnRoute];
  const tag = '<span class="tag">' + q.type + '</span><span class="tag neutral">' + esc(source) +
    (exam ? ' · ' + esc(q.scoreNote || q.points + ' 分') : '') + '</span>' + (!exam || exam.submitted ? favoriteButton(q) : '');
  const topAction = exam ? exam.submitted ? link('返回成绩', 'result/' + q.paper) :
    '<span class="timer" id="timer" aria-label="模拟剩余时间"></span>' + button('交卷', 'submit', '', 'primary') :
    link(returnLabel, returnRoute);
  let primaryAction = '';
  if (!exam && !showSolution) primaryAction = q.options.length ?
    button('提交答案', 'grade-choice', '', 'primary', !isChoiceAnswered(selected)) : button('查看解析', 'reveal', '', 'primary');
  if (!exam && showSolution && q.options.length) primaryAction = button('再答一次', 'retry-question');
  if (showSolution && !q.options.length && (!exam || q.points)) primaryAction =
    button((exam && q.scoreNote ? '两问会做 · ' : '会做 · ') + (exam ? q.points + ' 分' : '已掌握'),
      'grade-written', 'yes', status === 'solved' ? 'primary' : 'secondary') +
    button('再练 · ' + (exam ? '0 分' : '加入错题本'), 'grade-written', 'no', status === 'missed' ? 'primary' : 'secondary');
  const next = index < list.length - 1 ? button('下一题 →', 'jump', list[index + 1].id) :
    exam && !exam.submitted ? '' : link('完成练习', exam ? 'result/' + q.paper : returnRoute);
  main.innerHTML = '<div class="session-head"><div><div class="eyebrow">' + (exam ? exam.submitted ? '交卷后自评' : '限时模拟' : '逐题练习') +
    '　·　第 ' + (index + 1) + ' / ' + list.length + ' 题</div><h1>' + title + '</h1></div><div class="button-row">' +
    topAction + '</div></div><div class="practice-layout"><article class="card question-card">' +
    '<div class="question-meta">' + tag + '</div>' + material +
    '<div class="question-text math-scroll">' + math(q.stem) + '</div>' +
    optionList + area + (showSolution ? solution(q, status) : '') + '<div class="question-footer"><div class="button-row">' +
    (index ? button('← 上一题', 'jump', list[index - 1].id, 'subtle') : '') + primaryAction +
    '</div><div class="button-row">' + next + '</div></div></article>' +
    navigator(list, index, exam) + '</div>';
}

function hasAnswer(exam, question) {
  const answer = exam.answers[question.id];
  return question.options.length ? isChoiceAnswered(answer) : !!(answer?.trim() || exam.onPaper[question.id]);
}

function isChoiceAnswered(answer) {
  return Array.isArray(answer) ? answer.length > 0 : Number.isInteger(answer);
}

function needsWrittenGrade(exam, question) {
  return !question.options.length && question.points > 0 && !(question.id in exam.grades);
}

function writeGrade(q, solved) {
  const exam = state.exams[q.paper];
  if (current.mode === 'exam') exam.grades[q.id] = solved;
  setStatus(q, solved);
  redraw(q.id, '[data-action="grade-written"][data-value="' + (solved ? 'yes' : 'no') + '"]');
}

function examScore(id) {
  const exam = state.exams[id];
  let points = 0;
  let remaining = 0;
  for (const q of examQuestions(id)) {
    if (q.options.length) {
      if (choiceIsCorrect(q, exam.answers[q.id])) points += q.points;
    } else if (exam.grades[q.id] === true) points += q.points;
    else if (needsWrittenGrade(exam, q)) remaining++;
  }
  return { points, remaining };
}

function renderResult(id) {
  const exam = state.exams[id];
  const result = examScore(id);
  const questions = examQuestions(id);
  const firstPending = questions.find(q => needsWrittenGrade(exam, q));
  const startReview = firstPending?.id || questions[0].id;
  main.innerHTML = '<section class="card result-summary result-card"><div class="eyebrow">模拟成绩</div><h1>' + papers[id].name +
    '</h1><div class="result-score">' + result.points + ' / ' + paperPoints(questions) + '</div><p class="muted">' +
    (result.remaining ? '当前已评得分 · 还有 ' + result.remaining + ' 道题待自评' : '全部题目已评分') +
    '</p><div class="button-row">' + link(result.remaining ? '开始自评' : '回看解析', 'exam/' + id + '/' + startReview, 'primary') +
    button('重开模拟', 'restart-exam', id) + link('返回试卷', 'papers', 'subtle') + '</div></section>';
}

function startExam(id) {
  const first = examQuestions(id)[0];
  state.exams[id] = { startedAt: Date.now(), answers: {}, onPaper: {}, grades: {}, submitted: false, last: first.id };
  saveState();
  go('exam/' + id + '/' + first.id);
}

function submitExam(id) {
  const exam = state.exams[id];
  if (!exam || exam.submitted) return;
  if (dialog.open) dialog.close('cancel');
  exam.submitted = true;
  examQuestions(id).filter(q => q.options.length).forEach(q => {
    state.results[q.id] = { status: choiceIsCorrect(q, exam.answers[q.id]) ? 'solved' : 'missed', answer: exam.answers[q.id] };
  });
  saveState();
  go('result/' + id);
}

function tick(id) {
  const node = document.querySelector('#timer');
  if (!node) return;
  const rest = Math.max(0, Math.ceil((state.exams[id].startedAt + paperMinutes(id) * 60 * 1000 - Date.now()) / 1000));
  if (!rest) {
    submitExam(id);
    return;
  }
  const minutes = String(Math.floor(rest / 60)).padStart(2, '0');
  node.textContent = minutes + ':' + String(rest % 60).padStart(2, '0');
  node.classList.toggle('expired', rest < 300);
}

function redraw(id, focusSelector) {
  history.replaceState(null, '', '#' + current.mode + '/' + current.scope + '/' + id);
  render(false);
  if (focusSelector) main.querySelector(focusSelector)?.focus({ preventScroll: true });
}

function render(moveFocus = true) {
  clearInterval(clockId);
  const [mode, scope = '', id = ''] = (location.hash.slice(1) || 'home').split('/');
  if (moveFocus) {
    selected = null;
    revealed = false;
  }
  current = { mode, scope };
  switch (mode) {
    case 'bank':
      renderBank();
      break;
    case 'frequent':
      if (frequentIds.length) renderFrequent();
      else {
        current.mode = 'home';
        renderHome();
      }
      break;
    case 'sprint':
      if (sprintQuestions.length) renderSprint();
      else {
        current.mode = 'home';
        renderHome();
      }
      break;
    case 'papers':
      renderPapers(papers[scope] ? scope : '');
      break;
    case 'mistakes':
      renderMistakes();
      break;
    case 'practice': {
      const list = practiceQuestions(scope);
      if (!list.length) {
        if (isFrequentScope(scope) && frequentIds.length) {
          current.mode = 'frequent';
          renderFrequent();
        } else if (isSprintScope(scope) && sprintQuestions.length) {
          current.mode = 'sprint';
          renderSprint();
        } else if (scope === 'review') {
          current.mode = 'mistakes';
          renderMistakes();
        } else {
          current.mode = 'bank';
          renderBank();
        }
        break;
      }
      const q = list.find(item => item.id === id) || list.find(item => !questionStatus(item.id)) || list[0];
      if (scope !== 'review' && q.paper !== 'sprint') {
        state.last = { id: q.id };
        saveState();
      }
      showQuestion(list, q, practiceTitle(scope));
      break;
    }
    case 'exam': {
      const exam = state.exams[scope];
      if (!papers[scope] || !exam) {
        current.mode = 'papers';
        renderPapers(papers[scope] ? scope : '');
        break;
      }
      const list = examQuestions(scope);
      const q = list.find(item => item.id === id) || list[0];
      exam.last = q.id;
      saveState();
      showQuestion(list, q, papers[scope].name, exam);
      if (!exam.submitted) {
        tick(scope);
        clockId = setInterval(() => tick(scope), 1000);
      }
      break;
    }
    case 'result':
      if (papers[scope] && state.exams[scope]?.submitted) renderResult(scope);
      else renderPapers('');
      break;
    default:
      current.mode = 'home';
      renderHome();
  }
  refreshNav();
  if (moveFocus) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.focus({ preventScroll: true });
  }
}

function ask(title, detail, label, action) {
  confirmAction = action;
  document.querySelector('#confirm-title').textContent = title;
  document.querySelector('#confirm-detail').textContent = detail;
  document.querySelector('#confirm-action').textContent = label;
  dialog.showModal();
}

dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'confirm') confirmAction?.();
  confirmAction = null;
  dialog.returnValue = '';
});

main.addEventListener('input', event => {
  if (event.target.dataset.filter === 'query') {
    bankFilters.query = event.target.value;
    bankPage = 0;
    renderBankList();
    return;
  }
  const id = event.target.dataset.answer;
  if (!id || current.mode !== 'exam') return;
  state.exams[current.scope].answers[id] = event.target.value;
  saveState();
  const q = byId[id];
  const nav = main.querySelector('.nav-grid [data-value="' + id + '"]');
  const exam = state.exams[current.scope];
  nav.classList.toggle('entered', hasAnswer(exam, q));
  nav.setAttribute('aria-label', '第 ' + (current.list.indexOf(q) + 1) + ' 题' + (hasAnswer(exam, q) ? '，已作答' : ''));
  const count = current.list.filter(question => hasAnswer(exam, question)).length;
  main.querySelector('.navigator progress').value = count;
  main.querySelector('.navigator .section-title span').textContent = count + ' / ' + current.list.length;
});

main.addEventListener('change', event => {
  const field = event.target.dataset.filter;
  if (!field || event.target.matches('input')) return;
  bankFilters[field] = event.target.value;
  bankPage = 0;
  renderBankList();
});

main.addEventListener('click', event => {
  const trigger = event.target.closest('button[data-action]');
  if (!trigger) return;
  const { action, value } = trigger.dataset;
  const q = current.q;
  const exam = current.mode === 'exam' ? state.exams[current.scope] : null;
  switch (action) {
    case 'clear-bank':
      Object.assign(bankFilters, defaultFilters);
      bankPage = 0;
      renderBank();
      main.querySelector('input[type="search"]').focus();
      break;
    case 'bank-page':
      bankPage = Math.max(0, bankPage + Number(value));
      renderBankList();
      document.querySelector('#bank-list').scrollIntoView({ block: 'start' });
      break;
    case 'start-bank':
      startBank(value);
      break;
    case 'favorite':
      if (state.favorites[value]) delete state.favorites[value];
      else state.favorites[value] = true;
      saveState();
      if (current.mode === 'bank') {
        renderBankList();
        main.querySelector('[data-action="favorite"][data-value="' + value + '"]')?.focus({ preventScroll: true });
      } else redraw(value, '[data-action="favorite"]');
      break;
    case 'start-review': {
      const list = mistakes().map(question => question.id);
      if (value && list.includes(value)) {
        list.splice(list.indexOf(value), 1);
        list.unshift(value);
      }
      state.review = list;
      saveState();
      go('practice/review/' + list[0]);
      break;
    }
    case 'start-exam':
      ask('开始 ' + paperMinutes(value) + ' 分钟模拟？', '倒计时会在离开页面时继续。时间用完会自动交卷。', '开始答题', () => startExam(value));
      break;
    case 'restart-exam':
      ask('重开这套模拟？', '当前卷的作答和得分将被替换，错题本和章节练习记录会保留。', '重开模拟', () => startExam(value));
      break;
    case 'submit': {
      const id = current.scope;
      const blank = current.list.filter(question => !hasAnswer(exam, question)).length;
      ask('确认交卷？', blank ? '还有 ' + blank + ' 道题未标记作答。交卷后可以查看解析并自评。' :
        '交卷后会判定选择题，其他题可对照解析自评。', '确认交卷', () => submitExam(id));
      break;
    }
    case 'jump':
      go(current.mode + '/' + current.scope + '/' + value);
      break;
    case 'choose': {
      if (exam?.submitted || revealed) return;
      const index = Number(value);
      let answer = index;
      if (Array.isArray(q.correct)) {
        const chosen = (exam ? exam.answers[q.id] : selected) || [];
        answer = chosen.includes(index) ? chosen.filter(item => item !== index) : [...chosen, index];
      }
      if (exam) {
        exam.answers[q.id] = answer;
        saveState();
      } else selected = answer;
      redraw(q.id, '[data-action="choose"][data-value="' + value + '"]');
      break;
    }
    case 'on-paper':
      exam.onPaper[q.id] = !exam.onPaper[q.id];
      saveState();
      redraw(q.id, '[data-action="on-paper"]');
      break;
    case 'grade-choice':
      if (!isChoiceAnswered(selected)) return;
      setStatus(q, choiceIsCorrect(q, selected), selected);
      revealed = true;
      redraw(q.id, '[data-action="retry-question"]');
      break;
    case 'grade-written':
      writeGrade(q, value === 'yes');
      break;
    case 'reveal':
      revealed = true;
      redraw(q.id, '[data-action="grade-written"]');
      break;
    case 'retry-question':
      revealed = false;
      selected = null;
      redraw(q.id, '[data-action="choose"]');
      break;
  }
});

window.addEventListener('hashchange', () => render());
render();

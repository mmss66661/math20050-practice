'use strict';

(() => {
  const main = document.querySelector('#main-content');
  const confirmDialog = document.querySelector('#confirm-dialog');
  const imgDialog = document.querySelector('#img-dialog');
  const imgEl = document.querySelector('#img-dialog-el');
  const imgCaption = document.querySelector('#img-dialog-caption');
  const STORAGE_KEY = 'digital-cqu-practice:v2';
  const LETTERS = 'ABCDE';
  const PAGE_SIZE = 12;

  const baseBank = window.DIGITAL_BANK;
  const simExams = window.DIGITAL_SIM_EXAMS || { papers: [], questions: [] };
  const lectureGuide = window.DIGITAL_LECTURE;
  const lectureQuestions = window.DIGITAL_LECTURE_QUESTIONS || [];
  const legacyLessons = typeof lessons !== 'undefined' ? lessons : [];
  const legacyExercises = typeof exercises !== 'undefined' ? exercises : [];

  const legacyChapMap = {
    numbers: 'ch1',
    logic: 'ch2',
    combination: 'ch4',
    flipflops: 'ch5',
    sequential: 'ch6',
    memory: 'ch5',
    pulse: 'ch7',
    conversion: 'ch8',
  };

  // Convert the 36 legacy original exercises seamlessly into the unified question schema
  const originalQuestions = legacyExercises.map((ex, i) => {
    const qtype = ex.choices ? '单选题' : ex.numeric ? '填空题' : '综合大题';
    const solParts = [
      '**参考答案**：' + ex.result,
      ex.steps && ex.steps.length ? '\n**解题步骤**：\n' + ex.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n') : '',
    ];
    return {
      id: 'orig-' + ex.id,
      paper: 'original',
      sourceGroup: 'original',
      source: '原创例题 · ' + ex.title,
      number: '原创 ' + String(i + 1).padStart(2, '0'),
      type: qtype,
      chapter: legacyChapMap[ex.chapter] || 'ch4',
      points: qtype === '单选题' ? 2 : qtype === '填空题' ? 4 : 8,
      kps: [],
      stem: `**${ex.title}**（${ex.level}）\n\n${ex.prompt}`,
      options: ex.choices || [],
      correct: ex.choices ? ex.correct : null,
      numeric: ex.numeric || null,
      solution: solParts.join('\n'),
    };
  });

  const chapters = baseBank.chapters;
  const chaptersById = Object.fromEntries(chapters.map(c => [c.id, c]));
  const papers = [
    ...simExams.papers,
    ...baseBank.papers,
    {
      id: 'lecture',
      name: '期末高频重点与答题规范特训卷',
      subtitle: '期末靶向强化 · 含噪声容限 / 教材规范 / 简答模板 / 顶层框图',
      kind: 'special',
      minutes: 90,
      source: '27 题（11 单选 + 2 填空 + 8 简答 + 6 大题）',
    },
    {
      id: 'homework',
      name: '阎石第 6 版教材重点课后作业合集',
      subtitle: '覆盖第 1–4、6–8 章全部 49 道指定重点作业（含 33 张配图）',
      kind: 'special',
      minutes: 120,
      source: '49 题 · 逐题详尽步骤与教材对照',
    },
  ];
  const papersById = Object.fromEntries(papers.map(p => [p.id, p]));
  const topics = baseBank.topics;
  const topicsById = Object.fromEntries(topics.map(t => [t.id, t]));
  const kps = baseBank.kps;
  const kpsById = Object.fromEntries(kps.map(k => [k.id, k]));

  const allQuestions = [
    ...baseBank.questions,
    ...simExams.questions,
    ...lectureQuestions,
    ...originalQuestions,
  ];
  const byId = Object.fromEntries(allQuestions.map(q => [q.id, q]));

  const SOURCE_GROUP_LABELS = {
    past: '历年真题 (10 套)',
    mock: '全真模拟与测试卷 (7 套)',
    lecture: '考前重点特训',
    homework: '教材重点作业',
    variants: '专项变式题',
    original: '原创基础例题',
  };

  const defaultFilters = { query: '', source: '', chapter: '', type: '', status: '' };
  const bankFilters = { ...defaultFilters };
  let bankPage = 0;
  let kpTierFilter = 'all';
  let cheatTab = 'formulas';
  let waveMode = 'tff';
  let pulse = 0;
  let state = loadState();
  let selected = null;
  let numericInput = '';
  let revealed = false;
  let confirmAction = null;
  let clockId = null;
  let current = { mode: 'home', scope: '', list: [], q: null };

  function loadState() {
    const defaults = { results: {}, exams: {}, last: null, review: [], queue: [], favorites: {} };
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return { ...defaults, ...(parsed || {}) };
    } catch {
      return defaults;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      const note = document.querySelector('#storage-note');
      if (note) note.textContent = '浏览器未允许本地存储，关闭页面前请完成当前练习';
    }
  }

  function esc(val) {
    return String(val ?? '').replace(/[&<>"']/g, ch => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function renderLatex(expr, displayMode) {
    if (!window.katex) return esc(expr);
    try {
      return katex.renderToString(expr.trim(), { displayMode, throwOnError: false, strict: 'ignore' });
    } catch {
      return esc(expr);
    }
  }

  function renderInline(raw) {
    const tokens = [];
    const stash = html => {
      const key = `\uE000${tokens.length}\uE001`;
      tokens.push(html);
      return key;
    };
    let s = String(raw ?? '');
    // 1. Inline code
    s = s.replace(/`([^`\n]+)`/g, (_, code) => stash('<code class="inline-code">' + esc(code) + '</code>'));
    // 2. Display math inside inline context (rare)
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => stash('<span class="math-scroll">' + renderLatex(expr, true) + '</span>'));
    // 3. Inline math $...$
    s = s.replace(/\$([^$\n]+?)\$/g, (_, expr) => stash(renderLatex(expr, false)));
    // 4. Escape remaining HTML
    s = esc(s);
    // 5. Bold and italic
    s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
    // 6. Restore tokens
    s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
    return s;
  }

  function renderTableLines(lines) {
    const splitRow = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
    const headers = splitRow(lines[0]);
    const bodyRows = lines.slice(2).map(splitRow);
    const thead = '<thead><tr>' + headers.map(h => '<th>' + renderInline(h) + '</th>').join('') + '</tr></thead>';
    const tbody = '<tbody>' + bodyRows.map(r => '<tr>' + r.map(c => '<td>' + renderInline(c) + '</td>').join('') + '</tr>').join('') + '</tbody>';
    return '<div class="table-wrap"><table>' + thead + tbody + '</table></div>';
  }

  function renderMd(raw) {
    if (!raw) return '';
    const blocks = [];
    const stashBlock = html => {
      const key = `\n\n\uE002BLOCK${blocks.length}\uE003\n\n`;
      blocks.push(html);
      return key;
    };

    let text = String(raw).replace(/\r\n/g, '\n');

    // Protect fenced code blocks
    text = text.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, code) =>
      stashBlock('<pre class="code-block"><code>' + esc(code.replace(/\n$/, '')) + '</code></pre>')
    );

    // Protect multi-line or standalone $$...$$ display math blocks
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) =>
      stashBlock('<div class="math-block math-scroll">' + renderLatex(expr, true) + '</div>')
    );

    // Protect standalone images ![alt](src)
    text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
      const safeSrc = esc(src.trim());
      const safeAlt = esc(alt.trim() || '电路图');
      return stashBlock(
        `<figure class="diagram-box"><button type="button" class="diagram-btn" data-zoom="${safeSrc}" data-caption="${safeAlt}" title="点击放大查看高清电路图">` +
        `<img src="${safeSrc}" alt="${safeAlt}" loading="lazy"><span>🔍 点击放大查看：${safeAlt}</span></button></figure>`
      );
    });

    const lines = text.split('\n');
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed) {
        i++;
        continue;
      }
      const bm = trimmed.match(/^\uE002BLOCK(\d+)\uE003$/);
      if (bm) {
        out.push(blocks[Number(bm[1])]);
        i++;
        continue;
      }
      // Headings
      const hm = trimmed.match(/^(#{3,5})\s+(.+)$/);
      if (hm) {
        const tag = hm[1].length === 3 ? 'h4' : 'h5';
        out.push(`<${tag}>${renderInline(hm[2])}</${tag}>`);
        i++;
        continue;
      }
      // Horizontal rule
      if (/^-{3,}$/.test(trimmed)) {
        i++;
        continue;
      }
      // Table
      if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())) {
        const tlines = [lines[i], lines[i + 1]];
        i += 2;
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          tlines.push(lines[i]);
          i++;
        }
        out.push(renderTableLines(tlines));
        continue;
      }
      // Blockquote
      if (trimmed.startsWith('>')) {
        const qlines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          qlines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        out.push('<blockquote>' + qlines.map(renderInline).join('<br>') + '</blockquote>');
        continue;
      }
      // Unordered list
      if (/^[-*]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && !/^\s*\d+\.\s/.test(lines[i]) && !lines[i].trim().startsWith('|') && !lines[i].trim().startsWith('\uE002')))) {
          if (/^\s*[-*]\s+/.test(lines[i])) {
            items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
          } else if (items.length) {
            items[items.length - 1] += '\n' + lines[i].trim();
          }
          i++;
        }
        out.push('<ul>' + items.map(it => '<li>' + it.split('\n').map(renderInline).join('<br>') + '</li>').join('') + '</ul>');
        continue;
      }
      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && (/^\s*\d+\.\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && !lines[i].trim().startsWith('|') && !lines[i].trim().startsWith('\uE002')))) {
          if (/^\s*\d+\.\s+/.test(lines[i])) {
            items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
          } else if (items.length) {
            items[items.length - 1] += '\n' + lines[i].trim();
          }
          i++;
        }
        out.push('<ol>' + items.map(it => '<li>' + it.split('\n').map(renderInline).join('<br>') + '</li>').join('') + '</ol>');
        continue;
      }
      // Paragraph
      const plines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^\uE002BLOCK\d+\uE003$/.test(lines[i].trim()) &&
        !/^#{3,5}\s+/.test(lines[i].trim()) &&
        !/^[-*]\s+/.test(lines[i].trim()) &&
        !/^\d+\.\s+/.test(lines[i].trim()) &&
        !lines[i].trim().startsWith('>') &&
        !(lines[i].trim().startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim()))
      ) {
        plines.push(lines[i].trim());
        i++;
      }
      out.push('<p>' + plines.map(renderInline).join('<br>') + '</p>');
    }

    return out.join('');
  }

  function mathSafeSnippet(md, limit = 135) {
    let s = String(md || '')
      .replace(/```[\s\S]*?```/g, ' [代码/框图] ')
      .replace(/!\[[^\]]*\]\([^)]+\)/g, ' [电路图] ')
      .replace(/\$\$[\s\S]*?\$\$/g, ' [公式] ')
      .replace(/^\|.*$/gm, '')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/\*\*([^*]+?)\*\*/g, '$1')
      .replace(/\*([^*\n]+?)\*/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (s.length <= limit) return renderInline(s);
    // Tokenize into inline-math, inline-code, or plain chars so we NEVER slice inside $...$ or `...`
    const parts = s.match(/\$[^$\n]+?\$|`[^`\n]+?`|[^$`]+|[$`]/g) || [s];
    let acc = '';
    let plainLen = 0;
    for (const part of parts) {
      const isToken = (part.startsWith('$') && part.endsWith('$') && part.length > 1) ||
        (part.startsWith('`') && part.endsWith('`') && part.length > 1);
      if (isToken) {
        if (plainLen + 6 > limit && acc) break;
        acc += part;
        plainLen += Math.min(part.length, 12);
      } else {
        const remain = limit - plainLen;
        if (remain <= 0) break;
        if (part.length <= remain) {
          acc += part;
          plainLen += part.length;
        } else {
          acc += part.slice(0, remain);
          plainLen = limit;
          break;
        }
      }
    }
    return renderInline(acc.trim() + '…');
  }

  // Helpers
  function qStatus(id) { return state.results[id]?.status || ''; }
  function countStatus(list, st) {
    return list.filter(q => st ? qStatus(q.id) === st : Boolean(qStatus(q.id))).length;
  }
  function mistakes() {
    return allQuestions.filter(q => qStatus(q.id) === 'missed');
  }
  function setStatus(q, solved, answer) {
    state.results[q.id] = { status: solved ? 'solved' : 'missed', answer };
    saveState();
    refreshNav();
  }
  function paperQuestions(paperId) {
    return allQuestions.filter(q => q.paper === paperId);
  }
  function paperPoints(list) {
    return list.reduce((s, q) => s + (q.points || 0), 0);
  }
  function hasAnswer(exam, q) {
    const a = exam.answers[q.id];
    if (q.options.length) return Number.isInteger(a);
    return Boolean((typeof a === 'string' && a.trim()) || exam.onPaper[q.id]);
  }
  function needsWrittenGrade(exam, q) {
    return !q.options.length && !q.numeric && !(q.id in exam.grades);
  }
  function isNumericCorrect(q, rawVal) {
    const norm = String(rawVal ?? '').trim().normalize('NFKC').replace('−', '-');
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(norm)) return false;
    return Math.abs(Number(norm) - q.numeric.answer) <= (q.numeric.tolerance ?? 0);
  }
  function examScore(pid) {
    const exam = state.exams[pid];
    let points = 0;
    let remaining = 0;
    for (const q of paperQuestions(pid)) {
      if (q.options.length) {
        if (exam.answers[q.id] === q.correct) points += q.points;
      } else if (q.numeric) {
        if (isNumericCorrect(q, exam.answers[q.id])) points += q.points;
      } else if (exam.grades[q.id] === true) {
        points += q.points;
      } else if (needsWrittenGrade(exam, q)) {
        remaining++;
      }
    }
    return { points, remaining };
  }

  function btn(label, action, value = '', kind = 'secondary', disabled = false, extra = '') {
    return `<button type="button" class="button button-${kind} ${extra}" data-action="${action}" data-value="${esc(value)}"${disabled ? ' disabled' : ''}>${label}</button>`;
  }
  function lnk(label, hash, kind = 'secondary', extra = '') {
    return `<a class="button button-${kind} ${extra}" href="#${hash}">${label}</a>`;
  }
  function favBtn(q) {
    const on = Boolean(state.favorites[q.id]);
    return `<button type="button" class="favorite${on ? ' marked' : ''}" data-action="favorite" data-value="${q.id}" aria-pressed="${on}" title="${on ? '取消收藏' : '收藏此题'}">${on ? '★' : '☆'}</button>`;
  }
  function go(hash) {
    const target = '#' + hash;
    if (location.hash !== target) location.hash = target;
    else render(false);
  }

  function refreshNav() {
    const m = current.mode;
    const sc = current.scope || '';
    const active =
      m === 'papers' || m === 'exam' || m === 'result' || sc.startsWith('paper-') ? 'papers' :
      m === 'topics' || sc.startsWith('topic-') || sc.startsWith('kp-') ? 'topics' :
      m === 'lecture' || m === 'focus' || sc === 'lecture' ? 'lecture' :
      m === 'cheatsheet' ? 'cheatsheet' :
      m === 'mistakes' || sc === 'review' ? 'mistakes' :
      m === 'bank' || sc === 'queue' ? 'bank' : 'home';
    document.querySelectorAll('nav [data-nav]').forEach(a => {
      if (a.dataset.nav === active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const badge = document.querySelector('#mistake-count');
    if (badge) {
      const n = mistakes().length;
      badge.textContent = String(n);
      badge.hidden = !n;
    }
  }

  // Interactive oscilloscope on Home
  function drawWave() {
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
    const x0 = 40;
    const x1 = width - 12;

    if (waveMode === 'tff') {
      const span = (x1 - x0) / 4;
      const clock = [[x0, 0]];
      const output = [[x0, 0]];
      for (let i = 0; i < 4; i++) {
        const edge = x0 + span * (i + 0.23);
        const fall = x0 + span * (i + 0.67);
        ctx.strokeStyle = i === pulse - 1 ? '#cdf28b' : '#2d4d61';
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.moveTo(edge, 10);
        ctx.lineTo(edge, height - 12);
        ctx.stroke();
        clock.push([edge, 0], [edge, 1], [fall, 1], [fall, 0]);
        output.push([edge, i % 2], [edge, (i + 1) % 2]);
      }
      clock.push([x1, 0]);
      output.push([x1, 0]);
      ctx.setLineDash([]);
      ctx.fillStyle = '#c4d8e4';
      ctx.font = '12px Consolas, monospace';
      ctx.fillText('CP', 8, 47);
      ctx.fillText('Q', 12, 112);

      const trace = (pts, offset, color) => {
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], offset);
        for (const [x, v] of pts.slice(1)) ctx.lineTo(x, offset - v * 26);
        ctx.stroke();
      };
      const raised = pulse === 4 ? x1 : x0 + span * (pulse - 0.22);
      for (const [pts, off, col] of [[clock, 56, '#85c3e3'], [output, 120, '#cdf28b']]) {
        ctx.globalAlpha = 0.3;
        trace(pts, off, col);
        ctx.globalAlpha = 1;
        if (pulse) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(x0 - 2, 0, raised - x0 + 4, height);
          ctx.clip();
          trace(pts, off, col);
          ctx.restore();
        }
      }
    } else if (waveMode === 'schmitt') {
      // Noisy sine wave crossing V_T+ (2/3) and V_T- (1/3) -> clean inverted 555 Schmitt output
      const yTop = 18, yMid = 74;
      const vtHigh = yTop + 18, vtLow = yTop + 38;
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#6c8da1';
      ctx.beginPath();
      ctx.moveTo(x0, vtHigh); ctx.lineTo(x1, vtHigh);
      ctx.moveTo(x0, vtLow); ctx.lineTo(x1, vtLow);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#9db7c7';
      ctx.font = '11px Consolas, monospace';
      ctx.fillText('2/3', 6, vtHigh + 4);
      ctx.fillText('1/3', 6, vtLow + 4);
      ctx.fillStyle = '#c4d8e4';
      ctx.fillText('uI', 8, 52);
      ctx.fillText('uO', 8, 124);

      const samples = 140;
      let stateOut = 1;
      const inPts = [];
      const outPts = [];
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const x = x0 + (x1 - x0) * t;
        const val = 0.5 + 0.42 * Math.sin(t * Math.PI * 3.2 - 0.5) + 0.06 * Math.sin(t * 75);
        const yIn = yMid - val * 56;
        inPts.push([x, yIn]);
        if (stateOut === 1 && val >= 0.67) stateOut = 0;
        else if (stateOut === 0 && val <= 0.33) stateOut = 1;
        outPts.push([x, 134 - stateOut * 30]);
      }
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#85c3e3';
      ctx.beginPath();
      inPts.forEach(([x, y], idx) => idx ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.stroke();

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#cdf28b';
      ctx.beginPath();
      outPts.forEach(([x, y], idx) => idx ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.stroke();
    } else {
      // 555 Monostable: negative trigger -> capacitor charge to 2/3 Vcc -> output pulse Tw = 1.1RC
      const trigX = x0 + (x1 - x0) * 0.18;
      const endX = x0 + (x1 - x0) * 0.66;
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = '#4f7187';
      ctx.beginPath();
      ctx.moveTo(trigX, 10); ctx.lineTo(trigX, height - 10);
      ctx.moveTo(endX, 10); ctx.lineTo(endX, height - 10);
      ctx.moveTo(x0, 70); ctx.lineTo(x1, 70);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#c4d8e4';
      ctx.font = '11px Consolas, monospace';
      ctx.fillText('uI', 8, 30);
      ctx.fillText('uC', 8, 86);
      ctx.fillText('uO', 8, 134);
      ctx.fillStyle = '#cdf28b';
      ctx.fillText('Tw = 1.1RC', (trigX + endX) / 2 - 30, 126);

      // uI trigger
      ctx.lineWidth = 2; ctx.strokeStyle = '#85c3e3';
      ctx.beginPath();
      ctx.moveTo(x0, 20); ctx.lineTo(trigX, 20); ctx.lineTo(trigX, 40);
      ctx.lineTo(trigX + 18, 40); ctx.lineTo(trigX + 18, 20); ctx.lineTo(x1, 20);
      ctx.stroke();

      // uC exponential charge
      ctx.strokeStyle = '#f9c76b';
      ctx.beginPath();
      ctx.moveTo(x0, 96); ctx.lineTo(trigX, 96);
      for (let i = 0; i <= 40; i++) {
        const f = i / 40;
        const x = trigX + (endX - trigX) * f;
        const v = 1 - Math.exp(-1.1 * f); // reaches 0.667 at f=1
        ctx.lineTo(x, 96 - (v / 0.667) * 26);
      }
      ctx.lineTo(endX, 96); ctx.lineTo(x1, 96);
      ctx.stroke();

      // uO pulse
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#cdf28b';
      ctx.beginPath();
      ctx.moveTo(x0, 144); ctx.lineTo(trigX, 144); ctx.lineTo(trigX, 114);
      ctx.lineTo(endX, 114); ctx.lineTo(endX, 144); ctx.lineTo(x1, 144);
      ctx.stroke();
    }
  }

  // -------------------------------------------------------
  // Views
  // -------------------------------------------------------
  function renderHome() {
    const done = countStatus(allQuestions);
    const solved = countStatus(allQuestions, 'solved');
    const errCount = mistakes().length;
    const favCount = Object.keys(state.favorites).length;
    const remembered = state.last && byId[state.last.id];
    const startRoute = remembered ? 'practice/all/' + remembered.id : 'practice/past';

    const waveCaptions = {
      tff: ['T′ 触发器二分频', '上升沿翻转 · Q 初态为 0'],
      schmitt: ['555 施密特双阈值整形', '抗干扰 · VT+=2/3VCC, VT−=1/3VCC'],
      mono: ['555 单稳态延时脉冲', '负脉冲触发 · Tw = RC·ln3 ≈ 1.1RC'],
    };

    const chapCards = chapters.map(ch => {
      const list = allQuestions.filter(q => q.chapter === ch.id);
      const chDone = countStatus(list);
      return `<a class="chapter-card${ch.id === 'lecture' ? ' is-lecture' : ''}" href="#practice/ch-${ch.id}">` +
        `<span class="chapter-badge">${esc(ch.symbol)}</span>` +
        `<span class="chapter-info"><strong>${esc(ch.name)}</strong><small>${esc(ch.desc)}</small></span>` +
        `<span class="chapter-meta">${chDone} / ${list.length} 题 ›</span></a>`;
    }).join('');

    const mockPapers = papers.filter(p => p.kind === 'mock');
    const pastPapers = papers.filter(p => p.kind === 'past');

    main.innerHTML = `
      <section class="hero">
        <div>
          <span class="eyebrow">重庆大学 · 微电子与通信工程学院</span>
          <h1>数字电子技术<span>期末全量刷题站</span></h1>
          <p>融合 2013–2023 年 <strong>10 套不重合历年真题</strong>、<strong>7 套 100 分全真模拟卷（含期末模拟测试题 A–E）</strong>、<strong>49 道阎石第 6 版教材作业</strong>与<strong>期末考前重点特训</strong>，配套 85+ 高清电路图（支持点击放大）。</p>
          <div class="button-row">
            ${lnk(remembered ? '继续上次刷题 →' : '开始刷历年真题 →', startRoute, 'primary')}
            ${lnk('120 分钟全真模拟', 'papers', 'secondary')}
            ${lnk('考前重点与规范', 'focus', 'secondary')}
            ${lnk('考前 20 分钟速查', 'cheatsheet', 'secondary')}
          </div>
          <div class="scope-note">共收录 ${allQuestions.length} 题 · 42 个考频锁定知识点 · 10 处原解勘误 · 离线 KaTeX 渲染</div>
        </div>
        <section class="wave-panel" aria-label="交互式脉冲波形演示">
          <div class="wave-tabs">
            <button type="button" class="wave-tab${waveMode === 'tff' ? ' active' : ''}" data-action="wave-mode" data-value="tff">T′ 二分频</button>
            <button type="button" class="wave-tab${waveMode === 'schmitt' ? ' active' : ''}" data-action="wave-mode" data-value="schmitt">施密特整形</button>
            <button type="button" class="wave-tab${waveMode === 'mono' ? ' active' : ''}" data-action="wave-mode" data-value="mono">555 单稳态</button>
          </div>
          <div class="wave-title"><strong>${waveCaptions[waveMode][0]}</strong><span>${waveCaptions[waveMode][1]}</span></div>
          <canvas id="pulse-wave" role="img" aria-label="数字电路波形演示"></canvas>
          <div class="wave-controls">
            <span id="pulse-state">${waveMode === 'tff' ? `第 ${pulse} 拍 · Q = ${pulse % 2}` : '点击上方标签切换波形原理'}</span>
            ${waveMode === 'tff' ? btn(pulse === 4 ? '重置' : '下一拍', 'pulse', '', 'quiet') : ''}
          </div>
        </section>
      </section>

      <section class="kpi-strip" aria-label="学习统计">
        <div class="kpi-card"><strong>${done} / ${allQuestions.length}</strong><span>已评总题数（覆盖真题/模拟/作业）</span><progress max="${allQuestions.length}" value="${done}"></progress></div>
        <div class="kpi-card"><strong>${solved}</strong><span>已掌握题目</span></div>
        <div class="kpi-card"><a href="#mistakes"><strong>${errCount}</strong><span>待重做错题 ›</span></a></div>
        <div class="kpi-card"><a href="#bank"><strong>${favCount}</strong><span>已收藏重点题 ›</span></a></div>
      </section>

      <section class="lecture-banner">
        <div>
          <h3>📌 期末考前重点指南、答题规范与易混术语辨析</h3>
          <p>梳理考场关键注意事项：<strong>禁带计算器（RC 充放电准确列式即可）</strong>、<strong>Verilog 重识读分析（含存储器声明与计数器/分频器代码分析）</strong>、严防状态图/状态表两处规范误区，内置 27 道高频靶向特训题！</p>
        </div>
        <div class="button-row">
          ${lnk('查看考前重点与规范', 'focus', 'primary')}
          ${lnk('直接刷 27 道特训题', 'practice/paper-lecture', 'secondary')}
        </div>
      </section>

      <div class="section-heading"><h2>按章节刷题</h2><p>点击任意章节进入该章真题、教材作业与重点特训混合练习</p></div>
      <section class="chapter-grid">${chapCards}</section>

      <div class="section-heading"><h2>100 分全真模拟与测试卷（7 套 · 各 120 分钟）</h2><p>包含 5 套期末模拟测试题 A–E（全考点无死角覆盖）与 2 套高频/压轴冲刺卷</p></div>
      <section class="paper-grid">
        ${mockPapers.map(renderPaperCard).join('')}
      </section>

      <div class="section-heading"><h2>10 套不重合历年期末真题（2013–2023）</h2><p><a href="#papers" style="color:var(--teal);font-weight:700">查看全部试卷与专项包 →</a></p></div>
      <section class="paper-grid">
        ${pastPapers.slice(0, 6).map(renderPaperCard).join('')}
      </section>
    `;
    drawWave();
  }

  function renderPaperCard(p) {
    const qs = paperQuestions(p.id);
    const exam = state.exams[p.id];
    const answered = exam ? qs.filter(q => hasAnswer(exam, q)).length : 0;
    const statusText = exam
      ? (exam.submitted ? `已交卷 · 得分 ${examScore(p.id).points} / ${paperPoints(qs)}` : `作答中 · 已答 ${answered} / ${qs.length}`)
      : `${qs.length} 题 · ${paperPoints(qs)} 分 · ${p.minutes} 分钟`;
    const primaryBtn = exam?.submitted
      ? lnk('查看成绩', 'result/' + p.id, 'primary', 'button-sm')
      : exam
        ? lnk('继续模拟', 'exam/' + p.id + '/' + (exam.last || ''), 'primary', 'button-sm')
        : btn('限时模拟', 'start-exam', p.id, 'primary', false, 'button-sm');
    return `
      <article class="paper-card${p.kind === 'mock' ? ' mock-card' : ''}">
        <div class="eyebrow">${esc(p.subtitle)}</div>
        <h3>${esc(p.name)}</h3>
        <div class="paper-meta">${esc(statusText)}</div>
        <div class="paper-meta">${esc(p.source)}</div>
        <div class="paper-actions">
          ${primaryBtn}
          ${lnk('逐题练习', 'practice/paper-' + p.id, 'secondary', 'button-sm')}
        </div>
      </article>`;
  }

  function renderPapers() {
    const mockList = papers.filter(p => p.kind === 'mock');
    const pastList = papers.filter(p => p.kind === 'past');
    const specialList = papers.filter(p => p.kind === 'special');
    main.innerHTML = `
      <header class="page-heading">
        <h1>真题试卷与 120 分钟限时模拟</h1>
        <p>单选与判断题交卷自动判分，填空、简答与综合大题交卷后展开高清电路图解析按给分点自评。建议不带计算器练习，模拟真实考场环境。</p>
      </header>
      <div class="section-heading"><h2>全真模拟与测试卷（7 套 · 各 100 分）</h2><p>期末模拟测试题 A–E 全考点闭环覆盖，另附保底 85+ / 压轴 95+ 两套冲刺卷</p></div>
      <section class="paper-grid">${mockList.map(renderPaperCard).join('')}</section>
      <div class="section-heading"><h2>重庆大学历年期末真题（10 套 · 2013–2023）</h2><p>原档缺答案卷均已补全详解，原解错漏均已订正</p></div>
      <section class="paper-grid">${pastList.map(renderPaperCard).join('')}</section>
      <div class="section-heading"><h2>考前特训包 & 教材重点作业整套练</h2><p>按整套刷题或计时自测</p></div>
      <section class="paper-grid">${specialList.map(renderPaperCard).join('')}</section>
    `;
  }

  function filteredQuestions() {
    const words = bankFilters.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return allQuestions.filter(q => {
      const st = qStatus(q.id) || 'new';
      if (bankFilters.source) {
        if (bankFilters.source.startsWith('group:')) {
          if (q.sourceGroup !== bankFilters.source.slice(6)) return false;
        } else if (q.paper !== bankFilters.source) return false;
      }
      if (bankFilters.chapter && q.chapter !== bankFilters.chapter) return false;
      if (bankFilters.type && q.type !== bankFilters.type) return false;
      if (bankFilters.status === 'favorites' && !state.favorites[q.id]) return false;
      if (bankFilters.status && bankFilters.status !== 'favorites' && st !== bankFilters.status) return false;
      if (!words.length) return true;
      const kpText = (q.kps || []).map(id => kpsById[id]?.title || '').join(' ');
      const hay = [q.stem, q.source, q.number, q.type, chaptersById[q.chapter]?.name || '', kpText].join(' ').toLowerCase();
      return words.every(w => hay.includes(w));
    });
  }

  function renderBankList() {
    const list = filteredQuestions();
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    bankPage = Math.min(bankPage, totalPages - 1);
    const slice = list.slice(bankPage * PAGE_SIZE, (bankPage + 1) * PAGE_SIZE);
    const rows = slice.map(q => {
      const st = qStatus(q.id);
      const stTag = st === 'solved'
        ? '<span class="tag tag-green">已掌握</span>'
        : st === 'missed'
          ? '<span class="tag tag-bad">待重做</span>'
          : '<span class="tag">未练</span>';
      const hasImg = q.stem.includes('![') ? '<span class="tag tag-blue">含电路图</span>' : '';
      return `
        <article class="card bank-row">
          <div>
            <div class="bank-labels">
              <span class="tag tag-amber">${esc(q.type)}</span>
              <span class="tag">${esc(chaptersById[q.chapter]?.short || q.chapter)}</span>
              ${hasImg}
              ${stTag}
              <span class="muted">${esc(q.source)}</span>
            </div>
            <div class="bank-stem math-scroll">${mathSafeSnippet(q.stem)}</div>
          </div>
          <div class="bank-row-actions">
            ${favBtn(q)}
            ${btn('练习', 'start-bank', q.id, 'secondary', false, 'button-sm')}
          </div>
        </article>`;
    }).join('');
    const paging = totalPages < 2 ? '' : `
      <div class="bank-pages">
        ${btn('← 上一页', 'bank-page', '-1', 'secondary', bankPage === 0, 'button-sm')}
        <span class="muted">第 ${bankPage + 1} / ${totalPages} 页</span>
        ${btn('下一页 →', 'bank-page', '1', 'secondary', bankPage === totalPages - 1, 'button-sm')}
      </div>`;
    const host = document.querySelector('#bank-list');
    if (!host) return;
    host.innerHTML = `
      <div class="bank-summary">
        <p role="status">匹配 <strong>${list.length}</strong> 道题（总库 ${allQuestions.length} 题）</p>
        <div class="button-row">
          ${btn('顺序刷题', 'start-bank', 'ordered', 'primary', !list.length, 'button-sm')}
          ${btn('随机刷题', 'start-bank', 'shuffle', 'secondary', !list.length, 'button-sm')}
        </div>
      </div>
      ${list.length ? `<div class="bank-rows">${rows}</div>${paging}` : '<div class="card empty"><h2>没有匹配的题目</h2><p class="muted">换个关键词，或点击清空筛选再试。</p></div>'}
    `;
  }

  function renderBank() {
    const types = [...new Set(allQuestions.map(q => q.type))];
    const sourceOpts = [
      ['', '全部来源 (' + allQuestions.length + ')'],
      ...Object.entries(SOURCE_GROUP_LABELS).map(([k, v]) => ['group:' + k, v + ' (' + allQuestions.filter(q => q.sourceGroup === k).length + ')']),
      ...papers.filter(p => p.kind !== 'special').map(p => [p.id, '└ ' + p.name]),
    ];
    const select = (key, label, opts) =>
      `<label class="filter-field">${label}<select data-filter="${key}">` +
      opts.map(([v, t]) => `<option value="${esc(v)}"${bankFilters[key] === v ? ' selected' : ''}>${esc(t)}</option>`).join('') +
      `</select></label>`;

    main.innerHTML = `
      <header class="page-heading">
        <h1>数电全能题库（${allQuestions.length} 题）</h1>
        <p>支持按关键词（如 74161、555、RAM2114、噪声容限、Verilog、卡诺图、自启动）、试卷来源、章节、题型和掌握状态组合筛选。</p>
      </header>
      <section class="card bank-filters" aria-label="题库筛选">
        <div class="bank-search">
          <label class="filter-field">搜索题目 / 芯片 / 知识点
            <input type="search" data-filter="query" placeholder="例如 74161、555、RAM2114、噪声容限、Verilog" value="${esc(bankFilters.query)}">
          </label>
          ${btn('清空筛选', 'clear-bank', '', 'quiet')}
        </div>
        <div class="filter-grid">
          ${select('source', '来源 / 试卷', sourceOpts)}
          ${select('chapter', '章节', [['', '全部章节'], ...chapters.map(c => [c.id, c.name])])}
          ${select('type', '题型', [['', '全部题型'], ...types.map(t => [t, t])])}
          ${select('status', '练习状态', [['', '全部状态'], ['new', '未练'], ['solved', '已掌握'], ['missed', '待重做'], ['favorites', '已收藏']])}
        </div>
      </section>
      <section id="bank-list" aria-label="筛选结果"></section>
    `;
    renderBankList();
  }

  function renderTopics() {
    const topicCards = topics.map(t => {
      const qs = t.questionIds.map(id => byId[id]).filter(Boolean);
      const done = countStatus(qs);
      return `
        <article class="paper-card">
          <div class="eyebrow">${esc(t.desc)}</div>
          <h3>${esc(t.name)}</h3>
          <div class="paper-meta">共 ${qs.length} 题（含 ${t.variantCount} 道精编变式）· 已评 ${done} / ${qs.length}</div>
          <div class="paper-actions">
            ${lnk('刷本专项全部 ' + qs.length + ' 题 →', 'practice/topic-' + t.id, 'primary', 'button-sm')}
          </div>
        </article>`;
    }).join('');

    const visibleKps = kps.filter(k => {
      if (kpTierFilter === 'all') return true;
      if (kpTierFilter === '3') return k.tier.startsWith('★★★');
      if (kpTierFilter === '2') return k.tier.startsWith('★★ ') || k.tier === '★★ 重点';
      if (kpTierFilter === '1') return k.tier.startsWith('★ ') || k.tier === '★ 基础';
      return k.tier === '教材要求';
    });

    const kpCards = visibleKps.map(k => {
      const qs = k.questionIds.map(id => byId[id]).filter(Boolean);
      const badgeClass = k.tier.startsWith('★★★') ? 'tag-bad' : k.tier.startsWith('★★') ? 'tag-amber' : 'tag';
      return `
        <article class="kp-card">
          <div class="bank-labels">
            <span class="tag ${badgeClass}">${esc(k.tier)}</span>
            <span class="tag">${esc(chaptersById[k.chapter]?.short || k.chapter)}</span>
            <span class="muted">真题 ${k.freq} 次 · 大题 ${k.bigFreq} 次</span>
          </div>
          <h3>${esc(k.id)} · ${esc(k.title)}</h3>
          ${k.summary ? `<div class="kp-summary">${renderMd(k.summary)}</div>` : ''}
          <div class="kp-footer">
            <span class="muted">关联原题与作业 ${qs.length} 道（已评 ${countStatus(qs)}）</span>
            ${qs.length ? lnk('直刷本考点 ' + qs.length + ' 题 →', 'practice/kp-' + k.id, 'secondary', 'button-sm') : ''}
          </div>
        </article>`;
    }).join('');

    const errRows = baseBank.errata.map(e => `
      <tr>
        <td><strong>${esc(e.no)}</strong></td>
        <td>${renderInline(e.source)}${e.qid ? `<div style="margin-top:6px">${lnk('查看已订正原题', 'practice/all/' + e.qid, 'secondary', 'button-sm')}</div>` : ''}</td>
        <td style="color:var(--bad)">${renderInline(e.wrong)}</td>
        <td style="color:var(--teal-dark)">${renderInline(e.right)}</td>
      </tr>`).join('');

    main.innerHTML = `
      <header class="page-heading">
        <h1>7 组真题专项、42 考点考频榜与 10 处原解勘误墙</h1>
        <p>按 2013–2023 年 10 套不重合历年期末真题考频排序：三星 17 高频 + 二星 15 重点稳占卷面 80% 以上分值。</p>
      </header>

      <div class="section-heading"><h2>7 组真题专项突破（原题 + 易错变式）</h2><p>集中攻克单一大题模块</p></div>
      <section class="paper-grid">${topicCards}</section>

      <div class="section-heading"><h2>42 个锁定知识点考频榜</h2><p>点击任意考点下方按钮，直接刷该考点的全部历年原题与教材作业</p></div>
      <div class="tab-bar">
        ${[['all', '全部 42 个'], ['3', '★★★ 高频 (17)'], ['2', '★★ 重点 (15)'], ['1', '★ 基础 (7)'], ['0', '教材要求 (3)']].map(([v, l]) =>
          `<button type="button" class="tab-btn${kpTierFilter === v ? ' active' : ''}" data-action="kp-filter" data-value="${v}">${l}</button>`
        ).join('')}
      </div>
      <section class="kp-grid">${kpCards}</section>

      <div class="section-heading"><h2>原版纸质真题答案 10 处高危勘误墙</h2><p>若同时翻看纸质历年题解析，以下 10 题严禁照抄旧错解（本站题库已全部订正）</p></div>
      <section class="block">
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>题源</th><th>原版解析错解</th><th>独立推演正解</th></tr></thead>
            <tbody>${errRows}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderLecture() {
    const doneLec = countStatus(lectureQuestions);
    const syllabusCards = (lectureGuide.syllabus || []).map(item => `
      <article class="card">
        <div class="bank-labels"><span class="tag tag-navy">${esc(item.part)}</span><span class="tag tag-amber">${esc(item.types)}</span></div>
        <ul style="margin:8px 0 0;padding-left:1.3rem;font-size:.89rem">${item.points.map(p => `<li style="margin-top:4px">${renderInline(p)}</li>`).join('')}</ul>
      </article>`).join('');

    const lecCards = lectureGuide.logistics.map(item => `
      <article class="info-card">
        <span class="tag tag-navy">${esc(item.badge)}</span>
        <h3>${esc(item.title)}</h3>
        <p>${renderInline(item.body)}</p>
      </article>`).join('');

    const tbErrs = lectureGuide.textbookErrors.map(e => `
      <article class="card">
        <h3>${renderInline(e.title)}</h3>
        <div class="err-compare">
          <div class="err-wrong"><strong>常见错误：</strong>${renderInline(e.wrong)}</div>
          <div class="err-right"><strong>推荐正确规范：</strong>${renderInline(e.right)}</div>
        </div>
      </article>`).join('');

    const standards = lectureGuide.examStandards.map(st => `
      <article class="card">
        <h3>${esc(st.title)}</h3>
        <ul style="margin:10px 0 0;padding-left:1.3rem">${st.items.map(x => `<li style="margin-top:5px">${renderInline(x)}</li>`).join('')}</ul>
      </article>`).join('');

    const aiErrRows = lectureGuide.aiErrata.map(([bad, good, cat]) =>
      `<tr><td style="color:var(--bad)">${renderInline(bad)}</td><td>${renderInline(good)}</td><td><span class="tag">${esc(cat)}</span></td></tr>`
    ).join('');

    const qRows = lectureQuestions.map(q => {
      const st = qStatus(q.id);
      const badge = st === 'solved' ? '<span class="tag tag-green">已掌握</span>' : st === 'missed' ? '<span class="tag tag-bad">待重做</span>' : '<span class="tag">未练</span>';
      return `
        <article class="card bank-row">
          <div>
            <div class="bank-labels">
              <span class="tag tag-amber">${esc(q.type)}</span>
              <span class="tag">${esc(chaptersById[q.chapter]?.short || '特训')}</span>
              ${badge}
              <span class="muted">${esc(q.source)}</span>
            </div>
            <div class="bank-stem math-scroll">${mathSafeSnippet(q.stem, 150)}</div>
          </div>
          <div class="bank-row-actions">
            ${lnk('练习 →', 'practice/paper-lecture/' + q.id, 'secondary', 'button-sm')}
          </div>
        </article>`;
    }).join('');

    main.innerHTML = `
      <header class="page-heading">
        <h1>${esc(lectureGuide.meta.title)}</h1>
        <p>${esc(lectureGuide.meta.subtitle)}</p>
      </header>

      <div class="lecture-banner" style="margin-top:0">
        <div>
          <h3>期末高频重点靶向特训题库（共 ${lectureQuestions.length} 题 · 已评 ${doneLec} 题）</h3>
          <p>覆盖历年老卷较少出现但考核大纲明确点名的题型：噪声容限英文符号计算、一次翻转完整表述、三大 ADC/触发器/串行与超前进位加法器分点简答、影响 AD/DA 速度与精度因素、RC 充放电免计算器列式、Verilog <code class="inline-code">reg [7:0] ram [127:0]</code> 数组与计数器/分频器代码分析、环形/扭环形循环数、35 进制 BCD 计数器、8421BCD 电子抽奖电路与开放式顶层框图设计。</p>
        </div>
        <div class="button-row">
          ${lnk('顺序开刷 ' + lectureQuestions.length + ' 道特训题 →', 'practice/paper-lecture', 'primary')}
          ${btn('90 分钟特训自测', 'start-exam', 'lecture', 'secondary')}
        </div>
      </div>

      <div class="section-heading"><h2>四篇章考核大纲与题型分布</h2><p>按篇章明确“选填 / 简答 / 分析设计”考查边界，复习有的放矢</p></div>
      <section class="info-grid-2">${syllabusCards}</section>

      <div class="section-heading"><h2>考前注意事项与命题趋势（6 条必读）</h2></div>
      <section class="info-grid">${lecCards}</section>

      <div class="section-heading"><h2>教材例题两处常见规范误区辨析</h2></div>
      <section class="info-grid-2">${tbErrs}</section>

      <div class="section-heading"><h2>考场答题硬规范（波形图 + 简答题给分法）</h2></div>
      <section class="info-grid-2">${standards}</section>

      <div class="section-heading"><h2>高频易混术语与概念防错对照表</h2><p>梳理复习中最容易写混、记反的核心专业术语与概念口径</p></div>
      <section class="block">
        <div class="table-wrap">
          <table>
            <thead><tr><th>常见误写 / 易混误区</th><th>准确概念与考场口径</th><th>所属模块</th></tr></thead>
            <tbody>${aiErrRows}</tbody>
          </table>
        </div>
      </section>

      <div class="section-heading"><h2>${lectureQuestions.length} 道考前高频特训题清单</h2><p>点击任意题直达练习</p></div>
      <section class="bank-rows">${qRows}</section>
    `;
  }

  function renderCheatsheet() {
    const tabs = [
      ['formulas', '全书高频公式墙'],
      ['chips', '10 颗 MSI 芯片引脚速查'],
      ['warmup', '考前 10 题快问快答'],
      ['redlines', '8 条防丢分红线 & 48h 路线'],
      ['lessons', '8 专题精讲卡片'],
    ];

    let body = '';
    if (cheatTab === 'formulas') {
      body = lectureGuide.formulaGroups.map(g => `
        <section class="block">
          <h2>${esc(g.title)}</h2>
          <div class="table-wrap">
            <table>
              <thead><tr>${g.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
              <tbody>${g.rows.map(r => `<tr>${r.map(c => `<td>${renderInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </section>`).join('');
    } else if (cheatTab === 'chips') {
      body = `
        <section class="block">
          <h2>考场 10 颗常考 MSI 芯片引脚与做题套路速查表</h2>
          <p class="muted" style="margin-bottom:12px">考试会提供 74160/161 等芯片功能表与符号，但考前把这 10 颗芯片的有效电平与套路烂熟于心，做大题能省一半时间！</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>芯片型号</th><th>器件类型</th><th>关键控制引脚与有效电平</th><th>核心公式 / 考场做题套路</th></tr></thead>
              <tbody>
                ${lectureGuide.chips.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td>${renderInline(r[1])}</td><td>${renderInline(r[2])}</td><td>${renderInline(r[3])}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>
        <section class="block">
          <h2>高频内部结构参考图（点击可放大）</h2>
          <div class="info-grid-2">
            ${[
              ['./img/图PPT-7-555内部结构.png', '555 定时器内部结构与 1/3、2/3 分压'],
              ['./img/图PPT-5-主从JK一次翻转.png', '主从 JK 触发器一次翻转原理'],
              ['./img/图PPT-6-74161防毛刺清零.png', '74161 同步置数与防毛刺清零'],
              ['./img/图10-1-存储器与PAL.png', '存储器与 PROM/PLA/PAL 阵列结构'],
            ].map(([src, cap]) => `
              <figure class="diagram-box" style="margin:0">
                <button type="button" class="diagram-btn" data-zoom="${src}" data-caption="${cap}" style="width:100%">
                  <img src="${src}" alt="${cap}" loading="lazy">
                  <span>🔍 ${cap}</span>
                </button>
              </figure>`).join('')}
          </div>
        </section>`;
    } else if (cheatTab === 'warmup') {
      body = `
        <section class="warmup-list">
          ${baseBank.warmup.map(w => `
            <article class="warmup-item">
              <div><strong>第 ${w.no} 题：</strong>${renderInline(w.q)}</div>
              <details>
                <summary>展开核对答案与推导</summary>
                <div class="warmup-ans">${renderMd(w.a)}</div>
              </details>
            </article>`).join('')}
        </section>`;
    } else if (cheatTab === 'redlines') {
      body = `
        <section class="block">
          <h2>考场防丢分 8 条红线</h2>
          <ol class="redline-list">${lectureGuide.redlines.map(r => `<li>${renderInline(r)}</li>`).join('')}</ol>
        </section>
        <section class="block">
          <h2>48 小时保底 70+ / 冲刺 90+ 速成路线</h2>
          <div class="info-grid-2">
            ${lectureGuide.studyPlan.map(([stage, goal, detail]) => `
              <article class="info-card">
                <span class="tag tag-green">${esc(stage)}</span>
                <h3>${esc(goal)}</h3>
                <p>${renderInline(detail)}</p>
              </article>`).join('')}
          </div>
        </section>`;
    } else {
      body = legacyLessons.map(ls => `
        <section class="block">
          <div class="section-heading" style="margin:0 0 10px">
            <h2>${esc(ls.title)}</h2>
            <span class="muted">${esc((ls.sources || [])[0] || '')}</span>
          </div>
          <p class="muted" style="margin-bottom:10px">${esc(ls.summary)}</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>核心概念</th><th>要点说明</th></tr></thead>
              <tbody>${ls.concepts.map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join('')}</tbody>
            </table>
          </div>
          <p style="margin-top:10px;font-size:.86rem;color:var(--bad)"><strong>易错提醒：</strong>${esc(ls.pitfalls.join(' '))}</p>
        </section>`).join('');
    }

    main.innerHTML = `
      <header class="page-heading">
        <h1>考前 20 分钟一页纸急救速查</h1>
        <p>整合全书必背公式（含 RC 充放电通用公式与门电路噪声容限）、10 颗 MSI 芯片引脚、10 道热身快测与考场 8 条红线。</p>
      </header>
      <div class="tab-bar">
        ${tabs.map(([id, label]) => `<button type="button" class="tab-btn${cheatTab === id ? ' active' : ''}" data-action="cheat-tab" data-value="${id}">${label}</button>`).join('')}
      </div>
      ${body}
    `;
  }

  function renderMistakes() {
    const list = mistakes();
    if (!list.length) {
      main.innerHTML = `
        <header class="page-heading"><h1>错题本</h1><p>做错的客观题和自评标记“待重做”的大题会自动收录在这里，重做掌握后自动移出。</p></header>
        <section class="card empty">
          <h2>暂无待重做题目</h2>
          <p class="muted">先去刷一套真题、模拟卷或考前重点特训题吧！</p>
          <div class="button-row">${lnk('去刷历年真题', 'practice/past', 'primary')}${lnk('刷考前特训', 'practice/paper-lecture', 'secondary')}</div>
        </section>`;
      return;
    }
    main.innerHTML = `
      <header class="page-heading"><h1>错题本（${list.length} 题）</h1><p>重做答对或标记“已掌握”后，题目将自动从错题本移除。</p></header>
      <div class="button-row">${btn('一键重练全部 ' + list.length + ' 道错题 →', 'start-review', '', 'primary')}</div>
      <div class="mistake-list">
        ${list.map(q => `
          <article class="card mistake-row">
            <div>
              <h3>${esc(q.source)}</h3>
              <p>${esc(chaptersById[q.chapter]?.name || '')} · ${esc(q.type)}</p>
            </div>
            ${btn('重做', 'start-review', q.id, 'secondary', false, 'button-sm')}
          </article>`).join('')}
      </div>`;
  }

  // -------------------------------------------------------
  // Practice & Timed Exam Engine
  // -------------------------------------------------------
  function scopeQuestions(scope) {
    if (scope === 'all') return allQuestions;
    if (scope === 'past') return allQuestions.filter(q => q.sourceGroup === 'past');
    if (scope === 'queue') return state.queue.map(id => byId[id]).filter(Boolean);
    if (scope === 'review') return state.review.map(id => byId[id]).filter(Boolean);
    if (scope.startsWith('paper-')) return paperQuestions(scope.slice(6));
    if (scope.startsWith('ch-')) return allQuestions.filter(q => q.chapter === scope.slice(3));
    if (scope.startsWith('topic-')) return (topicsById[scope.slice(6)]?.questionIds || []).map(id => byId[id]).filter(Boolean);
    if (scope.startsWith('kp-')) return (kpsById[scope.slice(3)]?.questionIds || []).map(id => byId[id]).filter(Boolean);
    return allQuestions;
  }

  function scopeTitle(scope) {
    if (scope === 'all') return '全部数电题库';
    if (scope === 'past') return '10 套历年期末真题';
    if (scope === 'queue') return '题库筛选选练';
    if (scope === 'review') return '错题本重练';
    if (scope.startsWith('paper-')) return (papersById[scope.slice(6)]?.name || '试卷') + ' · 逐题练习';
    if (scope.startsWith('ch-')) return chaptersById[scope.slice(3)]?.name || '章节练习';
    if (scope.startsWith('topic-')) return topicsById[scope.slice(6)]?.name || '专项练习';
    if (scope.startsWith('kp-')) {
      const k = kpsById[scope.slice(3)];
      return k ? `考点 ${k.id} · ${k.title}` : '考点刷题';
    }
    return '数电练习';
  }

  function renderNavigator(list, curIdx, exam) {
    const statusOf = q => {
      if (!exam) return qStatus(q.id);
      if (!exam.submitted) return hasAnswer(exam, q) ? 'entered' : '';
      if (q.options.length) return exam.answers[q.id] === q.correct ? 'solved' : 'missed';
      if (q.numeric) return isNumericCorrect(q, exam.answers[q.id]) ? 'solved' : 'missed';
      return exam.grades[q.id] === true ? 'solved' : exam.grades[q.id] === false ? 'missed' : 'entered';
    };
    const rated = list.filter(q => exam && !exam.submitted ? hasAnswer(exam, q) : ['solved', 'missed'].includes(statusOf(q))).length;
    return `
      <aside class="card navigator" aria-label="答题卡">
        <div class="section-heading" style="margin:0 0 8px"><h2>答题卡</h2><p>${rated} / ${list.length}</p></div>
        <progress max="${list.length}" value="${rated}"></progress>
        <div class="nav-grid">
          ${list.map((it, i) => `
            <button type="button" class="nav-number ${statusOf(it)}" data-action="jump" data-value="${it.id}"${i === curIdx ? ' aria-current="step"' : ''}>${i + 1}</button>
          `).join('')}
        </div>
        <div class="nav-legend">${exam && !exam.submitted ? '蓝色 · 已作答或标记' : '绿色 · 已掌握　红色 · 待重做'}</div>
      </aside>`;
  }

  function renderQuestionView(list, q, title, exam) {
    current.list = list;
    current.q = q;
    const idx = list.indexOf(q);
    const showSol = exam ? exam.submitted : revealed;
    const status = exam
      ? (q.options.length ? (exam.answers[q.id] === q.correct ? 'solved' : 'missed') :
        q.numeric ? (isNumericCorrect(q, exam.answers[q.id]) ? 'solved' : 'missed') :
        exam.grades[q.id] === true ? 'solved' : exam.grades[q.id] === false ? 'missed' : '')
      : qStatus(q.id);
    const ans = exam ? exam.answers[q.id] : selected;

    // Options or Numeric or Draft Area
    let interactiveHtml = '';
    if (q.options.length) {
      const longOpts = q.options.some(o => o.length > 26);
      interactiveHtml = `<div class="option-list${longOpts ? ' single-col' : ''}">` +
        q.options.map((opt, i) => {
          const isPicked = ans === i;
          const cls = showSol && i === q.correct ? ' correct' : showSol && isPicked ? ' incorrect' : isPicked ? ' selected' : '';
          return `<button type="button" class="option${cls}" data-action="choose" data-value="${i}"${showSol ? ' disabled' : ''}>` +
            `<span class="option-letter">${LETTERS[i]}</span><span>${renderInline(opt)}</span></button>`;
        }).join('') + `</div>`;
    } else if (q.numeric) {
      const val = exam ? (exam.answers[q.id] ?? '') : numericInput;
      interactiveHtml = `<div class="numeric-box"><label>填入数值（${esc(q.numeric.unit)}）：</label>` +
        `<input type="text" inputmode="decimal" data-numeric="${q.id}" value="${esc(val)}"${showSol ? ' readonly' : ''} placeholder="输入数字"></div>`;
    } else if (exam) {
      interactiveHtml = `<label for="draft-box" class="text-label">作答草稿（建议大题在白纸上演草并标记已答）</label>` +
        `<textarea id="draft-box" class="draft-area" data-answer="${q.id}"${exam.submitted ? ' readonly' : ''} placeholder="可记录关键逻辑式、状态循环或数值结果">${esc(exam.answers[q.id] ?? '')}</textarea>` +
        (!exam.submitted ? `<div class="button-row" style="margin-bottom:12px">${btn(exam.onPaper[q.id] ? '✓ 已标记纸上作答' : '标记纸上已答', 'on-paper', '', exam.onPaper[q.id] ? 'primary' : 'quiet', false, 'button-sm')}</div>` : '');
    }

    // Solution panel
    let solHtml = '';
    if (showSol) {
      const ansTitle = status === 'solved' ? '已掌握' : status === 'missed' ? '待重做' : '参考解析';
      const corrBadge = q.options.length && Number.isInteger(q.correct) ? ` · 正确答案 ${LETTERS[q.correct]}` : '';
      const kpLinks = (q.kps || []).map(kid => kpsById[kid] ? `<a class="tag tag-green" href="#practice/kp-${kid}">考点 ${kid} · ${esc(kpsById[kid].title.slice(0, 18))}</a>` : '').join('');
      solHtml = `
        <section class="answer-panel ${status === 'solved' ? 'good' : status === 'missed' ? 'bad' : ''}" aria-live="polite">
          <h3>${ansTitle}${corrBadge}</h3>
          <div>${renderMd(q.solution)}</div>
          ${kpLinks ? `<div class="bank-labels" style="margin-top:12px">${kpLinks}</div>` : ''}
        </section>`;
    }

    const backRoute = current.scope === 'review' ? 'mistakes'
      : current.scope === 'queue' ? 'bank'
      : current.scope.startsWith('topic-') || current.scope.startsWith('kp-') ? 'topics'
      : current.scope === 'paper-lecture' ? 'focus'
      : current.scope.startsWith('paper-') ? 'papers'
      : 'home';
    const backLabel = { mistakes: '返回错题本', bank: '返回题库', topics: '返回专项与考点', focus: '返回考前重点', papers: '返回试卷列表', home: '返回大厅' }[backRoute];

    const topRight = exam
      ? (exam.submitted ? lnk('返回成绩单', 'result/' + q.paper, 'secondary', 'button-sm') : `<span class="timer" id="timer"></span>${btn('交卷', 'submit', '', 'primary', false, 'button-sm')}`)
      : lnk(backLabel, backRoute, 'quiet', 'button-sm');

    let mainAction = '';
    if (!exam && !showSol) {
      if (q.options.length) mainAction = btn('提交答案', 'grade-choice', '', 'primary', !Number.isInteger(selected));
      else if (q.numeric) mainAction = btn('核对数值', 'grade-numeric', '', 'primary', !numericInput.trim());
      else mainAction = btn('展开完整解析与答案', 'reveal', '', 'primary');
    } else if (!exam && showSol && (q.options.length || q.numeric)) {
      mainAction = btn('再做一次', 'retry-question', '', 'secondary');
    }
    if (showSol && !q.options.length && !q.numeric) {
      mainAction =
        btn(`会做 · ${exam ? q.points + ' 分' : '已掌握'}`, 'grade-written', 'yes', status === 'solved' ? 'primary' : 'secondary') +
        btn(`待巩固 · ${exam ? '0 分' : '加入错题本'}`, 'grade-written', 'no', status === 'missed' ? 'danger' : 'quiet');
    }

    const nextBtn = idx < list.length - 1
      ? btn('下一题 →', 'jump', list[idx + 1].id, 'secondary')
      : (exam && !exam.submitted ? '' : lnk('完成本轮练习', exam ? 'result/' + q.paper : backRoute, 'primary'));

    main.innerHTML = `
      <div class="session-head">
        <div>
          <div class="eyebrow">${exam ? (exam.submitted ? '交卷后自评' : '限时模拟') : '逐题练习'} · 第 ${idx + 1} / ${list.length} 题</div>
          <h1>${esc(title)}</h1>
        </div>
        <div class="button-row">${topRight}</div>
      </div>
      <div class="practice-layout">
        <article class="card question-card">
          <div class="question-meta">
            <span class="tag tag-amber">${esc(q.type)}</span>
            <span class="tag">${esc(chaptersById[q.chapter]?.short || q.chapter)}</span>
            <span class="tag">${esc(q.source)}</span>
            ${exam ? `<span class="tag tag-blue">${q.points} 分</span>` : ''}
            ${!exam || exam.submitted ? favBtn(q) : ''}
          </div>
          <div class="question-text">${renderMd(q.stem)}</div>
          ${interactiveHtml}
          ${solHtml}
          <div class="question-footer">
            <div class="button-row">
              ${idx > 0 ? btn('← 上一题', 'jump', list[idx - 1].id, 'quiet') : ''}
              ${mainAction}
            </div>
            <div class="button-row">${nextBtn}</div>
          </div>
          <div class="kbd-hint">快捷键：<code>←</code> / <code>→</code> 切题 · 点击任意电路图可全屏放大查看引脚细节</div>
        </article>
        ${renderNavigator(list, idx, exam)}
      </div>`;
  }

  function renderResult(pid) {
    const p = papersById[pid];
    const exam = state.exams[pid];
    const qs = paperQuestions(pid);
    const sc = examScore(pid);
    const pending = qs.find(q => needsWrittenGrade(exam, q));
    const startId = pending?.id || qs[0]?.id || '';
    main.innerHTML = `
      <section class="card result-summary">
        <div class="eyebrow">模拟成绩单</div>
        <h1>${esc(p.name)}</h1>
        <div class="result-score">${sc.points} / ${paperPoints(qs)}</div>
        <p class="muted">${sc.remaining ? `客观题已自动判分，还有 ${sc.remaining} 道大题待对照解析自评` : '全卷所有题目均已评分完毕'}</p>
        <div class="button-row">
          ${lnk(sc.remaining ? '去自评大题 →' : '回看全卷解析', `exam/${pid}/${startId}`, 'primary')}
          ${btn('重开本卷模拟', 'restart-exam', pid, 'secondary')}
          ${lnk('返回试卷列表', 'papers', 'quiet')}
        </div>
      </section>`;
  }

  function startExam(pid) {
    const qs = paperQuestions(pid);
    if (!qs.length) return;
    state.exams[pid] = { startedAt: Date.now(), answers: {}, onPaper: {}, grades: {}, submitted: false, last: qs[0].id };
    saveState();
    go(`exam/${pid}/${qs[0].id}`);
  }

  function submitExam(pid) {
    const exam = state.exams[pid];
    if (!exam || exam.submitted) return;
    if (confirmDialog.open) confirmDialog.close('cancel');
    exam.submitted = true;
    paperQuestions(pid).forEach(q => {
      if (q.options.length) {
        const ok = exam.answers[q.id] === q.correct;
        state.results[q.id] = { status: ok ? 'solved' : 'missed', answer: exam.answers[q.id] };
      } else if (q.numeric) {
        const ok = isNumericCorrect(q, exam.answers[q.id]);
        state.results[q.id] = { status: ok ? 'solved' : 'missed', answer: exam.answers[q.id] };
      }
    });
    saveState();
    go('result/' + pid);
  }

  function tick(pid) {
    const el = document.querySelector('#timer');
    const exam = state.exams[pid];
    if (!el || !exam) return;
    const mins = papersById[pid]?.minutes || 120;
    const rest = Math.max(0, Math.ceil((exam.startedAt + mins * 60000 - Date.now()) / 1000));
    if (!rest) {
      submitExam(pid);
      return;
    }
    const mm = String(Math.floor(rest / 60)).padStart(2, '0');
    const ss = String(rest % 60).padStart(2, '0');
    el.textContent = `${mm}:${ss}`;
    el.classList.toggle('expired', rest < 300);
  }

  function redraw(qid) {
    history.replaceState(null, '', `#${current.mode}/${current.scope}/${qid}`);
    render(false);
  }

  function render(resetSelection = true) {
    clearInterval(clockId);
    const [mode = 'home', scope = '', id = ''] = (location.hash.slice(1) || 'home').split('/');
    if (resetSelection) {
      selected = null;
      numericInput = '';
      revealed = false;
    }
    current = { mode, scope, list: [], q: null };

    if (mode === 'bank') {
      renderBank();
    } else if (mode === 'papers') {
      renderPapers();
    } else if (mode === 'topics') {
      renderTopics();
    } else if (mode === 'lecture' || mode === 'focus') {
      renderLecture();
    } else if (mode === 'cheatsheet') {
      renderCheatsheet();
    } else if (mode === 'mistakes') {
      renderMistakes();
    } else if (mode === 'practice') {
      const list = scopeQuestions(scope);
      if (!list.length) {
        current.mode = scope === 'review' ? 'mistakes' : 'bank';
        if (current.mode === 'mistakes') renderMistakes();
        else renderBank();
      } else {
        const q = list.find(it => it.id === id) || list.find(it => !qStatus(it.id)) || list[0];
        if (scope !== 'review') {
          state.last = { id: q.id };
          saveState();
        }
        renderQuestionView(list, q, scopeTitle(scope), null);
      }
    } else if (mode === 'exam') {
      const p = papersById[scope];
      const exam = state.exams[scope];
      if (!p || !exam) {
        current.mode = 'papers';
        renderPapers();
      } else {
        const list = paperQuestions(scope);
        const q = list.find(it => it.id === id) || list[0];
        exam.last = q.id;
        saveState();
        renderQuestionView(list, q, p.name, exam);
        if (!exam.submitted) {
          tick(scope);
          clockId = setInterval(() => tick(scope), 1000);
        }
      }
    } else if (mode === 'result') {
      if (papersById[scope] && state.exams[scope]?.submitted) renderResult(scope);
      else {
        current.mode = 'papers';
        renderPapers();
      }
    } else {
      current.mode = 'home';
      renderHome();
    }

    refreshNav();
    if (resetSelection) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.focus({ preventScroll: true });
    }
  }

  function ask(title, detail, actionLabel, fn) {
    confirmAction = fn;
    document.querySelector('#confirm-title').textContent = title;
    document.querySelector('#confirm-detail').textContent = detail;
    document.querySelector('#confirm-action').textContent = actionLabel;
    confirmDialog.showModal();
  }

  confirmDialog.addEventListener('close', () => {
    if (confirmDialog.returnValue === 'confirm') confirmAction?.();
    confirmAction = null;
    confirmDialog.returnValue = '';
  });

  document.querySelector('#img-dialog-close').addEventListener('click', () => imgDialog.close());
  imgDialog.addEventListener('click', e => {
    if (e.target === imgDialog) imgDialog.close();
  });

  main.addEventListener('input', e => {
    if (e.target.dataset.filter === 'query') {
      bankFilters.query = e.target.value;
      bankPage = 0;
      renderBankList();
      return;
    }
    if (e.target.dataset.numeric) {
      if (current.mode === 'exam') {
        state.exams[current.scope].answers[e.target.dataset.numeric] = e.target.value;
        saveState();
      } else {
        numericInput = e.target.value;
        const submitBtn = main.querySelector('[data-action="grade-numeric"]');
        if (submitBtn) submitBtn.disabled = !numericInput.trim();
      }
      return;
    }
    const ansId = e.target.dataset.answer;
    if (ansId && current.mode === 'exam') {
      state.exams[current.scope].answers[ansId] = e.target.value;
      saveState();
    }
  });

  main.addEventListener('change', e => {
    const f = e.target.dataset.filter;
    if (!f || e.target.matches('input')) return;
    bankFilters[f] = e.target.value;
    bankPage = 0;
    renderBankList();
  });

  main.addEventListener('click', e => {
    // Zoom diagram
    const zoomBtn = e.target.closest('[data-zoom]');
    if (zoomBtn) {
      imgEl.src = zoomBtn.dataset.zoom;
      imgEl.alt = zoomBtn.dataset.caption || '电路图';
      imgCaption.textContent = zoomBtn.dataset.caption || '电路图原图';
      imgDialog.showModal();
      return;
    }

    const trigger = e.target.closest('button[data-action]');
    if (!trigger) return;
    const { action, value } = trigger.dataset;
    const q = current.q;
    const exam = current.mode === 'exam' ? state.exams[current.scope] : null;

    switch (action) {
      case 'wave-mode':
        waveMode = value;
        pulse = 0;
        renderHome();
        break;
      case 'pulse':
        pulse = (pulse + 1) % 5;
        document.querySelector('#pulse-state').textContent = `第 ${pulse} 拍 · Q = ${pulse % 2}`;
        trigger.textContent = pulse === 4 ? '重置' : '下一拍';
        drawWave();
        break;
      case 'kp-filter':
        kpTierFilter = value;
        renderTopics();
        break;
      case 'cheat-tab':
        cheatTab = value;
        renderCheatsheet();
        break;
      case 'clear-bank':
        Object.assign(bankFilters, defaultFilters);
        bankPage = 0;
        renderBank();
        break;
      case 'bank-page':
        bankPage = Math.max(0, bankPage + Number(value));
        renderBankList();
        document.querySelector('#bank-list')?.scrollIntoView({ block: 'start' });
        break;
      case 'start-bank': {
        const ids = filteredQuestions().map(item => item.id);
        if (!ids.length) return;
        if (value === 'shuffle') {
          for (let j = ids.length - 1; j > 0; j--) {
            const k = Math.floor(Math.random() * (j + 1));
            [ids[j], ids[k]] = [ids[k], ids[j]];
          }
        }
        state.queue = ids;
        saveState();
        go('practice/queue/' + (ids.includes(value) ? value : ids[0]));
        break;
      }
      case 'favorite':
        if (state.favorites[value]) delete state.favorites[value];
        else state.favorites[value] = true;
        saveState();
        if (current.mode === 'bank') renderBankList();
        else if (q) redraw(q.id);
        break;
      case 'start-review': {
        const ids = mistakes().map(item => item.id);
        if (!ids.length) return;
        if (value && ids.includes(value)) {
          ids.splice(ids.indexOf(value), 1);
          ids.unshift(value);
        }
        state.review = ids;
        saveState();
        go('practice/review/' + ids[0]);
        break;
      }
      case 'start-exam': {
        const p = papersById[value];
        if (!p) return;
        ask(`开始 ${p.minutes} 分钟限时模拟？`, `《${p.name}》倒计时在切换页面后会继续走时，交卷后自动判分客观题并可逐题自评大题。`, '开始答题', () => startExam(value));
        break;
      }
      case 'restart-exam':
        ask('重开这套模拟卷？', '当前卷的作答记录将被重置，错题本与题库记录会保留。', '重开模拟', () => startExam(value));
        break;
      case 'submit': {
        const pid = current.scope;
        const blank = current.list.filter(item => !hasAnswer(exam, item)).length;
        ask('确认交卷？', blank ? `还有 ${blank} 道题未作答/未标记。交卷后即可展开全卷解析并自评大题。` : '交卷后客观题自动计分，大题对照解析按步骤自评。', '确认交卷', () => submitExam(pid));
        break;
      }
      case 'jump':
        go(`${current.mode}/${current.scope}/${value}`);
        break;
      case 'choose': {
        if (exam?.submitted || revealed) return;
        const idx = Number(value);
        if (exam) {
          exam.answers[q.id] = idx;
          saveState();
        } else {
          selected = idx;
        }
        redraw(q.id);
        break;
      }
      case 'on-paper':
        exam.onPaper[q.id] = !exam.onPaper[q.id];
        saveState();
        redraw(q.id);
        break;
      case 'grade-choice':
        if (!Number.isInteger(selected)) return;
        setStatus(q, selected === q.correct, selected);
        revealed = true;
        redraw(q.id);
        break;
      case 'grade-numeric':
        if (!numericInput.trim()) return;
        setStatus(q, isNumericCorrect(q, numericInput), numericInput);
        revealed = true;
        redraw(q.id);
        break;
      case 'reveal':
        revealed = true;
        redraw(q.id);
        break;
      case 'grade-written':
        if (current.mode === 'exam' && exam) exam.grades[q.id] = value === 'yes';
        setStatus(q, value === 'yes');
        redraw(q.id);
        break;
      case 'retry-question':
        selected = null;
        numericInput = '';
        revealed = false;
        redraw(q.id);
        break;
    }
  });

  // Keyboard shortcuts during practice/exam
  window.addEventListener('keydown', e => {
    if (imgDialog.open || confirmDialog.open) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (!current.q || !current.list.length) return;
    const idx = current.list.indexOf(current.q);
    if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      go(`${current.mode}/${current.scope}/${current.list[idx - 1].id}`);
    } else if (e.key === 'ArrowRight' && idx < current.list.length - 1) {
      e.preventDefault();
      go(`${current.mode}/${current.scope}/${current.list[idx + 1].id}`);
    }
  });

  document.querySelector('.skip-link')?.addEventListener('click', e => {
    e.preventDefault();
    main.focus();
    main.scrollIntoView();
  });
  window.addEventListener('hashchange', () => render(true));
  window.addEventListener('resize', drawWave);
  render(true);
})();

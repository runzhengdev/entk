(() => {
  'use strict';

  const STORAGE_KEY = 'entk-progress-v1';
  const THEME_KEY = 'entk-theme-v1';
  const sections = {
    all: { name: '全部板块', short: '全部', note: '混合练习' },
    reading: { name: '时文选择', short: '时文选择', note: '四选一' },
    matching: { name: '选择匹配', short: '选择匹配', note: '英中对应' },
    phoenix: { name: '凤凰职高', short: '凤凰职高', note: '介词四选一' }
  };
  const $ = id => document.getElementById(id);
  const bankById = new Map(QUESTION_BANK.map(question => [question.id, question]));
  const state = { unit: 'all', section: 'all', session: null, progress: loadProgress() };

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        attempted: Number.isFinite(parsed.attempted) ? parsed.attempted : 0,
        correct: Number.isFinite(parsed.correct) ? parsed.correct : 0,
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds.filter(id => bankById.has(id)) : []
      };
    } catch { return { attempted: 0, correct: 0, wrongIds: [] }; }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress)); } catch { /* Browser storage may be unavailable. */ }
  }

  function shuffled(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function makeButton(text, className, handler) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = text;
    button.addEventListener('click', handler);
    return button;
  }

  function renderControls() {
    const unitContainer = $('unit-options');
    unitContainer.replaceChildren();
    ['all', 'U1', 'U2', 'U3'].forEach(unit => {
      const button = makeButton(unit === 'all' ? '全部' : unit, 'choice-button', () => {
        state.unit = unit;
        renderControls();
        updateSetup();
      });
      button.setAttribute('aria-pressed', String(state.unit === unit));
      unitContainer.append(button);
    });
    const sectionContainer = $('section-options');
    sectionContainer.replaceChildren();
    Object.entries(sections).forEach(([key, info]) => {
      const button = makeButton('', 'section-button', () => {
        state.section = key;
        renderControls();
        updateSetup();
      });
      const strong = document.createElement('strong');
      strong.textContent = info.short;
      const small = document.createElement('small');
      small.textContent = info.note;
      button.append(strong, small);
      button.setAttribute('aria-pressed', String(state.section === key));
      sectionContainer.append(button);
    });
  }

  function filteredQuestions() {
    return QUESTION_BANK.filter(question =>
      (state.unit === 'all' || question.unit === state.unit) &&
      (state.section === 'all' || question.section === state.section) &&
      (!$('wrong-only').checked || state.progress.wrongIds.includes(question.id))
    );
  }

  function updateSetup() {
    const progress = state.progress;
    $('total-questions').textContent = QUESTION_BANK.length;
    $('attempt-count').textContent = progress.attempted;
    $('accuracy-rate').textContent = progress.attempted ? `${Math.round(progress.correct / progress.attempted * 100)}%` : '—';
    $('wrong-count').textContent = progress.wrongIds.length;
    const count = filteredQuestions().length;
    const limit = $('question-limit').value;
    const planned = limit === 'all' ? count : Math.min(count, Number(limit));
    $('selection-summary').textContent = count ? `题库 ${count} 题 · 本轮 ${planned} 题` : ($('wrong-only').checked ? '该范围暂无错题' : '该范围暂无题目');
    $('start-button').disabled = planned === 0;
  }

  function makeRoundQuestion(question) {
    const options = question.section === 'matching'
      ? QUESTION_BANK.filter(item => item.section === 'matching' && item.unit === question.unit).map(item => ({ text: item.translation, correct: item.id === question.id }))
      : question.choices.map((text, index) => ({ text, correct: index === question.answer }));
    return { question, options: shuffled(options), selected: null };
  }

  function beginSession(ids = null) {
    const candidates = ids ? ids.map(id => bankById.get(id)).filter(Boolean) : filteredQuestions();
    const limit = ids ? candidates.length : ($('question-limit').value === 'all' ? candidates.length : Number($('question-limit').value));
    const questions = shuffled(candidates).slice(0, limit).map(makeRoundQuestion);
    if (!questions.length) return;
    state.session = { questions, index: 0, correct: 0, wrongIds: [] };
    showView('quiz-view');
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showView(viewId) {
    ['setup-view', 'quiz-view', 'result-view'].forEach(id => { $(id).hidden = id !== viewId; });
    document.body.classList.toggle('quiz-mode', viewId === 'quiz-view');
  }

  function renderQuestion() {
    const session = state.session;
    const item = session.questions[session.index];
    const question = item.question;
    const count = session.questions.length;
    $('quiz-context').textContent = `${state.unit === 'all' ? '混合单元' : state.unit} / ${sections[state.section].name}`;
    $('progress-label').textContent = `${session.index + 1} / ${count} 题`;
    $('score-label').textContent = `已答对 ${session.correct} 题`;
    $('progress-fill').style.width = `${session.index / count * 100}%`;
    $('question-section').textContent = sections[question.section].name;
    $('question-unit').textContent = question.unit;
    $('question-card').classList.toggle('is-matching', question.section === 'matching');
    $('question-instruction').textContent = question.section === 'matching' ? '为下面的英文表达选择对应中文' : '选择最合适的选项填入空白处';
    $('quiz-title').textContent = question.prompt;
    $('answers').classList.toggle('matching-answers', question.section === 'matching');
    $('feedback').hidden = true;
    $('feedback').className = 'feedback';
    $('next-button').hidden = true;
    $('next-button').firstChild.textContent = session.index === count - 1 ? '查看结果 ' : '下一题 ';
    $('keyboard-hint').textContent = question.section === 'matching' ? '可按 A–J 选择答案' : '可按 A–D 或 1–4 选择答案';
    const answers = $('answers');
    answers.replaceChildren();
    item.options.forEach((option, index) => {
      const button = makeButton('', 'answer-button', () => chooseAnswer(index));
      const letter = document.createElement('span');
      letter.className = 'answer-letter';
      letter.textContent = String.fromCharCode(65 + index);
      const answerText = document.createElement('span');
      answerText.className = 'answer-text';
      answerText.textContent = option.text;
      button.append(letter, answerText);
      button.setAttribute('aria-label', `${letter.textContent}. ${option.text}`);
      answers.append(button);
    });
  }

  function chooseAnswer(index) {
    const session = state.session;
    if (!session) return;
    const item = session.questions[session.index];
    if (item.selected !== null || !item.options[index]) return;
    item.selected = index;
    const correct = item.options[index].correct;
    const rightIndex = item.options.findIndex(option => option.correct);
    if (correct) session.correct++;
    else session.wrongIds.push(item.question.id);
    state.progress.attempted++;
    if (correct) state.progress.correct++;
    const wrongSet = new Set(state.progress.wrongIds);
    if (correct) wrongSet.delete(item.question.id);
    else wrongSet.add(item.question.id);
    state.progress.wrongIds = [...wrongSet];
    saveProgress();

    [...$('answers').children].forEach((button, optionIndex) => {
      button.disabled = true;
      if (optionIndex === rightIndex) button.classList.add('correct');
      if (optionIndex === index && !correct) button.classList.add('incorrect');
    });
    const feedback = $('feedback');
    feedback.classList.add(correct ? 'good' : 'bad');
    feedback.textContent = correct ? '回答正确。继续保持！' : `回答错误。正确答案：${String.fromCharCode(65 + rightIndex)}. ${item.options[rightIndex].text}`;
    feedback.hidden = false;
    $('score-label').textContent = `已答对 ${session.correct} 题`;
    $('progress-fill').style.width = `${(session.index + 1) / session.questions.length * 100}%`;
    $('next-button').hidden = false;
    $('next-button').focus();
  }

  function nextQuestion() {
    const session = state.session;
    if (!session || session.questions[session.index].selected === null) return;
    if (session.index + 1 === session.questions.length) { renderResult(); return; }
    session.index++;
    renderQuestion();
    $('quiz-title').setAttribute('tabindex', '-1');
    $('quiz-title').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderResult() {
    const session = state.session;
    const total = session.questions.length;
    const percent = Math.round(session.correct / total * 100);
    $('result-summary').textContent = session.wrongIds.length ? '错题已经加入本机错题记录，可以直接再练这一轮的错题。' : '这一轮全部答对。可以换个单元或板块继续练习。';
    const stats = $('result-stats');
    stats.replaceChildren();
    [[session.correct, '答对'], [total - session.correct, '答错'], [`${percent}%`, '正确率']].forEach(([value, label]) => {
      const box = document.createElement('div');
      const number = document.createElement('strong');
      number.textContent = value;
      const caption = document.createElement('span');
      caption.textContent = label;
      box.append(number, caption);
      stats.append(box);
    });
    $('retry-wrong-button').disabled = session.wrongIds.length === 0;
    showView('result-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function returnHome() {
    state.session = null;
    showView('setup-view');
    updateSetup();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setTheme(theme) {
    document.body.dataset.theme = theme;
    const isDark = theme === 'dark';
    $('theme-toggle').setAttribute('aria-label', isDark ? '切换浅色模式' : '切换深色模式');
    $('theme-toggle').querySelector('span:first-child').textContent = isDark ? '☼' : '☾';
    $('theme-toggle').querySelector('.button-label').textContent = isDark ? '浅色模式' : '深色模式';
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* Ignore unavailable storage. */ }
  }

  $('question-limit').addEventListener('change', updateSetup);
  $('wrong-only').addEventListener('change', updateSetup);
  $('start-button').addEventListener('click', () => beginSession());
  $('next-button').addEventListener('click', nextQuestion);
  $('exit-button').addEventListener('click', returnHome);
  $('home-button').addEventListener('click', returnHome);
  $('retry-wrong-button').addEventListener('click', () => beginSession(state.session.wrongIds));
  $('theme-toggle').addEventListener('click', () => setTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark'));
  $('reset-progress').addEventListener('click', () => {
    if (!window.confirm('确定清除本机的作答次数和错题记录吗？')) return;
    state.progress = { attempted: 0, correct: 0, wrongIds: [] };
    saveProgress();
    updateSetup();
  });
  document.addEventListener('keydown', event => {
    if ($('quiz-view').hidden || event.altKey || event.ctrlKey || event.metaKey || ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    const item = state.session?.questions[state.session.index];
    if (!item || item.selected !== null) return;
    const key = event.key.toUpperCase();
    const index = /^[A-J]$/.test(key) ? key.charCodeAt(0) - 65 : /^[1-9]$/.test(key) ? Number(key) - 1 : -1;
    if (index < 0 || index >= item.options.length) return;
    event.preventDefault();
    chooseAnswer(index);
  });

  renderControls();
  setTheme((() => { try { return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'; } catch { return 'dark'; } })());
  updateSetup();
})();

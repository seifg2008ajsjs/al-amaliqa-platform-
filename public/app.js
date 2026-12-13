'use strict';
/* QBank frontend — Arabic RTL SPA. Lazy: nothing heavy loads until its section opens. */
const $ = (s, el) => (el || document).querySelector(s);
const main = $('#main');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('ar-EG');
const store = {
  get(k, d) { try { const v = localStorage.getItem('qbank_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('qbank_' + k, JSON.stringify(v)); } catch {} },
};

/* Telegram Mini App */
const tg = window.Telegram && window.Telegram.WebApp;
let me = { id: '', name: store.get('name', '') };
try {
  if (tg) { tg.ready(); tg.expand(); }
  const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
  if (u) me = { id: String(u.id || ''), username: u.username || '', photo: u.photo_url || '',
    name: [u.first_name, u.last_name].filter(Boolean).join(' ') || u.username || '' };
} catch {}
if (!me.name) me.name = 'طالب';
const helloEl = $('#hello'); if (helloEl) helloEl.textContent = 'أهلاً بيك يا ' + me.name;
/* light/dark like Muse QBank (default dark, saved choice) */
(function theme() {
  const apply = (t) => { document.documentElement.dataset.theme = t; store.set('theme', t); };
  apply(store.get('theme', 'dark') === 'light' ? 'light' : 'dark');
  const btn = $('#themeBtn');
  if (btn) btn.addEventListener('click', () =>
    apply(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
})();

/* logo (data URI text file, injected as image; graceful fallback) */
fetch('/logo.b64.txt').then(r => r.ok ? r.text() : '').then(t => {
  t = (t || '').trim();
  if (t.startsWith('data:image')) {
    window.__logoURI = t;
    $('#logoSlot').innerHTML = '<img class="logo" alt="QBank" src="' + esc(t) + '">';
    const hl = $('#heroLogo'); if (hl) hl.innerHTML = '<img alt="QBank" src="' + esc(t) + '">';
  }
}).catch(() => {});

async function api(path, opts) {
  opts = opts || {};
  const tok = store.get('sessionToken', '');
  if (tok) opts.headers = Object.assign({ 'x-qbank-session': tok }, opts.headers || {});
  const r = await fetch(path, opts);
  let data = null; try { data = await r.json(); } catch {}
  if (!r.ok) throw Object.assign(new Error((data && data.error) || 'حصلت مشكلة، حاول تاني'), { status: r.status, data });
  return data;
}
const post = (path, body, headers) => api(path, { method: 'POST',
  headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}), body: JSON.stringify(body || {}) });
function logActivity(action, score) {
  post('/api/activity', { tg_id: me.id, name: me.name, action, score: score ?? null })
    .then(d => { if (d && d.banned) showBanned(); }).catch(() => {});
}
function showBanned() {
  main.innerHTML = '<div class="panel center"><h2 class="title">الحساب موقوف</h2>' +
    '<p class="sub">حسابك موقوف من المنصة. لو شايف إن ده بالغلط، كلّم الإدارة من بوت المنصة.</p>' +
    '<a class="btn cyan" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot" target="_blank" rel="noopener">فتح البوت</a></div>';
}
const loading = (t) => { main.innerHTML = '<div class="panel center"><span class="spin"></span> <span class="muted">' + esc(t || 'بنحمّل…') + '</span></div>'; };
const errBox = (e) => '<div class="err">' + esc(e && e.message || e) + '</div>';
let subjectsCache = null, healthCache = null;
async function getSubjects() { if (!subjectsCache) subjectsCache = await api('/api/subjects'); return subjectsCache; }
async function getHealth() { if (!healthCache) healthCache = await api('/api/health'); return healthCache; }

const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  quiz: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
  duel: '<path d="M5 3v4l9.5 9.5M5 3H3v2M19 3v4l-9.5 9.5M19 3h2v2"/><path d="m12.5 15.5 3 3M11.5 15.5l-3 3"/><path d="m14 20 2.5-2.5M10 20 7.5 17.5"/>',
  books: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  summaries: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  models: '<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10"/><path d="m2 10 10-7 10 7z"/>',
  teacher: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M8 4h8"/><circle cx="9" cy="14" r="1" fill="currentColor"/><circle cx="15" cy="14" r="1" fill="currentColor"/><path d="M9.5 17.5h5"/>',
  pomodoro: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  schedule: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  mistakes: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  leaderboard: '<path d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4"/><path d="M12 15v3M8 21h8M12 18v3"/>',
  invite: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
  support: '<path d="M12 20.5S3.5 15.5 3.5 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 3.3c0 6.2-8.5 11.2-8.5 11.2z"/>',
  guide: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>',
  admin: '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
  crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6z"/><path d="M5 21h14"/>',
  play: '<path d="M7 4.5v15l13-7.5z"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  flame: '<path d="M12 3c1 3-2 4.5-2 7a2 2 0 0 0 4 0c0-1-.5-1.8-.5-1.8S17 10 17 14a5 5 0 0 1-10 0c0-4 4-6 5-11z"/>',
  tent: '<path d="M12 4 2 20h20z"/><path d="M12 12 7.5 20h9z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><path d="M16 5a3.5 3.5 0 0 1 0 6.6M18.5 14.8c2 .7 3 2.3 3 5.2"/>',
  check2: '<path d="m4 12.5 5 5L20 6.5"/><path d="m13 17.5 2 2L21.5 13"/>',
  notebook: '<path d="M5 3h13a1 1 0 0 1 1 1v17H6a1 1 0 0 1-1-1z"/><path d="M5 17h14M9 7h6M9 11h4"/>',
  scroll: '<path d="M7 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M7 4a2 2 0 1 0 0 4h11M7 20a2 2 0 1 1 0-4h4"/>',
  bookmark: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  heart: '<path d="M12 20.5S3.5 15.5 3.5 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 3.3c0 6.2-8.5 11.2-8.5 11.2z"/><path d="M7 12h3l1.5-3 2 5L15 12h2"/>',
};
const icon = (n) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
/* Same groups/tiles/order/colors as the Muse QBank home, plus newest sections. */
const GROUPS = [
  ['الاختبار والتحدي', [
    ['quiz','quiz','اختبر نفسك','مادة ودرس ومستوى وعدد أسئلة ووقت','#f0b23e','bank'],
    ['models','models','النماذج الاسترشادية','عربي وفيزياء ورياضيات وأحياء — ١٠ نماذج لكل مادة','#2dd4ee','models'],
    ['duel','duel','تحدي 1 ضد 1 مباشر','متصلون الآن ومباريات مباشرة وتاريخ تحدياتك','#ff8fb2',''],
    ['mistakes','notebook','بنك أخطائي','راجع غلطاتك وامتحن نفسك فيها','#ff5c73','mistakes'],
    ['leaderboard','leaderboard','لوحة الشرف','ترتيب الطلاب بالنقاط','#f5c15c',''],
  ]],
  ['المذاكرة والأدوات', [
    ['summaries','scroll','الملخصات','٣١٣ ملخص بريميوم لكل المواد + أصلية Eng. Saif','#34d3be','summaries'],
    ['books','books','مكتبة الكتب','٣٠٬٧٩٧ كتاب ومذكرة ومراجعة — بحث وتحميل','#5cc8ff','books'],
    ['pomodoro','pomodoro','البومودورو','تركيز وراحة ومهام ونقاط','#9a8cff',''],
    ['countdown','tent','معسكر المذاكرة','خطة يومية وعدّاد الامتحان','#3ddc84','days'],
    ['schedule','schedule','جدول المذاكرة','دروس أسبوعية ومهام بتاريخ','#6bd5e0',''],
    ['calc','calc','الآلة الحاسبة','علمية DEG/RAD مع سجل','#b8c25c',''],
    ['teacher','teacher','المدرس الذكي AI','شرح بالذكاء الاصطناعي','#7aa2ff',''],
    ['azkar','moon','الأذكار','صباح ومساء ودعاء قبل المذاكرة','#2dd4ee',''],
    ['quran','guide','القرآن الكريم','تلاوة صوتية لأي سورة','#3ddc84',''],
  ]],
  ['حسابي والمجتمع', [
    ['profile','profile','ملفي وإحصائياتي','نقاطك ومستواك في كل مادة','#f0b23e','points'],
    ['invite','invite','الدعوات والنقاط','كود دعوتك ونقاطك','#ff8fb2',''],
    ['addbot','users','أضف البوت لجروبك','شغّل البوت في جروبك أو قناتك','#5cc8ff',''],
    ['support','heart','فضفضة ودعم نفسي','اكتب اللي مضايقك واحنا معاك','#3ddc84',''],
    ['guide','bookmark','دليل المنصة','كل قسم بيعمل إيه بالظبط','#9aa6c2',''],
  ]],
];
const SECTIONS = GROUPS.flatMap(g => g[1]);
let current = 'home';
function go(view, arg) {
  current = view;
  const NAVMAP = { models:'quiz', duel:'quiz', mistakes:'profile', schedule:'profile', invite:'profile' };
  document.querySelectorAll('#bottomNav button').forEach(b => b.classList.toggle('on', b.dataset.nav === (NAVMAP[view] || view)));
  window.scrollTo(0, 0);
  const fn = VIEWS[view] || VIEWS.home;
  Promise.resolve(fn(arg)).catch(e => { main.innerHTML = errBox(e) + '<button class="btn ghost" data-go="home">رجوع للرئيسية</button>'; });
}
document.querySelectorAll('#bottomNav button').forEach(b => b.addEventListener('click', () => go(b.dataset.nav)));
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
/* hidden owner entry: 3 quick taps on the header logo open the developer panel (PIN still required) */
(function () {
  const slot = document.getElementById('logoSlot');
  if (!slot) return;
  let taps = 0, timer = null;
  slot.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    taps++;
    clearTimeout(timer);
    if (taps >= 3) { taps = 0; go('admin'); return; }
    timer = setTimeout(() => { taps = 0; }, 1000);
  });
})();
const backBtn = () => '<button class="back" data-go="home">→ الرئيسية</button>';
const head = (title, sub) => backBtn() + '<div class="view"><h2 class="title">' + title + '</h2>' +
  (sub ? '<p class="sub">' + sub + '</p>' : '');

/* ---------------- home (same layout as Muse QBank) ---------------- */
function examDaysLeft() {
  const target = new Date('2027-06-26T09:00:00+03:00').getTime();
  return Math.max(0, Math.ceil((target - Date.now()) / 86400000));
}
async function viewHome() {
  const st = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const pct = st.answered ? Math.round(st.correct / st.answered * 100) : 0;
  const mistakes = store.get('mistakes', []).length;
  const days = examDaysLeft();
  const badge = (kind, h) => {
    if (kind === 'bank') return h ? fmt(h.bankTotal) : '٢٠٥٬٥١٦';
    if (kind === 'models') return h ? fmt(h.models) : '١٠';
    if (kind === 'summaries') return h ? fmt(h.summaries) : '٣٣٩';
    if (kind === 'books') return h ? fmt(h.books) : '٣٠٬٧٩٧';
    if (kind === 'mistakes') return mistakes ? fmt(mistakes) : '';
    if (kind === 'days') return fmt(days) + ' يوم';
    if (kind === 'points') return st.points ? fmt(st.points) : '';
    return '';
  };
  main.innerHTML =
    '<section class="hero">' +
      '<div class="hero-top"><span class="hero-track">' + icon('crown') + 'الثانوية العامة — دفعة ٢٠٢٧</span>' +
      '<div class="hero-logo" id="heroLogo">' + (window.__logoURI ? '<img alt="QBank" src="' + esc(window.__logoURI) + '">' : '<div class="logo-fallback">Q</div>') + '</div></div>' +
      '<h2>أهلاً يا ' + esc(me.name) + '،<br>جاهز تبقى من <span class="gold-text">العمالقة</span>؟</h2>' +
      '<p class="hero-brand"><span dir="ltr">QBank</span> | تالتة ثانوي 2027 — عام وأزهر</p>' +
      '<p class="hero-sub">بنك أسئلة البوت كامل قدامك: <b id="heroBank">٢٠٥٬٥١٦</b> سؤال في ٢٦ مادة، بالتفسير لكل سؤال</p>' +
      '<div class="hero-actions"><button class="btn gold pill" data-go="quiz">' + icon('play') + 'ابدأ اختبار دلوقتي</button>' +
      '<span class="hero-count">باقي على الامتحان ' + fmt(days) + ' يوم</span></div>' +
    '</section>' +
    '<section class="statstrip"><div class="statcells">' +
      '<div class="statcell"><b>' + fmt(st.points || 0) + '</b><span>نقطة</span></div>' +
      '<div class="statcell"><b>' + fmt(pct) + '٪</b><span>نسبة الصح</span></div>' +
      '<div class="statcell"><b>' + fmt(store.get('streak', 0)) + ' ' + icon('flame') + '</b><span>أيام متتالية</span></div>' +
      '<div class="statcell"><b>' + fmt(Math.min(st.answered || 0, 50)) + '/٥٠</b><span>هدف اليوم</span></div>' +
    '</div><div class="goalbar"><i style="width:' + Math.min(100, (st.answered || 0) / 50 * 100) + '%"></i></div></section>' +
    GROUPS.map(g =>
      '<section class="group"><h3 class="group-title"><span class="group-bar"></span>' + g[0] + '</h3>' +
      '<div class="grid">' + g[1].map(t =>
        '<button class="tile" data-go="' + t[0] + '" style="--tile:' + t[4] + '">' +
        '<span class="tile-badge" data-badge="' + t[5] + '">' + badge(t[5], null) + '</span>' +
        '<span class="tile-ic">' + icon(t[1]) + '</span><b>' + t[2] + '</b><span class="desc">' + t[3] + '</span></button>').join('') +
      '</div></section>').join('');
  updatePointsPill();
  try {
    const h = await getHealth();
    const hb = $('#heroBank'); if (hb) hb.textContent = fmt(h.bankTotal);
    main.querySelectorAll('[data-badge]').forEach(el => { el.textContent = badge(el.dataset.badge, h); });
  } catch {}
}
function updatePointsPill() {
  const el = $('#pointsVal'); if (!el) return;
  el.textContent = fmt(store.get('stats', { points: 0 }).points || 0);
}


/* ---------------- post-grading review (quiz / models / duel / mistakes) ----------------
   Correct = green + «صح», wrong = red + «غلط», student's answer and the
   correct answer are both labelled, and the bank explanation is shown in
   full verbatim: main explanation first, then «استبعاد الباقي» as bullets
   when the bank text contains that section. */
const OPT_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
const optLetter = (i) => OPT_LETTERS[i] || String(i + 1);
function explHTML(e) {
  const text = String(e || '').trim();
  if (!text)
    return '<div class="expl"><div class="expl-title">التفسير</div>' +
      '<div class="expl-main">لا يوجد تفسير مسجل لهذا السؤال في البنك.</div></div>';
  const m = text.match(/(?:^|\n)\s*(?:❌\s*)?استبعاد الباقي\s*[:：]?\s*/);
  let mainPart = text, exclPart = '';
  if (m) { mainPart = text.slice(0, m.index).trim(); exclPart = text.slice(m.index + m[0].length).trim(); }
  let exclHTML = '';
  if (exclPart) {
    const lines = exclPart.split(/\n+/).map(x => x.trim()).filter(Boolean);
    const bullets = lines.map(x => x.replace(/^[•\-–—*]\s*/, ''));
    exclHTML = '<div class="expl-excl"><div class="expl-excl-title">❌ استبعاد الباقي:</div>' +
      (lines.length > 1 || /^[•\-–—*]/.test(lines[0] || '')
        ? '<ul>' + bullets.map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>'
        : '<div class="expl-main">' + esc(exclPart) + '</div>') + '</div>';
  }
  return '<div class="expl"><div class="expl-title">التفسير</div>' +
    (mainPart ? '<div class="expl-main">' + esc(mainPart) + '</div>' : '') + exclHTML + '</div>';
}
function reviewCard(q, mine, opts) {
  opts = opts || {};
  const correct = q.c;
  const state = mine === correct ? 'ok' : (mine === null || mine === undefined ? 'none' : 'bad');
  const verdict = state === 'ok' ? '<span class="verdict ok">✓ صح</span>'
    : state === 'bad' ? '<span class="verdict bad">✗ غلط</span>'
    : opts.expired ? '<span class="verdict bad">⏰ انتهى الوقت — بدون إجابة</span>'
    : '<span class="verdict none">بدون إجابة</span>';
  const optText = (i) => (i === null || i === undefined || !(q.o || [])[i] && (q.o || [])[i] !== '')
    ? 'لم تُجب' : optLetter(i) + ') ' + (q.o || [])[i];
  const opp = opts.opponent;
  return '<div class="panel review review-' + state + '">' +
    '<div class="qhead"><span>' + esc(opts.label || '') + '</span>' + verdict + '</div>' +
    '<div class="qtext">' + esc(q.q) + '</div>' + (q.figure ? '<img class="qfig" src="' + q.figure + '" alt="رسمة السؤال" loading="lazy">' : '') +
    (q.o || []).map((o, oi) => {
      const isRight = oi === correct, isMine = oi === mine;
      const tags = (isMine && isRight ? '<span class="opt-tag good">إجابتك ✓ صح</span>'
        : isMine ? '<span class="opt-tag bad">إجابتك ✗ غلط</span>'
        : isRight ? '<span class="opt-tag good">الإجابة الصحيحة ✓</span>' : '') +
        (opp && oi === opp.answer ? '<span class="opt-tag opp">إجابة ' + esc(opp.name) + '</span>' : '');
      return '<div class="opt' + (isRight ? ' right' : isMine ? ' wrong' : '') + '">' +
        optLetter(oi) + ') ' + esc(o) + tags + '</div>';
    }).join('') +
    '<div class="answer-lines">' +
      '<div class="answer-line ' + (state === 'ok' ? 'good' : state === 'bad' ? 'bad' : '') + '">' +
        '<b>إجابتك:</b> ' + esc(optText(mine)) + (state === 'ok' ? ' ✓ صح' : state === 'bad' ? ' ✗ غلط' : '') + '</div>' +
      '<div class="answer-line good"><b>الإجابة الصحيحة:</b> ' + esc(optText(correct)) + ' ✓</div>' +
      (opp ? '<div class="answer-line"><b>إجابة ' + esc(opp.name) + ':</b> ' + esc(optText(opp.answer)) +
        (opp.answer === correct ? ' ✓ صح' : opp.answer === null || opp.answer === undefined ? '' : ' ✗ غلط') + '</div>' : '') +
    '</div>' + (q.note ? '<div class="q-note">' + esc(q.note) + '</div>' : '') +
    (q.modelTitle ? '<div class="meta">من: ' + esc(q.modelTitle) +
      (q.lessonName ? ' • ' + esc(q.lessonName) : '') + '</div>' : '') +
    explHTML(q.e) + '</div>';
}

/* ---------------- shared exam engine (deferred grading) ---------------- */
function runExam({ title, questions, passages, minutes, totalSec, perQuestionSec, note, onFinish, showPassageBtn, essays }) {
  const answers = new Array(questions.length).fill(null);
  const expired = new Array(questions.length).fill(false);
  const session = (window._examSession = (window._examSession || 0) + 1);
  let i = 0, left = totalSec ? totalSec : (minutes ? minutes * 60 : null), timerId = null;
  let qLeft = null, qTimerId = null, finished = false;
  const fmtClock = (sec) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  const passageAt = {};
  (passages || []).forEach(p => { (passageAt[p.before] = passageAt[p.before] || []).push(p); });
  const passageFor = (idx) => {
    let found = null;
    for (const p of (passages || [])) if (p.before <= idx) found = p;
    return found;
  };
  function tick() {
    if (session !== window._examSession) { clearInterval(timerId); clearInterval(qTimerId); return; }
    const el = $('#examTimer'); if (el && left !== null)
      el.textContent = 'الوقت الكلي ' + fmtClock(Math.max(0, left));
    if (left !== null && --left < 0) { clearInterval(timerId); finish(); }
  }
  function qTick() {
    if (session !== window._examSession) { clearInterval(qTimerId); return; }
    const el = $('#qTimer');
    if (qLeft === null) return;
    if (el) el.textContent = 'وقت السؤال ' + fmtClock(Math.max(0, qLeft));
    if (--qLeft < 0) {
      clearInterval(qTimerId); qTimerId = null;
      if (answers[i] === null && !expired[i]) {
        expired[i] = true;
        if (i < questions.length - 1) { i++; draw(); } else finish();
      }
    }
  }
  function armQuestionTimer() {
    clearInterval(qTimerId); qTimerId = null; qLeft = null;
    if (!perQuestionSec || finished) return;
    if (answers[i] !== null || expired[i]) return;
    qLeft = perQuestionSec;
    const el = $('#qTimer'); if (el) el.textContent = 'وقت السؤال ' + fmtClock(qLeft);
    qTimerId = setInterval(qTick, 1000);
  }
  function draw() {
    if (session !== window._examSession) { clearInterval(timerId); clearInterval(qTimerId); return; }
    const q = questions[i];
    const here = passageAt[i] || [];
    main.innerHTML = backBtn() + '<div class="view"><h2 class="title">' + esc(title) + '</h2>' +
      (note ? '<div class="q-note">' + esc(note) + '</div>' : '') +
      '<div class="qhead"><span>سؤال ' + (i + 1) + ' من ' + questions.length + '</span>' +
      (left !== null ? '<span class="timer" id="examTimer"></span>' : '') +
      (perQuestionSec ? '<span class="timer" id="qTimer"></span>' : '') +
      (expired[i] ? '<span class="verdict bad">⏰ انتهى وقت السؤال ده</span>' : '') +
      '<span>تمت إجابة ' + answers.filter(a => a !== null).length + '</span></div>' +
      '<div class="progress"><i style="width:' + Math.round((i + 1) / questions.length * 100) + '%"></i></div>' +
      here.map(p => '<div class="passage"><h4>' + esc(p.title || 'القطعة') + (p.kind ? ' — ' + esc(p.kind) : '') + (p.range ? ' (أسئلة ' + p.range[0] + '–' + p.range[1] + ')' : '') + '</h4>' + esc(p.text) + '</div>').join('') +
      (showPassageBtn && passageFor(i) && !here.length
        ? '<button class="chip" id="showPassage" style="margin-bottom:12px">القطعة</button><div id="passageSlot"></div>' : '') +
      '<div class="panel"><div class="qtext">' + esc(q.q) + '</div>' + (q.figure ? '<img class="qfig" id="qFig" src="' + q.figure + '" alt="رسمة السؤال">' : '') +
      q.o.map((o, oi) => '<button class="opt' + (answers[i] === oi ? ' sel' : '') + '" data-opt="' + oi + '"' +
        (expired[i] ? ' disabled' : '') + '>' +
        'أبجد'[oi] + ') ' + esc(o) + '</button>').join('') + '</div>' +
      '<div class="row">' +
      '<button class="btn ghost small" id="prevQ" ' + (i === 0 ? 'disabled' : '') + '>السابق</button>' +
      (i < questions.length - 1
        ? '<button class="btn cyan small" id="nextQ">التالي</button>'
        : '<button class="btn small" id="finishQ">إنهاء وتصحيح</button>') +
      '</div>' +
      (i < questions.length - 1 ? '<button class="btn ghost" id="finishQ2">إنهاء وتصحيح الآن</button>' : '') +
      '</div>';
    if (left !== null) { const el = $('#examTimer'); if (el) el.textContent = 'الوقت الكلي ' + fmtClock(Math.max(0, left)); }
    armQuestionTimer();
    const optBtns = main.querySelectorAll('[data-opt]');
    const answeredEl = main.querySelector('.qhead span:last-child');
    optBtns.forEach(b => b.addEventListener('click', () => {
      if (expired[i]) return;
      const v = +b.dataset.opt;
      if (answers[i] === v) return;
      answers[i] = v;
      clearInterval(qTimerId); qTimerId = null; qLeft = null;
      const qt = $('#qTimer'); if (qt) qt.textContent = '';
      optBtns.forEach(x => x.classList.toggle('sel', x === b));
      if (answeredEl) answeredEl.textContent = 'تمت إجابة ' + answers.filter(a => a !== null).length;
    }));
    const qf = $('#qFig'); if (qf) qf.onclick = () => qf.classList.toggle('zoom');
    const prev = $('#prevQ'), next = $('#nextQ');
    if (prev) prev.onclick = () => { i--; draw(); };
    if (next) next.onclick = () => { i++; draw(); };
    const f1 = $('#finishQ'), f2 = $('#finishQ2');
    if (f1) f1.onclick = () => confirmFinish();
    if (f2) f2.onclick = () => confirmFinish();
    const sp = $('#showPassage');
    if (sp) sp.onclick = () => { const p = passageFor(i);
      $('#passageSlot').innerHTML = '<div class="passage"><h4>' + esc(p.title || 'القطعة') + '</h4>' + esc(p.text) + '</div>'; };
  }
  function confirmFinish() {
    const missing = answers.filter(a => a === null).length;
    if (missing && !confirm('لسه فيه ' + missing + ' سؤال من غير إجابة. تنهي وتصحح دلوقتي؟')) return;
    finish();
  }
  function finish() {
    if (finished) return; finished = true;
    clearInterval(timerId); clearInterval(qTimerId);
    const score = questions.reduce((s, q, qi) => s + (answers[qi] === q.c ? 1 : 0), 0);
    if (onFinish) onFinish(score, answers);
    main.innerHTML = backBtn() + '<div class="view"><h2 class="title">نتيجتك في ' + esc(title) + '</h2>' +
      '<div class="panel center"><div class="big-score">' + score + ' / ' + questions.length + '</div>' +
      '<p class="muted">' + (score / questions.length >= 0.85 ? 'ممتاز يا بطل!' : score / questions.length >= 0.6 ? 'كويس، كمّل وراجع أخطاءك' : 'راجع الشرح تحت وحاول تاني، هتتحسن') + '</p></div>' +
      (note ? '<div class="q-note">' + esc(note) + '</div>' : '') +
      '<h3 style="margin:14px 0 10px">المراجعة الكاملة</h3>' +
      questions.map((q, qi) => reviewCard(q, answers[qi],
        { label: 'سؤال ' + (qi + 1), expired: expired[qi] })).join('') +
      ((essays && essays.length) ? '<h3 style="margin:14px 0 10px">الأسئلة المقالية وحلولها</h3>' + essays.map(es => '<div class="panel review"><div class="qhead"><span>سؤال مقالي ' + esc(es.n) + '</span></div><div class="qtext">' + esc(es.question) + '</div>' + (es.figure ? '<img class="qfig" src="' + es.figure + '" alt="رسمة السؤال" loading="lazy">' : '') + explHTML(es.solution) + '</div>').join('') : '') +
      '<button class="btn" data-go="home">رجوع للرئيسية</button></div>';
    window.scrollTo(0, 0);
  }
  if (left !== null) timerId = setInterval(tick, 1000);
  draw();
}
function saveMistakes(subjectName, questions, answers) {
  const list = store.get('mistakes', []);
  questions.forEach((q, qi) => { if (answers[qi] !== q.c)
    list.unshift({ subject: subjectName, q: q.q, o: q.o, c: q.c, e: q.e || '', mine: answers[qi], at: Date.now() }); });
  store.set('mistakes', list.slice(0, 500));
}
function bumpStats(score, total) {
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  s.exams++; s.answered += total; s.correct += score; s.points += score * 10;
  store.set('stats', s);
}

/* ---------------- quiz setup ---------------- */
async function viewQuiz() {
  loading('بنجهّز المواد…');
  const data = await getSubjects();
  const subs = Object.values(data.subjects);
  main.innerHTML = head('اختبر نفسك', 'اختار المجموعة والمادة والدرس، والتصحيح هيكون بعد ما تخلّص خالص.') +
    '<div class="panel">' +
    '<label class="f">المجموعة</label><div class="chips" id="grpChips">' +
    data.groups.map((g, gi) => '<button class="chip' + (gi === 0 ? ' on' : '') + '" data-grp="' + esc(g) + '">' + esc(g) + '</button>').join('') + '</div>' +
    '<label class="f">المادة</label><select class="in" id="qSubject"></select>' +
    '<label class="f">الدرس (اختياري)</label><select class="in" id="qPath"><option value="">كل الدروس</option></select>' +
    '<label class="f">الصعوبة</label><div class="chips" id="diffChips">' +
    [['', 'الكل'], ['easy', 'سهل'], ['med', 'متوسط'], ['hard', 'صعب']].map((d, di) =>
      '<button class="chip' + (di === 0 ? ' on' : '') + '" data-diff="' + d[0] + '">' + d[1] + '</button>').join('') + '</div>' +
    '<div class="row"><div><label class="f">عدد الأسئلة</label><select class="in" id="qCount">' +
    [5, 10, 15, 20, 30, 50].map(n => '<option' + (n === 10 ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></div>' +
    '<div><label class="f">وقت بالدقائق (0 = بدون)</label><input class="in" id="qMinutes" type="number" min="0" max="300" value="0"></div></div>' +
    '<div id="quizErr"></div><button class="btn" id="startQuiz">ابدأ الاختبار</button></div></div>';
  let group = data.groups[0], diff = '';
  const subjSel = $('#qSubject'), pathSel = $('#qPath');
  function fillSubjects() {
    const list = subs.filter(s => s.group === group);
    subjSel.innerHTML = list.map(s => '<option value="' + s.code + '">' + esc(s.name) + ' (' + fmt(s.count) + ' سؤال)</option>').join('');
    fillPaths();
  }
  function fillPaths() {
    const s = data.subjects[subjSel.value];
    const paths = s ? Object.entries(s.paths || {}).sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true })) : [];
    pathSel.innerHTML = '<option value="">كل الدروس</option>' +
      paths.map(([p, n]) => '<option value="' + esc(p) + '">درس ' + esc(p) + ' (' + fmt(n) + ')</option>').join('');
  }
  $('#grpChips').addEventListener('click', e => { const b = e.target.closest('[data-grp]'); if (!b) return;
    group = b.dataset.grp; main.querySelectorAll('[data-grp]').forEach(x => x.classList.toggle('on', x === b)); fillSubjects(); });
  $('#diffChips').addEventListener('click', e => { const b = e.target.closest('[data-diff]'); if (!b) return;
    diff = b.dataset.diff; main.querySelectorAll('[data-diff]').forEach(x => x.classList.toggle('on', x === b)); });
  subjSel.addEventListener('change', fillPaths);
  fillSubjects();
  $('#startQuiz').onclick = async () => {
    const code = subjSel.value, count = $('#qCount').value;
    const minutes = Math.max(0, parseInt($('#qMinutes').value, 10) || 0);
    $('#quizErr').innerHTML = '<p class="muted"><span class="spin"></span> بنجيب الأسئلة…</p>';
    try {
      const qs = new URLSearchParams({ subject: code, count });
      if (pathSel.value) qs.set('path', pathSel.value);
      if (diff) qs.set('difficulty', diff);
      const d = await api('/api/questions?' + qs);
      if (!d.questions.length) { $('#quizErr').innerHTML = errBox('لا توجد أسئلة مطابقة لاختيارك بعد، جرّب درس أو صعوبة تانية.'); return; }
      const sName = data.subjects[code].name;
      runExam({ title: 'اختبار ' + sName, questions: d.questions, minutes: minutes || null,
        onFinish: (score, answers) => { saveMistakes(sName, d.questions, answers); bumpStats(score, d.questions.length);
          logActivity('quiz:' + code, score); } });
    } catch (e) { $('#quizErr').innerHTML = errBox(e); }
  };
}

/* ---------------- duel ---------------- */
let duelPoll = null;
function stopDuelPoll() { if (duelPoll) { clearInterval(duelPoll); duelPoll = null; } }
async function viewDuel(joinCode) {
  stopDuelPoll();
  loading('بنجهّز التحدي…');
  const data = await getSubjects();
  const subs = Object.values(data.subjects).filter(s => s.count > 0);
  main.innerHTML = head('تحدي 1 ضد 1', 'اعمل غرفة وابعت الرابط لصاحبك، أو ادخل بكود غرفة جاهزة. نفس الأسئلة للطرفين، والنتيجة تظهر لما الاتنين يخلّصوا.') +
    '<div class="panel"><h3 style="margin-bottom:8px">إنشاء غرفة جديدة</h3>' +
    '<label class="f">اسمك في التحدي</label><input class="in" id="dName" value="' + esc(me.name) + '">' +
    '<label class="f">المادة</label><select class="in" id="dSubject">' +
    subs.map(s => '<option value="' + s.code + '">' + esc(s.name) + '</option>').join('') + '</select>' +
    '<label class="f">عدد الأسئلة</label><select class="in" id="dCount">' +
    [5, 10, 15, 20].map(n => '<option' + (n === 10 ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>' +
    '<div id="duelErr"></div><button class="btn" id="createDuel">إنشاء الغرفة</button></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">الانضمام لغرفة</h3>' +
    '<label class="f">كود الغرفة</label><input class="in" id="joinCode" style="direction:ltr;text-align:center;letter-spacing:3px" placeholder="ABC123" value="' + esc(joinCode || '') + '">' +
    '<button class="btn cyan" id="joinDuel">انضمام</button></div></div>';
  $('#createDuel').onclick = async () => {
    try {
      const d = await post('/api/duel/create', { name: $('#dName').value, subject: $('#dSubject').value, count: +$('#dCount').value });
      me.name = $('#dName').value.trim() || me.name; store.set('name', me.name);
      duelRoom(d.code, d.duel, true);
    } catch (e) { $('#duelErr').innerHTML = errBox(e); }
  };
  $('#joinDuel').onclick = async () => {
    const code = $('#joinCode').value.trim().toUpperCase();
    if (!code) return;
    try {
      const d = await post('/api/duel/join', { code, name: me.name });
      duelRoom(d.code, d.duel, false);
    } catch (e) { $('#duelErr').innerHTML = errBox(e); }
  };
  if (joinCode) $('#joinDuel').click();
}
function duelRoom(code, duel, isCreator) {
  stopDuelPoll();
  const link = 'https://t.me/QuestionBank_1bot/Quiz?startapp=' + code;
  function draw(d) {
    if (d.status === 'finished') return duelResult(d);
    const mine = d.players.find(p => p.name === me.name);
    main.innerHTML = backBtn() + '<div class="view"><h2 class="title">غرفة التحدي</h2>' +
      '<div class="panel center"><p class="muted">كود الغرفة</p><div class="code-big">' + esc(code) + '</div>' +
      (d.timer && (d.timer.totalSec || d.timer.perQuestionSec)
        ? '<p class="muted">⏱ ' + [d.timer.totalSec ? 'وقت كلي ' + Math.round(d.timer.totalSec / 60) + ' دقيقة' : '',
            d.timer.perQuestionSec ? 'وقت كل سؤال ' + d.timer.perQuestionSec + ' ثانية' : ''].filter(Boolean).join(' • ') + '</p>' : '') +
      '<p class="muted">' + d.players.map(p => (/^data:image\/(webp|jpeg|jpg|png);base64,/.test(p.photo || '') ? avatarHTML(p.photo, p.name, 'avatar-sm') + ' ' : '') + esc(p.name) + (p.answered ? ' خلّص' : '')).join(' &nbsp;ضد&nbsp; ') + '</p>' +
      (d.status === 'waiting' ? '<p class="muted" style="margin-top:8px">مستنيين صاحبك يدخل… ابعتله الرابط ده:</p>' : '') +
      '<div class="row" style="margin-top:12px"><button class="btn cyan small" id="copyLink">نسخ رابط المشاركة</button>' +
      '<button class="btn ghost small" id="copyCode">نسخ الكود</button></div>' +
      '<p class="muted" style="direction:ltr;font-size:12px;margin-top:10px;word-break:break-all">' + esc(link) + '</p></div>' +
      (mine && mine.answered
        ? '<div class="okbox center">خلّصت إجاباتك مستنيين الطرف التاني يخلّص عشان النتيجة تظهر.</div>'
        : d.status === 'playing'
          ? '<button class="btn" id="playDuel">ابدأ اللعب (' + d.count + ' سؤال)</button>'
          : '<button class="btn ghost" id="playDuel">العب دلوقتي وصاحبك يلحقك</button>') +
      '</div>';
    const copy = (txt, btn) => { (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
      .then(() => { btn.textContent = 'اتنسخ'; }).catch(() => { prompt('انسخ:', txt); }); };
    $('#copyLink').onclick = (e) => copy(link, e.target);
    $('#copyCode').onclick = (e) => copy(code, e.target);
    const play = $('#playDuel');
    if (play) play.onclick = () => duelPlay(code, d);
  }
  draw(duel);
  duelPoll = setInterval(async () => {
    if (current !== 'duel') return stopDuelPoll();
    try { const d = await api('/api/duel/' + code); if ($('#copyLink') || d.duel.status === 'finished') draw(d.duel); }
    catch { stopDuelPoll(); }
  }, 4000);
}
function duelPlay(code, duel) {
  stopDuelPoll();
  const questions = duel.questions, answers = new Array(questions.length).fill(null);
  const expired = new Array(questions.length).fill(false);
  const timer = duel.timer || { totalSec: 0, perQuestionSec: 0 };
  const session = (window._examSession = (window._examSession || 0) + 1);
  let i = 0, left = timer.totalSec || null, qLeft = null, timerId = null, qTimerId = null, sent = false;
  const fmtClock = (sec) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  async function send() {
    if (sent) return; sent = true;
    clearInterval(timerId); clearInterval(qTimerId);
    window._duelExpired = expired.slice();
    try {
      const d = await post('/api/duel/' + code + '/answer', { name: me.name, answers });
      logActivity('duel:' + code, null);
      if (d.duel.status === 'finished') duelResult(d.duel); else duelRoom(code, d.duel, false);
    } catch (e) { sent = false; const el = $('#duelErr'); if (el) el.innerHTML = errBox(e); }
  }
  function armQuestionTimer() {
    clearInterval(qTimerId); qTimerId = null; qLeft = null;
    if (!timer.perQuestionSec || sent || answers[i] !== null || expired[i]) return;
    qLeft = timer.perQuestionSec;
    const el = $('#duelQTimer'); if (el) el.textContent = 'وقت السؤال ' + fmtClock(qLeft);
    qTimerId = setInterval(() => {
      const el2 = $('#duelQTimer');
      if (qLeft === null) return;
      if (el2) el2.textContent = 'وقت السؤال ' + fmtClock(Math.max(0, qLeft));
      if (--qLeft < 0) {
        clearInterval(qTimerId); qTimerId = null;
        if (answers[i] === null && !expired[i]) {
          expired[i] = true;
          if (i < questions.length - 1) { i++; draw(); } else send();
        }
      }
    }, 1000);
  }
  function draw() {
    if (session !== window._examSession) { clearInterval(timerId); clearInterval(qTimerId); return; }
    const q = questions[i];
    main.innerHTML = '<div class="view"><h2 class="title">التحدي شغال</h2>' +
      '<div class="qhead"><span>سؤال ' + (i + 1) + ' من ' + questions.length + '</span>' +
      (left !== null ? '<span class="timer" id="duelTimer"></span>' : '') +
      (timer.perQuestionSec ? '<span class="timer" id="duelQTimer"></span>' : '') +
      (expired[i] ? '<span class="verdict bad">⏰ انتهى وقت السؤال ده</span>' : '') + '</div>' +
      '<div class="progress"><i style="width:' + Math.round((i + 1) / questions.length * 100) + '%"></i></div>' +
      '<div class="panel"><div class="qtext">' + esc(q.q) + '</div>' + (q.figure ? '<img class="qfig" id="qFig" src="' + q.figure + '" alt="رسمة السؤال">' : '') +
      q.o.map((o, oi) => '<button class="opt' + (answers[i] === oi ? ' sel' : '') + '" data-opt="' + oi + '"' +
        (expired[i] ? ' disabled' : '') + '>' + 'أبجد'[oi] + ') ' + esc(o) + '</button>').join('') + '</div>' +
      '<div class="row"><button class="btn ghost small" id="prevQ" ' + (i === 0 ? 'disabled' : '') + '>السابق</button>' +
      (i < questions.length - 1 ? '<button class="btn cyan small" id="nextQ">التالي</button>'
        : '<button class="btn small" id="sendAns">إرسال الإجابات</button>') + '</div><div id="duelErr"></div></div>';
    if (left !== null) { const el = $('#duelTimer'); if (el) el.textContent = 'الوقت الكلي ' + fmtClock(Math.max(0, left)); }
    armQuestionTimer();
    main.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => {
      if (expired[i]) return;
      answers[i] = +b.dataset.opt;
      clearInterval(qTimerId); qTimerId = null; qLeft = null;
      main.querySelectorAll('[data-opt]').forEach(x => x.classList.toggle('sel', x === b));
      const qt = $('#duelQTimer'); if (qt) qt.textContent = '';
    });
    if ($('#prevQ')) $('#prevQ').onclick = () => { i--; draw(); };
    if ($('#nextQ')) $('#nextQ').onclick = () => { i++; draw(); };
    if ($('#sendAns')) $('#sendAns').onclick = send;
  }
  if (left !== null) timerId = setInterval(() => {
    const el = $('#duelTimer');
    if (el) el.textContent = 'الوقت الكلي ' + fmtClock(Math.max(0, left));
    if (--left < 0) { clearInterval(timerId); send(); }
  }, 1000);
  draw();
}
function duelResult(d) {
  stopDuelPoll();
  const allAnswers = d.answers || [];
  const mineEntry = allAnswers.find(a => a.name === me.name) || allAnswers[0] || { answers: [] };
  const opp = allAnswers.find(a => a !== mineEntry) || null;
  const myAnswers = mineEntry.answers || [];
  const sorted = d.players.slice().sort((a, b) => b.score - a.score);
  const winner = sorted[0].score === sorted[1].score ? null : sorted[0];
  main.innerHTML = backBtn() + '<div class="view"><h2 class="title">نتيجة التحدي</h2>' +
    '<div class="panel center"><div class="big-score">' + d.players.map(p => p.score).join(' — ') + '</div>' +
    '<p class="muted">' + d.players.map(p => esc(p.name) + ': ' + p.score + '/' + d.count).join(' &nbsp;•&nbsp; ') + '</p>' +
    '<p style="margin-top:10px;font-size:17px">' + (winner ? 'الفائز: <b>' + esc(winner.name) + '</b>' : 'تعادل! لعبتم حلو انتوا الاتنين') + '</p></div>' +
    '<h3 style="margin:14px 0 10px">مراجعة الأسئلة</h3>' +
    d.questions.map((q, qi) => reviewCard(q, myAnswers[qi],
      { label: 'سؤال ' + (qi + 1), expired: !!(window._duelExpired || [])[qi],
        opponent: opp ? { name: opp.name, answer: opp.answers[qi] } : null })).join('') +
    '<button class="btn" data-go="duel">تحدي جديد</button></div>';
}

/* ---------------- summaries ---------------- */
async function viewSummaries() {
  loading('بنحمّل الملخصات…');
  const idx = await api('/api/summaries');
  /* tolerant: groups may be [{name, subjects:[{code,name,count,titles}]}] or {group:{code:...}} */
  let groups = [];
  if (Array.isArray(idx.groups)) groups = idx.groups;
  else if (idx.groups && typeof idx.groups === 'object')
    groups = Object.entries(idx.groups).map(([name, subjects]) => ({ name, subjects }));
  else if (Array.isArray(idx.subjects)) groups = [{ name: 'المواد', subjects: idx.subjects }];
  else if (idx.subjects && typeof idx.subjects === 'object')
    groups = [{ name: 'المواد', subjects: Object.entries(idx.subjects).map(([code, v]) => Object.assign({ code }, v)) }];
  if (!groups.length) {
    main.innerHTML = head('الملخصات') + '<div class="panel center"><p class="muted">الملخصات لسه بتتجهّز، ارجع قريباً</p></div></div>';
    return;
  }
  main.innerHTML = head('الملخصات', 'ملخصات منظمة: مجموعة ← مادة ← درس. اضغط أي درس لعرضه ملء الشاشة مع زوم.') +
    groups.map(g => '<h3 style="margin:16px 0 10px;color:var(--gold)">' + esc(g.name || g.title || '') + '</h3>' +
      '<div class="grid">' + (g.subjects || []).map(s =>
        '<button class="card" data-sum="' + esc(s.code) + '" data-name="' + esc(s.name || s.code) + '"><span class="ic"></span><b>' +
        esc(s.name || s.code) + '</b><span>' + fmt(s.count ?? (s.titles ? s.titles.length : 0)) + ' صفحة</span></button>').join('') + '</div>').join('') + '</div>';
  main.querySelectorAll('[data-sum]').forEach(b => b.onclick = () => summarySubject(b.dataset.sum, b.dataset.name));
}
async function summarySubject(code, name) {
  loading('بنحمّل ملخصات ' + name + '…');
  const d = await api('/api/summaries/' + encodeURIComponent(code));
  const pages = d.pages || [];
  main.innerHTML = '<button class="back" data-go="summaries">→ الملخصات</button>' +
    '<div class="view"><h2 class="title">' + esc(name) + '</h2><p class="sub">' + fmt(pages.length) + ' صفحة — اضغط الدرس للعرض.</p>' +
    (pages.length ? pages.map((p, i) => '<button class="list-item" data-page="' + i + '"><b>' + esc(p.title || ('صفحة ' + (i + 1))) +
      '</b><span>' + (p.own ? 'ملخصك' : '') + ' عرض ←</span></button>').join('')
      : '<div class="panel center"><p class="muted">لا توجد صفحات لهذه المادة بعد.</p></div>') + '</div>';
  main.querySelectorAll('[data-page]').forEach(b => b.onclick = () => summaryViewer(pages, +b.dataset.page));
}
function summaryViewer(pages, start) {
  let i = start, zoom = 100;
  const el = document.createElement('div'); el.className = 'viewer';
  document.body.appendChild(el);
  function draw() {
    const p = pages[i];
    el.innerHTML = '<div class="bar"><b>' + esc(p.title || '') + ' (' + (i + 1) + '/' + pages.length + ')</b>' +
      '<button id="vPrev">السابق</button><button id="vNext">التالي</button>' +
      '<button id="vZoomOut">−</button><button id="vZoomIn">+</button>' +
      '<button id="vClose">✕ إغلاق</button></div>' +
      '<div class="stage"><img alt="' + esc(p.title || 'ملخص') + '" src="' + esc(p.img || '') + '" style="width:' + zoom + '%"></div>';
    $('#vClose', el).onclick = () => el.remove();
    $('#vPrev', el).onclick = () => { if (i > 0) { i--; draw(); } };
    $('#vNext', el).onclick = () => { if (i < pages.length - 1) { i++; draw(); } };
    $('#vZoomIn', el).onclick = () => { zoom = Math.min(300, zoom + 25); draw(); };
    $('#vZoomOut', el).onclick = () => { zoom = Math.max(50, zoom - 25); draw(); };
  }
  draw();
}

/* ---------------- books ---------------- */
async function viewBooks() {
  loading('بنجهّز المكتبة…');
  const idx = await api('/api/books?meta=1');
  const opts = (obj) => Object.entries(obj || {}).map(([k, v]) =>
    '<option value="' + esc(k) + '">' + esc(typeof v === 'object' ? (v.name || k) : k) +
    ' (' + fmt(typeof v === 'object' ? v.count : v) + ')</option>').join('');
  main.innerHTML = head('الكتب', 'ابحث بالعنوان أو صفّي بالمادة والتصنيف والنظام، وحمّل الكتاب أو افتحه على تليجرام.') +
    '<div class="panel"><label class="f">بحث بالعنوان</label>' +
    '<input class="in" id="bQ" placeholder="مثال: الامتحان فيزياء…">' +
    '<div class="row"><div><label class="f">المادة</label><select class="in" id="bSubject"><option value="">الكل</option>' + opts(idx.subjects) + '</select></div>' +
    '<div><label class="f">التصنيف</label><select class="in" id="bCategory"><option value="">الكل</option>' + opts(idx.categories) + '</select></div>' +
    '<div><label class="f">النظام</label><select class="in" id="bSystem"><option value="">الكل</option>' + opts(idx.systems) + '</select></div></div>' +
    '<button class="btn" id="bSearch">بحث</button></div><div id="bookResults"></div></div>';
  let page = 1, debounce = null;
  async function search() {
    const box = $('#bookResults'); if (!box) return;
    box.innerHTML = '<div class="panel center"><span class="spin"></span> <span class="muted">بندور…</span></div>';
    const qs = new URLSearchParams({ page });
    if ($('#bQ').value.trim()) qs.set('q', $('#bQ').value.trim());
    if ($('#bSubject').value) qs.set('subject', $('#bSubject').value);
    if ($('#bCategory').value) qs.set('category', $('#bCategory').value);
    if ($('#bSystem').value) qs.set('system', $('#bSystem').value);
    try {
      const d = await api('/api/books?' + qs);
      box.innerHTML = '<p class="muted" style="margin-bottom:10px">لقينا ' + fmt(d.total) + ' كتاب — صفحة ' + d.page + ' من ' + d.pages + '</p>' +
        (d.items.length ? d.items.map(b => '<div class="panel book"><b>' + esc(b.t) + '</b>' +
          '<div class="meta">' + [b.s, b.c, b.y, b.z].filter(Boolean).map(esc).join(' • ') + '</div>' +
          '<div class="acts">' +
          (b.download_url ? '<a class="dl" href="' + esc(b.download_url) + '" target="_blank" rel="noopener">تحميل</a>' : '') +
          '<a class="tg" href="' + esc(b.telegram_url) + '" target="_blank" rel="noopener">على تليجرام</a></div></div>').join('')
          : '<div class="panel center"><p class="muted">لا توجد نتائج مطابقة، جرّب كلمة تانية.</p></div>') +
        '<div class="pager"><button id="bPrev" ' + (d.page <= 1 ? 'disabled' : '') + '>السابق</button>' +
        '<span class="muted">' + d.page + ' / ' + d.pages + '</span>' +
        '<button id="bNext" ' + (d.page >= d.pages ? 'disabled' : '') + '>التالي</button></div>';
      if ($('#bPrev')) $('#bPrev').onclick = () => { page--; search(); window.scrollTo(0, 0); };
      if ($('#bNext')) $('#bNext').onclick = () => { page++; search(); window.scrollTo(0, 0); };
    } catch (e) { box.innerHTML = errBox(e); }
  }
  $('#bSearch').onclick = () => { page = 1; search(); };
  $('#bQ').addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(() => { page = 1; search(); }, 500); });
  ['bSubject', 'bCategory', 'bSystem'].forEach(id => $('#' + id).addEventListener('change', () => { page = 1; search(); }));
  search();
}

/* ---------------- models ---------------- */
async function viewModels() {
  loading('بنحمّل النماذج…');
  const d = await api('/api/models');
  const SUBJECTS = [['arabic','اللغة العربية'],['eng','اللغة الإنجليزية'],['hist','التاريخ'],['geo','الجغرافيا'],['stat_lit','الإحصاء'],['bio','الأحياء'],['phys','الفيزياء'],['chem','الكيمياء'],['math_gen','الرياضيات']];
  const BRANCHES = [['math_pure','رياضيات بحتة'],['math_applied','رياضيات تطبيقية']];
  const countFor = (code) => code === 'math_gen'
    ? d.models.filter(m => m.subject === 'math_pure' || m.subject === 'math_applied').length
    : d.models.filter(m => m.subject === code).length;
  function showSubjects() {
    main.innerHTML = head('النماذج الاسترشادية', 'نماذج الثانوية العامة الرسمية — اختار المادة، وكل نموذج بمؤقت وتصحيح بعد ما تخلّص مع مراجعة كاملة.') +
      SUBJECTS.map(([code, name]) => {
        const n = countFor(code);
        return '<button class="list-item" data-subject="' + code + '"><b>' + name + '</b><span>' +
          (n ? fmt(n) + ' نماذج ←' : 'لسه مفيش نماذج مضافة — هتتضاف قريب') + '</span></button>';
      }).join('') + '</div>';
    main.querySelectorAll('[data-subject]').forEach(b => b.onclick = () => {
      const code = b.dataset.subject;
      if (code === 'math_gen') return showBranches();
      showList(code, SUBJECTS.find(x => x[0] === code)[1], showSubjects);
    });
  }
  function showBranches() {
    main.innerHTML = head('نماذج الرياضيات', 'اختار الفرع.') +
      BRANCHES.map(([code, name]) => {
        const n = d.models.filter(m => m.subject === code).length;
        return '<button class="list-item" data-branch="' + code + '"><b>' + name + '</b><span>' +
          (n ? fmt(n) + ' نماذج ←' : 'لسه مفيش نماذج مضافة — هتتضاف قريب') + '</span></button>';
      }).join('') +
      '<button class="btn ghost" id="backSubjects">رجوع للمواد</button></div>';
    main.querySelectorAll('[data-branch]').forEach(b => b.onclick = () =>
      showList(b.dataset.branch, BRANCHES.find(x => x[0] === b.dataset.branch)[1], showBranches));
    const back = main.querySelector('#backSubjects'); if (back) back.onclick = showSubjects;
  }
  function showList(code, name, backFn) {
    const ms = d.models.filter(m => m.subject === code)
      .sort((x, y) => (x.modelNo || 0) - (y.modelNo || 0));
    main.innerHTML = head('نماذج ' + name, ms.length ? 'اختار النموذج وابدأ الحل.' : '') +
      (ms.length ? ms.map(m => '<button class="list-item" data-model="' + esc(m.id) + '"><b>' + esc(m.title) +
        '</b><span>' + fmt(m.count) + ' سؤال • ' + fmt(m.durationMinutes || 180) + ' دقيقة ←</span></button>').join('')
        : '<div class="panel center"><p class="muted">لسه مفيش نماذج مضافة — هتتضاف قريب</p></div>') +
      '<button class="btn ghost" id="backList">رجوع</button></div>';
    const back = main.querySelector('#backList'); if (back) back.onclick = backFn;
    main.querySelectorAll('[data-model]').forEach(mb => mb.onclick = async () => {
      loading('بنفتح النموذج…');
      try {
        const m = await api('/api/models/' + encodeURIComponent(mb.dataset.model));
        runExam({ title: m.title, questions: m.questions, passages: m.passages, essays: m.essays,
          minutes: m.durationMinutes || 180, showPassageBtn: true,
          onFinish: (score, answers) => { saveMistakes(m.title, m.questions, answers);
            bumpStats(score, m.questions.length); logActivity('model:' + m.id, score); } });
      } catch (e) { main.innerHTML = errBox(e) + '<button class="btn ghost" data-go="models">رجوع للنماذج</button>'; }
    });
  }
  showSubjects();
}

/* ---------------- teacher ---------------- */
function viewTeacher() {
  main.innerHTML = head('المدرس الذكي', 'اسأل عن أي درس في منهج تالتة ثانوي (عام وأزهر) وهيشرحهولك خطوة بخطوة.') +
    '<div class="chat" id="chat"><div class="msg ai">أهلاً يا ' + esc(me.name) + ' أنا مدرسك الذكي. اسألني عن أي درس أو مسألة واقفة معاك.</div></div>' +
    '<div class="chatbar"><input class="in" id="tInput" placeholder="اكتب سؤالك هنا…">' +
    '<button class="btn small" id="tSend" style="margin:0">إرسال</button></div></div>';
  const chat = $('#chat'), input = $('#tInput');
  async function send() {
    const text = input.value.trim(); if (!text) return;
    input.value = '';
    chat.insertAdjacentHTML('beforeend', '<div class="msg me">' + esc(text) + '</div>' +
      '<div class="msg ai" id="tWait"><span class="spin"></span> بفكّر…</div>');
    window.scrollTo(0, document.body.scrollHeight);
    try {
      const d = await post('/api/teacher', { message: text });
      $('#tWait').outerHTML = '<div class="msg ai">' + esc(d.reply) + '</div>';
    } catch (e) {
      $('#tWait').outerHTML = '<div class="msg ai">' + esc(e.message) + '</div>';
    }
    window.scrollTo(0, document.body.scrollHeight);
  }
  $('#tSend').onclick = send;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
}

/* ---------------- pomodoro (inputs fully clearable) ---------------- */
let pomoId = null;
function viewPomodoro() {
  clearInterval(pomoId);
  const saved = store.get('pomo', { focus: 25, rest: 5 });
  main.innerHTML = head('بومودورو', 'ركّز في جلسة مذاكرة، وبعدها خد راحة قصيرة. تقدر تمسح الأرقام وتكتب اللي يناسبك.') +
    '<div class="panel"><div class="pomo-time" id="pomoTime">--:--</div>' +
    '<p class="center muted" id="pomoPhase">جاهز للتركيز؟</p>' +
    '<div class="row"><div><label class="f">تركيز (دقيقة)</label>' +
    '<input class="in" id="pFocus" type="number" min="0" max="300" value="' + esc(saved.focus) + '"></div>' +
    '<div><label class="f">راحة (دقيقة)</label>' +
    '<input class="in" id="pRest" type="number" min="0" max="120" value="' + esc(saved.rest) + '"></div></div>' +
    '<div class="row" style="margin-top:14px"><button class="btn small" id="pStart" style="margin:0">ابدأ</button>' +
    '<button class="btn ghost small" id="pPause" style="margin:0">إيقاف مؤقت</button>' +
    '<button class="btn ghost small" id="pReset" style="margin:0">تصفير</button></div></div></div>';
  let left = null, phase = 'focus', running = false;
  const show = () => { const el = $('#pomoTime'); if (!el) return;
    el.textContent = left === null ? '--:--'
      : String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    $('#pomoPhase').textContent = left === null ? 'جاهز للتركيز؟'
      : phase === 'focus' ? 'وقت التركيز' : 'وقت الراحة'; };
  const mins = (id) => { const v = parseInt($(id).value, 10); return Number.isFinite(v) && v > 0 ? v : 0; };
  function begin(ph) {
    phase = ph; left = mins(ph === 'focus' ? '#pFocus' : '#pRest') * 60;
    if (!left) { left = null; running = false; show(); return; }
    running = true; show();
    clearInterval(pomoId);
    pomoId = setInterval(() => {
      if (!running || !$('#pomoTime')) return;
      if (--left <= 0) {
        try { navigator.vibrate && navigator.vibrate(300); } catch {}
        logActivity('pomodoro:' + phase, null);
        begin(phase === 'focus' ? 'rest' : 'focus');
      } else show();
    }, 1000);
  }
  $('#pStart').onclick = () => {
    store.set('pomo', { focus: $('#pFocus').value, rest: $('#pRest').value });
    if (left !== null && !running) { running = true; return; }
    begin('focus');
  };
  $('#pPause').onclick = () => { running = false; };
  $('#pReset').onclick = () => { clearInterval(pomoId); left = null; running = false; show(); };
  show();
}

/* ---------------- calculator (safe expression parser, no eval) ---------------- */
function calcEval(src) {
  const s = String(src).replace(/π/g, 'pi').replace(/×/g, '*').replace(/\u00f7/g, '/').replace(/−/g, '-');
  let pos = 0;
  const peek = () => s[pos];
  function parseExpr() { let v = parseTerm();
    while (peek() === '+' || peek() === '-') { const op = s[pos++]; const r = parseTerm(); v = op === '+' ? v + r : v - r; } return v; }
  function parseTerm() { let v = parseFactor();
    while (peek() === '*' || peek() === '/' || peek() === '%') { const op = s[pos++]; const r = parseFactor();
      v = op === '*' ? v * r : op === '/' ? v / r : v % r; } return v; }
  function parseFactor() { let v = parseUnary();
    while (peek() === '^') { pos++; v = Math.pow(v, parseUnary()); } return v; }
  function parseUnary() { if (peek() === '-') { pos++; return -parseUnary(); }
    if (peek() === '+') { pos++; return parseUnary(); } return parseAtom(); }
  function parseAtom() {
    if (peek() === '(') { pos++; const v = parseExpr(); if (peek() !== ')') throw new Error('قوس ناقص'); pos++; return v; }
    const m = /^[0-9]*\.?[0-9]+/.exec(s.slice(pos));
    if (m) { pos += m[0].length; return parseFloat(m[0]); }
    const f = /^(sin|cos|tan|asin|acos|atan|sqrt|log|ln|abs|pi|e)\b/.exec(s.slice(pos));
    if (f) { pos += f[0].length;
      if (f[0] === 'pi') return Math.PI;
      if (f[0] === 'e') return Math.E;
      if (peek() !== '(') throw new Error('افتح قوس بعد ' + f[0]);
      pos++; const v = parseExpr(); if (peek() !== ')') throw new Error('قوس ناقص'); pos++;
      const rad = v * Math.PI / 180, deg = v * 180 / Math.PI;
      return { sin: Math.sin(rad), cos: Math.cos(rad), tan: Math.tan(rad),
        asin: Math.asin(v) * 180 / Math.PI, acos: Math.acos(v) * 180 / Math.PI,
        atan: Math.atan(v) * 180 / Math.PI, sqrt: Math.sqrt(v),
        log: Math.log10(v), ln: Math.log(v), abs: Math.abs(v) }[f[0]] ?? deg; }
    throw new Error('تعبير غير صالح');
  }
  const v = parseExpr();
  if (pos !== s.length) throw new Error('تعبير غير صالح');
  if (!Number.isFinite(v)) throw new Error('النتيجة غير معرفة');
  return Math.round(v * 1e10) / 1e10;
}
function viewCalc() {
  const keys = ['C', '(', ')', '\u00f7', '⌫', '7', '8', '9', '×', '√', '4', '5', '6', '−', '^',
    '1', '2', '3', '+', 'π', '0', '.', 'sin(', 'cos(', 'tan(', 'log(', 'ln(', '%', '=', 'e'];
  main.innerHTML = head('آلة حاسبة علمية', 'الدوال المثلثية بالدرجات. اضغط الأزرار أو اكتب التعبير.') +
    '<div class="panel"><div class="calc-display" id="calcDisp">0</div>' +
    '<div class="calc-grid">' + keys.map(k =>
      '<button data-k="' + esc(k) + '" class="' + (k === '=' ? 'eq' : '×−+^%'.includes(k) ? 'op' : '') + '">' + esc(k) + '</button>').join('') +
    '</div><p class="muted" style="margin-top:10px">مثال: sin(30) + √9 — زر √ بيكتب sqrt(</p></div></div>';
  let expr = '';
  const disp = $('#calcDisp');
  const show = () => { disp.textContent = expr || '0'; };
  main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === 'C') expr = '';
    else if (k === '⌫') expr = expr.replace(/(sin\(|cos\(|tan\(|log\(|ln\(|sqrt\()$/, '').slice(0, -1) || expr.slice(0, -1);
    else if (k === '√') expr += 'sqrt(';
    else if (k === '=') { try { expr = String(calcEval(expr)); } catch (e) { disp.textContent = e.message; return; } }
    else expr += k;
    show();
  });
}

/* ---------------- schedule / mistakes / leaderboard / misc ---------------- */
function viewSchedule() {
  const items = store.get('schedule', []);
  main.innerHTML = head('جدول مذاكرة', 'جدولك بيتحفظ على جهازك. ضيف مهامك وعلّم على اللي خلّصته.') +
    '<div class="panel"><div class="row"><input class="in" id="sText" placeholder="مثال: فيزياء — الفصل الأول">' +
    '<input class="in" id="sTime" type="time" style="flex:0 0 130px"></div>' +
    '<button class="btn" id="sAdd">إضافة للمجدول</button></div><div id="sList"></div></div>';
  function draw() {
    const list = store.get('schedule', []);
    $('#sList').innerHTML = list.length ? list.map((it, i) =>
      '<div class="list-item"><span style="color:var(--text);font-size:14.5px;' + (it.done ? 'text-decoration:line-through;opacity:.6' : '') + '">' +
      (it.time ? '' + esc(it.time) + ' — ' : '') + esc(it.text) + '</span>' +
      '<span><button class="chip" data-done="' + i + '">' + (it.done ? '↩' : '') + '</button> ' +
      '<button class="chip" data-del="' + i + '"></button></span></div>').join('')
      : '<div class="panel center"><p class="muted">جدولك فاضي، ضيف أول مهمة</p></div>';
    main.querySelectorAll('[data-done]').forEach(b => b.onclick = () => {
      const l = store.get('schedule', []); l[+b.dataset.done].done = !l[+b.dataset.done].done; store.set('schedule', l); draw(); });
    main.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const l = store.get('schedule', []); l.splice(+b.dataset.del, 1); store.set('schedule', l); draw(); });
  }
  $('#sAdd').onclick = () => {
    const text = $('#sText').value.trim(); if (!text) return;
    const l = store.get('schedule', []); l.push({ text, time: $('#sTime').value, done: false });
    store.set('schedule', l); $('#sText').value = ''; draw();
  };
  draw();
}
function viewMistakes() {
  const list = store.get('mistakes', []);
  main.innerHTML = head('بنك أخطائي', 'الأسئلة اللي غلطت فيها بتتجمع هنا على جهازك عشان تراجعها.') +
    (list.length ? '<button class="btn ghost" id="clearMistakes" style="margin:0 0 12px">مسح الكل</button>' +
      list.map(m => reviewCard(m, m.mine, { label: m.subject || '' })).join('')
      : '<div class="panel center"><p class="muted">لسه مفيش أخطاء مسجلة — حل اختبار وهتظهر هنا لو غلطت</p></div>') + '</div>';
  const c = $('#clearMistakes');
  if (c) c.onclick = () => { if (confirm('تمسح كل أخطاءك المسجلة؟')) { store.set('mistakes', []); viewMistakes(); } };
}
function viewLeaderboard() {
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const pct = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
  main.innerHTML = head('لوحة الشرف', 'دي أرقامك أنت الحقيقية على جهازك — مفيش أسماء أو نتائج مخترعة هنا.') +
    '<div class="panel"><div class="kv"><span>الطالب</span><b>' + esc(me.name) + '</b></div>' +
    '<div class="kv"><span>نقاطي</span><b>' + fmt(s.points) + '</b></div>' +
    '<div class="kv"><span>اختبارات خلّصتها</span><b>' + fmt(s.exams) + '</b></div>' +
    '<div class="kv"><span>أسئلة جاوبتها</span><b>' + fmt(s.answered) + '</b></div>' +
    '<div class="kv"><span>إجابات صحيحة</span><b>' + fmt(s.correct) + ' (' + pct + '٪)</b></div></div>' +
    '<button class="btn" data-go="quiz">زوّد نقاطك باختبار جديد</button></div>';
}
function viewInvite() {
  const link = 'https://t.me/QuestionBank_1bot/Quiz';
  const s = store.get('stats', { points: 0 });
  main.innerHTML = head('دعوات ونقاط', 'ابعت رابط المنصة لصحابك، ونقاطك بتزيد مع كل اختبار تحلّه صح (10 نقاط لكل إجابة صحيحة).') +
    '<div class="panel center"><p class="muted">نقاطي الحالية</p><div class="big-score">' + fmt(s.points || 0) + '</div>' +
    '<p class="muted" style="direction:ltr;word-break:break-all">' + esc(link) + '</p>' +
    '<button class="btn cyan" id="copyInvite">نسخ رابط الدعوة</button>' +
    '<a class="btn ghost" style="text-decoration:none;text-align:center" target="_blank" rel="noopener" href="https://t.me/share/url?url=' +
    encodeURIComponent(link) + '&text=' + encodeURIComponent('منصة QBank لتالتة ثانوي 2027 — بنك أسئلة وملخصات وكتب، جرّبها!') + '">مشاركة على تليجرام</a></div></div>';
  $('#copyInvite').onclick = (e) => { (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject())
    .then(() => { e.target.textContent = 'اتنسخ'; }).catch(() => prompt('انسخ الرابط:', link)); };
}
function viewSupport() {
  main.innerHTML = head('فضفضة ودعم') +
    '<div class="panel" style="line-height:2;font-size:15px">' +
    '<p>لو حاسس بضغط أو تعب من المذاكرة، ده طبيعي جداً في تالتة ثانوي، وانت مش لوحدك</p>' +
    '<p>خد نفس عميق، اشرب مية، وافتكر إن يوم وحش مش معناه سنة وحشة. المهم تكمل خطوة صغيرة كل يوم.</p>' +
    '<p>جرّب: جلسة بومودورو قصيرة (25 دقيقة) وبعدها راحة، نام كويس، وكلّم حد قريب منك لو الضغط زاد.</p>' +
    '<p>لو الإحساس بالتعب أو الحزن مكمل ومأثر على يومك، اتكلم مع أهلك أو مدرس تثق فيه أو مختص — طلب المساعدة قوة مش ضعف.</p>' +
    '<p><b>انت بتعمل اللي عليك، وده كفاية النهاردة. بكرة يوم جديد</b></p></div>' +
    '<button class="btn cyan" data-go="pomodoro">ابدأ جلسة تركيز خفيفة</button></div>';
}
function viewGuide() {
  const rows = [
    ['اختبر نفسك', 'اختار مجموعة ومادة ودرس وصعوبة وعدد أسئلة، جاوب براحتك والتصحيح والشرح هيظهروا في الآخر، وأخطاءك بتتحفظ في بنك أخطائي.'],
    ['تحدي 1 ضد 1', 'اعمل غرفة وابعت رابط المشاركة لصاحبك، أو ادخل بالكود اللي يبعتهولك. النتيجة تظهر لما الاتنين يخلّصوا.'],
    ['الملخصات', 'مجموعة ← مادة ← درس، واضغط أي صفحة لعرضها ملء الشاشة مع زوم وتنقّل.'],
    ['الكتب', 'ابحث بالعنوان أو صفّي بالمادة والتصنيف والنظام، وحمّل الكتاب أو افتحه على تليجرام.'],
    ['النماذج الاسترشادية', 'نماذج عربي رسمية بمؤقت 3 ساعات، القطعة بتظهر قبل أسئلتها وفيه زر «القطعة» للرجوع لها.'],
    ['المدرس الذكي', 'اسأله عن أي درس وهيشرحه خطوة بخطوة.'],
    ['بومودورو + جدول', 'نظّم وقتك بجلسات تركيز ومهام يومية بتتحفظ على جهازك.'],
  ];
  main.innerHTML = head('دليل الاستخدام') + rows.map(r =>
    '<div class="panel"><b>' + r[0] + '</b><p class="muted" style="margin-top:6px">' + r[1] + '</p></div>').join('') + '</div>';
}
function viewProfile() {
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const pct = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
  main.innerHTML = head('ملفي وإحصائياتي') +
    '<div class="panel"><div class="kv"><span>الاسم</span><b>' + esc(me.name) + '</b></div>' +
    (me.id ? '<div class="kv"><span>معرف تليجرام</span><b style="direction:ltr">' + esc(me.id) + '</b></div>' : '') +
    '<div class="kv"><span>نقاطي</span><b>' + fmt(s.points) + '</b></div>' +
    '<div class="kv"><span>اختبارات</span><b>' + fmt(s.exams) + '</b></div>' +
    '<div class="kv"><span>أسئلة مجابة</span><b>' + fmt(s.answered) + '</b></div>' +
    '<div class="kv"><span>نسبة الصح</span><b>' + pct + '٪</b></div>' +
    '<div class="kv"><span>أخطاء مسجلة للمراجعة</span><b>' + fmt(store.get('mistakes', []).length) + '</b></div></div>' +
    '<div class="panel"><label class="f">اسم العرض في التحديات</label>' +
    '<input class="in" id="pName" value="' + esc(me.name) + '">' +
    '<button class="btn cyan" id="pSave">حفظ الاسم</button></div></div>';
  $('#pSave').onclick = () => { me.name = $('#pName').value.trim() || me.name; store.set('name', me.name);
    const helloEl = $('#hello'); if (helloEl) helloEl.textContent = 'أهلاً بيك يا ' + me.name;
/* light/dark like Muse QBank (default dark, saved choice) */
(function theme() {
  const apply = (t) => { document.documentElement.dataset.theme = t; store.set('theme', t); };
  apply(store.get('theme', 'dark') === 'light' ? 'light' : 'dark');
  const btn = $('#themeBtn');
  if (btn) btn.addEventListener('click', () =>
    apply(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
})(); viewProfile(); };
}
function viewAdmin() {
  main.innerHTML = head('لوحة الأدمن', 'لإدارة المنصة: نشاط الطلاب والحظر. أدخل رقم PIN الخاص بالإدارة.') +
    '<div class="panel"><label class="f">رقم PIN</label>' +
    '<input class="in" id="aPin" type="password" inputmode="numeric" placeholder="••••">' +
    '<button class="btn" id="aLoad">عرض النشاط</button><div id="aErr" style="margin-top:10px"></div></div>' +
    '<div id="aBody"></div></div>';
  $('#aLoad').onclick = async () => {
    const pin = $('#aPin').value;
    try {
      const d = await api('/api/admin/overview', { headers: { 'x-admin-pin': pin } });
      $('#aErr').innerHTML = '';
      $('#aBody').innerHTML = '<div class="panel"><p class="muted">غرف تحدي: ' + fmt(d.duels) +
        ' • محظورون: ' + fmt(d.bans.length) + ' • طلاب نشطون: ' + fmt(d.users.length) + '</p></div>' +
        '<div class="panel" style="overflow-x:auto"><table class="admin"><tr><th>الطالب</th><th>المعرف</th><th>نشاط</th><th>آخر ظهور</th><th>الحظر</th></tr>' +
        d.users.map(u => '<tr><td>' + esc(u.name) + '</td><td style="direction:ltr">' + esc(u.tg_id || '—') + '</td><td>' +
          fmt(u.events) + '</td><td>' + new Date(u.last).toLocaleString('ar-EG') + '</td>' +
          '<td>' + (u.tg_id ? '<button class="chip" data-ban="' + esc(u.tg_id) + '" data-state="' + (u.banned ? '1' : '0') + '">' +
            (u.banned ? 'فك الحظر' : 'حظر') + '</button>' : '—') + '</td></tr>').join('') + '</table></div>' +
        '<div class="panel"><h3 style="margin-bottom:8px">أحدث النشاط</h3>' +
        d.recent.slice(0, 30).map(ev => '<div class="kv"><span>' + esc(ev.name) + ' — ' + esc(ev.action) +
          (ev.score !== null && ev.score !== undefined ? ' (' + ev.score + ')' : '') + '</span><span>' +
          new Date(ev.at).toLocaleString('ar-EG') + '</span></div>').join('') + '</div>';
      main.querySelectorAll('[data-ban]').forEach(b => b.onclick = async () => {
        try { await post('/api/admin/ban', { tg_id: b.dataset.ban, banned: b.dataset.state !== '1' }, { 'x-admin-pin': pin });
          $('#aLoad').click(); } catch (e) { $('#aErr').innerHTML = errBox(e); }
      });
    } catch (e) { $('#aErr').innerHTML = errBox(e); }
  };
}

const VIEWS = { home: viewHome, quiz: viewQuiz, duel: viewDuel, summaries: viewSummaries,
  books: viewBooks, models: viewModels, teacher: viewTeacher, pomodoro: viewPomodoro,
  calc: viewCalc, schedule: viewSchedule, mistakes: viewMistakes, leaderboard: viewLeaderboard,
  invite: viewInvite, support: viewSupport, guide: viewGuide, profile: viewProfile, admin: viewAdmin };
window.go = go;

/* start_param: room code via startapp / start_param opens duel directly */
(function start() {
  let param = '';
  try { param = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || ''; } catch {}
  if (!param) { try { param = new URLSearchParams(location.search).get('startapp') || ''; } catch {} }
  param = String(param || '').trim();
  logActivity('open', null);
  /* defer until the whole script (incl. challenge views) has loaded */
  setTimeout(() => {
    if (/^[cs]_[A-Za-z0-9]{6,10}$/i.test(param)) go('duel', param);
    else if (/^[A-Za-z0-9]{4,10}$/.test(param)) go('duel', param.toUpperCase());
    else go('home');
  }, 0);
})();

/* ================= v20261212c: protection, session, lessons, random duel,
   full pomodoro/camp, developer panel, countdown/azkar/quran ================= */
(function protect() {
  const shield = document.createElement('div');
  shield.id = 'protectShield';
  shield.innerHTML = '<div><b>المحتوى محمي</b><p>منصة QBank — ارجع للمنصة للمتابعة</p></div>';
  document.body.appendChild(shield);
  let hideTimer = null;
  const showShield = (ms) => { shield.classList.add('on'); clearTimeout(hideTimer);
    hideTimer = setTimeout(() => shield.classList.remove('on'), ms || 1600); };
  document.addEventListener('contextmenu', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('copy', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('cut', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('dragstart', e => e.preventDefault());
  document.addEventListener('selectstart', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase();
    if (k === 'printscreen') { showShield(2500); try { navigator.clipboard && navigator.clipboard.writeText(''); } catch {} }
    if ((e.ctrlKey || e.metaKey) && ['c','x','s','p','u'].includes(k) && !e.target.closest('input,textarea')) e.preventDefault();
    if (k === 'f12') e.preventDefault();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) showShield(1200); });
  window.addEventListener('blur', () => showShield(900));
  window.addEventListener('beforeprint', () => showShield(3000));
})();

/* session registration (developer panel sees name/username/id) */
me.username = '';
try { const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user; if (u) me.username = u.username || ''; } catch {}
if (!me.id) { me.anon = store.get('anon', ''); if (!me.anon) { me.anon = 'anon-' + Math.random().toString(36).slice(2, 12); store.set('anon', me.anon); } }
window.__sessionTick = function (heartbeat) {
  return post('/api/session', { tg_id: me.id, anon_id: me.anon || '', name: me.name,
    username: me.username, initData: (tg && tg.initData) || '', heartbeat: !!heartbeat })
    .then(d => {
      if (d && d.banned) showBanned();
      if (d && d.session) store.set('sessionToken', d.session);
      if (d && d.me && d.me.photo) me.photo = d.me.photo;
      if (window.__onPendingInvite) window.__onPendingInvite(d && d.pendingInvite);
      return d;
    }).catch(() => null);
};
window.__sessionTick(false);
setInterval(() => window.__sessionTick(true), 30000);
const myId = () => me.id || me.anon || '';

/* premium lesson picker: real lesson names grouped by chapter */
function lessonPickerHTML(subject) {
  const chapters = (subject && subject.chapters) || [];
  if (!chapters.length) return '<p class="muted">كل الدروس</p>';
  return '<div class="lesson-box" id="lessonBox">' +
    '<button type="button" class="lesson-item on" data-path=""><b>كل الدروس</b><span>' + fmt(subject.count) + ' سؤال</span></button>' +
    chapters.map(ch => (ch.lessons.length > 1 && ch.name
        ? '<div class="lesson-chapter">' + esc(ch.name) + '</div>' : '') +
      ch.lessons.map(l => '<button type="button" class="lesson-item" data-path="' + esc(l.path) + '">' +
        '<b>' + esc(l.name) + '</b><span>' + fmt(l.count) + ' سؤال</span></button>').join('')).join('') + '</div>';
}
function wireLessonPicker(box) {
  let selected = '';
  box.addEventListener('click', e => { const b = e.target.closest('[data-path]'); if (!b) return;
    selected = b.dataset.path;
    box.querySelectorAll('.lesson-item').forEach(x => x.classList.toggle('on', x === b)); });
  return () => selected;
}

/* quiz with real lesson names */
async function viewQuiz2() {
  loading('بنجهّز المواد…');
  const data = await getSubjects();
  const subs = Object.values(data.subjects);
  main.innerHTML = head('اختبر نفسك', 'اختار المجموعة والمادة والدرس باسمه الحقيقي، والتصحيح بعد ما تخلّص خالص.') +
    '<div class="panel"><label class="f">المجموعة</label><div class="chips" id="grpChips">' +
    data.groups.map((g, gi) => '<button class="chip' + (gi === 0 ? ' on' : '') + '" data-grp="' + esc(g) + '">' + esc(g) + '</button>').join('') + '</div>' +
    '<label class="f">المادة</label><div class="chips" id="subjChips"></div>' +
    '<label class="f">الدرس</label><div id="lessonSlot"></div>' +
    '<label class="f">الصعوبة</label><div class="chips" id="diffChips">' +
    [['','الكل'],['easy','سهل'],['med','متوسط'],['hard','صعب']].map((d,di) =>
      '<button class="chip' + (di===0?' on':'') + '" data-diff="' + d[0] + '">' + d[1] + '</button>').join('') + '</div>' +
    '<label class="f">عدد الأسئلة</label><select class="in" id="qCount">' +
    [5,10,15,20,30,50].map(n => '<option' + (n===10?' selected':'') + '>' + n + '</option>').join('') + '</select>' +
    timerPickerHTML('quizTimer', 0) +
    '<div id="quizErr"></div><button class="btn" id="startQuiz">ابدأ الاختبار</button></div></div>';
  wireTimerPicker('quizTimer');
  let group = data.groups[0], diff = '', code = '', getPath = () => '';
  function fillSubjects() {
    const list = subs.filter(s => s.group === group);
    code = list[0] && list[0].code;
    $('#subjChips').innerHTML = list.map((s,i) => '<button class="chip' + (i===0?' on':'') + '" data-subj="' + s.code + '">' +
      esc(s.name) + ' (' + fmt(s.count) + ')</button>').join('');
    fillLessons();
  }
  function fillLessons() {
    $('#lessonSlot').innerHTML = lessonPickerHTML(data.subjects[code]);
    getPath = wireLessonPicker($('#lessonBox'));
  }
  $('#grpChips').addEventListener('click', e => { const b = e.target.closest('[data-grp]'); if (!b) return;
    group = b.dataset.grp; main.querySelectorAll('[data-grp]').forEach(x => x.classList.toggle('on', x===b)); fillSubjects(); });
  $('#subjChips').addEventListener('click', e => { const b = e.target.closest('[data-subj]'); if (!b) return;
    code = b.dataset.subj; main.querySelectorAll('[data-subj]').forEach(x => x.classList.toggle('on', x===b)); fillLessons(); });
  $('#diffChips').addEventListener('click', e => { const b = e.target.closest('[data-diff]'); if (!b) return;
    diff = b.dataset.diff; main.querySelectorAll('[data-diff]').forEach(x => x.classList.toggle('on', x===b)); });
  fillSubjects();
  $('#startQuiz').onclick = async () => {
    const timer = readTimerPicker('quizTimer');
    $('#quizErr').innerHTML = '<p class="muted"><span class="spin"></span> بنجيب الأسئلة…</p>';
    try {
      const qs = new URLSearchParams({ subject: code, count: $('#qCount').value });
      if (getPath()) qs.set('path', getPath());
      if (diff) qs.set('difficulty', diff);
      const d = await api('/api/questions?' + qs);
      if (!d.questions.length) { $('#quizErr').innerHTML = errBox('لا توجد أسئلة مطابقة لاختيارك بعد.'); return; }
      const sName = data.subjects[code].name;
      runExam({ title: 'اختبار ' + sName, questions: d.questions,
        totalSec: timer.totalSec, perQuestionSec: timer.perQuestionSec,
        onFinish: (score, answers) => { saveMistakes(sName, d.questions, answers); bumpStats(score, d.questions.length);
          post('/api/activity', { tg_id: me.id, anon_id: me.anon||'', name: me.name, username: me.username, action:'quiz:'+code, score }).catch(()=>{}); } });
    } catch (e) { $('#quizErr').innerHTML = errBox(e); }
  };
}

/* duel: friend room + random matchmaking + lesson choice */
async function viewDuel2(joinCode) {
  stopDuelPoll();
  loading('بنجهّز التحدي…');
  const data = await getSubjects();
  const subs = Object.values(data.subjects).filter(s => s.count > 0);
  main.innerHTML = head('تحدي 1 ضد 1', 'اتحدى صاحبك برابط أو كود، أو العب ضد طالب عشوائي فاتح المنصة دلوقتي.') +
    '<div class="panel"><div class="kv"><span>متصلون الآن</span><b id="onlineNow">…</b></div>' +
    '<label class="f">اسمك في التحدي</label><input class="in" id="dName" value="' + esc(me.name) + '">' +
    '<label class="f">المادة</label><select class="in" id="dSubject">' +
    subs.map(s => '<option value="' + s.code + '">' + esc(s.name) + '</option>').join('') + '</select>' +
    '<label class="f">الدرس (اختياري)</label><div id="dLessonSlot"></div>' +
    '<label class="f">عدد الأسئلة</label><select class="in" id="dCount">' +
    [5,10,15,20].map(n => '<option' + (n===10?' selected':'') + '>' + n + '</option>').join('') + '</select>' +
    timerPickerHTML('duelTimer', 0) +
    '<div id="duelErr"></div>' +
    '<button class="btn" id="randomDuel">تحدي عشوائي — العب ضد أي طالب فاتح دلوقتي</button>' +
    '<button class="btn cyan" id="createDuel">إنشاء غرفة لصاحبي</button></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">الانضمام لغرفة</h3>' +
    '<label class="f">كود الغرفة</label><input class="in" id="joinCode" style="direction:ltr;text-align:center;letter-spacing:3px" placeholder="ABC123" value="' + esc(joinCode||'') + '">' +
    '<button class="btn cyan" id="joinDuel">انضمام</button></div></div>';
  let getPath = () => '';
  const fillLessons = () => { $('#dLessonSlot').innerHTML = lessonPickerHTML(data.subjects[$('#dSubject').value]);
    getPath = wireLessonPicker($('#lessonBox')); };
  $('#dSubject').addEventListener('change', fillLessons); fillLessons();
  api('/api/online').then(d => { const el = $('#onlineNow'); if (el) el.textContent = fmt(d.online) + ' طالب'; }).catch(()=>{});
  wireTimerPicker('duelTimer');
  const saveName = () => { me.name = $('#dName').value.trim() || me.name; store.set('name', me.name); };
  $('#createDuel').onclick = async () => { saveName();
    try { const t = readTimerPicker('duelTimer');
      const d = await post('/api/duel/create', { name: me.name, subject: $('#dSubject').value,
      count: +$('#dCount').value, path: getPath() || undefined,
      totalSec: t.totalSec, perQuestionSec: t.perQuestionSec }); duelRoom(d.code, d.duel, true); }
    catch (e) { $('#duelErr').innerHTML = errBox(e); } };
  $('#joinDuel').onclick = async () => { saveName();
    const code = $('#joinCode').value.trim().toUpperCase(); if (!code) return;
    try { const d = await post('/api/duel/join', { code, name: me.name }); duelRoom(d.code, d.duel, false); }
    catch (e) { $('#duelErr').innerHTML = errBox(e); } };
  $('#randomDuel').onclick = async () => { saveName();
    try {
      const t = readTimerPicker('duelTimer');
      const d = await post('/api/duel/random', { name: me.name, subject: $('#dSubject').value,
        count: +$('#dCount').value, totalSec: t.totalSec, perQuestionSec: t.perQuestionSec });
      if (d.matched) return duelRoom(d.code, d.duel, false);
      randomWaiting(d.token);
    } catch (e) { $('#duelErr').innerHTML = errBox(e); } };
  if (joinCode) $('#joinDuel').click();
}
function randomWaiting(token) {
  stopDuelPoll();
  main.innerHTML = backBtn() + '<div class="view"><h2 class="title">بندور على منافس…</h2>' +
    '<div class="panel center"><span class="spin"></span>' +
    '<p class="muted" style="margin-top:10px">أنت في قائمة الانتظار. أول طالب يطلب تحدي عشوائي هيتلعب ضدك فوراً.</p>' +
    '<p class="muted" id="waitInfo"></p>' +
    '<button class="btn ghost" id="cancelRandom">إلغاء الانتظار</button></div></div>';
  $('#cancelRandom').onclick = async () => { stopDuelPoll();
    await post('/api/duel/random/cancel', { token }).catch(()=>{}); go('duel'); };
  duelPoll = setInterval(async () => {
    if (current !== 'duel') return stopDuelPoll();
    try {
      const d = await api('/api/duel/random/status?token=' + encodeURIComponent(token) + '&name=' + encodeURIComponent(me.name));
      const el = $('#waitInfo');
      if (el) el.textContent = 'متصلون الآن: ' + fmt(d.online) + ' • منتظرون: ' + fmt(d.waitingCount || 0);
      if (d.matched) { stopDuelPoll(); duelRoom(d.code, d.duel, false); }
      else if (d.expired) { stopDuelPoll();
        main.innerHTML = backBtn() + '<div class="view"><div class="panel center">' +
          '<p class="muted">انتهت مهلة الانتظار ومفيش منافس ظهر. جرّب تاني أو اعمل غرفة لصاحبك.</p>' +
          '<button class="btn" data-go="duel">رجوع للتحدي</button></div></div>'; }
    } catch { stopDuelPoll(); }
  }, 3000);
}

/* full pomodoro/camp parity with the bot */
const POMO_PRESETS = [[25,5],[45,10],[50,10],[90,20]];
const POMO_STORIES = [
  ['الحجر الذي غيّر مجرى النهر','طالب ذاكر فكرة بسيطة في الفيزياء، وبها حوّل سيلًا هدد قريته. العبرة: كل ساعة مذاكرة صغيرة تغيّر مجرى حياتك يوم النتيجة.'],
  ['ساعتان في الفجر','طالب جرّب الاستيقاظ قبل الجميع بساعتين وإغلاق هاتفه، فأنجز فصلًا مؤجلًا منذ شهر. العبرة: السر في التركيز الحقيقي بلا مشتتات.'],
  ['صاحب الألف محاولة','مخترع المصباح قال: لم أفشل، اكتشفت ألف طريقة لا يعمل بها. العبرة: غلطة اليوم معلومة لن تتكرر يوم الامتحان.']];
function parseSmartDuration(text) {
  text = String(text||'').trim().toLowerCase().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  if (!text) return null;
  let total = 0, found = false;
  const eng = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(h|hr|hour|hours|m|min|minute|minutes|s|sec|seconds)/g)];
  if (eng.length) { eng.forEach(m => { const v = +m[1];
    total += m[2][0]==='h' ? v*60 : m[2][0]==='m' ? v : v/60; }); return total || null; }
  text.split('+').forEach(part => {
    part = part.trim(); if (!part) return;
    if (/ساعتين/.test(part)) { total += 120; found = true; return; }
    if (/^نص|^نصف/.test(part)) { total += 30; found = true; return; }
    if (/^ربع/.test(part)) { total += 15; found = true; return; }
    const m = part.match(/(\d+(?:\.\d+)?)\s*([^\d\s]*)?/);
    if (m) { const v = +m[1], unit = m[2]||'';
      total += /ساع/.test(unit) ? v*60 : /ثوان|ثاني/.test(unit) ? v/60 : v; found = true; }
  });
  return found && total > 0 ? total : null;
}
async function viewPomodoro2() {
  clearInterval(pomoId);
  let meStats = { points:0, studyMinutes:0, cycles:0, streak:0, freezes:0, titles:[], activeTitle:'', fajr:false, shop:{} };
  try { meStats = await api('/api/pomo/me?id=' + encodeURIComponent(myId())); } catch {}
  const todos = store.get('pomoTodos', []);
  main.innerHTML = head('البومودورو والمعسكر', 'نفس نظام البوت: مدد جاهزة أو مخصصة، رهان تركيز، مهام، نقاط ومتجر وستريك.') +
    (meStats.fajr ? '<div class="okbox center">بركة الفجر شغالة دلوقتي (5–8 صباحاً): نقاطك مضاعفة 2x</div>' : '') +
    '<div class="panel"><div class="kv"><span>نقاطي</span><b>' + fmt(meStats.points) + '</b></div>' +
    '<div class="kv"><span>دقائق مذاكرة</span><b>' + fmt(meStats.studyMinutes) + '</b></div>' +
    '<div class="kv"><span>دورات مكتملة</span><b>' + fmt(meStats.cycles) + '</b></div>' +
    '<div class="kv"><span>الستريك</span><b>' + fmt(meStats.streak) + ' يوم' + (meStats.freezes ? ' • دروع: ' + fmt(meStats.freezes) : '') + '</b></div>' +
    (meStats.activeTitle ? '<div class="kv"><span>لقبي</span><b>' + esc(meStats.activeTitle) + '</b></div>' : '') + '</div>' +
    '<div class="panel"><p class="center muted">دعاء قبل المذاكرة: اللهم إني أسألك فهم النبيين وحفظ المرسلين، اللهم لا سهل إلا ما جعلته سهلاً.</p>' +
    '<div class="pomo-time" id="pomoTime">--:--</div><p class="center muted" id="pomoPhase">جاهز للتركيز؟</p>' +
    '<div class="progress"><i id="pomoBar" style="width:0%"></i></div>' +
    '<label class="f">مدة جاهزة</label><div class="chips" id="presetChips">' +
    POMO_PRESETS.map((p,i) => '<button class="chip' + (i===0?' on':'') + '" data-preset="' + i + '">' + p[0] + 'د + ' + p[1] + 'ر</button>').join('') + '</div>' +
    '<label class="f">أو مدة مخصصة ذكية (مثال: 45 + 10 أو ساعتين + 15 أو 1h 30m + 20m)</label>' +
    '<input class="in" id="pCustom" placeholder="مذاكرة + راحة">' +
    '<div class="row"><div><label class="f">تركيز (دقيقة)</label><input class="in" id="pFocus" type="number" min="0" max="600" value="25"></div>' +
    '<div><label class="f">راحة (دقيقة)</label><input class="in" id="pRest" type="number" min="0" max="180" value="5"></div></div>' +
    '<label class="f">مهمة الجلسة (من مهامك أو اكتب جديدة، فاضية = مذاكرة عامة)</label>' +
    '<input class="in" id="pTask" list="todoList" placeholder="مذاكرة عامة"><datalist id="todoList">' +
    todos.filter(t=>!t.done).map(t => '<option value="' + esc(t.text) + '">').join('') + '</datalist>' +
    '<label class="f">رهان التركيز (تكسب الضعف لو كملت، وتخسره لو ألغيت)</label><div class="chips" id="betChips">' +
    [0,5,10,20].map((b,i) => '<button class="chip' + (i===0?' on':'') + '" data-bet="' + b + '">' + (b? b+' نقطة':'بدون رهان') + '</button>').join('') + '</div>' +
    '<label class="f">فرّغ دماغك (فكرة مشتتة؟ اكتبها وهتظهرلك في البريك)</label>' +
    '<div class="row"><input class="in" id="brainDump" placeholder="فكرة سريعة…"><button class="btn ghost small" id="dumpAdd" style="margin:0">سجّلها</button></div>' +
    '<div id="dumpList"></div><div id="pomoErr"></div>' +
    '<div class="row" style="margin-top:14px"><button class="btn small" id="pStart" style="margin:0">ابدأ الجلسة</button>' +
    '<button class="btn ghost small" id="pPause" style="margin:0">إيقاف مؤقت</button>' +
    '<button class="btn ghost small" id="pReset" style="margin:0">إلغاء الجلسة</button></div>' +
    '<div id="breakSlot"></div></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">جلسة جماعية / معسكر</h3>' +
    '<p class="muted">اعمل جلسة وابعت الكود لصحابك ينضموا لنفس المدة، أو انضم بكود جاهز.</p>' +
    '<div class="row"><button class="btn cyan small" id="campCreate" style="margin:0">إنشاء جلسة جماعية</button>' +
    '<input class="in" id="campCode" placeholder="كود الجلسة" style="direction:ltr;text-align:center">' +
    '<button class="btn ghost small" id="campJoin" style="margin:0">انضمام</button></div><div id="campInfo"></div></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">مهامي اليوم</h3><div id="todoSlot"></div>' +
    '<div class="row"><select class="in" id="todoSubject">' +
    ['فيزياء','كيمياء','أحياء','رياضيات','عربي','إنجليزي','مادة تانية'].map(s=>'<option>'+s+'</option>').join('') + '</select>' +
    '<input class="in" id="todoText" placeholder="المهمة…"><button class="btn small" id="todoAdd" style="margin:0">إضافة</button></div></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">متجر النقاط</h3><div id="shopSlot"></div></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">توب 10 التركيز</h3><div id="topSlot"><p class="muted">بنحمّل…</p></div></div></div>';
  let bet = 0, dumps = [], left = null, totalSec = 0, phase = 'focus', running = false, betPlaced = 0;
  const show = () => { const el = $('#pomoTime'); if (!el) return;
    el.textContent = left === null ? '--:--' : String(Math.floor(left/60)).padStart(2,'0') + ':' + String(left%60).padStart(2,'0');
    $('#pomoPhase').textContent = left === null ? 'جاهز للتركيز؟' : phase === 'focus' ? 'وقت التركيز — ' + ($('#pTask').value.trim() || 'مذاكرة عامة') : 'وقت الراحة';
    $('#pomoBar').style.width = totalSec ? Math.round((1 - left/totalSec) * 100) + '%' : '0%'; };
  $('#presetChips').addEventListener('click', e => { const b = e.target.closest('[data-preset]'); if (!b) return;
    const p = POMO_PRESETS[+b.dataset.preset]; $('#pFocus').value = p[0]; $('#pRest').value = p[1]; $('#pCustom').value = '';
    main.querySelectorAll('[data-preset]').forEach(x => x.classList.toggle('on', x===b)); });
  $('#betChips').addEventListener('click', e => { const b = e.target.closest('[data-bet]'); if (!b) return;
    bet = +b.dataset.bet; main.querySelectorAll('[data-bet]').forEach(x => x.classList.toggle('on', x===b)); });
  $('#dumpAdd').onclick = () => { const v = $('#brainDump').value.trim(); if (!v) return;
    dumps.push(v); $('#brainDump').value = '';
    $('#dumpList').innerHTML = '<p class="muted">اتسجلت ' + dumps.length + ' فكرة، هتظهرلك أول البريك.</p>'; };
  function drawTodos() {
    const list = store.get('pomoTodos', []);
    $('#todoSlot').innerHTML = list.length ? list.map((t,i) =>
      '<div class="list-item"><span style="color:var(--text);' + (t.done?'text-decoration:line-through;opacity:.6':'') + '">' +
      esc(t.subject) + ' — ' + esc(t.text) + '</span><button class="chip" data-todo="' + i + '">' + (t.done?'↩':'خلصتها') + '</button></div>').join('')
      : '<p class="muted">لسه مفيش مهام النهاردة.</p>';
    main.querySelectorAll('[data-todo]').forEach(b => b.onclick = () => {
      const l = store.get('pomoTodos', []); l[+b.dataset.todo].done = !l[+b.dataset.todo].done;
      store.set('pomoTodos', l); drawTodos(); });
  }
  drawTodos();
  $('#todoAdd').onclick = () => { const text = $('#todoText').value.trim(); if (!text) return;
    const l = store.get('pomoTodos', []); l.push({ subject: $('#todoSubject').value, text, done:false, day:new Date().toDateString() });
    store.set('pomoTodos', l); $('#todoText').value = ''; drawTodos(); };
  function drawShop(stats) {
    const shop = stats.shop || {};
    $('#shopSlot').innerHTML = Object.entries(shop).map(([k,v]) =>
      '<div class="kv"><span>' + esc(v.name) + ' — ' + fmt(v.price) + ' نقطة</span>' +
      '<button class="chip" data-shop="' + k + '">شراء</button></div>').join('') +
      '<p class="muted">نقاطك: ' + fmt(stats.points) + '</p>';
    main.querySelectorAll('[data-shop]').forEach(b => b.onclick = async () => {
      try { const d = await post('/api/pomo/shop', { tg_id: me.id, anon_id: me.anon||'', name: me.name, item: b.dataset.shop });
        drawShop(d); $('#pomoErr').innerHTML = '<div class="okbox">تم الشراء بنجاح</div>'; }
      catch (e) { $('#pomoErr').innerHTML = errBox(e); } });
  }
  drawShop(meStats);
  api('/api/pomo/top').then(d => { const el = $('#topSlot'); if (!el) return;
    el.innerHTML = d.top.length ? d.top.map((u,i) => '<div class="kv"><span>' + (i+1) + '. ' + esc(u.name) +
      (u.title ? ' [' + esc(u.title) + ']' : '') + '</span><b>' + fmt(u.points) + ' نقطة • ' + fmt(u.minutes) + ' دقيقة</b></div>').join('')
      : '<p class="muted">القائمة فاضية لسه — كن أول واحد يكمل جلسة.</p>'; }).catch(()=>{});
  $('#campCreate').onclick = async () => {
    try { const d = await post('/api/pomo/group/create', { tg_id: me.id, anon_id: me.anon||'', name: me.name,
        study: +$('#pFocus').value || 25, rest: +$('#pRest').value || 5 });
      $('#campInfo').innerHTML = '<div class="okbox center">كود الجلسة الجماعية: <b style="direction:ltr">' + esc(d.code) +
        '</b><br>ابعت الكود لصحابك ينضموا من نفس القسم، وابدأ جلستك بنفس المدة.</div>'; }
    catch (e) { $('#campInfo').innerHTML = errBox(e); } };
  $('#campJoin').onclick = async () => {
    try { const d = await post('/api/pomo/group/join', { tg_id: me.id, anon_id: me.anon||'', name: me.name, code: $('#campCode').value });
      $('#pFocus').value = d.group.study; $('#pRest').value = d.group.rest;
      $('#campInfo').innerHTML = '<div class="okbox center">انضممت لجلسة ' + esc(d.group.owner) +
        ' (' + d.group.study + 'د + ' + d.group.rest + 'ر) — المشاركون: ' + d.group.participants.map(esc).join('، ') +
        '<br>دوس ابدأ الجلسة عشان تبدأ معاهم.</div>'; }
    catch (e) { $('#campInfo').innerHTML = errBox(e); } };
  const mins = id => { const v = parseFloat($(id).value); return Number.isFinite(v) && v > 0 ? v : 0; };
  async function begin(ph) {
    phase = ph; totalSec = Math.round(mins(ph==='focus' ? '#pFocus' : '#pRest') * 60); left = totalSec;
    if (!left) { left = null; running = false; show(); return; }
    running = true; show();
    clearInterval(pomoId);
    pomoId = setInterval(async () => {
      if (!running || !$('#pomoTime')) return;
      if (--left <= 0) {
        clearInterval(pomoId); running = false;
        try { navigator.vibrate && navigator.vibrate(300); } catch {}
        if (phase === 'focus') {
          let note = '';
          try { const d = await post('/api/pomo/complete', { tg_id: me.id, anon_id: me.anon||'', name: me.name,
              minutes: mins('#pFocus'), bet: betPlaced });
            note = 'كسبت +' + d.gained + ' نقطة' + (d.betWon ? ' وكسبت رهان التركيز +' + d.betWon + ' نقطة' : '') +
              ' — نقاطك دلوقتي ' + fmt(d.points) + ' والستريك ' + fmt(d.streak) + ' يوم.';
            drawShop(d);
          } catch (e) { note = e.message; }
          betPlaced = 0;
          $('#breakSlot').innerHTML = '<div class="okbox">خلصت المذاكرة! عاش يا بطل. ' + esc(note) +
            (dumps.length ? '<br><b>أفكارك المسجلة:</b><br>' + dumps.map(esc).join('<br>') : '') + '</div>' +
            '<p class="muted" style="margin:10px 0">اختار البريك:</p><div class="row">' +
            '<button class="btn cyan small" id="brStory" style="margin:0">قصص ملهمة</button>' +
            '<button class="btn ghost small" id="brQuran" style="margin:0">اسمع قرآن</button>' +
            '<button class="btn small" id="brRest" style="margin:0">ابدأ الراحة</button></div><div id="storySlot"></div>';
          dumps = []; $('#dumpList').innerHTML = '';
          $('#brRest').onclick = () => begin('rest');
          $('#brQuran').onclick = () => { begin('rest'); go('quran'); };
          $('#brStory').onclick = () => { const st = POMO_STORIES[Math.floor(Math.random()*POMO_STORIES.length)];
            $('#storySlot').innerHTML = '<div class="panel"><b>' + esc(st[0]) + '</b><p class="muted" style="margin-top:8px;line-height:1.9">' + esc(st[1]) + '</p></div>'; };
          left = null; show();
        } else {
          $('#breakSlot').innerHTML = '<div class="okbox">خلصت الراحة — يلا دورة جديدة يا بطل.</div>';
          left = null; show();
        }
      } else show();
    }, 1000);
  }
  $('#pStart').onclick = async () => {
    const custom = $('#pCustom').value.trim();
    if (custom) { const parts = custom.split('+');
      const f = parseSmartDuration(parts[0]), r = parts[1] ? parseSmartDuration(parts.slice(1).join('+')) : null;
      if (f) $('#pFocus').value = Math.round(f * 10) / 10;
      if (r) $('#pRest').value = Math.round(r * 10) / 10; }
    if (left !== null && !running) { running = true; return; }
    if (bet > 0 && !betPlaced) {
      try { await post('/api/pomo/bet', { tg_id: me.id, anon_id: me.anon||'', name: me.name, bet }); betPlaced = bet; }
      catch (e) { $('#pomoErr').innerHTML = errBox(e); return; } }
    $('#breakSlot').innerHTML = '';
    begin('focus');
  };
  $('#pPause').onclick = () => { running = false; };
  $('#pReset').onclick = () => { clearInterval(pomoId); left = null; running = false;
    if (betPlaced) { $('#pomoErr').innerHTML = errBox('ألغيت الجلسة وخسرت رهان التركيز (' + betPlaced + ' نقطة).'); betPlaced = 0; }
    show(); };
  show();
}

/* developer panel: owner only */
function viewAdmin2() {
  main.innerHTML = head('لوحة المطور', 'لصاحب المنصة فقط: كل من دخل المنصة باسمه ويوزره ومعرفه، مع الحظر والحذف.') +
    '<div class="panel"><label class="f">رقم PIN الخاص بالمطور</label>' +
    '<input class="in" id="aPin" type="password" inputmode="numeric" placeholder="••••">' +
    '<label class="f">بحث بالاسم أو اليوزر أو المعرف</label><input class="in" id="aSearch" placeholder="ابحث…">' +
    '<button class="btn" id="aLoad">عرض من دخل المنصة</button><div id="aErr" style="margin-top:10px"></div></div>' +
    '<div id="aBody"></div></div>';
  const headers = pin => ({ 'x-admin-pin': pin, 'x-admin-tg': me.id || '', 'x-admin-init': (tg && tg.initData) || '' });
  $('#aLoad').onclick = async () => {
    const pin = $('#aPin').value;
    try {
      const d = await api('/api/admin/overview?q=' + encodeURIComponent($('#aSearch').value.trim()), { headers: headers(pin) });
      $('#aErr').innerHTML = '';
      $('#aBody').innerHTML =
        '<div class="panel"><div class="kv"><span>إجمالي من دخل</span><b>' + fmt(d.totalUsers) + '</b></div>' +
        '<div class="kv"><span>دخلوا اليوم</span><b>' + fmt(d.todayUsers) + '</b></div>' +
        '<div class="kv"><span>متصلون الآن</span><b>' + fmt(d.online) + '</b></div>' +
        '<div class="kv"><span>منتظرون تحدي عشوائي</span><b>' + fmt(d.waiting) + '</b></div>' +
        '<div class="kv"><span>محظورون</span><b>' + fmt(d.bans.length) + '</b></div>' +
        '<p class="muted">' + (d.signatureChecked ? 'توقيع تليجرام موثق بمفتاح البوت.' :
          'تنبيه: توقيع تليجرام غير موثق بعد — ضع BOT_TOKEN في أسرار الخادم للتحقق الكامل.') +
        (d.allowlist ? ' قائمة السماح مفعلة: اللوحة لمعرفك فقط.' : ' ضع ADMIN_TELEGRAM_ID في الأسرار لقصر اللوحة على معرفك.') + '</p></div>' +
        '<div class="panel" style="overflow-x:auto"><table class="admin"><tr><th>الاسم</th><th>اليوزر</th><th>المعرف</th>' +
        '<th>أول دخول</th><th>آخر نشاط</th><th>دخول</th><th>اختبارات</th><th>نقاط</th><th>إجراءات</th></tr>' +
        d.users.map(u => '<tr><td>' + esc(u.name) + (u.verified ? ' ✓' : '') + '</td>' +
          '<td style="direction:ltr">' + (u.username ? '@' + esc(u.username) : '—') + '</td>' +
          '<td style="direction:ltr">' + esc(u.id) + '</td>' +
          '<td>' + new Date(u.firstSeen).toLocaleString('ar-EG') + '</td>' +
          '<td>' + new Date(u.lastSeen).toLocaleString('ar-EG') + '</td>' +
          '<td>' + fmt(u.logins) + '</td><td>' + fmt(u.exams) + '</td><td>' + fmt(u.points + u.pomoPoints) + '</td>' +
          '<td><button class="chip" data-ban="' + esc(u.id) + '" data-state="' + (u.banned?'1':'0') + '">' + (u.banned?'فك الحظر':'حظر') + '</button> ' +
          '<button class="chip" data-deluser="' + esc(u.id) + '">حذف السجل</button></td></tr>').join('') + '</table></div>' +
        '<div class="panel"><h3 style="margin-bottom:8px">أحدث النشاط</h3>' +
        d.recent.slice(0,30).map(ev => '<div class="kv"><span>' + esc(ev.name) +
          (ev.username ? ' (@' + esc(ev.username) + ')' : '') + ' — ' + esc(ev.action) +
          (ev.score !== null && ev.score !== undefined ? ' (' + ev.score + ')' : '') + '</span><span>' +
          new Date(ev.at).toLocaleString('ar-EG') + '</span></div>').join('') + '</div>';
      main.querySelectorAll('[data-ban]').forEach(b => b.onclick = async () => {
        await post('/api/admin/ban', { tg_id: b.dataset.ban, banned: b.dataset.state !== '1' }, headers(pin)).catch(e => { $('#aErr').innerHTML = errBox(e); });
        $('#aLoad').click(); });
      main.querySelectorAll('[data-deluser]').forEach(b => b.onclick = async () => {
        if (!confirm('تحذف سجل الطالب ده من اللوحة؟')) return;
        await post('/api/admin/delete-user', { id: b.dataset.deluser }, headers(pin)).catch(e => { $('#aErr').innerHTML = errBox(e); });
        $('#aLoad').click(); });
    } catch (e) { $('#aErr').innerHTML = errBox(e); }
  };
}

/* exam countdown + azkar + quran audio (bot parity) */
function viewCountdown() {
  const target = new Date('2027-06-26T09:00:00+02:00').getTime();
  main.innerHTML = head('عداد الثانوية', 'الوقت المتبقي على امتحانات الثانوية العامة 2027.') +
    '<div class="panel center"><div class="big-score" id="cdBox">…</div>' +
    '<p class="muted">كل يوم مذاكرة بيقربك من حلمك. كمّل يا بطل.</p></div></div>';
  const tick = () => { const el = $('#cdBox'); if (!el) return;
    let diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff/86400000); diff %= 86400000;
    const h = Math.floor(diff/3600000), m = Math.floor(diff%3600000/60000), s = Math.floor(diff%60000/1000);
    el.textContent = fmt(days) + ' يوم و' + h + ' ساعة و' + m + ' دقيقة و' + s + ' ثانية'; };
  tick(); const id = setInterval(() => { if (!$('#cdBox')) return clearInterval(id); tick(); }, 1000);
}
function viewAzkar() {
  const morning = 'أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.';
  const evening = 'أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.';
  main.innerHTML = head('الأذكار', 'أذكار الصباح والمساء ودعاء المذاكرة.') +
    '<div class="panel"><h3 style="margin-bottom:8px">أذكار الصباح</h3><p style="line-height:2">' + morning + '</p></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">أذكار المساء</h3><p style="line-height:2">' + evening + '</p></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">دعاء قبل المذاكرة</h3><p style="line-height:2">اللهم إني أسألك فهم النبيين وحفظ المرسلين، اللهم اجعل ألسنتنا عامرة بذكرك وقلوبنا بخشيتك، اللهم لا سهل إلا ما جعلته سهلاً.</p></div>' +
    '<div class="panel"><h3 style="margin-bottom:8px">دعاء بعد المذاكرة</h3><p style="line-height:2">اللهم إني أستودعك ما قرأت وما حفظت وما تعلمت، فرده إليّ عند حاجتي إليه، إنك على كل شيء قدير.</p></div></div>';
}
async function viewQuran() {
  main.innerHTML = head('القرآن الكريم', 'اسمع تلاوة لأي سورة بصوت قارئك المفضل.') +
    '<div class="panel"><label class="f">القارئ</label><select class="in" id="qReciter"><option>بنحمّل القراء…</option></select>' +
    '<label class="f">السورة (رقم 1–114)</label><input class="in" id="qSurah" type="number" min="1" max="114" value="1">' +
    '<button class="btn" id="qPlay">تشغيل التلاوة</button><div id="qErr"></div>' +
    '<audio id="qAudio" controls style="width:100%;margin-top:14px"></audio></div></div>';
  try {
    const r = await fetch('https://api.mp3quran.net/api/v3/reciters?language=ar');
    const d = await r.json();
    const reciters = (d.reciters || []).filter(x => x.moshaf && x.moshaf.length);
    $('#qReciter').innerHTML = reciters.slice(0, 80).map((x,i) =>
      '<option value="' + i + '">' + esc(x.name) + '</option>').join('');
    $('#qPlay').onclick = () => {
      const rec = reciters[+$('#qReciter').value];
      const surah = Math.min(114, Math.max(1, parseInt($('#qSurah').value,10) || 1));
      const server = rec.moshaf[0].server;
      $('#qAudio').src = server + String(surah).padStart(3,'0') + '.mp3';
      $('#qAudio').play().catch(() => { $('#qErr').innerHTML = errBox('تعذر تشغيل الصوت، جرّب قارئاً آخر.'); });
    };
  } catch { $('#qErr').innerHTML = errBox('خدمة التلاوة غير متاحة دلوقتي، حاول تاني بعد شوية.'); }
}

VIEWS.quiz = viewQuiz2; VIEWS.duel = viewDuel2; VIEWS.pomodoro = viewPomodoro2; VIEWS.admin = viewAdmin2;
VIEWS.countdown = viewCountdown; VIEWS.azkar = viewAzkar; VIEWS.quran = viewQuran;
VIEWS.addbot = function () {
  main.innerHTML = head('أضف البوت لجروبك', 'شغّل بوت QBank في جروبك أو قناتك على تليجرام.') +
    '<div class="panel"><p class="sub">افتح البوت واختار إضافته لمجموعة أو قناة، وبعدها الطلاب يقدروا يفتحوا المنصة والكتب من نفس البوت.</p>' +
    '<a class="btn gold" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot" target="_blank" rel="noopener">فتح بوت QBank</a></div></div>';
};
if (current === 'home') go('home');

/* ================= v20261212i: profile+photo, leaderboard, developer
   dashboard (stats/charts/feed/groups), richer activity logging ================= */

/* ---- shared helpers ---- */
function safePhoto(p) {
  p = String(p || '');
  return (/^data:image\/(webp|jpeg|jpg|png);base64,/.test(p) ||
    /^https:\/\/t\.me\//.test(p) || /^\/api\/avatar\/p[\w-]+$/.test(p)) ? p : '';
}
function avatarHTML(photo, name, cls) {
  const p = safePhoto(photo);
  const initial = esc(String(name || 'ط').trim().charAt(0) || 'ط');
  return '<span class="avatar ' + (cls || '') + '" aria-hidden="true">' +
    (p ? '<img alt="" src="' + esc(p) + '">' : '<span class="avatar-initial">' + initial + '</span>') + '</span>';
}
function fmtDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  return isNaN(d) ? esc(v) : d.toLocaleString('ar-EG');
}
function fmtDay(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (isNaN(d)) return esc(String(v).slice(5));
  return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'numeric' });
}
function avgText(v) {
  if (v === null || v === undefined || v === '' || !isFinite(+v)) return '—';
  let n = +v;
  if (n > 0 && n <= 1) n = n * 100; /* tolerate fraction form */
  return fmt(Math.round(n)) + '٪';
}
let profileCache = store.get('profile', null);

/* ---- richer activity logging (username + anon_id + meta) ---- */
logActivity = function (action, score, meta) {
  post('/api/activity', { tg_id: me.id, anon_id: me.anon || '', name: me.name,
    username: me.username || '', action, score: score ?? null, meta: meta || undefined })
    .then(d => { if (d && d.banned) showBanned(); }).catch(() => {});
};
/* book download / telegram clicks (delegated; anchors are re-rendered per search) */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('.book .acts a.dl, .book .acts a.tg');
  if (!a) return;
  /* log the book id only — never the download URL / source host */
  const card = a.closest('.book');
  const bookId = (card && card.dataset.bookId) || '';
  logActivity(a.classList.contains('tg') ? 'book:telegram' : 'book:download', null,
    { detail: bookId });
  if (a.classList.contains('dl') && a.dataset.dlUrl) {
    try {
      if (tg && typeof tg.downloadFile === 'function' &&
          (!tg.isVersionAtLeast || tg.isVersionAtLeast('8.0'))) {
        e.preventDefault();
        tg.downloadFile({ url: new URL(a.dataset.dlUrl, window.location.href).href,
          file_name: a.dataset.dlName || 'book.pdf' }, () => {});
      }
    } catch { /* fall back to the normal anchor */ }
  }
});

/* ---- home hero: profile photo + display name next to the greeting ---- */
function injectHeroAvatar() {
  const hero = main.querySelector('.hero');
  if (!hero || !profileCache) return;
  const h2 = hero.querySelector('h2');
  if (!h2) return;
  if (profileCache.name && h2.firstChild && h2.firstChild.nodeType === 3)
    h2.firstChild.textContent = 'أهلاً يا ' + profileCache.name + '،';
  if (safePhoto(profileCache.photo) && !hero.querySelector('.hero-avatar')) {
    h2.insertAdjacentHTML('afterbegin',
      avatarHTML(profileCache.photo, profileCache.name || me.name, 'hero-avatar'));
  }
}
const viewHomeOrig = viewHome;
VIEWS.home = async function () { await viewHomeOrig(); injectHeroAvatar(); };
/* quiz start logging: wrap quiz view, read chosen subject chip on start tap */
const viewQuiz2Orig = viewQuiz2;
VIEWS.quiz = async function (arg) {
  await viewQuiz2Orig(arg);
  const btn = $('#startQuiz');
  if (btn) btn.addEventListener('click', () => {
    const chip = main.querySelector('[data-subj].on');
    const code = chip ? chip.dataset.subj : '';
    if (code) logActivity('quizstart:' + code, null, { subject: code });
  });
};
/* pull saved profile once so the hero shows the photo on first load too */
(function loadProfileOnce() {
  injectHeroAvatar(); /* cached copy first, server copy refreshes it below */
  const id = myId();
  if (!id) return;
  api('/api/profile?id=' + encodeURIComponent(id)).then(d => {
    if (d && (d.name || d.photo)) {
      profileCache = Object.assign({}, profileCache || {}, d);
      store.set('profile', profileCache);
      if (current === 'home') injectHeroAvatar();
    }
  }).catch(() => { injectHeroAvatar(); });
})();

/* ---- profile with photo upload (client-side resize/compress) ---- */
function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const LIMIT = 110 * 1024;
      const sizes = [256, 224, 192, 160, 128];
      const qualities = [0.8, 0.65, 0.5, 0.35];
      let best = '';
      for (const size of sizes) {
        const canvas = document.createElement('canvas');
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext('2d');
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        const sx = (img.naturalWidth - side) / 2, sy = (img.naturalHeight - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        for (const q of qualities) {
          let out = canvas.toDataURL('image/webp', q);
          if (!out.startsWith('data:image/webp')) out = canvas.toDataURL('image/jpeg', q);
          if (!best || out.length < best.length) best = out;
          if (out.length * 0.75 <= LIMIT) return resolve(out);
        }
      }
      if (best && best.length * 0.75 <= LIMIT * 1.15) return resolve(best);
      reject(new Error('الصورة كبيرة أوي حتى بعد الضغط، جرّب صورة أصغر.'));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('تعذر قراءة الصورة دي، جرّب صورة تانية.')); };
    img.src = url;
  });
}
async function viewProfile2() {
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const localPct = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
  let prof = Object.assign({ name: me.name, username: me.username || '', bio: '', branch: '', track: '', photo: '' },
    profileCache || {});
  loading('بنحمّل ملفك…');
  try {
    const d = await api('/api/profile?id=' + encodeURIComponent(myId()));
    if (d && typeof d === 'object') {
      Object.keys(d).forEach(k => { if (d[k] !== '' && d[k] !== null && d[k] !== undefined) prof[k] = d[k]; });
    }
  } catch { /* offline / not saved yet: local copy below is used */ }
  if (!prof.name) prof.name = me.name;
  let photo = safePhoto(prof.photo);
  const points = (prof.points !== undefined && prof.points !== null) ? prof.points : s.points;
  const exams = (prof.exams !== undefined && prof.exams !== null) ? prof.exams : s.exams;
  const avg = (prof.avgScore !== undefined && prof.avgScore !== null) ? avgText(prof.avgScore) : fmt(localPct) + '٪';
  main.innerHTML = head('ملفي وإحصائياتي', 'صورتك وبياناتك بتظهر في لوحة الشرف والتحديات.') +
    '<div class="panel profile-head"><div id="pAvatarSlot">' + avatarHTML(photo, prof.name, 'avatar-lg') + '</div>' +
    '<div class="profile-head-info"><b>' + esc(prof.name) + '</b>' +
    '<label class="btn cyan small profile-upload" for="pPhoto">رفع صورة شخصية</label>' +
    '<input type="file" id="pPhoto" accept="image/*" class="visually-hidden">' +
    (photo ? '<button class="chip" id="pPhotoRemove" type="button">حذف الصورة</button>' : '') +
    '</div></div>' +
    '<div class="panel"><div class="kv"><span>نقاطي</span><b>' + fmt(points) + '</b></div>' +
    '<div class="kv"><span>اختبارات</span><b>' + fmt(exams) + '</b></div>' +
    '<div class="kv"><span>متوسط الدرجات</span><b>' + avg + '</b></div>' +
    '<div class="kv"><span>أسئلة مجابة</span><b>' + fmt(s.answered) + '</b></div>' +
    '<div class="kv"><span>نسبة الصح (على جهازك)</span><b>' + fmt(localPct) + '٪</b></div>' +
    '<div class="kv"><span>أخطاء مسجلة للمراجعة</span><b>' + fmt(store.get('mistakes', []).length) + '</b></div></div>' +
    '<div class="panel"><label class="f">اسم العرض</label>' +
    '<input class="in" id="pName" maxlength="60" value="' + esc(prof.name) + '">' +
    '<label class="f">نبذة عنك (حتى 160 حرف)</label>' +
    '<textarea class="in" id="pBio" maxlength="160" rows="2" placeholder="مثال: طالب علمي علوم، هدفي طب">' + esc(prof.bio || '') + '</textarea>' +
    '<label class="f">النظام</label><select class="in" id="pBranch">' +
    '<option value=""' + (!prof.branch ? ' selected' : '') + '>اختر…</option>' +
    '<option value="عام"' + (prof.branch === 'عام' ? ' selected' : '') + '>عام</option>' +
    '<option value="أزهر"' + (prof.branch === 'أزهر' ? ' selected' : '') + '>أزهر</option></select>' +
    '<label class="f">الشعبة / المسار</label>' +
    '<input class="in" id="pTrack" maxlength="60" placeholder="مثال: علمي علوم / علمي رياضة / أدبي" value="' + esc(prof.track || '') + '">' +
    '<div id="pMsg" style="margin-top:10px"></div>' +
    '<button class="btn" id="pSave">حفظ الملف</button>' +
    '<p class="muted" style="margin-top:10px">الصورة والبيانات بتتحفظ على سيرفر المنصة ونسخة على جهازك. لو السيرفر اتصفّر أو اتنقل، ممكن تحتاج ترفع الصورة من جديد.</p>' +
    '</div></div>';
  const msg = (html) => { const el = $('#pMsg'); if (el) el.innerHTML = html; };
  const drawAvatar = () => { const slot = $('#pAvatarSlot'); if (slot) slot.innerHTML = avatarHTML(photo, $('#pName').value || prof.name, 'avatar-lg'); };
  $('#pPhoto').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    msg('<p class="muted"><span class="spin"></span> بنجهّز الصورة…</p>');
    try {
      photo = await compressPhoto(file);
      drawAvatar();
      msg('<div class="okbox">الصورة جاهزة — دوس «حفظ الملف» عشان تتثبت.</div>');
    } catch (err) { msg(errBox(err)); }
    e.target.value = '';
  });
  const rm = $('#pPhotoRemove');
  if (rm) rm.onclick = () => { photo = ''; drawAvatar(); msg('<p class="muted">اتشالت الصورة من المعاينة — دوس حفظ للتثبيت.</p>'); };
  $('#pSave').onclick = async () => {
    const name = $('#pName').value.trim() || me.name;
    const payload = { tg_id: me.id, anon_id: me.anon || '', name,
      username: me.username || prof.username || '',
      bio: $('#pBio').value.trim().slice(0, 160), branch: $('#pBranch').value,
      track: $('#pTrack').value.trim(), photo,
      initData: (tg && tg.initData) || '' };
    profileCache = { name, username: payload.username, bio: payload.bio,
      branch: payload.branch, track: payload.track, photo };
    store.set('profile', profileCache);
    me.name = name; store.set('name', name);
    const btn = $('#pSave'); btn.disabled = true;
    try {
      await post('/api/profile', payload);
      msg('<div class="okbox">اتحفظ ملفك على المنصة بنجاح.</div>');
      logActivity('profile:update', null, { detail: photo ? 'with-photo' : 'no-photo' });
    } catch (err) {
      msg(errBox('اتحفظ على جهازك بس، والسيرفر رفض الحفظ دلوقتي: ' + err.message));
    } finally { btn.disabled = false; }
  };
}
VIEWS.profile = viewProfile2;

/* ---- leaderboard from the server ---- */
async function viewLeaderboard2() {
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const pct = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
  const myName = (profileCache && profileCache.name) || me.name;
  const ownPanel = '<div class="panel profile-head">' +
    avatarHTML(profileCache && profileCache.photo, myName, 'avatar-md') +
    '<div class="profile-head-info"><b>' + esc(myName) + ' (أنت)</b>' +
    '<span class="muted">نقاطي: ' + fmt(s.points) + ' • اختبارات: ' + fmt(s.exams) +
    ' • نسبة الصح: ' + fmt(pct) + '٪</span></div></div>';
  loading('بنحمّل لوحة الشرف…');
  let top = [];
  try {
    const d = await api('/api/leaderboard');
    top = (d && d.top) || [];
  } catch (e) {
    main.innerHTML = head('لوحة الشرف') + ownPanel + errBox(e) +
      '<button class="btn" data-go="quiz">زوّد نقاطك باختبار جديد</button></div>';
    return;
  }
  main.innerHTML = head('لوحة الشرف', 'ترتيب الطلاب بالنقاط على المنصة.') + ownPanel +
    (top.length
      ? '<div class="panel lb-list">' + top.map((u, i) =>
          '<div class="lb-row' + (i < 3 ? ' lb-top lb-' + (i + 1) : '') + '">' +
          '<span class="lb-rank">' + fmt(i + 1) + '</span>' +
          avatarHTML(u.photo, u.name, 'avatar-md') +
          '<span class="lb-name"><b>' + esc(u.name || 'طالب') + '</b>' +
          (u.title ? '<span class="muted">' + esc(u.title) + '</span>' : '') + '</span>' +
          '<span class="lb-pts"><b>' + fmt(u.points) + '</b><span class="muted">نقطة • ' + fmt(u.exams) + ' اختبار</span></span>' +
          '</div>').join('') + '</div>'
      : '<div class="panel center"><p class="muted">لوحة الشرف لسه فاضية — محدش جمع نقاط على السيرفر بعد. كن أول اسم يظهر هنا.</p></div>') +
    '<button class="btn" data-go="quiz">زوّد نقاطك باختبار جديد</button></div>';
}
VIEWS.leaderboard = viewLeaderboard2;

/* ---- developer dashboard v3 ---- */
function actionLabel(ev) {
  const a = String(ev.action || '');
  const meta = ev.meta || {};
  const scoreTxt = (ev.score !== null && ev.score !== undefined)
    ? ' — الدرجة ' + fmt(ev.score) + (meta.total ? ' من ' + fmt(meta.total) : '') : '';
  if (a === 'open' || a === 'login' || a === 'session') return 'دخول المنصة';
  if (a.startsWith('quizstart:')) return 'بدأ اختبار ' + a.slice(10);
  if (a.startsWith('quiz:')) return 'اختبار ' + a.slice(5) + scoreTxt;
  if (a.startsWith('model')) return 'نموذج استرشادي' + (a.includes(':') ? ' ' + a.split(':')[1] : '') + scoreTxt;
  if (a.startsWith('challenge')) return 'تحدي مباشر: ' + a.slice(10);
  if (a.startsWith('duel')) return 'تحدي 1 ضد 1' + scoreTxt;
  if (a === 'book:download') return 'تحميل كتاب' + (meta.detail ? ' رقم ' + meta.detail : '');
  if (a === 'book:telegram') return 'فتح كتاب على تليجرام' + (meta.detail ? ' رقم ' + meta.detail : '');
  if (a.startsWith('book')) return 'كتب';
  if (a === 'profile:update') return 'تحديث الملف الشخصي';
  if (a === 'ban') return 'حظر طالب';
  if (a === 'unban') return 'فك حظر طالب';
  if (a.startsWith('pomo') || a.startsWith('pomodoro')) return 'جلسة بومودورو';
  return a;
}
function viewAdmin3() {
  let pin = '', data = null, filter = 'all', sort = 'last', query = '', selectedId = null;
  let autoTimer = null;
  main.innerHTML = head('لوحة المطور', 'لصاحب المنصة فقط: إحصائيات ورسوم ونشاط مباشر وكل من دخل المنصة.') +
    '<div class="panel"><label class="f">رقم PIN الخاص بالمطور</label>' +
    '<input class="in" id="aPin" type="password" inputmode="numeric" placeholder="••••">' +
    '<button class="btn" id="aLoad">عرض اللوحة</button><div id="aErr" style="margin-top:10px"></div></div>' +
    '<div id="aBody"></div></div>';
  const headers = () => ({ 'x-admin-pin': pin, 'x-admin-tg': me.id || '', 'x-admin-init': (tg && tg.initData) || '' });
  const stopAuto = () => { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } };

  async function load(silent) {
    try {
      data = await api('/api/admin/overview?q=', { headers: headers() });
      $('#aErr').innerHTML = '';
      draw();
    } catch (e) {
      if (!silent) $('#aErr').innerHTML = errBox(e);
      if (e && (e.status === 401 || e.status === 403)) stopAuto();
    }
  }
  function countUp() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    main.querySelectorAll('[data-count]').forEach(el => {
      const target = +el.dataset.count || 0;
      if (reduced || !target) { el.textContent = fmt(target); return; }
      const t0 = performance.now(), dur = 650;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1 && el.isConnected) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  function barChart(items, labelFn, valFn) {
    const max = Math.max(1, ...items.map(valFn));
    return '<div class="chart-bars">' + items.map(it => {
      const v = valFn(it), h = Math.max(3, Math.round(v / max * 100));
      return '<div class="chart-col" title="' + esc(labelFn(it)) + ': ' + fmt(v) + '">' +
        '<span class="chart-val">' + fmt(v) + '</span>' +
        '<i class="chart-bar" style="--h:' + h + '%"></i>' +
        '<span class="chart-lab">' + esc(labelFn(it)) + '</span></div>';
    }).join('') + '</div>';
  }
  function draw() {
    const body = $('#aBody'); if (!body || !data) return;
    const activeId = document.activeElement && document.activeElement.id;
    const selStart = activeId === 'aSearch3' ? document.activeElement.selectionStart : null;
    const d = data;
    const stats = d.stats || {};
    const st = {
      totalUsers: stats.totalUsers ?? d.totalUsers ?? (d.users || []).length,
      todayUsers: stats.todayUsers ?? d.todayUsers ?? 0,
      online: stats.online ?? d.online ?? 0,
      waiting: stats.waiting ?? d.waiting ?? 0,
      banned: stats.banned ?? (d.bans ? d.bans.length : 0),
      quizzesToday: stats.quizzesToday ?? 0,
      quizzesTotal: stats.quizzesTotal ?? 0,
      duelRoomsActive: stats.duelRoomsActive ?? d.duels ?? 0,
      pomoGroups: stats.pomoGroups ?? 0,
    };
    const charts = d.charts || {};
    const entries14 = charts.entries14 || [];
    const bySubject = (charts.quizzesBySubject || []).slice(0, 10);
    const byHour = charts.activityByHour || [];
    const nvr = charts.newVsReturning || { newToday: 0, returningToday: 0 };
    const nvrTotal = Math.max(1, (nvr.newToday || 0) + (nvr.returningToday || 0));
    const recent = d.recent || [];
    const groups = d.groups || {};
    const todayStr = new Date().toDateString();
    let users = (d.users || []).slice();
    if (query) {
      const q = query.toLowerCase();
      users = users.filter(u => [u.name, u.username, u.id, u.tg_id]
        .some(v => String(v || '').toLowerCase().includes(q)));
    }
    if (filter === 'online') users = users.filter(u => u.online);
    if (filter === 'banned') users = users.filter(u => u.banned);
    if (filter === 'today') users = users.filter(u =>
      (u.lastSeen && new Date(u.lastSeen).toDateString() === todayStr) ||
      (u.firstSeen && new Date(u.firstSeen).toDateString() === todayStr));
    const pts = u => (u.points || 0) + (u.pomoPoints || 0);
    users.sort((a, b) =>
      sort === 'logins' ? (b.logins || 0) - (a.logins || 0)
      : sort === 'points' ? pts(b) - pts(a)
      : sort === 'exams' ? (b.exams || 0) - (a.exams || 0)
      : new Date(b.lastSeen || 0) - new Date(a.lastSeen || 0));
    const selected = selectedId ? (d.users || []).find(u => String(u.id) === String(selectedId)) : null;
    const subjMax = Math.max(1, ...bySubject.map(x => x.count || 0));
    const statCard = (label, val, sub) =>
      '<div class="stat-card"><b data-count="' + (+val || 0) + '">' + fmt(val) + '</b><span>' + label + '</span>' +
      (sub ? '<small>' + sub + '</small>' : '') + '</div>';

    body.innerHTML =
      '<div class="panel"><div class="row admin-tools">' +
      '<button class="btn cyan small" id="aRefresh" style="margin:0">تحديث الآن</button>' +
      '<button class="btn ghost small" id="aAuto" style="margin:0" aria-pressed="' + (autoTimer ? 'true' : 'false') + '">' +
      (autoTimer ? 'إيقاف التحديث التلقائي' : 'تحديث تلقائي كل 15 ثانية') + '</button>' +
      '<button class="btn ghost small" id="aCsv" style="margin:0">تصدير CSV</button></div>' +
      '<p class="muted" style="margin-top:10px">' +
      (d.signatureChecked ? 'توقيع تليجرام موثق بمفتاح البوت.' :
        'تنبيه: توقيع تليجرام غير موثق بعد — ضع BOT_TOKEN في أسرار الخادم للتحقق الكامل.') +
      (d.allowlist ? ' قائمة السماح مفعلة: اللوحة لمعرفك فقط.' :
        ' ضع ADMIN_TELEGRAM_ID في الأسرار لقصر اللوحة على معرفك.') + '</p></div>' +

      '<div class="admin-stats">' +
      statCard('إجمالي الداخلين', st.totalUsers) +
      statCard('دخلوا اليوم', st.todayUsers) +
      statCard('متصلون الآن', st.online) +
      statCard('اختبارات اليوم / الكل', st.quizzesToday, 'الكل: ' + fmt(st.quizzesTotal)) +
      statCard('منتظرون تحدي', st.waiting) +
      statCard('محظورون', st.banned) +
      statCard('غرف تحدي نشطة', st.duelRoomsActive) +
      statCard('مجموعات بومودورو', st.pomoGroups) +
      '</div>' +

      '<div class="panel"><h3 class="admin-h">الدخول آخر 14 يوم</h3>' +
      (entries14.length ? barChart(entries14, x => fmtDay(x.day), x => x.count || 0)
        : '<p class="muted">لسه مفيش بيانات دخول مسجلة.</p>') + '</div>' +

      '<div class="panel"><h3 class="admin-h">الاختبارات حسب المادة (أعلى 10)</h3>' +
      (bySubject.length ? bySubject.map(x =>
        '<div class="hbar-row"><span class="hbar-lab">' + esc(x.name || x.subject || '—') + '</span>' +
        '<span class="hbar-track"><i class="hbar-fill" style="--w:' + Math.max(2, Math.round((x.count || 0) / subjMax * 100)) + '%"></i></span>' +
        '<b>' + fmt(x.count) + '</b></div>').join('')
        : '<p class="muted">لسه مفيش اختبارات مسجلة.</p>') + '</div>' +

      '<div class="panel"><h3 class="admin-h">النشاط حسب الساعة</h3>' +
      (byHour.length ? '<div class="chart-bars hour-bars">' + byHour.slice(0, 24).map((v, h) => {
          const max = Math.max(1, ...byHour);
          return '<div class="chart-col" title="الساعة ' + h + ': ' + fmt(v) + '">' +
            '<i class="chart-bar" style="--h:' + Math.max(3, Math.round((v || 0) / max * 100)) + '%"></i>' +
            '<span class="chart-lab">' + (h % 3 === 0 ? h : '') + '</span></div>';
        }).join('') + '</div>'
        : '<p class="muted">لسه مفيش نشاط مسجل.</p>') +
      '<h3 class="admin-h" style="margin-top:16px">جدد مقابل عائدين اليوم</h3>' +
      '<div class="hbar-row"><span class="hbar-lab">جدد اليوم</span><span class="hbar-track">' +
      '<i class="hbar-fill fill-cyan" style="--w:' + Math.round((nvr.newToday || 0) / nvrTotal * 100) + '%"></i></span>' +
      '<b>' + fmt(nvr.newToday) + '</b></div>' +
      '<div class="hbar-row"><span class="hbar-lab">عائدون اليوم</span><span class="hbar-track">' +
      '<i class="hbar-fill" style="--w:' + Math.round((nvr.returningToday || 0) / nvrTotal * 100) + '%"></i></span>' +
      '<b>' + fmt(nvr.returningToday) + '</b></div></div>' +

      '<div class="panel"><h3 class="admin-h">النشاط المباشر (أحدث ' + fmt(Math.min(60, recent.length)) + ')</h3>' +
      (recent.length ? '<div class="feed">' + recent.slice(0, 60).map(ev =>
        '<div class="feed-row"><span class="feed-main"><b>' + esc(ev.name || 'طالب') + '</b>' +
        (ev.username ? ' <span class="muted" style="direction:ltr">@' + esc(ev.username) + '</span>' : '') +
        ' — ' + esc(actionLabel(ev)) + '</span>' +
        '<span class="feed-time">' + fmtDate(ev.at) + '</span></div>').join('') + '</div>'
        : '<p class="muted">لسه مفيش نشاط مسجل.</p>') + '</div>' +

      '<div class="panel"><h3 class="admin-h">من دخل المنصة (' + fmt(users.length) + ')</h3>' +
      '<input class="in" id="aSearch3" placeholder="ابحث بالاسم أو اليوزر أو المعرف…" value="' + esc(query) + '">' +
      '<div class="chips" style="margin-top:10px">' +
      [['all', 'الكل'], ['online', 'متصلون'], ['today', 'اليوم'], ['banned', 'محظورون']].map(f =>
        '<button class="chip' + (filter === f[0] ? ' on' : '') + '" data-afilter="' + f[0] + '">' + f[1] + '</button>').join('') +
      '</div><label class="f">الترتيب</label><select class="in" id="aSort">' +
      [['last', 'آخر نشاط'], ['logins', 'الأكثر دخولاً'], ['points', 'النقاط'], ['exams', 'الاختبارات']].map(o =>
        '<option value="' + o[0] + '"' + (sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') +
      '</select><p class="muted" style="margin-top:8px">دوس على أي صف لعرض تفاصيل الطالب وإجراءاته.</p></div>' +

      (selected ? detailHTML(selected, recent) : '') +

      '<div class="panel table-wrap"><table class="admin"><tr><th>الطالب</th><th>اليوزر</th><th>المعرف</th>' +
      '<th>أول دخول</th><th>آخر نشاط</th><th>دخول</th><th>اختبارات</th><th>المتوسط</th><th>نقاط</th><th>الحالة</th></tr>' +
      (users.length ? users.map(u =>
        '<tr class="user-row' + (String(u.id) === String(selectedId) ? ' sel' : '') + '" data-user="' + esc(u.id) + '">' +
        '<td><span class="user-cell">' + avatarHTML(u.photo, u.name, 'avatar-sm') +
        '<b>' + esc(u.name || 'طالب') + '</b>' + (u.verified ? ' <span class="verified" title="موثق بتوقيع تليجرام">✓</span>' : '') + '</span></td>' +
        '<td style="direction:ltr">' + (u.username ? '@' + esc(u.username) : '—') + '</td>' +
        '<td style="direction:ltr">' + esc(u.id) + '</td>' +
        '<td>' + fmtDate(u.firstSeen) + '</td><td>' + fmtDate(u.lastSeen) + '</td>' +
        '<td>' + fmt(u.logins) + '</td><td>' + fmt(u.exams) + '</td>' +
        '<td>' + avgText(u.avgScore) + '</td><td>' + fmt(pts(u)) + '</td>' +
        '<td>' + (u.online ? '<span class="online-dot" title="متصل الآن"></span> متصل' : '<span class="offline-dot"></span> غير متصل') +
        (u.banned ? ' <span class="banned-tag">محظور</span>' : '') + '</td></tr>').join('')
        : '<tr><td colspan="10" class="muted">لا يوجد طلاب مطابقون للبحث أو الفلتر.</td></tr>') +
      '</table></div>' +

      groupsHTML(groups);

    countUp();
    wire();
    if (activeId === 'aSearch3') {
      const inp = $('#aSearch3');
      if (inp) { inp.focus(); try { inp.setSelectionRange(selStart, selStart); } catch {} }
    }
  }
  function detailHTML(u, recent) {
    const mine = recent.filter(ev => String(ev.tg_id || '') === String(u.id) ||
      (u.username && ev.username === u.username)).slice(0, 20);
    const kv = (k, v) => '<div class="kv"><span>' + k + '</span><b>' + v + '</b></div>';
    return '<div class="panel user-detail"><div class="profile-head">' +
      avatarHTML(u.photo, u.name, 'avatar-lg') +
      '<div class="profile-head-info"><b>' + esc(u.name || 'طالب') + (u.verified ? ' ✓' : '') + '</b>' +
      (u.username ? '<span class="muted" style="direction:ltr">@' + esc(u.username) + '</span>' : '') +
      '<span class="muted" style="direction:ltr">ID: ' + esc(u.id) + '</span>' +
      '<span>' + (u.online ? '<span class="online-dot"></span> متصل الآن' : 'غير متصل') +
      (u.banned ? ' <span class="banned-tag">محظور</span>' : '') + '</span></div></div>' +
      kv('النبذة', esc(u.bio || '—')) +
      kv('النظام / الشعبة', esc([u.branch, u.track].filter(Boolean).join(' — ') || '—')) +
      kv('أول دخول', fmtDate(u.firstSeen)) + kv('آخر نشاط', fmtDate(u.lastSeen)) +
      kv('مرات الدخول', fmt(u.logins)) + kv('اختبارات', fmt(u.exams)) +
      kv('متوسط الدرجات', avgText(u.avgScore)) +
      kv('النقاط', fmt((u.points || 0) + (u.pomoPoints || 0))) +
      '<h3 class="admin-h" style="margin-top:14px">أحدث نشاطه</h3>' +
      (mine.length ? '<div class="feed">' + mine.map(ev =>
        '<div class="feed-row"><span class="feed-main">' + esc(actionLabel(ev)) + '</span>' +
        '<span class="feed-time">' + fmtDate(ev.at) + '</span></div>').join('') + '</div>'
        : '<p class="muted">مفيش نشاط حديث ظاهر له في القائمة الحالية.</p>') +
      '<div class="row" style="margin-top:14px">' +
      '<button class="btn ghost small" id="aDetailBan" style="margin:0">' + (u.banned ? 'فك الحظر' : 'حظر الطالب') + '</button>' +
      '<button class="btn ghost small" id="aDetailDel" style="margin:0">حذف السجل</button>' +
      '<button class="btn cyan small" id="aDetailClose" style="margin:0">إغلاق التفاصيل</button></div></div>';
  }
  function groupsHTML(groups) {
    const rooms = groups.duelRooms || [], queue = groups.queue || [], pomo = groups.pomoGroups || [];
    const chs = groups.challenges || [];
    const chLive = chs.filter(r => r.status === 'playing').length;
    const chOpen = chs.filter(r => r.status === 'open' || r.status === 'ready').length;
    const people = v => Array.isArray(v) ? v.map(x => esc(typeof x === 'object' ? (x.name || x.id || '') : x)).join('، ')
      : fmt(v);
    return '<div class="panel"><h3 class="admin-h">التحديات المباشرة</h3>' +
      '<div class="kv"><span>مباشر الآن</span><b>' + fmt(chLive) + '</b></div>' +
      '<div class="kv"><span>مفتوحة / استعداد</span><b>' + fmt(chOpen) + '</b></div>' +
      '<div class="kv"><span>إعلانات القناة</span><b>' + (groups.challengeChannel ? 'مفعّلة' : 'مقفولة (CHALLENGE_CHANNEL_ID مش متعين)') + '</b></div>' +
      (chs.length ? chs.slice(0, 30).map(r => '<div class="kv"><span style="direction:ltr">' + esc(r.code) + '</span>' +
        '<b>' + esc(r.subjectName || r.subject) + (r.lessonName ? ' — ' + esc(r.lessonName) : '') +
        ' • ' + esc(r.status) + (r.finishReason ? '/' + esc(r.finishReason) : '') + ' • ' +
        r.players.map(pl => esc(pl.name) + (pl.username ? ' (@' + esc(pl.username) + ')' : '') +
          ' [' + esc(pl.id) + '] ' + fmt(pl.score)).join(' ضد ') +
        (['open','ready','playing'].includes(r.status)
          ? ' <button class="chip" data-chcancel="' + esc(r.code) + '">إلغاء الغرفة</button>' : '') +
        '</b></div>').join('')
        : '<p class="muted">مفيش تحديات مباشرة لسه.</p>') + '</div>' +
      '<div class="panel"><h3 class="admin-h">الغرف والمجموعات داخل المنصة</h3>' +
      '<h4 class="admin-sub">غرف تحدي نشطة (' + fmt(rooms.length) + ')</h4>' +
      (rooms.length ? rooms.map(r => '<div class="kv"><span style="direction:ltr">' + esc(r.code || '—') + '</span>' +
        '<b>' + esc(r.subject || '') + ' • ' + people(r.players) + ' • ' + esc(r.status || '') +
        (r.created ? ' • ' + fmtDate(r.created) : '') + '</b></div>').join('')
        : '<p class="muted">لا توجد غرف تحدي نشطة دلوقتي.</p>') +
      '<h4 class="admin-sub">قائمة انتظار التحدي العشوائي (' + fmt(queue.length) + ')</h4>' +
      (queue.length ? queue.map(q => '<div class="kv"><span>' + esc(q.name || 'طالب') + '</span>' +
        '<b>' + esc(q.subject || '') + (q.count ? ' • ' + fmt(q.count) + ' سؤال' : '') +
        (q.at ? ' • ' + fmtDate(q.at) : '') + '</b></div>').join('')
        : '<p class="muted">مفيش حد منتظر تحدي عشوائي دلوقتي.</p>') +
      '<h4 class="admin-sub">مجموعات بومودورو (' + fmt(pomo.length) + ')</h4>' +
      (pomo.length ? pomo.map(g => '<div class="kv"><span style="direction:ltr">' + esc(g.code || '—') + '</span>' +
        '<b>المالك: ' + esc(g.owner || '—') + ' • المشاركون: ' + people(g.participants) +
        (g.created ? ' • ' + fmtDate(g.created) : '') + '</b></div>').join('')
        : '<p class="muted">لا توجد مجموعات بومودورو دلوقتي.</p>') +
      '<p class="muted" style="margin-top:12px">' +
      esc(groups.note || 'ملحوظة: عضوية جروبات تليجرام نفسها مش ظاهرة من منصة الويب — البوت بس هو اللي يقدر يشوف الجروبات اللي هو عضو فيها. اللي ظاهر هنا هو غرف ومجموعات المنصة الداخلية فقط.') +
      '</p></div>';
  }
  function wire() {
    const refresh = $('#aRefresh'); if (refresh) refresh.onclick = () => load(false);
    const auto = $('#aAuto');
    if (auto) auto.onclick = () => {
      if (autoTimer) { stopAuto(); draw(); return; }
      autoTimer = setInterval(() => {
        if (current !== 'admin' || !$('#aBody')) return stopAuto();
        if (document.activeElement && document.activeElement.id === 'aSearch3') return;
        load(true);
      }, 15000);
      draw();
    };
    const csv = $('#aCsv');
    if (csv) csv.onclick = async () => {
      try {
        const r = await fetch('/api/admin/export.csv', { headers: headers() });
        if (!r.ok) throw new Error('تعذر تصدير الملف (كود ' + r.status + ')');
        const blob = await r.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'qbank-users.csv';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      } catch (e) { $('#aErr').innerHTML = errBox(e); }
    };
    const search = $('#aSearch3');
    if (search) search.addEventListener('input', () => { query = search.value.trim(); draw(); });
    main.querySelectorAll('[data-afilter]').forEach(b => b.onclick = () => { filter = b.dataset.afilter; draw(); });
    const sortSel = $('#aSort');
    if (sortSel) sortSel.addEventListener('change', () => { sort = sortSel.value; draw(); });
    main.querySelectorAll('[data-user]').forEach(row => row.onclick = () => {
      selectedId = row.dataset.user; draw();
      const det = main.querySelector('.user-detail');
      if (det) det.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    main.querySelectorAll('[data-chcancel]').forEach(b => b.onclick = async () => {
      if (!confirm('تلغي غرفة التحدي ' + b.dataset.chcancel + '؟')) return;
      try { await post('/api/admin/challenge-cancel', { code: b.dataset.chcancel }, headers()); await load(false); }
      catch (e) { $('#aErr').innerHTML = errBox(e); }
    });
    const ban = $('#aDetailBan'), del = $('#aDetailDel'), close = $('#aDetailClose');
    if (close) close.onclick = () => { selectedId = null; draw(); };
    if (ban) ban.onclick = async () => {
      const u = (data.users || []).find(x => String(x.id) === String(selectedId));
      if (!u) return;
      try {
        await post('/api/admin/ban', { tg_id: u.id, banned: !u.banned }, headers());
        logActivity(u.banned ? 'unban' : 'ban', null, { detail: String(u.id) });
        await load(false);
      } catch (e) { $('#aErr').innerHTML = errBox(e); }
    };
    if (del) del.onclick = async () => {
      if (!confirm('تحذف سجل الطالب ده من اللوحة؟')) return;
      try {
        await post('/api/admin/delete-user', { id: selectedId }, headers());
        selectedId = null;
        await load(false);
      } catch (e) { $('#aErr').innerHTML = errBox(e); }
    };
  }
  $('#aLoad').onclick = () => { pin = $('#aPin').value; load(false); };
  $('#aPin').addEventListener('keydown', e => { if (e.key === 'Enter') $('#aLoad').click(); });
}
VIEWS.admin = viewAdmin3;

/* ================= v20261213d: complete models (100) + lesson/chapter
   model quizzes + custom timers everywhere + large books ================= */

/* ---- custom time picker: total minutes and/or per-question seconds.
   Preset chips fill the input; the input is the source of truth and can
   be cleared to empty/zero (= no timer for that dimension). ---- */
function timerPickerHTML(prefix, defaultMinutes) {
  const totalPresets = [[0, 'بدون وقت كلي'], [10, '10 دقائق'], [30, '30 دقيقة'], [60, 'ساعة'], [180, '3 ساعات']];
  const perPresets = [[0, 'بدون وقت للسؤال'], [30, '30 ثانية'], [60, 'دقيقة'], [120, 'دقيقتان']];
  return '<div class="timer-picker" id="' + prefix + '">' +
    '<label class="f">الوقت الكلي (دقائق) — فاضي أو 0 = بدون</label>' +
    '<div class="chips">' + totalPresets.map(p =>
      '<button type="button" class="chip" data-tpreset="' + p[0] + '">' + p[1] + '</button>').join('') + '</div>' +
    '<input class="in" id="' + prefix + 'Total" type="number" inputmode="numeric" min="0" max="600" placeholder="وقت كلي مخصص بالدقائق" value="' +
      (defaultMinutes ? defaultMinutes : '') + '">' +
    '<label class="f">وقت كل سؤال (ثواني) — فاضي أو 0 = بدون، ولو خلص بيتنقل للسؤال اللي بعده ويتسجل بدون إجابة</label>' +
    '<div class="chips">' + perPresets.map(p =>
      '<button type="button" class="chip" data-ppreset="' + p[0] + '">' + p[1] + '</button>').join('') + '</div>' +
    '<input class="in" id="' + prefix + 'Per" type="number" inputmode="numeric" min="0" max="3600" placeholder="وقت مخصص لكل سؤال بالثواني" value="">' +
    '</div>';
}
function wireTimerPicker(prefix) {
  const box = document.getElementById(prefix); if (!box) return;
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-tpreset]');
    const p = e.target.closest('[data-ppreset]');
    if (t) { const inp = document.getElementById(prefix + 'Total');
      inp.value = (+t.dataset.tpreset) ? t.dataset.tpreset : '';
      box.querySelectorAll('[data-tpreset]').forEach(x => x.classList.toggle('on', x === t)); }
    if (p) { const inp = document.getElementById(prefix + 'Per');
      inp.value = (+p.dataset.ppreset) ? p.dataset.ppreset : '';
      box.querySelectorAll('[data-ppreset]').forEach(x => x.classList.toggle('on', x === p)); }
  });
}
function readTimerPicker(prefix) {
  const totalMin = parseFloat((document.getElementById(prefix + 'Total') || {}).value);
  const perSec = parseFloat((document.getElementById(prefix + 'Per') || {}).value);
  return {
    totalSec: (isFinite(totalMin) && totalMin > 0) ? Math.round(Math.min(600, totalMin) * 60) : 0,
    perQuestionSec: (isFinite(perSec) && perSec > 0) ? Math.round(Math.min(3600, perSec)) : 0,
  };
}

/* ---- models: subject -> بالنماذج / بالدرس / بالباب ---- */
async function viewModels2() {
  loading('بنحمّل النماذج…');
  const d = await api('/api/models');
  const SUBJECTS = [['arabic','اللغة العربية'],['eng','اللغة الإنجليزية'],['hist','التاريخ'],
    ['geo','الجغرافيا'],['stat_lit','الإحصاء'],['bio','الأحياء'],['phys','الفيزياء'],
    ['chem','الكيمياء'],['math_gen','الرياضيات']];
  const BRANCHES = [['math_pure','رياضيات بحتة'],['math_applied','رياضيات تطبيقية']];
  const countFor = (code) => code === 'math_gen'
    ? d.models.filter(m => m.subject === 'math_pure' || m.subject === 'math_applied').length
    : d.models.filter(m => m.subject === code).length;
  const shuffle = (arr) => { const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a; };

  function showSubjects() {
    main.innerHTML = head('النماذج الاسترشادية',
      'نماذج الثانوية العامة الرسمية كاملة — اختار المادة، وبعدين حل بالنماذج أو بالدرس أو بالباب، بمؤقت تختاره وتصحيح بعد ما تخلّص مع مراجعة كاملة.') +
      SUBJECTS.map(([code, name]) => {
        const n = countFor(code);
        const locked = d.models.filter(m => m.subject === code && m.locked).length;
        return '<button class="list-item" data-subject="' + code + '"><b>' + name + '</b><span>' +
          (n ? fmt(n) + ' نماذج' + (locked ? ' (منها ' + fmt(locked) + ' إجاباته لسه مش متاحة)' : '') + ' ←'
             : 'لسه مفيش نماذج مضافة — هتتضاف قريب') + '</span></button>';
      }).join('') + '</div>';
    main.querySelectorAll('[data-subject]').forEach(b => b.onclick = () => {
      const code = b.dataset.subject;
      if (code === 'math_gen') return showBranches();
      showModes(code, SUBJECTS.find(x => x[0] === code)[1], showSubjects);
    });
  }
  function showBranches() {
    main.innerHTML = head('نماذج الرياضيات', 'اختار الفرع.') +
      BRANCHES.map(([code, name]) => {
        const n = d.models.filter(m => m.subject === code).length;
        return '<button class="list-item" data-branch="' + code + '"><b>' + name + '</b><span>' +
          (n ? fmt(n) + ' نماذج ←' : 'لسه مفيش نماذج مضافة — هتتضاف قريب') + '</span></button>';
      }).join('') +
      '<button class="btn ghost" id="backSubjects">رجوع للمواد</button></div>';
    main.querySelectorAll('[data-branch]').forEach(b => b.onclick = () =>
      showModes(b.dataset.branch, BRANCHES.find(x => x[0] === b.dataset.branch)[1], showBranches));
    const back = main.querySelector('#backSubjects'); if (back) back.onclick = showSubjects;
  }
  function modeTabs(code, name, backFn, active) {
    return '<div class="chips mode-tabs">' +
      [['models','بالنماذج'],['lesson','بالدرس'],['chapter','بالباب']].map(([mode, label]) =>
        '<button class="chip' + (mode === active ? ' on' : '') + '" data-mode="' + mode + '">' + label + '</button>').join('') +
      '</div>';
  }
  function wireModes(code, name, backFn) {
    main.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
      if (b.dataset.mode === 'models') showList(code, name, backFn);
      else showByLesson(code, name, backFn, b.dataset.mode);
    });
    const back = main.querySelector('#backList'); if (back) back.onclick = backFn;
  }
  function showModes(code, name, backFn) { showList(code, name, backFn); }

  function showList(code, name, backFn) {
    const ms = d.models.filter(m => m.subject === code)
      .sort((x, y) => (x.modelNo || 0) - (y.modelNo || 0));
    main.innerHTML = head('نماذج ' + name, 'اختار طريقة الحل والنموذج.') +
      modeTabs(code, name, backFn, 'models') +
      (ms.length ? ms.map(m => m.locked
        ? '<div class="list-item locked-item"><b>' + esc(m.title) + '</b><span>🔒 إجاباته لسه مش متاحة</span></div>' +
          '<p class="muted lock-note">' + esc(m.lockNote || '') + '</p>'
        : '<button class="list-item" data-model="' + esc(m.id) + '"><b>' + esc(m.title) +
          '</b><span>' + fmt(m.count) + ' سؤال' + (m.essays ? ' + ' + fmt(m.essays) + ' مقالي' : '') +
          ' • ' + fmt(m.durationMinutes || 180) + ' دقيقة ←</span></button>').join('')
        : '<div class="panel center"><p class="muted">لسه مفيش نماذج مضافة — هتتضاف قريب</p></div>') +
      '<button class="btn ghost" id="backList">رجوع</button></div>';
    wireModes(code, name, backFn);
    main.querySelectorAll('[data-model]').forEach(mb => mb.onclick = () => {
      const meta = ms.find(m => m.id === mb.dataset.model);
      setupExam({
        title: meta.title, sub: fmt(meta.count) + ' سؤال اختيار من متعدد' +
          (meta.essays ? ' + ' + fmt(meta.essays) + ' سؤال مقالي بحلولها في المراجعة' : '') +
          ' — التصحيح بعد ما تخلّص خالص.',
        note: meta.note, defaultMinutes: meta.durationMinutes || 180,
        back: () => showList(code, name, backFn),
        load: async () => {
          const m = await api('/api/models/' + encodeURIComponent(meta.id));
          if (m.locked) throw new Error(m.lockNote || 'إجاباته لسه مش متاحة');
          return { questions: m.questions, passages: m.passages, essays: m.essays, note: m.note };
        },
        onFinish: (score, answers, questions) => { saveMistakes(meta.title, questions, answers);
          bumpStats(score, questions.length); logActivity('model:' + meta.id, score); },
      });
    });
  }

  async function showByLesson(code, name, backFn, mode) {
    loading('بنجهّز ' + (mode === 'lesson' ? 'الدروس' : 'الأبواب') + '…');
    let idx;
    try { idx = await api('/api/models/lessons?subject=' + encodeURIComponent(code)); }
    catch (e) { main.innerHTML = errBox(e) + '<button class="btn ghost" id="backList">رجوع</button>';
      const b = main.querySelector('#backList'); if (b) b.onclick = () => showList(code, name, backFn); return; }
    let body = '';
    if (!idx.total) {
      body = '<div class="panel center"><p class="muted">لسه مفيش أسئلة نماذج مصنفة للمادة دي.</p></div>';
    } else if (mode === 'chapter') {
      body = idx.chapters.map(ch =>
        '<button class="list-item" data-chapter="' + esc(ch.name) + '"><b>' + esc(ch.name) +
        '</b><span>' + fmt(ch.count) + ' سؤال ←</span></button>').join('') +
        (idx.unclassified ? '<button class="list-item" data-unclassified="1"><b>غير مصنف</b><span>' +
          fmt(idx.unclassified) + ' سؤال ←</span></button>' : '');
    } else {
      body = idx.chapters.map(ch =>
        '<h3 class="chapter-head">' + esc(ch.name) + ' <span class="muted">(' + fmt(ch.count) + ' سؤال)</span></h3>' +
        ch.lessons.map(l =>
          '<button class="list-item" data-path="' + esc(l.path) + '" data-lesson="' + esc(l.name) +
          '"><b>' + esc(l.name) + '</b><span>' + fmt(l.count) + ' سؤال ←</span></button>').join('') +
        (ch.chapterOnly ? '<button class="list-item" data-chapter-only="' + esc(ch.name) +
          '"><b>غير مصنف لدرس محدد داخل الباب</b><span>' + fmt(ch.chapterOnly) + ' سؤال ←</span></button>' : '')
      ).join('') +
      (idx.unclassified ? '<h3 class="chapter-head">غير مصنف</h3>' +
        '<button class="list-item" data-unclassified="1"><b>غير مصنف</b><span>' +
        fmt(idx.unclassified) + ' سؤال ←</span></button>' : '');
    }
    main.innerHTML = head('نماذج ' + name + (mode === 'lesson' ? ' بالدرس' : ' بالباب'),
      'أسئلة النماذج الاسترشادية مجمعة ' + (mode === 'lesson' ? 'حسب الدرس' : 'حسب الباب') +
      ' — الأعداد حقيقية من النماذج المتاحة بإجاباتها.') +
      modeTabs(code, name, backFn, mode) + body +
      '<button class="btn ghost" id="backList">رجوع</button></div>';
    wireModes(code, name, backFn);
    const start = (title, params) => setupExam({
      title, sub: 'أسئلة من النماذج الاسترشادية — اختار العدد والوقت، والتصحيح بعد ما تخلّص.',
      note: null, defaultMinutes: 0, countChoice: true,
      back: () => showByLesson(code, name, backFn, mode),
      load: async (count) => {
        const qs = new URLSearchParams(Object.assign({ subject: code }, params));
        const r = await api('/api/models/by-lesson?' + qs);
        if (!r.questions.length) throw new Error('لا توجد أسئلة هنا بعد.');
        let questions = shuffle(r.questions);
        if (count && count < questions.length) questions = questions.slice(0, count);
        const passages = [];
        questions.forEach((q, qi) => {
          if (q.passage && q.passage.text)
            passages.push({ title: q.passage.title || 'القطعة', text: q.passage.text, before: qi });
        });
        return { questions, passages, essays: [] };
      },
      onFinish: (score, answers, questions) => { saveMistakes(title, questions, answers);
        bumpStats(score, questions.length); logActivity('model-lesson:' + code, score); },
    });
    main.querySelectorAll('[data-chapter]').forEach(b => b.onclick = () =>
      start(name + ' — ' + b.dataset.chapter, { chapter: b.dataset.chapter }));
    main.querySelectorAll('[data-path]').forEach(b => b.onclick = () =>
      start(name + ' — ' + b.dataset.lesson, { path: b.dataset.path }));
    main.querySelectorAll('[data-chapter-only]').forEach(b => b.onclick = () =>
      start(name + ' — ' + b.dataset.chapterOnly + ' (غير مصنف لدرس)',
        { chapter: b.dataset.chapterOnly, chapter_only: '1' }));
    main.querySelectorAll('[data-unclassified]').forEach(b => b.onclick = () =>
      start(name + ' — غير مصنف', { unclassified: '1' }));
  }

  function setupExam({ title, sub, note, defaultMinutes, countChoice, back, load, onFinish }) {
    main.innerHTML = '<button class="back" id="setupBack">→ رجوع</button>' +
      '<div class="view"><h2 class="title">' + esc(title) + '</h2>' +
      (sub ? '<p class="sub">' + esc(sub) + '</p>' : '') +
      (note ? '<div class="q-note">' + esc(note) + '</div>' : '') +
      '<div class="panel">' +
      (countChoice ? '<label class="f">عدد الأسئلة</label><select class="in" id="setupCount">' +
        '<option value="0">كل الأسئلة المتاحة</option>' +
        [10, 20, 30, 44].map(n => '<option value="' + n + '">' + n + ' سؤال</option>').join('') +
        '</select>' : '') +
      timerPickerHTML('setupTimer', defaultMinutes) +
      '<div id="setupErr"></div><button class="btn" id="setupStart">ابدأ الحل</button></div></div>';
    wireTimerPicker('setupTimer');
    main.querySelector('#setupBack').onclick = back;
    main.querySelector('#setupStart').onclick = async () => {
      const timer = readTimerPicker('setupTimer');
      const count = countChoice ? (+main.querySelector('#setupCount').value || 0) : 0;
      const err = main.querySelector('#setupErr');
      err.innerHTML = '<p class="muted"><span class="spin"></span> بنفتح الأسئلة…</p>';
      try {
        const data = await load(count);
        runExam({ title, questions: data.questions, passages: data.passages,
          essays: data.essays, note: data.note || note,
          totalSec: timer.totalSec, perQuestionSec: timer.perQuestionSec,
          showPassageBtn: true,
          onFinish: (score, answers) => onFinish(score, answers, data.questions) });
      } catch (e) { err.innerHTML = errBox(e); }
    };
  }
  showSubjects();
}
VIEWS.models = viewModels2;

/* ---- books: large-book phase 1 (direct download, no dead-end bot trip) ---- */
function formatSizeAr(sizeMb) {
  const z = Number(sizeMb) || 0;
  if (!z) return '';
  if (z >= 1024) return (z / 1024).toFixed(2).replace(/\.?0+$/, '') + ' جيجا';
  if (z >= 10) return Math.round(z) + ' ميجا';
  return z.toFixed(1).replace(/\.0$/, '') + ' ميجا';
}
async function viewBooks2() {
  loading('بنجهّز المكتبة…');
  const idx = await api('/api/books?meta=1');
  const opts = (obj) => Object.entries(obj || {}).map(([k, v]) =>
    '<option value="' + esc(k) + '">' + esc(typeof v === 'object' ? (v.name || k) : k) +
    ' (' + fmt(typeof v === 'object' ? v.count : v) + ')</option>').join('');
  main.innerHTML = head('الكتب', 'ابحث بالعنوان أو صفّي بالمادة والتصنيف والنظام، وحمّل الكتاب أو افتحه على تليجرام.') +
    '<div class="panel"><label class="f">بحث بالعنوان</label>' +
    '<input class="in" id="bQ" placeholder="مثال: الامتحان فيزياء…">' +
    '<div class="row"><div><label class="f">المادة</label><select class="in" id="bSubject"><option value="">الكل</option>' + opts(idx.subjects) + '</select></div>' +
    '<div><label class="f">التصنيف</label><select class="in" id="bCategory"><option value="">الكل</option>' + opts(idx.categories) + '</select></div>' +
    '<div><label class="f">النظام</label><select class="in" id="bSystem"><option value="">الكل</option>' + opts(idx.systems) + '</select></div></div>' +
    '<button class="btn" id="bSearch">بحث</button></div><div id="bookResults"></div></div>';
  let page = 1, debounce = null;
  function bookCard(b) {
    const size = formatSizeAr(b.size_mb ?? b.z);
    const meta = [b.s, b.c, b.y, size].filter(Boolean).map(esc).join(' • ');
    const dl = b.download_url
      ? '<a class="dl" href="' + esc(b.download_url) + '" target="_blank" rel="noopener"' +
        ' data-dl-url="' + esc(b.download_url) + '" data-dl-name="' + esc(b.file_name || '') + '">' +
        (b.large ? 'تحميل الكتاب كامل' + (size ? ' (' + esc(size) + ')' : '') : 'تحميل') + '</a>' : '';
    const tgBtn = (b.telegram_ok && b.telegram_url)
      ? '<a class="tg" href="' + esc(b.telegram_url) + '" target="_blank" rel="noopener">على تليجرام</a>' : '';
    const note = b.large
      ? '<div class="book-note">كتاب كبير (' + esc(size) + ') — تليجرام مش بيبعت ملفات بالحجم ده عن طريق البوت، فالتحميل المباشر هو الطريق الأسرع. يفضّل واي فاي.</div>' : '';
    const badge = b.large ? ' <span class="badge-large">كبير</span>' : '';
    return '<div class="panel book" data-book-id="' + esc(b.i) + '"><b>' + esc(b.t) + badge + '</b>' +
      '<div class="meta">' + meta + '</div>' + note +
      '<div class="acts">' + dl + tgBtn + '</div></div>';
  }
  async function search() {
    const box = $('#bookResults'); if (!box) return;
    box.innerHTML = '<div class="panel center"><span class="spin"></span> <span class="muted">بندور…</span></div>';
    const qs = new URLSearchParams({ page });
    if ($('#bQ').value.trim()) qs.set('q', $('#bQ').value.trim());
    if ($('#bSubject').value) qs.set('subject', $('#bSubject').value);
    if ($('#bCategory').value) qs.set('category', $('#bCategory').value);
    if ($('#bSystem').value) qs.set('system', $('#bSystem').value);
    try {
      const d = await api('/api/books?' + qs);
      box.innerHTML = '<p class="muted" style="margin-bottom:10px">لقينا ' + fmt(d.total) + ' كتاب — صفحة ' + d.page + ' من ' + d.pages + '</p>' +
        (d.items.length ? d.items.map(bookCard).join('')
          : '<div class="panel center"><p class="muted">لا توجد نتائج مطابقة، جرّب كلمة تانية.</p></div>') +
        '<div class="pager"><button id="bPrev" ' + (d.page <= 1 ? 'disabled' : '') + '>السابق</button>' +
        '<span class="muted">' + d.page + ' / ' + d.pages + '</span>' +
        '<button id="bNext" ' + (d.page >= d.pages ? 'disabled' : '') + '>التالي</button></div>';
      if ($('#bPrev')) $('#bPrev').onclick = () => { page--; search(); window.scrollTo(0, 0); };
      if ($('#bNext')) $('#bNext').onclick = () => { page++; search(); window.scrollTo(0, 0); };
    } catch (e) { box.innerHTML = errBox(e); }
  }
  $('#bSearch').onclick = () => { page = 1; search(); };
  $('#bQ').addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(() => { page = 1; search(); }, 500); });
  ['bSubject', 'bCategory', 'bSystem'].forEach(id => $('#' + id).addEventListener('change', () => { page = 1; search(); }));
  search();
}
VIEWS.books = viewBooks2;


/* navigating away stops any running exam/duel timers from redrawing */
(function () {
  const goOrig = go;
  go = function (view, arg) {
    window._examSession = (window._examSession || 0) + 1;
    return goOrig(view, arg);
  };
  window.go = go;
})();

/* ================= v20261213e: live challenge (NO points/betting) =================
   Online players, VS room, synchronous server-timed play, live matches,
   spectate (current question hidden), history/rematch, premium profile.
   Public identity: name + photo only. Invite links: bot link only. */
let chPoll = null, chTimer = null, chSeq = 0;
function stopChallengePoll() {
  if (chPoll) { clearInterval(chPoll); chPoll = null; }
  if (chTimer) { clearInterval(chTimer); chTimer = null; }
  stopDuelPoll();
}
async function ensureChallengeSession() {
  const d = window.__sessionTick ? await window.__sessionTick(true) : null;
  if (!store.get('sessionToken', ''))
    throw new Error('التحدي المباشر بيشتغل بهويتك من تيليجرام — افتح المنصة من بوت @QuestionBank_1bot عشان اسمك وصورتك يظهروا تلقائياً.');
  return d;
}
const chStatusText = (st) => st === 'playing' ? 'في مباراة دلوقتي'
  : st === 'waiting' ? 'منتظر تحدي' : 'متصل الآن';
function chPlayerRow(p, btn) {
  return '<div class="player-row">' + avatarHTML(p.photo, p.name, 'avatar-md') +
    '<span class="player-info"><b>' + esc(p.name) + '</b>' +
    '<span class="online-line"><i class="online-dot"></i>' + chStatusText(p.status) + '</span></span>' +
    (btn || '') + '</div>';
}
function chSettingsSummary(room) {
  const s = room.settings;
  return esc(room.subjectName || s.subject) + (room.lessonName ? ' — ' + esc(room.lessonName) : '') +
    ' • ' + fmt(s.count) + ' أسئلة • ' + fmt(s.perQuestionSec) + ' ثانية للسؤال';
}
async function chSettingsFormHTML(defaults) {
  const data = await getSubjects();
  const subs = Object.values(data.subjects).filter(x => x.count > 0);
  const d = defaults || {};
  return { data, html:
    '<label class="f">المادة</label><select class="in" id="chSubject">' +
    subs.map(x => '<option value="' + x.code + '"' + (x.code === d.subject ? ' selected' : '') + '>' +
      esc(x.name) + '</option>').join('') + '</select>' +
    '<label class="f">الدرس (اختياري)</label><div id="chLessonSlot"></div>' +
    '<div class="row"><div><label class="f">عدد الأسئلة</label><select class="in" id="chCount">' +
    [5,10,15,20].map(n => '<option' + (n === (d.count || 10) ? ' selected' : '') + '>' + n + '</option>').join('') +
    '</select></div><div><label class="f">وقت كل سؤال</label><select class="in" id="chPerQ">' +
    [10,15,20,30,45,60].map(n => '<option value="' + n + '"' +
      (n === (d.perQuestionSec || 20) ? ' selected' : '') + '>' + n + ' ثانية</option>').join('') +
    '</select></div></div>' };
}
function wireChSettingsForm(data, defaults) {
  let getPath = () => (defaults && defaults.path) || '';
  const fill = () => {
    const code = $('#chSubject').value;
    $('#chLessonSlot').innerHTML = lessonPickerHTML(data.subjects[code]);
    getPath = wireLessonPicker($('#lessonBox'));
    if (defaults && defaults.path && code === defaults.subject) {
      const b = main.querySelector('[data-path="' + defaults.path + '"]');
      if (b) b.click();
    }
  };
  $('#chSubject').addEventListener('change', fill); fill();
  return () => ({ subject: $('#chSubject').value, path: getPath() || null,
    count: +$('#chCount').value, perQuestionSec: +$('#chPerQ').value });
}
function chTabs(active) {
  return '<div class="chips mode-tabs">' +
    [['online','متصلون الآن'],['live','مباريات مباشرة'],['history','تاريخي'],['create','تحدي جديد']]
    .map(([k, label]) => '<button class="chip' + (k === active ? ' on' : '') +
      '" data-chtab="' + k + '">' + label + '</button>').join('') + '</div>';
}
function wireChTabs() {
  main.querySelectorAll('[data-chtab]').forEach(b => b.onclick = () => viewChallengeTab(b.dataset.chtab));
}
async function viewChallenge(arg) {
  stopChallengePoll();
  const seq = ++chSeq;
  if (arg && /^[cs]_/i.test(String(arg))) {
    const kind = String(arg)[0].toLowerCase();
    const code = String(arg).slice(2).toUpperCase();
    loading(kind === 's' ? 'بنفتح المشاهدة…' : 'بنفتح غرفة التحدي…');
    try {
      await ensureChallengeSession();
      if (kind === 's') return chSpectate(code);
      const d = await post('/api/challenge/' + code + '/join', {});
      return chRoom(code, d.room);
    } catch (e) {
      if (seq !== chSeq) return;
      main.innerHTML = head('تحدي 1 ضد 1') + errBox(e) +
        '<button class="btn" id="chBack">روح للتحديات</button></div>';
      $('#chBack').onclick = () => viewChallengeTab('online');
      return;
    }
  }
  if (arg && /^[A-Za-z0-9]{4,10}$/.test(String(arg))) {
    /* old duel room code (pre-upgrade links keep working) */
    loading('بنفتح الغرفة…');
    try {
      const d = await post('/api/duel/join', { code: String(arg).toUpperCase(), name: me.name });
      return duelRoom(d.code, d.duel, false);
    } catch (e) {
      main.innerHTML = head('تحدي 1 ضد 1') + errBox(e) +
        '<button class="btn" id="chBack">روح للتحديات</button></div>';
      $('#chBack').onclick = () => viewChallengeTab('online');
      return;
    }
  }
  return viewChallengeTab('online');
}
async function viewChallengeTab(tab) {
  stopChallengePoll();
  const seq = ++chSeq;
  loading('بنجهّز التحدي المباشر…');
  try { await ensureChallengeSession(); }
  catch (e) {
    main.innerHTML = head('تحدي 1 ضد 1 مباشر') + errBox(e) +
      '<a class="btn cyan" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot/Quiz" target="_blank" rel="noopener">افتح المنصة من البوت</a></div>';
    return;
  }
  if (seq !== chSeq || current !== 'duel') return;
  if (tab === 'create') return chCreateForm(null);
  if (tab === 'history') return chHistory();
  if (tab === 'live') return chLive();
  return chOnline();
}
async function chOnline() {
  const seq = chSeq;
  const draw = async () => {
    const d = await api('/api/challenge/online');
    if (seq !== chSeq || current !== 'duel') return stopChallengePoll();
    main.innerHTML = head('تحدي 1 ضد 1 مباشر',
      'اتحدى طالب متصل دلوقتي — نفس الأسئلة للطرفين، سؤال بسؤال، ومن غير أي نقط: الفائز بيكسب المباراة وبس.') +
      chTabs('online') +
      '<div class="panel"><div class="kv"><span>متصلون الآن</span><b>' + fmt(d.count) + ' طالب</b></div>' +
      (d.online.length ? d.online.map(p => chPlayerRow(p,
        '<button class="btn small ch-challenge-btn" data-challenge="' + esc(p.pubId) +
        '" data-name="' + esc(p.name) + '"' + (p.status === 'playing' ? ' disabled' : '') + '>تحدى</button>')).join('')
        : '<p class="muted">مفيش طلاب تانيين متصلين دلوقتي. اعمل تحدي مفتوح أو ابعت رابط دعوة لصاحبك من «تحدي جديد».</p>') +
      '</div></div>';
    wireChTabs();
    main.querySelectorAll('[data-challenge]').forEach(b => b.onclick = () =>
      chCreateForm({ pubId: b.dataset.challenge, name: b.dataset.name }));
  };
  try { await draw(); } catch (e) { main.innerHTML = head('تحدي 1 ضد 1') + errBox(e) + '</div>'; return; }
  chPoll = setInterval(() => { if (current !== 'duel' || seq !== chSeq) return stopChallengePoll(); draw().catch(() => {}); }, 5000);
}
async function chCreateForm(target) {
  stopChallengePoll(); ++chSeq;
  loading('بنجهّز التحدي…');
  let channelEnabled = false;
  try { channelEnabled = !!(await getHealth()).challengeChannel; } catch {}
  const form = await chSettingsFormHTML({});
  main.innerHTML = head(target ? 'تحدي ' + esc(target.name) : 'تحدي جديد',
    target ? 'هيوصله إشعار جوه المنصة، وانت هتستناه في غرفة VS. الدعوة سارية 15 دقيقة.'
           : 'اختار الإعدادات، وبعدين ابعت رابط الدعوة لصاحبك أو خليه تحدي مفتوح لأي طالب.') +
    (target ? '' : chTabs('create')) +
    '<div class="panel">' + form.html +
    (target ? '' :
      '<label class="f">نوع التحدي</label><div class="chips" id="chKind">' +
      '<button type="button" class="chip on" data-kind="link">دعوة برابط لصاحبي</button>' +
      '<button type="button" class="chip" data-kind="open">تحدي مفتوح لأي طالب</button></div>' +
      (channelEnabled
        ? '<label class="ch-check"><input type="checkbox" id="chAnnounce" checked> انشر التحدي المفتوح في قناة المنصة</label>'
        : '<p class="muted" style="margin-top:8px">إعلانات القناة لسه مش مفعّلة من الإدارة.</p>')) +
    '<div id="chErr"></div><button class="btn" id="chCreate">إنشاء غرفة التحدي</button></div></div>';
  if (!target) wireChTabs();
  const read = wireChSettingsForm(form.data, {});
  let kind = 'link';
  const kindBox = $('#chKind');
  if (kindBox) kindBox.addEventListener('click', e => {
    const b = e.target.closest('[data-kind]'); if (!b) return;
    kind = b.dataset.kind;
    kindBox.querySelectorAll('[data-kind]').forEach(x => x.classList.toggle('on', x === b));
  });
  $('#chCreate').onclick = async () => {
    const btn = $('#chCreate'); btn.disabled = true;
    try {
      const body = Object.assign(read(), target
        ? { targetPubId: target.pubId }
        : { isPublic: kind === 'open', announce: !!($('#chAnnounce') && $('#chAnnounce').checked) });
      const d = await post('/api/challenge/create', body);
      chRoom(d.code, d.room);
    } catch (e) {
      if (e.data && e.data.code) return chRoom(e.data.code, e.data.room);
      $('#chErr').innerHTML = errBox(e); btn.disabled = false;
    }
  };
}
function chVsHead(room) {
  const [a, b] = room.players;
  const side = (p, emptyLabel) => p
    ? '<div class="vs-player">' + avatarHTML(p.photo, p.name, 'avatar-lg') +
      '<b>' + esc(p.name) + (p.isMe ? ' (أنت)' : '') + '</b>' +
      '<span class="muted">' + (room.status === 'playing' || room.status === 'finished'
        ? 'النتيجة: ' + fmt(p.score || 0)
        : p.ready ? 'جاهز ✓' : 'لسه مش جاهز') + '</span></div>'
    : '<div class="vs-player">' + avatarHTML('', '?', 'avatar-lg') +
      '<b>' + esc(emptyLabel) + '</b><span class="muted">مستنيينه يدخل…</span></div>';
  return '<div class="panel vs-head">' + side(a, 'صاحب الغرفة') +
    '<div class="vs-badge">VS</div>' + side(b, 'المنافس') + '</div>';
}
async function chRoom(code, initialRoom) {
  stopChallengePoll();
  const seq = ++chSeq;
  let room = initialRoom || null;
  let editing = false;
  const draw = async () => {
    if (!room) room = (await api('/api/challenge/' + code)).room;
    if (seq !== chSeq || current !== 'duel') return stopChallengePoll();
    if (room.status === 'playing') return chPlay(code);
    if (room.status === 'finished') return chResult(code, room);
    if (['cancelled', 'expired'].includes(room.status)) {
      stopChallengePoll();
      main.innerHTML = head('غرفة التحدي') + '<div class="panel center"><p class="muted">' +
        (room.status === 'expired' ? 'انتهت صلاحية الدعوة (15 دقيقة). اطلب تحدي جديد.'
          : room.finishReason === 'declined' ? 'الطالب رفض الدعوة.'
          : 'التحدي اتلغى.') + '</p>' +
        '<button class="btn" id="chBack">رجوع للتحديات</button></div></div>';
      $('#chBack').onclick = () => viewChallengeTab('online');
      return;
    }
    const meP = room.players.find(p => p.isMe);
    const isHost = meP && meP.isHost;
    const invite = room.inviteLink;
    const share = 'https://t.me/share/url?url=' + encodeURIComponent(invite) +
      '&text=' + encodeURIComponent('تعالى اتحداني في QBank — ' + chSettingsSummary(room));
    main.innerHTML = head('غرفة التحدي', chSettingsSummary(room)) + chVsHead(room) +
      '<div class="panel">' +
      '<div class="kv"><span>حالة الغرفة</span><b>' +
        (room.status === 'ready' ? 'الطرفين موجودين — دوسوا «أنا جاهز»' : 'مستنيين المنافس') + '</b></div>' +
      '<div class="kv"><span>الدعوة تنتهي خلال</span><b id="chExpiry">' + fmt(room.expiresInSec) + ' ثانية</b></div>' +
      '<label class="f">رابط الدعوة (من البوت)</label>' +
      '<input class="in" id="chInvite" readonly value="' + esc(invite) + '" style="direction:ltr;text-align:left">' +
      '<div class="row ch-actions">' +
      '<button class="btn cyan small" id="chCopy">نسخ الرابط</button>' +
      '<a class="btn small" style="text-decoration:none;text-align:center" href="' + esc(share) +
        '" target="_blank" rel="noopener">مشاركة عبر تيليجرام</a>' +
      '<button class="btn ghost small" id="chCopyCode">نسخ الكود: ' + esc(code) + '</button></div>' +
      '<div id="chErr"></div>' +
      (room.players.length >= 2
        ? '<button class="btn" id="chReady">' + (meP && meP.ready ? 'إلغاء الجاهزية' : 'أنا جاهز — ابدأ') + '</button>' : '') +
      (isHost ? '<button class="btn cyan" id="chEdit">' + (editing ? 'إخفاء تعديل الإعدادات' : 'تعديل الإعدادات') + '</button>' : '') +
      '<div id="chEditSlot"></div>' +
      '<button class="btn ghost" id="chCancel">' + (isHost ? 'إلغاء التحدي' : 'خروج من الغرفة') + '</button>' +
      '</div></div>';
    const copy = (txt, btn, label) => {
      const done = () => { btn.textContent = 'اتنسخ ✓'; setTimeout(() => { btn.textContent = label; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done).catch(() => {});
    };
    $('#chCopy').onclick = (e) => copy(invite, e.target, 'نسخ الرابط');
    $('#chCopyCode').onclick = (e) => copy(code, e.target, 'نسخ الكود: ' + code);
    const readyBtn = $('#chReady');
    if (readyBtn) readyBtn.onclick = async () => {
      readyBtn.disabled = true;
      try { room = (await post('/api/challenge/' + code + '/ready', { ready: !(meP && meP.ready) })).room; draw(); }
      catch (e) { $('#chErr').innerHTML = errBox(e); readyBtn.disabled = false; }
    };
    $('#chCancel').onclick = async () => {
      try { await post('/api/challenge/' + code + '/cancel', {}); } catch {}
      viewChallengeTab('online');
    };
    const editBtn = $('#chEdit');
    if (editBtn) editBtn.onclick = async () => {
      editing = !editing;
      if (!editing) return draw();
      const form = await chSettingsFormHTML(room.settings);
      $('#chEditSlot').innerHTML = '<div class="panel" style="margin-top:12px">' + form.html +
        '<button class="btn" id="chSaveSettings">حفظ الإعدادات</button></div>';
      const read = wireChSettingsForm(form.data, room.settings);
      $('#chSaveSettings').onclick = async () => {
        try {
          room = (await post('/api/challenge/' + code + '/settings', read())).room;
          editing = false; draw();
        } catch (e) { $('#chErr').innerHTML = errBox(e); }
      };
    };
    const offset = room.serverNow - Date.now();
    clearInterval(chTimer);
    chTimer = setInterval(() => {
      const el = $('#chExpiry'); if (!el) return;
      const left = Math.max(0, Math.round((room.expiresAt - (Date.now() + offset)) / 1000));
      el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + ' دقيقة';
    }, 500);
  };
  try { await draw(); } catch (e) {
    main.innerHTML = head('غرفة التحدي') + errBox(e) +
      '<button class="btn" id="chBack">رجوع للتحديات</button></div>';
    $('#chBack').onclick = () => viewChallengeTab('online');
    return;
  }
  chPoll = setInterval(async () => {
    if (current !== 'duel' || seq !== chSeq) return stopChallengePoll();
    if (editing) return;
    try {
      const d = await api('/api/challenge/' + code + '/state');
      const changed = JSON.stringify([d.room.status, d.room.players.map(p => [p.name, p.ready]),
        d.room.settings, d.room.expiresInSec > 0]) !==
        JSON.stringify([room.status, room.players.map(p => [p.name, p.ready]),
        room.settings, room.expiresInSec > 0]);
      room = d.room;
      if (changed || room.status !== 'open' && room.status !== 'ready') draw();
    } catch {}
  }, 2500);
}
async function chPlay(code) {
  stopChallengePoll();
  const seq = ++chSeq;
  let room = null, selected = null, lastKey = '', offset = 0;
  const draw = () => {
    if (!room || seq !== chSeq || current !== 'duel') return;
    if (room.status === 'finished') return chResult(code, room);
    if (room.status !== 'playing') return chRoom(code, room);
    const meP = room.players.find(p => p.isMe) || room.players[0];
    const opp = room.players.find(p => !p.isMe) || room.players[1];
    const key = [room.qIndex, room.revealing, meP.answeredCurrent, opp && opp.answeredCurrent,
      meP.score, opp && opp.score].join('|');
    if (key === lastKey) return;
    lastKey = key;
    if (!meP.answeredCurrent && !room.revealing) selected = null;
    const q = room.question || { q: '', o: [] };
    const reveal = room.reveal;
    const myChoice = reveal ? (reveal.choices.find(c => c.pubId === meP.pubId) || {}).choice : selected;
    const oppChoice = reveal && opp ? (reveal.choices.find(c => c.pubId === opp.pubId) || {}).choice : null;
    main.innerHTML = head('تحدي مباشر — ' + esc(room.subjectName || ''),
      'سؤال ' + fmt(room.qIndex + 1) + ' من ' + fmt(room.settings.count)) +
      '<div class="panel ch-score">' +
      '<span>' + avatarHTML(meP.photo, meP.name, 'avatar-sm') + ' <b>' + esc(meP.name) + '</b> ' + fmt(meP.score || 0) + '</span>' +
      '<b class="ch-vs">VS</b>' +
      '<span>' + fmt(opp ? opp.score || 0 : 0) + ' <b>' + esc(opp ? opp.name : '') + '</b> ' +
        avatarHTML(opp && opp.photo, opp && opp.name, 'avatar-sm') + '</span></div>' +
      '<div class="panel"><div class="qhead"><span>السؤال ' + fmt(room.qIndex + 1) + '</span>' +
      '<span class="timer" id="chQTimer"></span></div>' +
      '<div class="qtext">' + esc(q.q) + '</div>' +
      (q.o || []).map((o, oi) => {
        let cls = 'opt', tag = '';
        if (reveal) {
          if (oi === reveal.correctIndex) { cls += ' right'; tag = '<span class="opt-tag good">الإجابة الصحيحة ✓</span>'; }
          if (oi === myChoice && oi !== reveal.correctIndex) { cls += ' wrong'; tag += '<span class="opt-tag bad">إجابتك ✗ غلط</span>'; }
          if (oi === myChoice && oi === reveal.correctIndex) tag = '<span class="opt-tag good">إجابتك ✓ صح</span>';
          if (opp && oi === oppChoice) tag += '<span class="opt-tag opp">إجابة ' + esc(opp.name) + '</span>';
        } else if (oi === selected) cls += ' sel';
        return '<button type="button" class="' + cls + '" data-choice="' + oi + '"' +
          (reveal || meP.answeredCurrent ? ' disabled' : '') + '>' + optLetter(oi) + ') ' + esc(o) + tag + '</button>';
      }).join('') +
      '<p class="muted center" id="chPlayMsg">' +
        (reveal ? (myChoice === reveal.correctIndex ? 'صح ✓' : myChoice === null || myChoice === undefined ? 'انتهى الوقت — بدون إجابة' : 'غلط ✗') +
            ' — السؤال اللي جاي بعد ثواني…'
          : meP.answeredCurrent ? 'اتسجلت إجابتك ✓ — مستنيين ' + esc(opp ? opp.name : 'المنافس') + '…'
          : 'دوس على إجابتك — أول إجابة هي اللي بتتحسب') + '</p>' +
      (reveal && reveal.explanation ? explHTML(reveal.explanation) : '') +
      '<div id="chErr"></div>' +
      '<button class="btn ghost small" id="chForfeit">انسحاب</button></div></div>';
    main.querySelectorAll('[data-choice]').forEach(b => b.onclick = async () => {
      if (selected !== null) return;
      selected = +b.dataset.choice;
      /* instant visual lock, server confirms */
      main.querySelectorAll('[data-choice]').forEach(x => {
        x.disabled = true; x.classList.toggle('sel', +x.dataset.choice === selected);
      });
      const msg = $('#chPlayMsg'); if (msg) msg.textContent = 'اتسجلت إجابتك ✓ — مستنيين الطرف التاني…';
      try {
        room = (await post('/api/challenge/' + code + '/answer',
          { qIndex: room.qIndex, choice: selected })).room;
        offset = room.serverNow - Date.now(); lastKey = ''; draw();
      } catch (e) { const el = $('#chErr'); if (el) el.innerHTML = errBox(e); }
    });
    $('#chForfeit').onclick = async () => {
      if (!confirm('تنسحب؟ الطرف التاني هيكسب المباراة.')) return;
      try { room = (await post('/api/challenge/' + code + '/cancel', {})).room; } catch {}
      if (room) chResult(code, room); else viewChallengeTab('history');
    };
  };
  const poll = async () => {
    try {
      room = (await api('/api/challenge/' + code + '/state')).room;
      offset = room.serverNow - Date.now();
      draw();
    } catch {}
  };
  await poll();
  chPoll = setInterval(() => {
    if (current !== 'duel' || seq !== chSeq) return stopChallengePoll();
    poll();
  }, 1200);
  chTimer = setInterval(() => {
    const el = $('#chQTimer'); if (!el || !room) return;
    if (room.revealing) { el.textContent = 'كشف الإجابة'; return; }
    if (room.questionDeadline) {
      const left = Math.max(0, Math.ceil((room.questionDeadline - (Date.now() + offset)) / 1000));
      el.textContent = 'باقي ' + fmt(left) + ' ثانية';
    }
  }, 250);
}
function chResult(code, room) {
  stopChallengePoll();
  const meP = room.players.find(p => p.isMe) || room.players[0];
  const opp = room.players.find(p => !p.isMe) || room.players[1];
  const result = room.result || {};
  const iWon = result.winnerPubId && meP && result.winnerPubId === meP.pubId;
  const title = result.draw ? 'تعادل! لعبتوا حلو انتوا الاتنين'
    : iWon ? 'كسبت التحدي 🏆' : 'خسرت التحدي — الجاية بتاعتك';
  const myAnswers = ((room.answers || []).find(a => a.pubId === (meP && meP.pubId)) || {}).answers || [];
  const oppAnswers = ((room.answers || []).find(a => a.pubId === (opp && opp.pubId)) || {}).answers || [];
  main.innerHTML = head('نتيجة التحدي', chSettingsSummary(room)) + chVsHead(room) +
    '<div class="panel center"><div class="big-score">' + fmt(meP ? meP.score || 0 : 0) +
    ' — ' + fmt(opp ? opp.score || 0 : 0) + '</div>' +
    '<p style="font-size:18px;font-weight:800">' + title + '</p>' +
    (room.finishReason === 'forfeit' ? '<p class="muted">المباراة خلصت بانسحاب أو انقطاع أحد الطرفين.</p>' : '') +
    '<p class="muted">من غير نقط — الفوز بيتسجل في تاريخ تحدياتك بس.</p></div>' +
    ((room.reviewQuestions || []).length
      ? '<h3 style="margin:14px 0 10px">مراجعة الأسئلة</h3>' +
        room.reviewQuestions.map((q, qi) => reviewCard(q, myAnswers[qi],
          { label: 'سؤال ' + (qi + 1),
            opponent: opp ? { name: opp.name, answer: oppAnswers[qi] } : null })).join('')
      : '') +
    '<button class="btn" id="chRematch">العب تاني ضد ' + esc(opp ? opp.name : 'نفس المنافس') + '</button>' +
    '<button class="btn cyan" id="chNew">تحدي جديد</button>' +
    '<button class="btn ghost" id="chHist">تاريخ تحدياتي</button></div>';
  $('#chRematch').onclick = async (e) => {
    e.target.disabled = true;
    try { const d = await post('/api/challenge/rematch', { code }); chRoom(d.code, d.room); }
    catch (err) { e.target.disabled = false; alert(err.message); }
  };
  $('#chNew').onclick = () => viewChallengeTab('create');
  $('#chHist').onclick = () => viewChallengeTab('history');
}
async function chLive() {
  const seq = chSeq;
  const draw = async () => {
    const d = await api('/api/challenge/live');
    if (seq !== chSeq || current !== 'duel') return stopChallengePoll();
    const liveCard = (room) => {
      const [a, b] = room.players;
      return '<div class="panel live-card"><div class="live-players">' +
        '<span>' + avatarHTML(a.photo, a.name, 'avatar-md') + '<b>' + esc(a.name) + '</b></span>' +
        '<b class="live-score">' + fmt(a.score || 0) + ' — ' + fmt(b ? b.score || 0 : 0) + '</b>' +
        '<span>' + avatarHTML(b && b.photo, b && b.name, 'avatar-md') + '<b>' + esc(b ? b.name : '') + '</b></span></div>' +
        '<p class="muted center">' + chSettingsSummary(room) +
        (room.qIndex !== null && room.qIndex !== undefined
          ? ' • سؤال ' + fmt(room.qIndex + 1) + ' من ' + fmt(room.settings.count) : '') + '</p>' +
        '<button class="btn cyan small" data-spectate="' + esc(room.code) + '">شاهد مباشرة</button></div>';
    };
    const openCard = (room) => {
      const host = room.players[0];
      return '<div class="panel live-card">' + chPlayerRow(
        { name: host.name, photo: host.photo, status: 'waiting' },
        '<button class="btn small ch-challenge-btn" data-join="' + esc(room.code) + '">العب</button>') +
        '<p class="muted">' + chSettingsSummary(room) + ' • الدعوة تنتهي خلال ' +
        fmt(Math.ceil(room.expiresInSec / 60)) + ' دقيقة</p></div>';
    };
    main.innerHTML = head('مباريات مباشرة', 'شاهد المباريات الشغالة، أو ادخل تحدي مفتوح، أو اتحدى طالب متصل.') +
      chTabs('live') +
      '<h3 class="chapter-head">مباشر الآن (' + fmt(d.live.length) + ')</h3>' +
      (d.live.length ? d.live.map(liveCard).join('')
        : '<div class="panel center"><p class="muted">مفيش مباريات عامة شغالة دلوقتي.</p></div>') +
      '<h3 class="chapter-head">تحديات مفتوحة (' + fmt(d.open.length) + ')</h3>' +
      (d.open.length ? d.open.map(openCard).join('')
        : '<div class="panel center"><p class="muted">مفيش تحديات مفتوحة — اعمل واحد من «تحدي جديد».</p></div>') +
      '<h3 class="chapter-head">متصلون الآن (' + fmt(d.onlineCount) + ')</h3>' +
      '<div class="panel">' + (d.online.length ? d.online.map(p => chPlayerRow(p,
        '<button class="btn small ch-challenge-btn" data-challenge="' + esc(p.pubId) +
        '" data-name="' + esc(p.name) + '"' + (p.status === 'playing' ? ' disabled' : '') + '>تحدى</button>')).join('')
        : '<p class="muted">مفيش طلاب تانيين متصلين دلوقتي.</p>') + '</div></div>';
    wireChTabs();
    main.querySelectorAll('[data-spectate]').forEach(b => b.onclick = () => chSpectate(b.dataset.spectate));
    main.querySelectorAll('[data-join]').forEach(b => b.onclick = async () => {
      b.disabled = true;
      try { const r = await post('/api/challenge/' + b.dataset.join + '/join', {}); chRoom(b.dataset.join, r.room); }
      catch (e) { b.disabled = false; alert(e.message); }
    });
    main.querySelectorAll('[data-challenge]').forEach(b => b.onclick = () =>
      chCreateForm({ pubId: b.dataset.challenge, name: b.dataset.name }));
  };
  try { await draw(); } catch (e) { main.innerHTML = head('مباريات مباشرة') + errBox(e) + '</div>'; return; }
  chPoll = setInterval(() => { if (current !== 'duel' || seq !== chSeq) return stopChallengePoll(); draw().catch(() => {}); }, 5000);
}
async function chSpectate(code) {
  stopChallengePoll();
  const seq = ++chSeq;
  let lastKey = '';
  const draw = async () => {
    const room = (await api('/api/challenge/' + code + '/spectate')).room;
    if (seq !== chSeq || current !== 'duel') return stopChallengePoll();
    const key = JSON.stringify([room.status, room.qIndex, room.revealing,
      room.players.map(p => [p.score, p.answeredCurrent]), (room.revealedQuestions || []).length]);
    if (key === lastKey) return;
    lastKey = key;
    const [a, b] = room.players;
    main.innerHTML = head('مشاهدة مباشرة', chSettingsSummary(room)) + chVsHead(room) +
      '<div class="panel center"><div class="big-score">' + fmt(a.score || 0) + ' — ' +
      fmt(b ? b.score || 0 : 0) + '</div>' +
      '<p class="muted">' + (room.status === 'finished' ? 'المباراة خلصت.'
        : room.status === 'playing'
          ? 'سؤال ' + fmt((room.qIndex || 0) + 1) + ' من ' + fmt(room.settings.count) +
            ' • ' + esc(a.name) + (a.answeredCurrent ? ' جاوب ✓' : ' لسه بيجاوب') +
            ' • ' + esc(b ? b.name : '') + (b && b.answeredCurrent ? ' جاوب ✓' : ' لسه بيجاوب')
          : 'المباراة لسه مبدأتش.') + '</p>' +
      '<p class="muted">السؤال الحالي بيظهر هنا بعد ما الطرفين يجاوبوا — عشان المشاهدة متبقاش باب غش.</p></div>' +
      ((room.revealedQuestions || []).length
        ? '<h3 style="margin:14px 0 10px">الأسئلة اللي خلصت</h3>' +
          room.revealedQuestions.map(q => {
            const ca = (q.choices.find(c => c.pubId === a.pubId) || {}).choice;
            const cb = b ? (q.choices.find(c => c.pubId === b.pubId) || {}).choice : null;
            return reviewCard(q, ca, { label: 'سؤال ' + (q.qIndex + 1),
              opponent: b ? { name: b.name, answer: cb } : null });
          }).join('')
        : '') +
      '<button class="btn ghost" id="chBack">رجوع للمباريات المباشرة</button></div>';
    $('#chBack').onclick = () => viewChallengeTab('live');
  };
  try { await draw(); } catch (e) {
    main.innerHTML = head('مشاهدة مباشرة') + errBox(e) +
      '<button class="btn" id="chBack">رجوع</button></div>';
    $('#chBack').onclick = () => viewChallengeTab('live');
    return;
  }
  chPoll = setInterval(() => { if (current !== 'duel' || seq !== chSeq) return stopChallengePoll(); draw().catch(() => {}); }, 2500);
}
async function chHistory() {
  const seq = chSeq;
  let d;
  try { d = await api('/api/challenge/history'); }
  catch (e) { main.innerHTML = head('تاريخ تحدياتي') + errBox(e) + '</div>'; return; }
  if (seq !== chSeq || current !== 'duel') return;
  const labels = { win: 'فوز 🏆', loss: 'خسارة', draw: 'تعادل', cancelled: 'ملغي',
    expired: 'انتهت الدعوة', declined: 'اترفضت الدعوة' };
  main.innerHTML = head('تاريخ تحدياتي', 'آخر تحدياتك — فوز وخسارة وإلغاء، من غير نقط.') +
    chTabs('history') +
    '<div class="panel stat-grid">' +
    '<div class="statcell"><b>' + fmt(d.stats.wins) + '</b><span>فوز</span></div>' +
    '<div class="statcell"><b>' + fmt(d.stats.losses) + '</b><span>خسارة</span></div>' +
    '<div class="statcell"><b>' + fmt(d.stats.draws) + '</b><span>تعادل</span></div></div>' +
    (d.history.length ? d.history.map(h =>
      '<div class="panel history-row">' +
      (h.opponent ? avatarHTML(h.opponent.photo, h.opponent.name, 'avatar-md') : avatarHTML('', '?', 'avatar-md')) +
      '<span class="player-info"><b>' + esc(h.opponent ? h.opponent.name : 'بدون منافس') + '</b>' +
      '<span class="muted">' + esc(h.subjectName) + ' • ' + fmt(h.settings.count) + ' أسئلة • ' +
      fmtDate(h.at) + (h.myScore !== null && h.opponent
        ? ' • النتيجة ' + fmt(h.myScore) + ' — ' + fmt(h.opponent.score) : '') + '</span></span>' +
      '<span class="outcome outcome-' + esc(h.outcome) + '">' + (labels[h.outcome] || esc(h.outcome)) + '</span>' +
      (h.opponent ? '<button class="btn cyan small" data-rematch="' + esc(h.code) + '">العب تاني</button>' : '') +
      '</div>').join('')
      : '<div class="panel center"><p class="muted">لسه ملعبتش أي تحدي. ابدأ من «متصلون الآن».</p></div>') +
    '</div>';
  wireChTabs();
  main.querySelectorAll('[data-rematch]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { const r = await post('/api/challenge/rematch', { code: b.dataset.rematch }); chRoom(r.code, r.room); }
    catch (e) { b.disabled = false; alert(e.message); }
  });
}
/* pending invite banner (any screen, via 30s heartbeat) */
window.__onPendingInvite = function (invite) {
  let banner = document.getElementById('inviteBanner');
  if (!invite) { if (banner) banner.remove(); return; }
  if (banner && banner.dataset.code === invite.code) return;
  if (banner) banner.remove();
  banner = document.createElement('div');
  banner.id = 'inviteBanner';
  banner.className = 'invite-banner';
  banner.dataset.code = invite.code;
  banner.innerHTML = avatarHTML(invite.host.photo, invite.host.name, 'avatar-sm') +
    '<span><b>' + esc(invite.host.name) + '</b> بيتحداك في ' + esc(invite.subjectName) +
    (invite.lessonName ? ' — ' + esc(invite.lessonName) : '') + ' (' + fmt(invite.settings.count) +
    ' أسئلة)</span>' +
    '<button class="btn small" id="inviteAccept">قبول</button>' +
    '<button class="btn ghost small" id="inviteDecline">رفض</button>';
  document.body.appendChild(banner);
  banner.querySelector('#inviteAccept').onclick = async () => {
    banner.remove();
    try {
      await ensureChallengeSession();
      const d = await post('/api/challenge/' + invite.code + '/join', {});
      go('duel'); chRoom(invite.code, d.room);
    } catch (e) { alert(e.message); }
  };
  banner.querySelector('#inviteDecline').onclick = async () => {
    banner.remove();
    try { await post('/api/challenge/' + invite.code + '/decline', {}); } catch {}
  };
};
VIEWS.duel = viewChallenge;

/* ---- premium profile (name+photo public; username/ID never shown) ---- */
async function viewProfile3() {
  stopChallengePoll();
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const localPct = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
  loading('بنحمّل ملفك…');
  let prof = Object.assign({ name: me.name, bio: '', branch: '', track: '', photo: me.photo || '' },
    profileCache || {});
  delete prof.username;
  try {
    await window.__sessionTick(true);
    const d = await api('/api/profile?id=' + encodeURIComponent(myId()));
    if (d && typeof d === 'object')
      Object.keys(d).forEach(k => { if (d[k] !== '' && d[k] !== null && d[k] !== undefined) prof[k] = d[k]; });
  } catch {}
  if (!prof.name) prof.name = me.name;
  let photo = safePhoto(prof.photo);
  let uploadedPhoto = prof.hasUploadedPhoto ? photo : '';
  const points = prof.points !== undefined && prof.points !== null ? prof.points : s.points;
  const exams = prof.exams !== undefined && prof.exams !== null ? prof.exams : s.exams;
  const avg = prof.avgScore !== undefined && prof.avgScore !== null ? avgText(prof.avgScore) : fmt(localPct) + '٪';
  const cs = prof.challengeStats || { wins: 0, losses: 0, draws: 0 };
  main.innerHTML = head('ملفي وإحصائياتي') +
    '<div class="panel profile-hero"><div id="pAvatarSlot">' + avatarHTML(photo, prof.name, 'avatar-lg') + '</div>' +
    '<div class="profile-head-info"><b>' + esc(prof.name) + '</b>' +
    (prof.title ? '<span class="profile-title">' + esc(prof.title) + '</span>' : '') +
    '<span class="online-line"><i class="online-dot"></i>متصل الآن</span>' +
    '<span class="profile-badges">' +
    (prof.branch ? '<span class="badge-large">' + esc(prof.branch) + '</span>' : '') +
    (prof.track ? '<span class="badge-large">' + esc(prof.track) + '</span>' : '') + '</span>' +
    (prof.bio ? '<span class="muted">' + esc(prof.bio) + '</span>' : '') +
    '<label class="btn cyan small profile-upload" for="pPhoto">رفع صورة شخصية</label>' +
    '<input type="file" id="pPhoto" accept="image/*" class="visually-hidden">' +
    (uploadedPhoto ? '<button class="chip" id="pPhotoRemove" type="button">حذف الصورة المرفوعة</button>' : '') +
    '</div></div>' +
    '<div class="panel stat-grid">' +
    '<div class="statcell"><b>' + fmt(points) + '</b><span>نقطي</span></div>' +
    '<div class="statcell"><b>' + fmt(exams) + '</b><span>اختبارات</span></div>' +
    '<div class="statcell"><b>' + avg + '</b><span>متوسط الدرجات</span></div>' +
    '<div class="statcell"><b>' + fmt(prof.streak || store.get('streak', 0)) + '</b><span>ستريك</span></div>' +
    '<div class="statcell"><b>' + fmt(cs.wins) + ' / ' + fmt(cs.losses) + '</b><span>فوز / خسارة تحديات</span></div>' +
    '<div class="statcell"><b>' + fmt(s.answered) + '</b><span>أسئلة مجابة</span></div></div>' +
    '<div class="panel"><label class="f">اسم العرض</label>' +
    '<input class="in" id="pName" maxlength="60" value="' + esc(prof.name) + '">' +
    '<label class="f">نبذة عنك (حتى 160 حرف)</label>' +
    '<textarea class="in" id="pBio" maxlength="160" rows="2" placeholder="مثال: طالب علمي علوم، هدفي طب">' + esc(prof.bio || '') + '</textarea>' +
    '<label class="f">النظام</label><select class="in" id="pBranch">' +
    '<option value=""' + (!prof.branch ? ' selected' : '') + '>اختر…</option>' +
    '<option value="عام"' + (prof.branch === 'عام' ? ' selected' : '') + '>عام</option>' +
    '<option value="أزهر"' + (prof.branch === 'أزهر' ? ' selected' : '') + '>أزهر</option></select>' +
    '<label class="f">الشعبة / المسار</label>' +
    '<input class="in" id="pTrack" maxlength="60" placeholder="مثال: علمي علوم / علمي رياضة / أدبي" value="' + esc(prof.track || '') + '">' +
    '<div id="pMsg" style="margin-top:10px"></div>' +
    '<button class="btn" id="pSave">حفظ الملف</button>' +
    '<p class="muted" style="margin-top:10px">اللي بيظهر للطلاب في التحديات ولوحة الشرف: اسمك وصورتك بس. ' +
    'اليوزرنيم والـ ID مش بيظهروا لحد — لوحة المطور بس هي اللي تشوفهم.</p>' +
    '<button class="btn cyan" data-go="duel">روح للتحديات المباشرة</button>' +
    '</div></div>';
  const msg = (html) => { const el = $('#pMsg'); if (el) el.innerHTML = html; };
  const drawAvatar = () => { const slot = $('#pAvatarSlot');
    if (slot) slot.innerHTML = avatarHTML(photo, $('#pName').value || prof.name, 'avatar-lg'); };
  $('#pPhoto').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    msg('<p class="muted"><span class="spin"></span> بنجهّز الصورة…</p>');
    try {
      photo = await compressPhoto(file); uploadedPhoto = photo; drawAvatar();
      msg('<div class="okbox">الصورة جاهزة — دوس «حفظ الملف» عشان تتثبت.</div>');
    } catch (err) { msg(errBox(err)); }
    e.target.value = '';
  });
  const rm = $('#pPhotoRemove');
  if (rm) rm.onclick = () => { photo = safePhoto(me.photo); uploadedPhoto = ''; drawAvatar();
    msg('<p class="muted">اتشالت الصورة المرفوعة من المعاينة — دوس حفظ للتثبيت، وهترجع صورة تيليجرام أو حرف اسمك.</p>'); };
  $('#pSave').onclick = async () => {
    const name = $('#pName').value.trim() || me.name;
    const payload = { tg_id: me.id, anon_id: me.anon || '', name,
      username: me.username || '', bio: $('#pBio').value.trim().slice(0, 160),
      branch: $('#pBranch').value, track: $('#pTrack').value.trim(),
      photo: uploadedPhoto || '', initData: (tg && tg.initData) || '' };
    profileCache = { name, bio: payload.bio, branch: payload.branch,
      track: payload.track, photo: uploadedPhoto || photo };
    store.set('profile', profileCache);
    me.name = name; store.set('name', name);
    const btn = $('#pSave'); btn.disabled = true;
    try {
      await post('/api/profile', payload);
      msg('<div class="okbox">اتحفظ ملفك على المنصة بنجاح.</div>');
      logActivity('profile:update', null, { detail: uploadedPhoto ? 'with-photo' : 'no-photo' });
    } catch (err) {
      msg(errBox('اتحفظ على جهازك بس، والسيرفر رفض الحفظ دلوقتي: ' + err.message));
    } finally { btn.disabled = false; }
  };
}
VIEWS.profile = viewProfile3;

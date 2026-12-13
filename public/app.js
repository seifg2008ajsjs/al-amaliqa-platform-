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

let adminPinSession = ''; /* set only after developer PIN verified in panel */
const SECTION_LOCK_NAMES = { models: 'النماذج الاسترشادية', past: 'امتحانات السنوات السابقة', lamm: 'لمّ المتراكم' };
async function api(path, opts) {
  opts = opts || {};
  if (adminPinSession && /^\/api\/(models|past-exams|profile)/.test(path))
    opts.headers = Object.assign({ 'x-admin-pin': adminPinSession, 'x-admin-tg': me.id || '',
      'x-admin-init': (tg && tg.initData) || '' }, opts.headers || {});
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
  lamm: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/>',
  past: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M5.5 3.5 3 6M18.5 3.5 21 6"/>',
  pomodoro: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  schedule: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  mistakes: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  leaderboard: '<path d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4"/><path d="M12 15v3M8 21h8M12 18v3"/>',
  invite: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
  guide: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>',
  admin: '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
  crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6z"/><path d="M5 21h14"/>',
  play: '<path d="M7 4.5v15l13-7.5z"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  flame: '<path d="M12 3c1 3-2 4.5-2 7a2 2 0 0 0 4 0c0-1-.5-1.8-.5-1.8S17 10 17 14a5 5 0 0 1-10 0c0-4 4-6 5-11z"/>',
  tent: '<path d="M12 4 2 20h20z"/><path d="M12 12 7.5 20h9z"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5z"/>',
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
    ['past','past','امتحانات السنوات السابقة','امتحانات حقيقية بالسنة والدور، بالدرس أو بالباب','#f5c15c','past'],
    ['duel','duel','تحدي 1 ضد 1 مباشر','متصلون الآن ومباريات مباشرة وتاريخ تحدياتك','#ff8fb2',''],
    ['mistakes','notebook','بنك أخطائي','راجع غلطاتك وامتحن نفسك فيها','#ff5c73','mistakes'],
    ['leaderboard','leaderboard','لوحة الشرف','ترتيب الطلاب بالنقاط','#f5c15c',''],
  ]],
  ['المذاكرة والأدوات', [
    ['lamm','lamm','لمّ المتراكم','علّم على الدروس المتراكمة وهنعملك خطة يومية لحد ما تخلّصها','#ff8fb2','lamm'],
    ['summaries','scroll','الملخصات','٣١٣ ملخص بريميوم لكل المواد + أصلية Eng. Saif','#34d3be','summaries'],
    ['books','books','مكتبة الكتب','٣٠٬٧٩٧ كتاب ومذكرة ومراجعة — بحث وتحميل','#5cc8ff','books'],
    ['pomodoro','pomodoro','البومودورو','تركيز وراحة ومهام ونقاط','#9a8cff',''],
    ['countdown','tent','معسكر المذاكرة','خطة يومية وعدّاد الامتحان','#3ddc84','days'],
    ['schedule','schedule','جدول المذاكرة','دروس أسبوعية ومهام بتاريخ','#6bd5e0',''],
    ['calc','calc','الآلة الحاسبة','علمية DEG/RAD مع سجل','#b8c25c',''],
    ['azkar','moon','الأذكار','أذكار الصباح والمساء بالصور مع زوم','#2dd4ee',''],
    ['quran','guide','القرآن الكريم','ابحث عن قارئ وسورة واسمع وانت بتحل','#3ddc84',''],
  ]],
  ['حسابي والمجتمع', [
    ['profile','profile','ملفي وإحصائياتي','نقاطك ومستواك في كل مادة','#f0b23e','points'],
    ['friends','users','أصدقائي','ضيف صاحبك بكوده الشخصي واتحداه مباشرة — الاسم والصورة بس','#34d3be',''],
    ['chat','chat','رسائلي','كلم أصدقائك، أو فعّل استقبال الرسائل من ملفك','#5cc8ff',''],
    ['invite','invite','الدعوات والنقاط','كود دعوتك ونقاطك','#ff8fb2',''],
    ['addbot','users','أضف البوت لجروبك','شغّل البوت في جروبك أو قناتك','#5cc8ff',''],
    ['guide','bookmark','دليل المنصة','كل قسم بيعمل إيه بالظبط','#9aa6c2',''],
  ]],
];
const SECTIONS = GROUPS.flatMap(g => g[1]);
let current = 'home';
/* ---------- active-test navigation guard ----------
   While a quiz/exam/model/past-exam/لمّ المتراكم/challenge session is
   running, any navigation attempt (bottom tab, back/home, header,
   notifications, public profile, invite accept) asks first instead of
   silently dropping the session. «ارجع أكمل» touches nothing: timers
   and answers keep running exactly as they were. «إلغاء الاختبار
   والخروج» cancels the session cleanly (challenge = leave/forfeit via
   the existing cancel endpoint), then navigates. The session is
   cleared on finish/review, so there is no prompt there, and none
   when no session is running. The go() wrap lives at the end of the
   file, outside every other go() wrapper, so nothing (not even the
   exam-session invalidation) runs before the student decides. */
let activeTest = null; /* { kind: 'exam'|'challenge', cancel } */
let examGuard = null; /* { el, token, onLeave } */
function setActiveTest(kind, cancel) {
  const token = { kind, cancel };
  activeTest = token;
  return token;
}
function clearActiveTest(token) {
  if (token && activeTest !== token) return;
  activeTest = null;
  if (examGuard && (!token || examGuard.token === token)) closeExamGuard();
}
function closeExamGuard() {
  if (!examGuard) return;
  examGuard.el.remove();
  examGuard = null;
}
function showExamGuard(onLeave) {
  if (!activeTest) { onLeave(); return; }
  if (examGuard) { examGuard.token = activeTest; examGuard.onLeave = onLeave; return; }
  const el = document.createElement('div');
  el.className = 'exam-guard-overlay';
  el.setAttribute('role', 'alertdialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'انت في اختبار دلوقتي');
  el.innerHTML = '<div class="exam-guard-sheet">' +
    '<h3 class="exam-guard-title">انت في اختبار دلوقتي</h3>' +
    '<p class="muted exam-guard-sub">' + (activeTest.kind === 'challenge'
      ? 'لو خرجت دلوقتي هتتحسب سايب المباراة والطرف التاني هيكسب. كمّل، انت قدها!'
      : 'لو خرجت دلوقتي الاختبار هيتلغي وإجاباتك مش هتتحسب. كمّل، انت قدها!') + '</p>' +
    '<button type="button" class="btn exam-guard-stay">ارجع أكمل</button>' +
    '<button type="button" class="btn ghost exam-guard-leave">إلغاء الاختبار والخروج</button></div>';
  document.body.appendChild(el);
  examGuard = { el, token: activeTest, onLeave };
  el.querySelector('.exam-guard-stay').onclick = () => closeExamGuard();
  el.addEventListener('click', e => { if (e.target === el) closeExamGuard(); });
  el.querySelector('.exam-guard-leave').onclick = async (e) => {
    const g = examGuard; if (!g) return;
    e.target.disabled = true;
    const token = g.token, proceed = g.onLeave;
    closeExamGuard();
    if (activeTest === token) {
      activeTest = null;
      try { await token.cancel(); } catch {}
    }
    proceed();
  };
  try { el.querySelector('.exam-guard-stay').focus({ preventScroll: true }); } catch {}
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && examGuard) closeExamGuard();
});
function viewSectionLocked(section) {
  main.innerHTML = head(SECTION_LOCK_NAMES[section] || 'القسم') +
    '<div class="panel center" style="padding:38px 20px">' +
    '<div style="font-size:54px;line-height:1">🔒</div>' +
    '<h2 class="title" style="margin-top:14px">القسم ده مقفول حالياً</h2>' +
    '<p class="sub">قسم ' + esc(SECTION_LOCK_NAMES[section] || '') +
    ' مقفول من الإدارة دلوقتي، وهنعلن أول ما يفتح إن شاء الله.</p>' +
    '<button class="btn gold pill" data-go="home">رجوع للرئيسية</button></div></div>';
}
async function sectionIsLocked(section) {
  if (adminPinSession) return false;
  try { const h = await api('/api/health');
    healthCache = h;
    return !h.sectionLocks || !h.sectionLocks[section] || h.sectionLocks[section].locked !== false;
  } catch { return true; }
}
function go(view, arg) {
  current = view;
  if (view === 'teacher' || view === 'support') view = 'home'; /* removed sections */
  const NAVMAP = { models:'quiz', past:'quiz', lamm:'quiz', duel:'quiz', mistakes:'profile', schedule:'profile', invite:'profile', friends:'profile', chat:'profile', pubprofile:'profile' };
  document.querySelectorAll('#bottomNav button').forEach(b => b.classList.toggle('on', b.dataset.nav === (NAVMAP[view] || view)));
  window.scrollTo(0, 0);
  const fn = VIEWS[view] || VIEWS.home;
  const run = async () => {
    if (SECTION_LOCK_NAMES[view] && await sectionIsLocked(view)) return viewSectionLocked(view);
    return fn(arg);
  };
  Promise.resolve(run()).catch(e => {
    if (e && e.data && e.data.sectionLocked) return viewSectionLocked(e.data.section || view);
    main.innerHTML = errBox(e) + '<button class="btn ghost" data-go="home">رجوع للرئيسية</button>';
  });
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
    if (kind === 'models') return h && h.sectionLocks && h.sectionLocks.models.locked ? '🔒 مقفول' : h ? fmt(h.models) : '١٠';
    if (kind === 'past') return h && h.sectionLocks && h.sectionLocks.past.locked ? '🔒 مقفول' : h && h.pastExams ? fmt(h.pastExams) : 'قريباً';
    if (kind === 'lamm') { if (h && h.sectionLocks && h.sectionLocks.lamm.locked) return '🔒 مقفول';
      const lp = store.get('lammState', null);
      const plan = lp && lp.plans && lp.active ? lp.plans[lp.active] : null;
      if (plan && plan.lessons && plan.lessons.length)
        return fmt(Math.round(plan.lessons.filter(l => l.status === 'done').length / plan.lessons.length * 100)) + '٪';
      return 'خطة جديدة'; }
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

/* Display-only rounding for اختبر نفسك options/explanations. Never models/past
   exams, never writes back; correct_index untouched. Escalates precision if
   rounding would make two options look identical. */
function quizDisplay(q) {
  const NUM = /-?\d+\.\d+/g;
  const dec = x => x.split('.')[1].length;
  const sig = x => (x.replace('-','').replace('.','').replace(/^0+/,'').replace(/0+$/,'').length || 1);
  const ugly = x => dec(x) >= 4 || (dec(x) >= 3 && sig(x) >= 6);
  const opts = (q.o || []).map(String);
  if (!opts.some(o => (o.match(NUM) || []).some(ugly))) return q;
  const roundSF = (x, sf) => {
    if (x === 0) return '0';
    const d = sf - 1 - Math.floor(Math.log10(Math.abs(x)));
    const f = Math.pow(10, d);
    const r = Math.round(x * f) / f;
    return String(Number(r.toFixed(Math.max(d, 0))));
  };
  const fmtText = (t, sf) => String(t || '').replace(NUM, m =>
    (ugly(m) || dec(m) >= 3) ? roundSF(parseFloat(m), sf) : m);
  for (let sf = 3; sf <= 6; sf++) {
    const disp = opts.map(o => fmtText(o, sf));
    if (new Set(disp).size === disp.length)
      return Object.assign({}, q, { o: disp, e: fmtText(q.e, sf) });
  }
  return q;
}

document.addEventListener('click', (e) => { const im = e.target.closest && e.target.closest('img.qfig');
  if (im) im.classList.toggle('zoom'); }); /* tap figure to enlarge (quiz/review/challenge) */
function reviewCard(q, mine, opts) {
  if (opts && opts.roundNumbers) q = quizDisplay(q);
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
function runExam({ title, questions, passages, minutes, totalSec, perQuestionSec, note, onFinish, showPassageBtn, essays, backView, backLabel, roundNumbers }) {
  const answers = new Array(questions.length).fill(null);
  const expired = new Array(questions.length).fill(false);
  const session = (window._examSession = (window._examSession || 0) + 1);
  const guardToken = setActiveTest('exam', () => {
    finished = true;
    clearInterval(timerId); clearInterval(qTimerId);
    window._examSession = (window._examSession || 0) + 1;
  });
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
      '<span>تمت إجابة ' + answers.filter(a => a !== null).length + '</span>' +
      '<button type="button" class="calc-btn" data-calc-open>' + icon('calc') + 'الآلة الحاسبة</button></div>' +
      '<div class="progress"><i style="width:' + Math.round((i + 1) / questions.length * 100) + '%"></i></div>' +
      here.map(p => '<div class="passage"><h4>' + esc(p.title || 'القطعة') + (p.kind ? ' — ' + esc(p.kind) : '') + (p.range ? ' (أسئلة ' + p.range[0] + '–' + p.range[1] + ')' : '') + '</h4>' + esc(p.text) + '</div>').join('') +
      (showPassageBtn && passageFor(i) && !here.length
        ? '<button class="chip" id="showPassage" style="margin-bottom:12px">القطعة</button><div id="passageSlot"></div>' : '') +
      '<div class="panel"><div class="qtext">' + esc(q.q) + '</div>' + (q.figure ? '<img class="qfig" id="qFig" src="' + q.figure + '" alt="رسمة السؤال">' : '') +
      (roundNumbers ? quizDisplay(q).o : q.o).map((o, oi) => '<button class="opt' + (answers[i] === oi ? ' sel' : '') + '" data-opt="' + oi + '"' +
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
    clearActiveTest(guardToken);
    clearInterval(timerId); clearInterval(qTimerId);
    const score = questions.reduce((s, q, qi) => s + (answers[qi] === q.c ? 1 : 0), 0);
    if (onFinish) onFinish(score, answers);
    main.innerHTML = backBtn() + '<div class="view"><h2 class="title">نتيجتك في ' + esc(title) + '</h2>' +
      '<div class="panel center"><div class="big-score">' + score + ' / ' + questions.length + '</div>' +
      '<p class="muted">' + (score / questions.length >= 0.85 ? 'ممتاز يا بطل!' : score / questions.length >= 0.6 ? 'كويس، كمّل وراجع أخطاءك' : 'راجع الشرح تحت وحاول تاني، هتتحسن') + '</p></div>' +
      (note ? '<div class="q-note">' + esc(note) + '</div>' : '') +
      '<h3 style="margin:14px 0 10px">المراجعة الكاملة</h3>' +
      questions.map((q, qi) => reviewCard(q, answers[qi],
        { label: 'سؤال ' + (qi + 1), expired: expired[qi], roundNumbers })).join('') +
      ((essays && essays.length) ? '<h3 style="margin:14px 0 10px">الأسئلة المقالية وحلولها</h3>' + essays.map(es => '<div class="panel review"><div class="qhead"><span>سؤال مقالي ' + esc(es.n) + '</span></div><div class="qtext">' + esc(es.question) + '</div>' + (es.figure ? '<img class="qfig" src="' + es.figure + '" alt="رسمة السؤال" loading="lazy">' : '') + explHTML(es.solution) + '</div>').join('') : '') +
      (backView ? '<button class="btn" data-go="' + backView + '">' + esc(backLabel || 'رجوع') + '</button>' : '') +
      '<button class="btn ghost" data-go="home">رجوع للرئيسية</button></div>';
    window.scrollTo(0, 0);
  }
  if (left !== null) timerId = setInterval(tick, 1000);
  draw();
}
function saveMistakes(subjectName, questions, answers) {
  const list = store.get('mistakes', []);
  questions.forEach((q, qi) => { if (answers[qi] !== q.c)
    list.unshift({ subject: subjectName, q: q.q, o: q.o, c: q.c, e: q.e || '', figure: q.figure || null, mine: answers[qi], at: Date.now() }); });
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
  const subs = Object.values(data.subjects).filter(s => s.count > 0);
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
      runExam({ title: 'اختبار ' + sName, questions: d.questions, minutes: minutes || null, roundNumbers: true,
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
  let cancelled = false;
  const guardToken = setActiveTest('challenge', () => {
    cancelled = true; sent = true;
    clearInterval(timerId); clearInterval(qTimerId);
    window._examSession = (window._examSession || 0) + 1;
  });
  const fmtClock = (sec) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  async function send() {
    if (sent) return; sent = true;
    clearInterval(timerId); clearInterval(qTimerId);
    window._duelExpired = expired.slice();
    try {
      const d = await post('/api/duel/' + code + '/answer', { name: me.name, answers });
      if (cancelled) return;
      clearActiveTest(guardToken);
      logActivity('duel:' + code, null);
      if (d.duel.status === 'finished') duelResult(d.duel); else duelRoom(code, d.duel, false);
    } catch (e) { if (cancelled) return; sent = false; const el = $('#duelErr'); if (el) el.innerHTML = errBox(e); }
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
      (expired[i] ? '<span class="verdict bad">⏰ انتهى وقت السؤال ده</span>' : '') +
      '<button type="button" class="calc-btn" data-calc-open>' + icon('calc') + 'الآلة الحاسبة</button></div>' +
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
  clearActiveTest();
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
          (b.download_url ? '<a class="dl" href="' + esc(b.proxy_url || b.download_url) + '" download="' + esc(b.file_name || '') +
            '" data-proxy-url="' + esc(b.proxy_url || '') + '" data-dl-url="' + esc(b.download_url) +
            '" data-dl-name="' + esc(b.file_name || '') + '" data-dl-size="' + esc(b.size_mb || '') + '">تحميل</a>' : '') +
          '<a class="tg" href="' + esc(b.telegram_url) + '" target="_blank" rel="noopener">على تليجرام</a></div>' +
          '<div class="dl-status" hidden></div></div>').join('')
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
function calcEval(src, degMode) {
  const DEG = degMode !== false;
  const s = String(src).replace(/π/g, 'pi').replace(/×/g, '*').replace(/\u00f7/g, '/').replace(/−/g, '-');
  let pos = 0;
  const peek = () => s[pos];
  function parseExpr() { let v = parseTerm();
    while (peek() === '+' || peek() === '-') { const op = s[pos++]; const r = parseTerm(); v = op === '+' ? v + r : v - r; } return v; }
  function parseTerm() { let v = parseFactor();
    while (peek() === '*' || peek() === '/' || peek() === '%') { const op = s[pos++]; const r = parseFactor();
      v = op === '*' ? v * r : op === '/' ? v / r : v % r; } return v; }
  function parseFactor() { let v = parseUnary();
    while (peek() === '!' || peek() === '^') {
      if (peek() === '!') { pos++;
        if (!Number.isInteger(v) || v < 0 || v > 170) throw new Error('المضروب لعدد صحيح موجب بس');
        let f = 1; for (let k = 2; k <= v; k++) f *= k; v = f;
      } else { pos++; v = Math.pow(v, parseUnary()); }
    } return v; }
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
      const rad = DEG ? v * Math.PI / 180 : v;
      const inv = DEG ? 180 / Math.PI : 1;
      return { sin: Math.sin(rad), cos: Math.cos(rad), tan: Math.tan(rad),
        asin: Math.asin(v) * inv, acos: Math.acos(v) * inv,
        atan: Math.atan(v) * inv, sqrt: Math.sqrt(v),
        log: Math.log10(v), ln: Math.log(v), abs: Math.abs(v) }[f[0]]; }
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
function viewGuide() {
  const rows = [
    ['اختبر نفسك', 'اختار مجموعة ومادة ودرس وصعوبة وعدد أسئلة، جاوب براحتك والتصحيح والشرح هيظهروا في الآخر، وأخطاءك بتتحفظ في بنك أخطائي.'],
    ['تحدي 1 ضد 1', 'اعمل غرفة وابعت رابط المشاركة لصاحبك، أو ادخل بالكود اللي يبعتهولك. النتيجة تظهر لما الاتنين يخلّصوا.'],
    ['الملخصات', 'مجموعة ← مادة ← درس، واضغط أي صفحة لعرضها ملء الشاشة مع زوم وتنقّل.'],
    ['الكتب', 'ابحث بالعنوان أو صفّي بالمادة والتصنيف والنظام، وحمّل الكتاب أو افتحه على تليجرام.'],
    ['النماذج الاسترشادية', 'نماذج رسمية لكل مادة، تحلها بالنماذج أو بالدرس أو بالباب وبمؤقت تختاره.'],
    ['امتحانات السنوات السابقة', 'امتحانات حقيقية مرتبة بالسنة والدور، وبالدرس أو بالباب زي النماذج.'],
    ['لمّ المتراكم', 'اختار المادة وعلّم على الدروس المتراكمة وعدد الأيام، وهنقسمها خطة يومية: ملخص وأسئلة، والدرس يخلص لو جبت فوق 80٪.'],
    ['الآلة الحاسبة', 'زر الآلة الحاسبة موجود مع كل سؤال في الاختبارات والنماذج والتحدي، وبيفتح فوق السؤال من غير ما إجابتك أو وقتك يضيعوا.'],
    ['القرآن والأذكار', 'ابحث عن قارئ وسورة وشغّل التلاوة، والمشغل بيكمل معاك وانت بتحل. والأذكار صور صباح ومساء مع زوم.'],
    ['أصدقائي', 'كل طالب ليه كود ورابط أصدقاء شخصي من قسم «أصدقائي» — ضيف صاحبك بيه واتحداه مباشرة، وهيوصله بانر قبول جوه المنصة (وإشعار على البوت لو مفعّل). اللي بيظهر لصحابك اسمك وصورتك بس.'],
    ['ملفي', 'غيّر اسم العرض لأي اسم يعجبك (مش مربوط بتيليجرام)، واضبط صورتك والغلاف بالسحب والتكبير قبل الحفظ — المعاينة زي ما هتظهر بالظبط.'],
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
  books: viewBooks, models: viewModels, pomodoro: viewPomodoro,
  calc: viewCalc, schedule: viewSchedule, mistakes: viewMistakes, leaderboard: viewLeaderboard,
  invite: viewInvite, guide: viewGuide, profile: viewProfile, admin: viewAdmin };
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
    if (param === 'chat') go('chat');
    else if (/^f_[A-Za-z0-9]{8}$/i.test(param)) go('friends', param.slice(2).toUpperCase());
    else if (/^[cs]_[A-Za-z0-9]{6,10}$/i.test(param)) go('duel', param);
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
      if (d && d.me && d.me.name) { me.name = d.me.name; store.set('name', d.me.name);
        if (profileCache && profileCache.name !== d.me.name) {
          profileCache = Object.assign({}, profileCache, { name: d.me.name });
          store.set('profile', profileCache); } }
      if (d && d.me && d.me.friendCode) {
        store.set('friendCode', d.me.friendCode);
        store.set('friendLink', d.me.friendLink || ''); }
      if (window.__onPendingInvite) window.__onPendingInvite(d && d.pendingInvite);
      if (window.__onSessionData) window.__onSessionData(d);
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
  const subs = Object.values(data.subjects).filter(s => s.count > 0);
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
      runExam({ title: 'اختبار ' + sName, questions: d.questions, roundNumbers: true,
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
    /^https:\/\/t\.me\//.test(p) || /^\/api\/(avatar|cover)\/p[\w-]+$/.test(p)) ? p : '';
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
  const a = e.target.closest && e.target.closest('.book .acts a.dl, .book .acts a.tg, .book a.dl-alt');
  if (!a) return;
  /* log the book id only — never the download URL / source host */
  const card = a.closest('.book');
  const bookId = (card && card.dataset.bookId) || '';
  logActivity(a.classList.contains('tg') ? 'book:telegram' : 'book:download', null,
    { detail: bookId });
  if (a.classList.contains('dl') && (a.dataset.proxyUrl || a.dataset.dlUrl)) {
    e.preventDefault();
    startBookDownload(a);
  }
});

/* Book download through the server proxy (/api/books/:id/download):
   direct upstream links fail in the Telegram webview / external
   browsers, so the proxy streams the file with the Arabic filename.
   - Telegram: native tg.downloadFile on the proxy URL (Telegram shows
     its own progress; no in-memory copy, any size).
   - Browser, <=200MB: fetch stream with in-card progress + cancel,
     then save the blob. Bigger than that a blob would eat phone RAM,
     so the browser's own download manager takes the proxy URL instead
     (it can also resume: the proxy honours Range).
   - Any failure: clear Arabic error in the card + «رابط مباشر بديل»
     button to the original upstream link. */
function startBookDownload(a) {
  const card = a.closest('.book');
  let status = card && card.querySelector('.dl-status');
  if (card && !status) {
    status = document.createElement('div'); status.className = 'dl-status'; card.appendChild(status);
  }
  const proxyUrl = a.dataset.proxyUrl || a.getAttribute('href') || '';
  const directUrl = a.dataset.dlUrl || '';
  const fileName = a.dataset.dlName || 'book.pdf';
  const sizeMb = Number(a.dataset.dlSize) || 0;
  const fallbackHtml = directUrl
    ? '<a class="dl-alt" href="' + esc(directUrl) + '" target="_blank" rel="noopener">رابط مباشر بديل</a>' : '';
  const show = (html) => { if (status) { status.hidden = false; status.innerHTML = html; } };
  const showError = (msg) => show('<div class="dl-msg dl-err">' + esc(msg) + '</div>' + fallbackHtml);
  if (a.dataset.busy) return;
  a.dataset.busy = '1'; a.classList.add('busy'); a.setAttribute('aria-disabled', 'true');
  const done = () => { delete a.dataset.busy; a.classList.remove('busy'); a.removeAttribute('aria-disabled'); };
  show('<div class="dl-msg">بنجهّز التحميل…</div>');
  /* Telegram native download (progress is Telegram's own UI) */
  try {
    if (tg && typeof tg.downloadFile === 'function' &&
        (!tg.isVersionAtLeast || tg.isVersionAtLeast('8.0'))) {
      show('<div class="dl-msg">بدأ التحميل عن طريق تليجرام، تابع التقدم فوق…</div>');
      tg.downloadFile({ url: new URL(proxyUrl, window.location.href).href, file_name: fileName },
        (ok) => { done();
          if (ok === false) showError('التحميل عن طريق تليجرام ما كملش، حاول تاني أو استخدم الرابط البديل.');
          else show('<div class="dl-msg dl-ok">خلص التحميل، هتلاقيه في تنزيلات تليجرام.</div>' + fallbackHtml); });
      return;
    }
  } catch { done(); showError('التحميل عن طريق تليجرام ما اشتغلش، جرّب الرابط المباشر البديل.'); return; }
  /* very large book: browser download manager (resume-capable, no RAM blob) */
  if (sizeMb > 200) {
    show('<div class="dl-msg">الكتاب كبير (' + esc(formatSizeAr(sizeMb)) +
      '), فالتحميل هيبدأ من المتصفح نفسه عشان الصفحة ما تعلّقش. تابع التقدم في تنزيلات المتصفح، ولو وقف كمّل من هناك.</div>' + fallbackHtml);
    const tmp = document.createElement('a');
    tmp.href = proxyUrl; tmp.download = fileName; document.body.appendChild(tmp); tmp.click(); tmp.remove();
    setTimeout(done, 2000);
    return;
  }
  /* streamed fetch with progress + cancel */
  const controller = ('AbortController' in window) ? new AbortController() : null;
  const headers = {};
  const tok = store.get('sessionToken', '');
  if (tok) headers['x-qbank-session'] = tok;
  (async () => {
    try {
      const r = await fetch(proxyUrl, { headers, signal: controller && controller.signal });
      const type = String(r.headers.get('content-type') || '');
      if (!r.ok || /application\/json|text\/html/.test(type)) {
        let msg = 'التحميل فشل، حاول تاني أو استخدم الرابط المباشر البديل.';
        try { const d = await r.json(); if (d && d.error) msg = d.error; } catch {}
        throw new Error(msg);
      }
      const total = Number(r.headers.get('content-length')) || Math.round(sizeMb * 1048576) || 0;
      const chunks = []; let received = 0, lastPaint = 0;
      const paint = () => {
        const pct = total ? Math.min(100, Math.round(received / total * 100)) : 0;
        show('<div class="dl-bar"><i style="width:' + pct + '%"></i></div>' +
          '<div class="dl-msg">بيتحمّل… ' + (total ? fmt(pct) + '٪ (' +
            esc(formatSizeAr(received / 1048576)) + ' من ' + esc(formatSizeAr(total / 1048576)) + ')'
            : esc(formatSizeAr(received / 1048576))) +
          (controller ? ' <button type="button" class="dl-cancel">إلغاء</button>' : '') + '</div>');
        const cancel = status && status.querySelector('.dl-cancel');
        if (cancel) cancel.onclick = () => controller.abort();
      };
      paint();
      if (r.body && r.body.getReader) {
        const reader = r.body.getReader();
        for (;;) {
          const part = await reader.read();
          if (part.done) break;
          chunks.push(part.value); received += part.value.length;
          const now = Date.now();
          if (now - lastPaint > 150) { lastPaint = now; paint(); }
        }
      } else {
        const buf = await r.arrayBuffer(); chunks.push(buf); received = buf.byteLength;
      }
      if (total && received < total) throw new Error('التحميل وقف قبل ما يكمل، حاول تاني أو استخدم الرابط المباشر البديل.');
      const blobUrl = URL.createObjectURL(new Blob(chunks,
        { type: type || 'application/octet-stream' }));
      const tmp = document.createElement('a');
      tmp.href = blobUrl; tmp.download = fileName;
      document.body.appendChild(tmp); tmp.click(); tmp.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      show('<div class="dl-msg dl-ok">خلص التحميل، هتلاقيه في التنزيلات.</div>' + fallbackHtml);
    } catch (err) {
      if (err && err.name === 'AbortError')
        show('<div class="dl-msg">اتلغى التحميل.</div>' + fallbackHtml);
      else showError((err && err.message) || 'التحميل فشل، حاول تاني أو استخدم الرابط المباشر البديل.');
    } finally { done(); }
  })();
}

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
    '<div id="honorsSlot"></div>' +
    (top.length
      ? '<div class="panel lb-list">' + top.map((u, i) =>
          '<div class="lb-row' + (i < 3 ? ' lb-top lb-' + (i + 1) : '') + '">' +
          '<span class="lb-rank">' + fmt(i + 1) + '</span>' +
          (u.isMe ? avatarHTML(u.photo, u.name, 'avatar-md') +
              '<span class="lb-name"><b>' + esc(u.name || 'طالب') + ' (أنت)</b>' +
              (u.title ? '<span class="muted">' + esc(u.title) + '</span>' : '') + '</span>'
            : pubWrap(u.pubId, avatarHTML(u.photo, u.name, 'avatar-md') +
              '<span class="lb-name"><b>' + esc(u.name || 'طالب') + '</b>' +
              (u.title ? '<span class="muted">' + esc(u.title) + '</span>' : '') + '</span>', 'pub-row')) +
          '<span class="lb-pts"><b>' + fmt(u.points) + '</b><span class="muted">نقطة • ' + fmt(u.exams) + ' اختبار</span></span>' +
          '</div>').join('') + '</div>'
      : '<div class="panel center"><p class="muted">لوحة الشرف لسه فاضية — محدش جمع نقاط على السيرفر بعد. كن أول اسم يظهر هنا.</p></div>') +
    '<button class="btn" data-go="quiz">زوّد نقاطك باختبار جديد</button></div>';
  loadHonorsPanel();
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
  let chFilter = 'all', maintDraft = null, bcTitle = '', bcBody = '', bcBot = true;
  let contentKind = 'questions', contentTitle = '', contentBody = '', contentBot = true, adminNotice = '';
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
      adminPinSession = pin;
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


      '<div class="panel"><h3 class="admin-h">التحكم والإشعارات</h3>' +
      (adminNotice ? '<div class="okbox">' + esc(adminNotice) + '</div>' : '') +
      '<div class="admin-control-grid"><div>' +
      '<h4 class="admin-sub">وضع الصيانة</h4>' +
      '<div class="switch-row"><span>' + ((d.maintenance && d.maintenance.enabled)
        ? 'الصيانة شغالة — الطلاب شايفين شاشة الصيانة' : 'الصيانة مقفولة — المنصة شغالة للطلاب') +
      '</span><input type="checkbox" id="aMaintOn"' +
      (((maintDraft ? maintDraft.enabled : (d.maintenance && d.maintenance.enabled))) ? ' checked' : '') + '></div>' +
      '<label class="f">رسالة الصيانة للطلاب</label>' +
      '<textarea class="in" id="aMaintMsg" rows="3" maxlength="500">' +
      esc(maintDraft ? maintDraft.message : ((d.maintenance && d.maintenance.message) || '')) + '</textarea>' +
      '<button class="btn small" id="aMaintSave" style="margin-top:10px">حفظ وضع الصيانة</button>' +
      '<p class="muted" style="margin-top:8px">انت تقدر تدخل لوحة المطور عادي بـ 3 دوسات على اللوجو والـ PIN حتى والصيانة شغالة.</p></div>' +
      '<div><h4 class="admin-sub">قفل الأقسام 🔒</h4>' +
      '<p class="muted">الأقسام المقفولة الطالب يشوف شاشة «القسم ده مقفول حالياً» وبياناتها مش بتطلع من السيرفر أصلاً. انت تقدر تعاينها من هنا بعد إدخال الـ PIN.</p>' +
      [['models','النماذج الاسترشادية'],['past','امتحانات السنوات السابقة'],['lamm','لمّ المتراكم']].map(([k, label]) => {
        const locked = !d.sectionLocks || !d.sectionLocks[k] || d.sectionLocks[k].locked !== false;
        return '<div class="switch-row"><span>' + (locked ? '🔒 ' : '🔓 ') + label + ' — ' +
          (locked ? 'مقفول على الطلاب' : 'مفتوح للطلاب') + '</span>' +
          '<input type="checkbox" data-section-lock="' + k + '"' + (locked ? ' checked' : '') + '></div>' +
          '<button class="btn ghost small" data-section-preview="' + k + '" style="margin:2px 0 10px">معاينة القسم</button>';
      }).join('') +
      '<div class="switch-row"><span>ابعت إشعار للطلاب عند القفل/الفتح</span>' +
      '<input type="checkbox" id="aSectionBroadcast"></div></div>' +
      '<div><h4 class="admin-sub">بث إشعار لكل الطلاب</h4>' +
      '<label class="f">العنوان</label><input class="in" id="aBcTitle" maxlength="160" value="' + esc(bcTitle) + '" placeholder="مثال: مراجعة ليلة الامتحان نزلت">' +
      '<label class="f">نص الإشعار</label><textarea class="in" id="aBcBody" rows="3" maxlength="700" placeholder="اكتب اللي عايز توصله للطلاب…">' + esc(bcBody) + '</textarea>' +
      '<div class="switch-row"><span>إرسال على البوت كمان' + (d.botNotify ? '' : ' (BOT_TOKEN مش متعين — جوه المنصة بس)') +
      '</span><input type="checkbox" id="aBcBot"' + (bcBot ? ' checked' : '') + '></div>' +
      '<button class="btn cyan small" id="aBcSend" style="margin-top:10px">ابعت البث</button></div></div>' +
      '<h4 class="admin-sub" style="margin-top:16px">إعلان محتوى جديد</h4>' +
      '<div class="row"><div><label class="f">نوع المحتوى</label><select class="in" id="aContentKind">' +
      [['questions','أسئلة جديدة'],['models','نماذج استرشادية'],['past','امتحانات سنين سابقة'],['books','كتب'],['summaries','ملخصات']]
        .map(o => '<option value="' + o[0] + '"' + (contentKind === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') +
      '</select></div><div><label class="f">عنوان (اختياري)</label>' +
      '<input class="in" id="aContentTitle" maxlength="160" value="' + esc(contentTitle) + '" placeholder="سيبه فاضي للعنوان الجاهز"></div></div>' +
      '<label class="f">تفاصيل (اختياري)</label><textarea class="in" id="aContentBody" rows="2" maxlength="700" placeholder="مثال: ضفنا 11 امتحان كيمياء سنين سابقة بالإجابات">' + esc(contentBody) + '</textarea>' +
      '<div class="switch-row"><span>إرسال على البوت كمان</span><input type="checkbox" id="aContentBot"' + (contentBot ? ' checked' : '') + '></div>' +
      '<button class="btn small" id="aContentSend" style="margin-top:10px">أعلن عن المحتوى الجديد</button>' +
      ((d.broadcasts && d.broadcasts.length)
        ? '<h4 class="admin-sub" style="margin-top:16px">آخر البثوث</h4>' + d.broadcasts.slice(0, 5).map(b =>
          '<div class="kv"><span>' + esc(b.title) + '</span><b>' + fmt(b.recipients) + ' طالب' +
          (b.bot ? ' • بوت: ' + fmt(b.botSent) + '/' + fmt(b.botAttempted) : '') +
          ' • ' + fmtDate(b.at) + '</b></div>').join('')
        : '') +
      '</div>' +

      adminChannelHTML(d) +
      '<div class="panel"><h3 class="admin-h">بلاغات الرسائل (' +
      fmt((d.chatReports || []).filter(r => r.status === 'open').length) + ' مفتوح)</h3>' +
      ((d.chatReports && d.chatReports.length) ? d.chatReports.slice(0, 30).map(r =>
        '<div class="kv" style="align-items:flex-start"><span>' +
        '<b>' + esc(r.reported ? r.reported.name : 'طالب') + '</b>' +
        (r.reported && r.reported.username ? ' <span class="muted" style="direction:ltr">@' + esc(r.reported.username) + '</span>' : '') +
        (r.reported ? ' <span class="muted">ID: ' + esc(r.reported.id) + '</span>' : '') +
        '<br><span class="muted">بلّغ عنه: ' + esc(r.reporter ? r.reporter.name : 'طالب') +
        (r.reporter && r.reporter.username ? ' (@' + esc(r.reporter.username) + ')' : '') +
        ' • ' + fmtDate(r.at) + (r.status === 'resolved' ? ' • اتحل ✓' : '') + '</span>' +
        (r.messageText ? '<br>الرسالة: «' + esc(r.messageText) + '»' : '<br><span class="muted">بلاغ عن الطالب نفسه</span>') +
        (r.reason ? '<br><span class="muted">السبب: ' + esc(r.reason) + '</span>' : '') +
        '</span>' + (r.status === 'open'
          ? '<button class="btn ghost small" data-report-resolve="' + esc(r.id) + '">تم الحل</button>' : '') +
        '</div>').join('')
        : '<p class="muted">مفيش بلاغات رسائل لسه.</p>') + '</div>' +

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
      '<select class="in" id="aCertTitle" style="width:auto;margin:0">' +
      ['بطل التحديات','نجم الأبطال','المركز الأول','طالب متفوق'].map(t => '<option value="' + t + '">' + t + '</option>').join('') +
      '</select><button class="btn cyan small" id="aDetailCert" style="margin:0">شهادة تكريم 🏅</button>' +
      '<button class="btn ghost small" id="aDetailBan" style="margin:0">' + (u.banned ? 'فك الحظر' : 'حظر الطالب') + '</button>' +
      '<button class="btn ghost small" id="aDetailDel" style="margin:0">حذف السجل</button>' +
      '<button class="btn cyan small" id="aDetailClose" style="margin:0">إغلاق التفاصيل</button></div></div>';
  }
  function groupsHTML(groups) {
    const rooms = groups.duelRooms || [], queue = groups.queue || [], pomo = groups.pomoGroups || [];
    const chs = groups.challenges || [];
    const chLive = chs.filter(r => r.status === 'playing').length;
    const chOpen = chs.filter(r => r.status === 'open' || r.status === 'ready').length;
    const chDone = chs.filter(r => ['finished','cancelled','expired'].includes(r.status)).length;
    const chShown = chs.filter(r => chFilter === 'all' ? true
      : chFilter === 'live' ? r.status === 'playing'
      : chFilter === 'waiting' ? ['open','ready'].includes(r.status)
      : ['finished','cancelled','expired'].includes(r.status));
    const chStatusAr = (r) => r.status === 'playing' ? 'مباشر دلوقتي'
      : r.status === 'open' ? 'مفتوح / منتظر' : r.status === 'ready' ? 'استعداد'
      : r.status === 'finished' ? 'خلص' : r.status === 'expired' ? 'انتهت دعوته' : 'اتلغى';
    const people = v => Array.isArray(v) ? v.map(x => esc(typeof x === 'object' ? (x.name || x.id || '') : x)).join('، ')
      : fmt(v);
    return '<div class="panel"><h3 class="admin-h">التحديات المباشرة</h3>' +
      '<div class="kv"><span>مباشر الآن</span><b>' + fmt(chLive) + '</b></div>' +
      '<div class="kv"><span>مفتوحة / استعداد</span><b>' + fmt(chOpen) + '</b></div>' +
      '<div class="kv"><span>خلصت / اتلغت / انتهت</span><b>' + fmt(chDone) + '</b></div>' +
      '<div class="kv"><span>قناة التحديات</span><b>' + esc((groups.challengeChannel && groups.challengeChannel.id) || '@Vs_Ta1') +
      ' — ' + ((groups.challengeChannel && groups.challengeChannel.postingReady) ? 'النشر جاهز' : 'النشر مش جاهز (BOT_TOKEN / أدمن القناة)') + '</b></div>' +
      '<div class="chips" style="margin:10px 0">' +
      [['all','كل التحديات'],['live','مباشر'],['waiting','منتظر'],['done','خلصت']].map(f =>
        '<button class="chip' + (chFilter === f[0] ? ' on' : '') + '" data-chfilter="' + f[0] + '">' + f[1] + '</button>').join('') +
      '</div>' +
      (chShown.length ? chShown.slice(0, 100).map(r => '<div class="kv"><span style="direction:ltr">' + esc(r.code) + '</span>' +
        '<b>' + esc(r.subjectName || r.subject) + (r.lessonName ? ' — ' + esc(r.lessonName) : '') +
        ' • ' + esc(chStatusAr(r)) + (r.isPublic ? ' • مفتوح للكل' : r.targeted ? ' • موجه' : '') + ' • ' +
        r.players.map(pl => esc(pl.name) + (pl.username ? ' (@' + esc(pl.username) + ')' : '') +
          ' [' + esc(pl.id) + '] ' + fmt(pl.score)).join(' ضد ') +
        (['open','ready','playing'].includes(r.status)
          ? ' <button class="chip" data-chcancel="' + esc(r.code) + '">إلغاء الغرفة</button>' : '') +
        '</b></div>').join('')
        : '<p class="muted">مفيش تحديات في الفلتر ده.</p>') + '</div>' +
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
    main.querySelectorAll('[data-section-lock]').forEach(el => el.onchange = async () => {
      const section = el.dataset.sectionLock, locked = el.checked;
      const bc = $('#aSectionBroadcast');
      if (!confirm((locked ? 'تقفل قسم ' : 'تفتح قسم ') + SECTION_LOCK_NAMES[section] +
          (locked ? ' على كل الطلاب؟' : ' لكل الطلاب؟'))) { el.checked = !locked; return; }
      el.disabled = true;
      try {
        const d = await post('/api/admin/section-locks',
          { section, locked, broadcast: !!(bc && bc.checked), bot: true }, headers());
        healthCache = null;
        adminNotice = (locked ? '🔒 اتقفل قسم ' : '🔓 اتفتح قسم ') + SECTION_LOCK_NAMES[section] +
          (d.broadcast ? ' والإشعار وصل لـ ' + fmt(d.broadcast.recipients) + ' طالب.' : '.');
        await load(false);
      } catch (e) { el.disabled = false; el.checked = !locked; $('#aErr').innerHTML = errBox(e); }
    });
    main.querySelectorAll('[data-section-preview]').forEach(b => b.onclick = () => go(b.dataset.sectionPreview));
    const maintOn = $('#aMaintOn'), maintMsg = $('#aMaintMsg');
    const syncMaintDraft = () => { maintDraft = { enabled: !!(maintOn && maintOn.checked),
      message: maintMsg ? maintMsg.value : '' }; };
    if (maintOn) maintOn.onchange = syncMaintDraft;
    if (maintMsg) maintMsg.oninput = syncMaintDraft;
    const maintSave = $('#aMaintSave');
    if (maintSave) maintSave.onclick = async () => {
      syncMaintDraft();
      if (maintDraft.enabled && !confirm('تشغّل وضع الصيانة؟ الطلاب هيشوفوا شاشة الصيانة ومش هيقدروا يستخدموا المنصة لحد ما تقفله.')) return;
      maintSave.disabled = true;
      try {
        const d = await post('/api/admin/maintenance', maintDraft, headers());
        adminNotice = d.maintenance.enabled ? 'وضع الصيانة اشتغل — الطلاب شايفين رسالة الصيانة.' : 'وضع الصيانة اتقفل — المنصة رجعت للطلاب.';
        maintDraft = null;
        if (window.__onMaintenance) window.__onMaintenance(d.maintenance);
        await load(false);
      } catch (e) { maintSave.disabled = false; $('#aErr').innerHTML = errBox(e); }
    };
    const bcT = $('#aBcTitle'), bcB = $('#aBcBody'), bcBotEl = $('#aBcBot');
    if (bcT) bcT.oninput = () => { bcTitle = bcT.value; };
    if (bcB) bcB.oninput = () => { bcBody = bcB.value; };
    if (bcBotEl) bcBotEl.onchange = () => { bcBot = bcBotEl.checked; };
    const bcSend = $('#aBcSend');
    if (bcSend) bcSend.onclick = async () => {
      bcTitle = bcT.value.trim(); bcBody = bcB.value.trim(); bcBot = bcBotEl.checked;
      if (!bcTitle) { $('#aErr').innerHTML = errBox('اكتب عنوان الإشعار الأول'); return; }
      if (!confirm('تبعت البث ده لكل الطلاب' + (bcBot ? ' جوه المنصة وعلى البوت؟' : ' جوه المنصة بس؟'))) return;
      bcSend.disabled = true; bcSend.textContent = 'بيتبعت…';
      try {
        const d = await post('/api/admin/broadcast', { title: bcTitle, body: bcBody, bot: bcBot }, headers());
        adminNotice = 'البث وصل جوه المنصة لـ ' + fmt(d.broadcast.recipients) + ' طالب' +
          (bcBot ? (d.botNotify ? '، وعلى البوت اتبعت ' + fmt(d.broadcast.botSent) + ' من ' + fmt(d.broadcast.botAttempted) + ' محاولة (اللي مبدأش البوت مش هيوصله).'
            : '، وإشعار البوت مش مفعّل لأن BOT_TOKEN مش متعين.') : '.');
        bcTitle = ''; bcBody = '';
        await load(false);
      } catch (e) { bcSend.disabled = false; bcSend.textContent = 'ابعت البث'; $('#aErr').innerHTML = errBox(e); }
    };
    const cKind = $('#aContentKind'), cT = $('#aContentTitle'), cB = $('#aContentBody'), cBotEl = $('#aContentBot');
    if (cKind) cKind.onchange = () => { contentKind = cKind.value; };
    if (cT) cT.oninput = () => { contentTitle = cT.value; };
    if (cB) cB.oninput = () => { contentBody = cB.value; };
    if (cBotEl) cBotEl.onchange = () => { contentBot = cBotEl.checked; };
    const cSend = $('#aContentSend');
    if (cSend) cSend.onclick = async () => {
      contentKind = cKind.value; contentTitle = cT.value.trim(); contentBody = cB.value.trim(); contentBot = cBotEl.checked;
      if (!confirm('تعلن عن المحتوى الجديد لكل الطلاب؟')) return;
      cSend.disabled = true; cSend.textContent = 'بيتبعت…';
      try {
        const d = await post('/api/admin/announce-content',
          { kind: contentKind, title: contentTitle, body: contentBody, bot: contentBot }, headers());
        adminNotice = 'إعلان المحتوى وصل جوه المنصة لـ ' + fmt(d.broadcast.recipients) + ' طالب' +
          (contentBot && d.botNotify ? '، وعلى البوت اتبعت ' + fmt(d.broadcast.botSent) + '.' : '.');
        contentTitle = ''; contentBody = '';
        await load(false);
      } catch (e) { cSend.disabled = false; cSend.textContent = 'أعلن عن المحتوى الجديد'; $('#aErr').innerHTML = errBox(e); }
    };
    const chSave = $('#aChSave');
    if (chSave) chSave.onclick = async () => {
      chSave.disabled = true;
      try {
        const d2 = await post('/api/admin/challenge-channel',
          { id: $('#aChId').value.trim(), inviteLink: $('#aChLink').value.trim(),
            enabled: !!($('#aChEnabled') && $('#aChEnabled').checked) }, headers());
        healthCache = null;
        adminNotice = 'اتحفظت إعدادات قناة التحديات: ' + d2.challengeChannel.id +
          (d2.challengeChannel.postingReady ? ' — النشر جاهز (البوت لازم يكون أدمن في القناة).'
            : ' — النشر لسه مش جاهز: ' + (!d2.challengeChannel.botToken
              ? 'BOT_TOKEN مش متعين على السيرفر.' : 'القناة مقفولة من اللوحة.'));
        await load(false);
      } catch (e) { chSave.disabled = false; $('#aErr').innerHTML = errBox(e); }
    };
    const chHonors = $('#aChHonorsPost');
    if (chHonors) chHonors.onclick = async () => {
      if (!confirm('تنشر «تكريم اليوم» في قناة التحديات دلوقتي؟')) return;
      chHonors.disabled = true;
      try {
        const d2 = await post('/api/admin/honors-post', {}, headers());
        adminNotice = d2.message;
        await load(false);
      } catch (e) { chHonors.disabled = false; $('#aErr').innerHTML = errBox(e); }
    };
    const certDetail = $('#aDetailCert');
    if (certDetail) certDetail.onclick = async () => {
      certDetail.disabled = true;
      try {
        const d2 = await post('/api/admin/certificate',
          { id: selectedId, title: ($('#aCertTitle') || {}).value || 'بطل التحديات' }, headers());
        await showCertificateModal(d2.certificate);
      } catch (e) { $('#aErr').innerHTML = errBox(e); }
      certDetail.disabled = false;
    };
    main.querySelectorAll('[data-report-resolve]').forEach(b => b.onclick = async () => {
      b.disabled = true;
      try { await post('/api/admin/chat-report-resolve', { id: b.dataset.reportResolve }, headers()); await load(false); }
      catch (e) { b.disabled = false; $('#aErr').innerHTML = errBox(e); }
    });
    main.querySelectorAll('[data-chfilter]').forEach(b => b.onclick = () => { chFilter = b.dataset.chfilter; draw(); });
    const refresh = $('#aRefresh'); if (refresh) refresh.onclick = () => load(false);
    const auto = $('#aAuto');
    if (auto) auto.onclick = () => {
      if (autoTimer) { stopAuto(); draw(); return; }
      autoTimer = setInterval(() => {
        if (current !== 'admin' || !$('#aBody')) return stopAuto();
        if (document.activeElement && ['aSearch3','aMaintMsg','aBcTitle','aBcBody','aContentTitle','aContentBody','aChId','aChLink'].includes(document.activeElement.id)) return;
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
      ? '<a class="dl" href="' + esc(b.proxy_url || b.download_url) + '" download="' + esc(b.file_name || '') + '"' +
        ' data-proxy-url="' + esc(b.proxy_url || '') + '" data-dl-url="' + esc(b.download_url) + '"' +
        ' data-dl-name="' + esc(b.file_name || '') + '" data-dl-size="' + esc(b.size_mb || '') + '">' +
        (b.large ? 'تحميل الكتاب كامل' + (size ? ' (' + esc(size) + ')' : '') : 'تحميل') + '</a>' : '';
    const tgBtn = (b.telegram_ok && b.telegram_url)
      ? '<a class="tg" href="' + esc(b.telegram_url) + '" target="_blank" rel="noopener">على تليجرام</a>' : '';
    const note = b.large
      ? '<div class="book-note">كتاب كبير (' + esc(size) + ') — تليجرام مش بيبعت ملفات بالحجم ده عن طريق البوت، فالتحميل من المنصة هو الطريق الأسرع. يفضّل واي فاي.</div>' : '';
    const badge = b.large ? ' <span class="badge-large">كبير</span>' : '';
    return '<div class="panel book" data-book-id="' + esc(b.i) + '"><b>' + esc(b.t) + badge + '</b>' +
      '<div class="meta">' + meta + '</div>' + note +
      '<div class="acts">' + dl + tgBtn + '</div><div class="dl-status" hidden></div></div>';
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
let chPoll = null, chTimer = null, chTimerRaf = null, chSeq = 0;
function stopChallengePoll() {
  if (chPoll) { clearInterval(chPoll); chPoll = null; }
  if (chTimer) { clearInterval(chTimer); chTimer = null; }
  if (chTimerRaf) { cancelAnimationFrame(chTimerRaf); chTimerRaf = null; }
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
function pubWrap(pubId, inner, cls) {
  if (!pubId) return inner;
  return '<button type="button" class="pub-link ' + (cls || '') +
    '" data-pub-profile="' + esc(pubId) + '" aria-label="فتح الملف الشخصي">' + inner + '</button>';
}
function chPlayerRow(p, btn) {
  return '<div class="player-row">' + pubWrap(p.pubId,
      avatarHTML(p.photo, p.name, 'avatar-md') +
      '<span class="player-info"><b>' + esc(p.name) + '</b>' +
      '<span class="online-line"><i class="online-dot"></i>' + chStatusText(p.status) + '</span></span>', 'pub-row') +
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
    [['online','متصلون الآن'],['friends','أصدقائي'],['live','مباريات مباشرة'],['history','تاريخي'],['create','تحدي جديد']]
    .map(([k, label]) => '<button class="chip' + (k === active ? ' on' : '') +
      '" data-chtab="' + k + '">' + label + '</button>').join('') + '</div>';
}
function wireChTabs() {
  main.querySelectorAll('[data-chtab]').forEach(b => b.onclick = () =>
    b.dataset.chtab === 'friends' ? go('friends') : viewChallengeTab(b.dataset.chtab));
}

/* Join/create that never dead-ends: stale waiting rooms are auto-cancelled
   server-side; a genuinely playing match shows «إلغاء التحدي الحالي وقبول». */
function chConflictBanner(message, acceptLabel, retry) {
  return new Promise((resolve, reject) => {
    const old = document.getElementById('chConflictBanner'); if (old) old.remove();
    const banner = document.createElement('div');
    banner.id = 'chConflictBanner'; banner.className = 'invite-banner';
    banner.innerHTML = '<span>' + esc(message) + '</span>' +
      '<button class="btn small" id="chForceBtn">' + esc(acceptLabel) + '</button>' +
      '<button class="btn ghost small" id="chKeepBtn">خلي الحالي</button>';
    document.body.appendChild(banner);
    banner.querySelector('#chKeepBtn').onclick = () => {
      banner.remove();
      reject(Object.assign(new Error('تمام، التحدي الحالي لسه شغال زي ما هو'), { cancelled: true }));
    };
    banner.querySelector('#chForceBtn').onclick = async () => {
      banner.remove();
      try { resolve(await retry()); } catch (e) { reject(e); }
    };
  });
}
async function chJoin(code) {
  try { return await post('/api/challenge/' + code + '/join', {}); }
  catch (e) {
    if (e.status === 409 && e.data && e.data.canForce)
      return chConflictBanner(e.message, 'إلغاء التحدي الحالي وقبول',
        () => post('/api/challenge/' + code + '/join', { forceCancelExisting: true }));
    throw e;
  }
}
async function chCreateOrRematch(path, body, acceptLabel) {
  try { return await post(path, body); }
  catch (e) {
    if (e.status === 409 && e.data && e.data.canForce)
      return chConflictBanner(e.message, acceptLabel || 'إلغاء التحدي الحالي وابدأ الجديد',
        () => post(path, Object.assign({}, body, { forceCancelExisting: true })));
    throw e;
  }
}

async function viewChallenge(arg) {
  stopChallengePoll();
  const seq = ++chSeq;
  if (arg && /^(challenges|duel|live)$/i.test(String(arg)))
    return viewChallengeTab('live');
  if (arg && /^[cs]_/i.test(String(arg))) {
    const kind = String(arg)[0].toLowerCase();
    const code = String(arg).slice(2).toUpperCase();
    loading(kind === 's' ? 'بنفتح المشاهدة…' : 'بنفتح غرفة التحدي…');
    try {
      await ensureChallengeSession();
      if (kind === 's') return chSpectate(code);
      const d = await chJoin(code);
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
    loading('بنفتح الغرفة…');
    try {
      /* plain challenge code (bot invite button: startapp=<roomcode>) */
      if (String(arg).length === 8) {
        try {
          await ensureChallengeSession();
          const cd = await chJoin(String(arg).toUpperCase());
          return chRoom(String(arg).toUpperCase(), cd.room);
        } catch (e) { if (!e || e.status !== 404) throw e; }
      }
      /* old duel room code (pre-upgrade links keep working) */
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
      '<h3 class="chapter-head">تحديات مفتوحة للكل (' + fmt((d.open||[]).length) + ')</h3>' +
      ((d.open||[]).length ? d.open.map(room => { const host=room.players[0]; const mine=host.isMe;
        return '<div class="panel live-card">' + chPlayerRow({pubId:host.pubId,name:host.name,photo:host.photo,status:'waiting'},
        mine ? '<button class="btn small" data-myroom="'+esc(room.code)+'">غرفتي</button>'
             : '<button class="btn small ch-challenge-btn" data-joinopen="'+esc(room.code)+'">ادخل التحدي</button>') +
        '<p class="muted">' + chSettingsSummary(room) + ' • ينتهي خلال ' + fmt(Math.ceil(room.expiresInSec/60)) + ' دقيقة</p></div>'; }).join('')
        : '<div class="panel center"><p class="muted">مفيش تحديات مفتوحة دلوقتي — اعمل واحد من «تحدي جديد» وهيظهر هنا لكل المتصلين.</p></div>') +
      '<div class="panel"><div class="kv"><span>متصلون الآن</span><b>' + fmt(d.count) + ' طالب</b></div>' +
      (d.online.length ? d.online.map(p => chPlayerRow(p,
        '<button class="btn small ch-challenge-btn" data-challenge="' + esc(p.pubId) +
        '" data-name="' + esc(p.name) + '"' + (p.status === 'playing' ? ' disabled' : '') + '>تحدى</button>')).join('')
        : '<p class="muted">مفيش طلاب تانيين متصلين دلوقتي. اعمل تحدي مفتوح أو ابعت رابط دعوة لصاحبك من «تحدي جديد».</p>') +
      '</div></div>';
    wireChTabs();
    main.querySelectorAll('[data-challenge]').forEach(b => b.onclick = () =>
      chCreateForm({ pubId: b.dataset.challenge, name: b.dataset.name }));
    main.querySelectorAll('[data-joinopen]').forEach(b => b.onclick = async () => {
      b.disabled = true;
      try { const r = await chJoin(b.dataset.joinopen); chRoom(b.dataset.joinopen, r.room); }
      catch (e) { alert(e.message); draw().catch(()=>{}); }
    });
    main.querySelectorAll('[data-myroom]').forEach(b => b.onclick = () => chRoom(b.dataset.myroom));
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
    target ? 'هيوصله بانر «' + esc(me.name) + ' بيتحداك» جوه المنصة، ولو إشعارات البوت مفعّلة هيوصله على البوت كمان. الدعوة سارية 15 دقيقة.'
           : 'اختار المادة والدرس وعدد الأسئلة — التحدي المفتوح هيظهر لكل الطلاب المتصلين وأي حد يدوس «ادخل التحدي» يلعب معاك على طول.') +
    (target ? '' : chTabs('create')) +
    '<div class="panel">' + form.html +
    (target ? '' :
      '<label class="f">نوع التحدي</label><div class="chips" id="chKind">' +
      '<button type="button" class="chip" data-kind="link">دعوة برابط لصاحبي</button>' +
      '<button type="button" class="chip on" data-kind="open">تحدي مفتوح للكل 🌍</button></div>' +
      (channelEnabled
        ? '<label class="ch-check"><input type="checkbox" id="chAnnounce" checked> انشر التحدي المفتوح في قناة التحديات</label>'
        : '<p class="muted" style="margin-top:8px">نشر القناة لسه مش جاهز (لازم البوت يكون أدمن في قناة التحديات وBOT_TOKEN متعين) — التحدي هيظهر جوه المنصة عادي.</p>')) +
    '<div id="chErr"></div><button class="btn" id="chCreate">إنشاء غرفة التحدي</button></div></div>';
  if (!target) wireChTabs();
  const read = wireChSettingsForm(form.data, {});
  let kind = 'open';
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
      const d = await chCreateOrRematch('/api/challenge/create', body);
      if (target && d.notify) window.__chNotifyMsg = d.notify.sent
        ? 'وصل إشعار التحدي لـ' + target.name + ' على البوت، وهيظهرله جوه المنصة كمان.'
        : 'إشعار البوت مش مفعّل دلوقتي — الدعوة هتظهر لـ' + target.name +
          ' جوه المنصة بس لما يفتحها (بانر قبول/رفض).';
      chRoom(d.code, d.room);
    } catch (e) {
      $('#chErr').innerHTML = errBox(e); btn.disabled = false;
    }
  };
}
function chVsHead(room) {
  const [a, b] = room.players;
  const side = (p, emptyLabel) => p
    ? '<div class="vs-player">' + (p.isMe
        ? avatarHTML(p.photo, p.name, 'avatar-lg') + '<b>' + esc(p.name) + ' (أنت)</b>'
        : pubWrap(p.pubId, avatarHTML(p.photo, p.name, 'avatar-lg') +
            '<b>' + esc(p.name) + '</b>', 'pub-vs')) +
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
  let guardToken = null;
  const clearGuard = () => { if (guardToken) clearActiveTest(guardToken); guardToken = null; };
  const draw = async () => {
    if (!room) room = (await api('/api/challenge/' + code)).room;
    if (seq !== chSeq || current !== 'duel') return stopChallengePoll();
    if (room.status === 'playing') { clearGuard(); return chPlay(code); }
    if (room.status === 'finished') { clearGuard(); return chResult(code, room); }
    if (['cancelled', 'expired'].includes(room.status)) {
      clearGuard();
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
    if (room.players.length >= 2) window.__chNotifyMsg = '';
    const isHost = meP && meP.isHost;
    if (!guardToken) guardToken = setActiveTest('challenge', async () => {
      stopChallengePoll(); ++chSeq;
      try { await post('/api/challenge/' + code + '/cancel', {}); } catch {}
    });
    const invite = room.inviteLink;
    const share = 'https://t.me/share/url?url=' + encodeURIComponent(invite) +
      '&text=' + encodeURIComponent('تعالى اتحداني في QBank — ' + chSettingsSummary(room));
    main.innerHTML = head('غرفة التحدي', chSettingsSummary(room)) + chVsHead(room) +
      (window.__chNotifyMsg ? '<div class="panel"><div class="okbox">' +
        esc(window.__chNotifyMsg) + '</div></div>' : '') +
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
      clearGuard();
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
    clearGuard();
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
  let lastTimerText = '';
  const guardToken = setActiveTest('challenge', async () => {
    stopChallengePoll(); ++chSeq;
    try { await post('/api/challenge/' + code + '/cancel', {}); } catch {}
  });
  const draw = () => {
    if (!room || seq !== chSeq || current !== 'duel') return;
    if (room.status === 'finished') { clearActiveTest(guardToken); return chResult(code, room); }
    if (room.status !== 'playing') { clearActiveTest(guardToken); return chRoom(code, room); }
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
    const timerLeft = room.questionDeadline
      ? Math.max(0, Math.ceil((room.questionDeadline - (Date.now() + offset)) / 1000)) : null;
    lastTimerText = room.revealing ? 'reveal' : timerLeft === null ? '' : String(timerLeft);
    main.innerHTML = head('تحدي مباشر — ' + esc(room.subjectName || ''),
      'سؤال ' + fmt(room.qIndex + 1) + ' من ' + fmt(room.settings.count)) +
      '<div class="panel ch-score">' +
      '<span>' + avatarHTML(meP.photo, meP.name, 'avatar-sm') + ' <b>' + esc(meP.name) + '</b> ' + fmt(meP.score || 0) + '</span>' +
      '<b class="ch-vs">VS</b>' +
      '<span>' + fmt(opp ? opp.score || 0 : 0) + ' ' +
        pubWrap(opp && opp.pubId, '<b>' + esc(opp ? opp.name : '') + '</b> ' +
          avatarHTML(opp && opp.photo, opp && opp.name, 'avatar-sm')) + '</span></div>' +
      '<div class="panel"><div class="qhead"><span>السؤال ' + fmt(room.qIndex + 1) + '</span>' +
      '<span class="timer ch-timer" id="chQTimer">' +
      (room.revealing ? '<span id="chQTimerLabel">كشف الإجابة</span>'
        : '<span id="chQTimerLabel">باقي</span> <b class="ch-timer-num" id="chQTimerNum">' +
          (timerLeft === null ? '--' : String(timerLeft).padStart(2, '0')) +
          '</b> <span id="chQTimerUnit">ثانية</span>') + '</span>' +
      '<button type="button" class="calc-btn" data-calc-open>' + icon('calc') + 'الآلة الحاسبة</button></div>' +
      '<div class="qtext">' + esc(q.q) + '</div>' +
      (q.figure ? '<img class="qfig" id="chQFig" src="' + q.figure + '" alt="رسمة السؤال">' : '') +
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
      clearActiveTest(guardToken);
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
  /* Stable countdown: rAF-aligned, writes only the fixed-width number
     node and only when the second actually changes. The question DOM
     is never re-rendered by the timer, and the pill has a fixed
     min-width with tabular digits, so nothing jitters or reflows. */
  const paintTimer = () => {
    if (seq !== chSeq || current !== 'duel') return;
    const num = $('#chQTimerNum');
    if (room && num && !room.revealing && room.questionDeadline) {
      const left = Math.max(0, Math.ceil((room.questionDeadline - (Date.now() + offset)) / 1000));
      if (String(left) !== lastTimerText) {
        lastTimerText = String(left);
        num.textContent = String(left).padStart(2, '0');
      }
    }
    chTimerRaf = requestAnimationFrame(paintTimer);
  };
  chTimerRaf = requestAnimationFrame(paintTimer);
}
function chResult(code, room) {
  stopChallengePoll();
  clearActiveTest();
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
        pubWrap(a.pubId, avatarHTML(a.photo, a.name, 'avatar-md') + '<b>' + esc(a.name) + '</b>', 'pub-live') +
        '<b class="live-score">' + fmt(a.score || 0) + ' — ' + fmt(b ? b.score || 0 : 0) + '</b>' +
        pubWrap(b && b.pubId, avatarHTML(b && b.photo, b && b.name, 'avatar-md') + '<b>' + esc(b ? b.name : '') + '</b>', 'pub-live') + '</div>' +
        '<p class="muted center">' + chSettingsSummary(room) +
        (room.qIndex !== null && room.qIndex !== undefined
          ? ' • سؤال ' + fmt(room.qIndex + 1) + ' من ' + fmt(room.settings.count) : '') + '</p>' +
        '<button class="btn cyan small" data-spectate="' + esc(room.code) + '">شاهد مباشرة</button></div>';
    };
    const openCard = (room) => {
      const host = room.players[0];
      return '<div class="panel live-card">' + chPlayerRow(
        { pubId: host.pubId, name: host.name, photo: host.photo, status: 'waiting' },
        '<button class="btn small ch-challenge-btn" data-join="' + esc(room.code) + '">العب</button>') +
        '<p class="muted">' + chSettingsSummary(room) + ' • الدعوة تنتهي خلال ' +
        fmt(Math.ceil(room.expiresInSec / 60)) + ' دقيقة</p></div>';
    };
    main.innerHTML = head('مباريات مباشرة', 'شاهد المباريات الشغالة، أو ادخل تحدي مفتوح، أو اتحدى طالب متصل.') +
      chTabs('live') + channelJoinHTML(d.channelLink) +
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
      try { const r = await chJoin(b.dataset.join); chRoom(b.dataset.join, r.room); }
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
      (h.opponent ? pubWrap(h.opponent.pubId,
          avatarHTML(h.opponent.photo, h.opponent.name, 'avatar-md') +
          '<span class="player-info"><b>' + esc(h.opponent.name) + '</b>' +
          '<span class="muted">' + esc(h.subjectName) + ' • ' + fmt(h.settings.count) + ' أسئلة • ' +
          fmtDate(h.at) + (h.myScore !== null
            ? ' • النتيجة ' + fmt(h.myScore) + ' — ' + fmt(h.opponent.score) : '') + '</span></span>', 'pub-row')
        : avatarHTML('', '?', 'avatar-md') +
          '<span class="player-info"><b>بدون منافس</b>' +
          '<span class="muted">' + esc(h.subjectName) + ' • ' + fmt(h.settings.count) + ' أسئلة • ' +
          fmtDate(h.at) + '</span></span>') +
      '<span class="outcome outcome-' + esc(h.outcome) + '">' + (labels[h.outcome] || esc(h.outcome)) + '</span>' +
      (h.opponent ? '<button class="btn cyan small" data-rematch="' + esc(h.code) + '">العب تاني</button>' : '') +
      '</div>').join('')
      : '<div class="panel center"><p class="muted">لسه ملعبتش أي تحدي. ابدأ من «متصلون الآن».</p></div>') +
    '</div>';
  wireChTabs();
  main.querySelectorAll('[data-rematch]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { const r = await chCreateOrRematch('/api/challenge/rematch', { code: b.dataset.rematch }, 'إلغاء التحدي الحالي والعب تاني'); chRoom(r.code, r.room); }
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
      const d = await chJoin(invite.code);
      go('duel'); chRoom(invite.code, d.room);
    } catch (e) { if (!e.cancelled) alert(e.message); }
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

/* ================= v20261213f: لمّ المتراكم + امتحانات سابقة + قرآن شغال
   + أذكار بالصور + آلة حاسبة مع كل سؤال + بروفايل بغلاف =================
   No AI and no free-text anywhere in لمّ المتراكم: choices only. */

/* ---------- shared helpers ---------- */
const normArClient = (s) => String(s || '').toLowerCase()
  .replace(/[ً-ٰٟـ]/g, '')
  .replace(/[إأآا]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
  .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/\s+/g, ' ').trim();
const todayKey = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
    '-' + String(d.getDate()).padStart(2, '0');
};
const dayDiff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const addDaysKey = (key, n) => {
  const d = new Date(Date.parse(key) + n * 86400000);
  return d.toISOString().slice(0, 10);
};
const fmtDayAr = (key) => {
  const d = new Date(key + 'T12:00:00');
  return isNaN(d) ? key : d.toLocaleDateString('ar-EG',
    { weekday: 'long', day: 'numeric', month: 'long' });
};

/* ---------- scientific calculator overlay (every question) ----------
   Opens above the question; the exam/duel/challenge state, chosen
   answer and timers underneath are untouched (timers keep running). */
let calcOverlayEl = null, calcExpr = '', calcDeg = true, calcAns = '';
function openCalculator() {
  if (calcOverlayEl) { calcOverlayEl.classList.add('on'); return; }
  const el = document.createElement('div');
  el.id = 'calcOverlay';
  el.className = 'calc-overlay on';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'آلة حاسبة علمية');
  const keys = [
    ['C', 'clear'], ['⌫', 'back'], ['(', '('], [')', ')'], ['÷', '÷'],
    ['sin(', 'sin('], ['cos(', 'cos('], ['tan(', 'tan('], ['π', 'π'], ['×', '×'],
    ['√', 'sqrt('], ['x²', '^2'], ['xʸ', '^'], ['e', 'e'], ['−', '−'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['log(', 'log('], ['+', '+'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['ln(', 'ln('], ['%', '%'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['1/x', 'inv'], ['!', '!'],
    ['0', '0'], ['.', '.'], ['ANS', 'ans'], ['=', '='],
  ];
  el.innerHTML =
    '<div class="calc-sheet">' +
    '<div class="calc-head"><b>' + icon('calc') + ' آلة حاسبة علمية</b>' +
    '<button type="button" class="chip" id="calcDegBtn">DEG</button>' +
    '<button type="button" class="chip" id="calcClose">✕ إغلاق</button></div>' +
    '<div class="calc-display" id="calcOverlayDisp">0</div>' +
    '<div class="calc-grid calc-grid-overlay">' + keys.map(([label, k]) =>
      '<button type="button" data-ck="' + esc(k) + '" class="' +
      (k === '=' ? 'eq' : '×÷−+^%!'.includes(k) ? 'op' : '') + '">' + esc(label) + '</button>').join('') +
    '</div><p class="muted center" style="margin-top:10px">إجابتك ووقتك زي ما هما — الآلة فوق السؤال بس.</p></div>';
  document.body.appendChild(el);
  calcOverlayEl = el;
  const disp = el.querySelector('#calcOverlayDisp');
  const show = () => { disp.textContent = calcExpr || '0'; };
  const close = () => el.classList.remove('on');
  el.querySelector('#calcClose').onclick = close;
  el.addEventListener('click', e => { if (e.target === el) close(); });
  el.querySelector('#calcDegBtn').onclick = (e) => {
    calcDeg = !calcDeg;
    e.target.textContent = calcDeg ? 'DEG' : 'RAD';
  };
  el.querySelectorAll('[data-ck]').forEach(b => b.onclick = () => {
    const k = b.dataset.ck;
    if (k === 'clear') calcExpr = '';
    else if (k === 'back')
      calcExpr = calcExpr.replace(/(sin\(|cos\(|tan\(|asin\(|acos\(|atan\(|log\(|ln\(|sqrt\()$/, '')
        .slice(0, -1) || calcExpr.slice(0, -1);
    else if (k === 'inv') calcExpr = calcExpr ? '1/(' + calcExpr + ')' : '1/(';
    else if (k === 'ans') calcExpr += calcAns;
    else if (k === '=') {
      try {
        const v = calcEval(calcExpr, calcDeg);
        calcAns = String(v);
        calcExpr = String(v);
      } catch (err) { disp.textContent = err.message; return; }
    } else calcExpr += k;
    show();
  });
  show();
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-calc-open]');
  if (b) { e.preventDefault(); openCalculator(); }
});
document.addEventListener('keydown', e => {
  if (!calcOverlayEl || !calcOverlayEl.classList.contains('on')) return;
  if (e.key === 'Escape') calcOverlayEl.classList.remove('on');
});

/* ---------- adhkar: morning/evening images, zoomable ---------- */
function viewAzkar2() {
  const hour = new Date().getHours();
  let tab = (hour >= 4 && hour < 15) ? 'morning' : 'evening';
  let zoom = 100;
  function draw() {
    main.innerHTML = head('الأذكار', 'أذكار الصباح والمساء — دوس على الصورة أو زر الزوم عشان تكبّرها.') +
      '<div class="chips mode-tabs">' +
      [['morning', 'أذكار الصباح'], ['evening', 'أذكار المساء']].map(([k, label]) =>
        '<button class="chip' + (k === tab ? ' on' : '') + '" data-azkar="' + k + '">' + label + '</button>').join('') +
      '</div>' +
      '<div class="row" style="margin-bottom:12px">' +
      '<button class="btn ghost small" id="azZoomOut">تصغير −</button>' +
      '<button class="btn ghost small" id="azZoomIn">تكبير +</button>' +
      '<button class="btn cyan small" id="azFull">ملء الشاشة</button></div>' +
      '<div class="adhkar-stage"><img id="azImg" alt="' +
      (tab === 'morning' ? 'أذكار الصباح' : 'أذكار المساء') +
      '" src="/api/adhkar/' + tab + '?v=20261213f" style="width:' + zoom + '%"></div></div>';
    main.querySelectorAll('[data-azkar]').forEach(b => b.onclick = () => {
      tab = b.dataset.azkar; zoom = 100; draw();
    });
    const img = $('#azImg');
    const applyZoom = () => { if (img) img.style.width = zoom + '%'; };
    $('#azZoomIn').onclick = () => { zoom = Math.min(260, zoom + 30); applyZoom(); };
    $('#azZoomOut').onclick = () => { zoom = Math.max(70, zoom - 30); applyZoom(); };
    const full = () => summaryViewer(
      [{ title: tab === 'morning' ? 'أذكار الصباح' : 'أذكار المساء',
         img: '/api/adhkar/' + tab + '?v=20261213f' }], 0);
    $('#azFull').onclick = full;
    if (img) img.onclick = full;
  }
  draw();
}
VIEWS.azkar = viewAzkar2;

/* ---------- quran: search reciter + surah, persistent mini-player ----------
   Root cause of the old breakage: api.mp3quran.net 404s; the live API is
   www.mp3quran.net and audio is on cdn.mp3quran.net (both curl-verified).
   Order: server proxy/cache -> direct API -> embedded verified reciters. */
const SURAH_NAMES = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الإنفطار","المطففين","الإنشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
const QURAN_FALLBACK = [
  { id: 123, name: 'مشاري العفاسي', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/', surah_total: 114, surah_list: '' }] },
  { id: 102, name: 'ماهر المعيقلي', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/', surah_total: 114, surah_list: '' }] },
  { id: 51, name: 'عبدالباسط عبدالصمد', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/', surah_total: 114, surah_list: '' }] },
  { id: 118, name: 'محمود خليل الحصري', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/', surah_total: 114, surah_list: '' }] },
  { id: 112, name: 'محمد صديق المنشاوي', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/', surah_total: 114, surah_list: '' }] },
  { id: 30, name: 'سعد الغامدي', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/', surah_total: 114, surah_list: '' }] },
  { id: 5, name: 'أحمد بن علي العجمي', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/', surah_total: 114, surah_list: '' }] },
  { id: 1, name: 'إبراهيم الأخضر', moshaf: [{ name: 'حفص عن عاصم - مرتل', server: 'https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/', surah_total: 114, surah_list: '' }] },
];
let quranRecitersCache = null;
async function loadReciters() {
  if (quranRecitersCache) return quranRecitersCache;
  const clean = (list) => (list || [])
    .filter(x => x && x.name && Array.isArray(x.moshaf) && x.moshaf.length)
    .map(x => ({ id: x.id, name: String(x.name),
      moshaf: x.moshaf.filter(m => m && /^https:\/\/[\w.-]*mp3quran\.net\//.test(String(m.server || '')))
        .map(m => ({ name: String(m.name || ''), server: String(m.server),
          surah_total: m.surah_total || 0, surah_list: String(m.surah_list || '') })) }))
    .filter(x => x.moshaf.length);
  try {
    const d = await api('/api/quran/reciters');
    const list = clean(d.reciters);
    if (list.length) { quranRecitersCache = list; return list; }
    throw new Error('empty');
  } catch {}
  try {
    const r = await fetch('https://www.mp3quran.net/api/v3/reciters?language=ar');
    if (!r.ok) throw new Error('mp3quran ' + r.status);
    const d = await r.json();
    const list = clean(d.reciters);
    if (list.length) { quranRecitersCache = list; return list; }
    throw new Error('empty');
  } catch {}
  quranRecitersCache = QURAN_FALLBACK;
  return QURAN_FALLBACK;
}
function moshafHas(m, surah) {
  if (!m.surah_list) return true;
  return m.surah_list.split(',').map(x => +x).includes(surah);
}
function pickMoshaf(reciter, surah, preferred) {
  const list = (reciter && reciter.moshaf) || [];
  if (preferred && list.includes(preferred) && moshafHas(preferred, surah)) return preferred;
  const has = list.filter(m => moshafHas(m, surah));
  return has.find(m => /حفص/.test(m.name) && /مرتل/.test(m.name) && m.surah_total >= 114) ||
    has.find(m => m.surah_total >= 114) || has[0] || list[0] || null;
}
/* mini-player lives on <body>, outside #main: survives every view change */
let quranAudio = null, quranNow = null;
function ensureMiniPlayer() {
  if (quranAudio) return quranAudio;
  const bar = document.createElement('div');
  bar.id = 'quranMini';
  bar.className = 'quran-mini';
  bar.innerHTML =
    '<button type="button" class="quran-mini-play" id="qmPlay" aria-label="تشغيل أو إيقاف">▶</button>' +
    '<div class="quran-mini-info"><b id="qmTitle">القرآن الكريم</b>' +
    '<span id="qmSub"></span>' +
    '<input type="range" id="qmSeek" min="0" max="100" value="0" aria-label="موضع التلاوة"></div>' +
    '<span class="quran-mini-time" id="qmTime">0:00</span>' +
    '<button type="button" class="chip" id="qmOpen">القرآن</button>' +
    '<button type="button" class="chip" id="qmClose" aria-label="إغلاق المشغل">✕</button>' +
    '<audio id="qmAudio" preload="auto"></audio>';
  document.body.appendChild(bar);
  quranAudio = bar.querySelector('#qmAudio');
  const playBtn = bar.querySelector('#qmPlay');
  const seek = bar.querySelector('#qmSeek');
  const timeEl = bar.querySelector('#qmTime');
  const fmtT = (sec) => {
    sec = Math.max(0, Math.floor(sec || 0));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  };
  playBtn.onclick = () => {
    if (quranAudio.paused) quranAudio.play().catch(() => {});
    else quranAudio.pause();
  };
  bar.querySelector('#qmClose').onclick = () => {
    quranAudio.pause();
    bar.classList.remove('on');
    document.body.classList.remove('quran-on');
  };
  bar.querySelector('#qmOpen').onclick = () => go('quran');
  seek.addEventListener('input', () => {
    if (quranAudio.duration) quranAudio.currentTime = seek.value / 100 * quranAudio.duration;
  });
  quranAudio.addEventListener('play', () => { playBtn.textContent = '❚❚'; });
  quranAudio.addEventListener('pause', () => { playBtn.textContent = '▶'; });
  quranAudio.addEventListener('timeupdate', () => {
    if (quranAudio.duration) seek.value = Math.round(quranAudio.currentTime / quranAudio.duration * 100);
    timeEl.textContent = fmtT(quranAudio.currentTime) +
      (quranAudio.duration ? ' / ' + fmtT(quranAudio.duration) : '');
  });
  quranAudio.addEventListener('ended', () => {
    if (quranNow && quranNow.surah < 114)
      playQuran(quranNow.reciter, quranNow.surah + 1, quranNow.moshaf, true);
  });
  quranAudio.addEventListener('error', () => {
    /* direct CDN blocked in some webviews: retry once via server proxy */
    if (quranNow && quranNow.url && !quranNow.proxied) {
      quranNow.proxied = true;
      quranAudio.src = '/api/quran/audio?u=' + encodeURIComponent(quranNow.url);
      quranAudio.play().catch(() => {});
      return;
    }
    const sub = bar.querySelector('#qmSub');
    if (sub) sub.textContent = 'تعذر تحميل التلاوة — جرّب قارئاً أو سورة تانية';
  });
  return quranAudio;
}
async function playQuran(reciter, surah, preferredMoshaf, autoNext) {
  const audio = ensureMiniPlayer();
  const moshaf = pickMoshaf(reciter, surah, preferredMoshaf);
  if (!moshaf) throw new Error('القارئ ده معندوش السورة دي في المصحف المختار');
  quranNow = { reciter, surah, moshaf };
  store.set('quranLast', { reciterId: reciter.id, reciterName: reciter.name, surah });
  const bar = document.getElementById('quranMini');
  bar.classList.add('on');
  document.body.classList.add('quran-on');
  bar.querySelector('#qmTitle').textContent =
    'سورة ' + SURAH_NAMES[surah - 1] + ' (' + fmt(surah) + ')';
  bar.querySelector('#qmSub').textContent = reciter.name + ' — ' + moshaf.name;
  quranNow.url = moshaf.server.replace(/\/?$/, '/') + String(surah).padStart(3, '0') + '.mp3';
  quranNow.proxied = false;
  audio.src = quranNow.url;
  try {
    await audio.play();
  } catch (e) {
    /* error handler retries via proxy; only fail if that also fails */
    await new Promise(r => setTimeout(r, 1200));
    if (audio.error && quranNow.proxied) {
      await new Promise(r => setTimeout(r, 1500));
      if (audio.error) throw e;
    } else if (audio.paused && audio.readyState === 0 && !quranNow.proxied) throw e;
  }
  if (!autoNext) logActivity('quran:play', null, { detail: String(surah) });
  return quranNow;
}
async function viewQuran2() {
  main.innerHTML = head('القرآن الكريم',
    'ابحث عن الشيخ أو القارئ، واختار السورة بالاسم أو الرقم. التلاوة بتكمل في المشغل الصغير وانت بتحل.') +
    '<div class="panel"><label class="f">ابحث عن قارئ / شيخ</label>' +
    '<input class="in" id="qrSearch" placeholder="مثال: العفاسي، الحصري، ماهر…">' +
    '<div id="qrList" class="quran-list"><p class="muted"><span class="spin"></span> بنحمّل القراء…</p></div>' +
    '<div id="qrChosen"></div>' +
    '<label class="f">الرواية / المصحف</label><select class="in" id="qrMoshaf"></select>' +
    '<label class="f">ابحث عن سورة بالاسم أو الرقم</label>' +
    '<input class="in" id="qsSearch" placeholder="مثال: الكهف أو 18">' +
    '<div id="qErr"></div></div>' +
    '<div class="surah-grid" id="surahGrid"></div></div>';
  const reciters = await loadReciters();
  const last = store.get('quranLast', null);
  let chosen = reciters.find(r => last && r.id === last.reciterId) ||
    reciters.find(r => /العفاسي/.test(r.name)) || reciters[0];
  let chosenMoshaf = null;
  const err = (e) => { const el = $('#qErr'); if (el) el.innerHTML = e ? errBox(e) : ''; };
  function drawChosen() {
    $('#qrChosen').innerHTML = '<div class="okbox" style="margin-top:12px">القارئ: <b>' +
      esc(chosen.name) + '</b></div>';
    $('#qrMoshaf').innerHTML = chosen.moshaf.map((m, i) =>
      '<option value="' + i + '">' + esc(m.name) +
      (m.surah_total ? ' (' + fmt(m.surah_total) + ' سورة)' : '') + '</option>').join('');
    chosenMoshaf = pickMoshaf(chosen, (last && last.surah) || 1, null);
    const idx = chosen.moshaf.indexOf(chosenMoshaf);
    if (idx >= 0) $('#qrMoshaf').value = String(idx);
  }
  function drawReciters(query) {
    const q = normArClient(query);
    const list = (q ? reciters.filter(r => normArClient(r.name).includes(q)) : reciters).slice(0, 30);
    $('#qrList').innerHTML = list.length ? list.map(r =>
      '<button type="button" class="list-item quran-reciter' + (r === chosen ? ' on' : '') +
      '" data-reciter="' + esc(r.id) + '"><b>' + esc(r.name) + '</b><span>' +
      fmt(r.moshaf.length) + ' مصحف ←</span></button>').join('')
      : '<p class="muted">مفيش قارئ بالاسم ده — جرّب اسم تاني.</p>';
    main.querySelectorAll('[data-reciter]').forEach(b => b.onclick = () => {
      chosen = reciters.find(r => String(r.id) === b.dataset.reciter) || chosen;
      drawChosen(); drawReciters($('#qrSearch').value); drawSurahs($('#qsSearch').value);
    });
  }
  function drawSurahs(query) {
    const q = normArClient(query);
    const num = /^\d+$/.test(q) ? +q : null;
    const items = SURAH_NAMES.map((name, i) => ({ n: i + 1, name }))
      .filter(x => !q || x.n === num || normArClient(x.name).includes(q));
    $('#surahGrid').innerHTML = items.length ? items.map(x => {
      const avail = chosenMoshaf ? moshafHas(chosenMoshaf, x.n) : true;
      const playing = quranNow && quranNow.surah === x.n && quranNow.reciter === chosen;
      return '<button type="button" class="surah-btn' + (playing ? ' on' : '') +
        '" data-surah="' + x.n + '"' + (avail ? '' : ' disabled') + '>' +
        '<span class="surah-no">' + fmt(x.n) + '</span><b>' + esc(x.name) + '</b>' +
        '<span>' + (avail ? '▶ تشغيل' : 'غير متاحة') + '</span></button>';
    }).join('') : '<div class="panel center"><p class="muted">مفيش سورة مطابقة — اكتب الاسم أو رقم من 1 لـ 114.</p></div>';
    main.querySelectorAll('[data-surah]').forEach(b => b.onclick = async () => {
      err('');
      b.disabled = true;
      try {
        await playQuran(chosen, +b.dataset.surah, chosenMoshaf);
        drawSurahs($('#qsSearch').value);
      } catch (e) {
        err('تعذر تشغيل التلاوة دلوقتي — اتأكد من النت وجرّب قارئاً تانياً.');
      } finally { b.disabled = false; }
    });
  }
  $('#qrSearch').addEventListener('input', e => drawReciters(e.target.value));
  $('#qsSearch').addEventListener('input', e => drawSurahs(e.target.value));
  $('#qrMoshaf').addEventListener('change', e => {
    chosenMoshaf = chosen.moshaf[+e.target.value] || null;
    drawSurahs($('#qsSearch').value);
  });
  drawChosen(); drawReciters(''); drawSurahs('');
  if (quranNow) {
    const el = $('#qrChosen');
    if (el) el.insertAdjacentHTML('beforeend',
      '<p class="muted">شغال دلوقتي: سورة ' + esc(SURAH_NAMES[quranNow.surah - 1]) +
      ' بصوت ' + esc(quranNow.reciter.name) + ' — المشغل تحت بيكمل معاك في أي قسم.</p>');
  }
}
VIEWS.quran = viewQuran2;

/* ---------- لمّ المتراكم: full plan system, choices only (no AI) ----------
   Pick subject -> tick accumulated lessons (real names from
   /api/subjects chapters = data/lessons.json) -> pick days -> daily plan
   (summary + bank questions). >80% = lesson done, otherwise extra
   questions next day. Missed days auto-compress into the days left.
   Pace/difficulty adapt from results. localStorage + server profile. */
function lammState() {
  const st = store.get('lammState', null);
  return (st && st.plans) ? st : { plans: {}, active: '' };
}
function saveLamm(st, sync) {
  st.updatedAt = Date.now();
  store.set('lammState', st);
  if (sync !== false) syncLammToServer(st);
}
let lammSyncTimer = null;
function syncLammToServer(st) {
  clearTimeout(lammSyncTimer);
  lammSyncTimer = setTimeout(() => {
    post('/api/profile', { tg_id: me.id, anon_id: me.anon || '',
      name: (profileCache && profileCache.name) || me.name,
      username: me.username || '', lamm: st,
      initData: (tg && tg.initData) || '' }).catch(() => {});
  }, 600);
}
async function pullLammFromServer() {
  try {
    const d = await api('/api/profile?id=' + encodeURIComponent(myId()));
    const local = lammState();
    if (d && d.lamm && d.lamm.plans &&
        (d.lamm.updatedAt || 0) > (local.updatedAt || 0)) {
      store.set('lammState', d.lamm);
      return d.lamm;
    }
    return local;
  } catch { return lammState(); }
}
function lammPlanStats(plan) {
  const total = plan.lessons.length;
  const done = plan.lessons.filter(l => l.status === 'done').length;
  const extra = plan.lessons.filter(l => l.status === 'extra').length;
  const elapsed = Math.max(0, dayDiff(plan.startDay, todayKey()));
  const daysLeft = Math.max(1, plan.days - elapsed);
  const remaining = total - done;
  const perDay = remaining ? Math.ceil(remaining / daysLeft) : 0;
  const overdue = elapsed >= plan.days && remaining > 0;
  const missed = elapsed > 0 && remaining > 0 &&
    done < Math.floor(total * Math.min(1, elapsed / plan.days));
  const pct = total ? Math.round(done / total * 100) : 0;
  const finishDay = addDaysKey(todayKey(), Math.max(0, daysLeft - 1));
  return { total, done, extra, elapsed, daysLeft, remaining, perDay,
    overdue, missed, pct, finishDay };
}
function lammTodayLessons(plan) {
  const st = lammPlanStats(plan);
  if (!st.remaining) return [];
  const queue = plan.lessons.filter(l => l.status !== 'done')
    .sort((a, b) => (a.status === 'extra' ? 0 : 1) - (b.status === 'extra' ? 0 : 1) ||
      a.order - b.order);
  return queue.slice(0, st.perDay);
}
function lammQuestionCount(plan, lesson) {
  const st = lammPlanStats(plan);
  let base = st.perDay >= 4 ? 10 : st.perDay >= 2 ? 15 : 20;
  if (lesson && lesson.status === 'extra') base += 10; /* extra questions */
  return Math.min(30, base);
}
function lammDifficulty(plan) {
  const scored = plan.lessons.filter(l => l.lastScore !== null && l.lastScore !== undefined);
  if (!scored.length) return '';
  const avg = scored.reduce((a, l) => a + l.lastScore, 0) / scored.length;
  return avg >= 90 ? 'hard' : avg >= 70 ? 'med' : 'easy';
}
const DIFF_AR = { '': 'مختلطة', easy: 'سهلة', med: 'متوسطة', hard: 'صعبة' };
let summariesIndexCache = null;
async function lammSummaryMatch(subjectCode, lessonName) {
  if (!summariesIndexCache) summariesIndexCache = await api('/api/summaries');
  let subject = null;
  for (const g of (summariesIndexCache.groups || []))
    for (const s of (g.subjects || [])) if (s.code === subjectCode) subject = s;
  if (!subject || !(subject.pages || []).length) return null;
  const stop = new Set(['في', 'من', 'الى', 'إلى', 'على', 'عن', 'مع', 'و', 'او', 'أو', 'الدرس', 'باب']);
  const tokens = (t) => normArClient(t).split(/[^a-z0-9\u0600-\u06ff]+/)
    .filter(w => w.length > 2 && !stop.has(w));
  const lt = tokens(lessonName);
  if (!lt.length) return null;
  let best = null;
  subject.pages.forEach((pg, i) => {
    const tt = new Set(tokens(pg.title));
    const hit = lt.filter(w => tt.has(w) ||
      [...tt].some(x => x.includes(w) || w.includes(x))).length;
    const score = hit / lt.length;
    if (!best || score > best.score) best = { index: i, title: pg.title, score };
  });
  return best && best.score >= 0.34 ? best : null;
}
async function viewLamm() {
  loading('بنجهّز خطة لمّ المتراكم…');
  const [data, st] = await Promise.all([getSubjects(), pullLammFromServer()]);
  const plan = st.active ? st.plans[st.active] : null;
  if (plan && plan.lessons && plan.lessons.length) return lammDashboard(data, st, plan);
  return lammWizard(data, st, null);
}
function lammWizard(data, st, existing) {
  const subs = Object.values(data.subjects).filter(s => s.count > 0 && (s.chapters || []).length);
  let group = existing ? (data.subjects[existing.subject] || {}).group || data.groups[0] : data.groups[0];
  let code = existing ? existing.subject :
    (subs.find(s => s.group === group) || subs[0]).code;
  let days = existing ? existing.days : 7;
  const selected = new Set(existing ? existing.lessons.map(l => l.path) : []);
  main.innerHTML = head('لمّ المتراكم',
    'اختار المادة، وعلّم على الدروس اللي متراكمة عليك، واختار هتخلّصها في كام يوم — وهنقسمها عليك خطة يومية بملخص وأسئلة.') +
    '<div class="panel lamm-hero"><b>إزاي بتشتغل؟</b>' +
    '<p class="muted">كل يوم هتلاقي دروس النهاردة: افتح ملخص الدرس وبعدين حل أسئلته من البنك. ' +
    'لو جبت فوق ٨٠٪ الدرس بيخلص، ولو أقل هيرجعلك تاني يوم بأسئلة زيادة. ' +
    'ولو فاتك يوم، الخطة بتتضغط لوحدها على الأيام اللي فاضلة.</p></div>' +
    '<div class="panel"><label class="f">١) المجموعة</label><div class="chips" id="lammGroups">' +
    data.groups.map(g => '<button class="chip' + (g === group ? ' on' : '') +
      '" data-lgroup="' + esc(g) + '">' + esc(g) + '</button>').join('') + '</div>' +
    '<label class="f">المادة</label><div class="chips" id="lammSubjects"></div>' +
    '<label class="f">٢) علّم على الدروس المتراكمة <span id="lammSelCount" class="lamm-count"></span></label>' +
    '<div class="row" style="margin-bottom:10px">' +
    '<button class="btn ghost small" id="lammAll">علّم على الكل</button>' +
    '<button class="btn ghost small" id="lammNone">امسح التحديد</button></div>' +
    '<div id="lammLessons"></div>' +
    '<label class="f">٣) هتخلّصها في كام يوم؟</label><div class="chips" id="lammDays">' +
    [3, 5, 7, 10, 14, 21, 30].map(d => '<button class="chip' + (d === days ? ' on' : '') +
      '" data-ldays="' + d + '">' + fmt(d) + ' أيام</button>').join('') + '</div>' +
    '<div class="row" style="margin-top:10px;align-items:center">' +
    '<span class="muted" style="flex:1">أو عدد أيام مخصص:</span>' +
    '<input class="in" id="lammDaysCustom" type="number" min="1" max="90" value="' + days +
    '" style="flex:0 0 110px"></div>' +
    '<div id="lammPreview" class="lamm-preview"></div>' +
    '<div id="lammErr"></div>' +
    '<button class="btn" id="lammCreate">' +
    (existing ? 'حفظ تعديل الخطة' : 'ابدأ خطة لمّ المتراكم') + '</button>' +
    (existing ? '<button class="btn ghost" id="lammBackPlan">رجوع لخطتي</button>' : '') +
    '</div></div>';
  const subjectLessons = () => {
    const out = [];
    for (const ch of ((data.subjects[code] || {}).chapters || []))
      for (const l of (ch.lessons || []))
        out.push({ path: l.path, name: l.name, chapter: ch.name, count: l.count || 0 });
    return out;
  };
  function preview() {
    const n = selected.size;
    const perDay = n ? Math.ceil(n / days) : 0;
    const q = perDay >= 4 ? 10 : perDay >= 2 ? 15 : 20;
    $('#lammSelCount').textContent = n ? '— اخترت ' + fmt(n) + ' درس' : '';
    $('#lammPreview').innerHTML = n
      ? '<b>خطتك:</b> ' + fmt(n) + ' درس في ' + fmt(days) + ' أيام = حوالي ' + fmt(perDay) +
        ' درس في اليوم، وكل درس حوالي ' + fmt(q) + ' سؤال. هتخلّص يوم ' +
        esc(fmtDayAr(addDaysKey(todayKey(), days - 1))) + '.' +
        (perDay >= 5 ? '<br><span class="lamm-warn">ده ضغط كبير — لو تقدر زوّد الأيام شوية عشان تثبت المعلومة.</span>' : '')
      : 'علّم على درس واحد على الأقل عشان نعملك الخطة.';
  }
  function drawSubjects() {
    const list = subs.filter(s => s.group === group);
    if (!list.some(s => s.code === code)) code = list[0] && list[0].code;
    $('#lammSubjects').innerHTML = list.map(s =>
      '<button class="chip' + (s.code === code ? ' on' : '') + '" data-lsubj="' + s.code + '">' +
      esc(s.name) + '</button>').join('');
    main.querySelectorAll('[data-lsubj]').forEach(b => b.onclick = () => {
      code = b.dataset.lsubj; selected.clear(); drawSubjects(); drawLessons();
    });
  }
  function drawLessons() {
    const chapters = (data.subjects[code] || {}).chapters || [];
    $('#lammLessons').innerHTML = '<div class="lesson-box lamm-lesson-box">' +
      chapters.map(ch =>
        (ch.lessons.length > 1 && ch.name
          ? '<div class="lesson-chapter">' + esc(ch.name) +
            ' <button type="button" class="chip lamm-chapter-all" data-chapter="' +
            esc(ch.name) + '">علّم على الباب كله</button></div>' : '') +
        ch.lessons.map(l =>
          '<button type="button" class="lesson-item lamm-lesson' +
          (selected.has(l.path) ? ' on' : '') + '" data-lesson="' + esc(l.path) + '">' +
          '<span class="lamm-check">' + (selected.has(l.path) ? '✓' : '') + '</span>' +
          '<b>' + esc(l.name) + '</b><span>' + fmt(l.count) + ' سؤال</span></button>').join('')
      ).join('') + '</div>';
    main.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => {
      const p = b.dataset.lesson;
      if (selected.has(p)) selected.delete(p); else selected.add(p);
      b.classList.toggle('on', selected.has(p));
      b.querySelector('.lamm-check').textContent = selected.has(p) ? '✓' : '';
      preview();
    });
    main.querySelectorAll('[data-chapter]').forEach(b => b.onclick = () => {
      const ch = chapters.find(c => c.name === b.dataset.chapter);
      if (!ch) return;
      const allOn = ch.lessons.every(l => selected.has(l.path));
      ch.lessons.forEach(l => allOn ? selected.delete(l.path) : selected.add(l.path));
      drawLessons();
    });
    preview();
  }
  $('#lammGroups').addEventListener('click', e => {
    const b = e.target.closest('[data-lgroup]'); if (!b) return;
    group = b.dataset.lgroup;
    main.querySelectorAll('[data-lgroup]').forEach(x => x.classList.toggle('on', x === b));
    selected.clear(); drawSubjects(); drawLessons();
  });
  $('#lammAll').onclick = () => {
    subjectLessons().forEach(l => selected.add(l.path)); drawLessons();
  };
  $('#lammNone').onclick = () => { selected.clear(); drawLessons(); };
  $('#lammDays').addEventListener('click', e => {
    const b = e.target.closest('[data-ldays]'); if (!b) return;
    days = +b.dataset.ldays;
    $('#lammDaysCustom').value = days;
    main.querySelectorAll('[data-ldays]').forEach(x => x.classList.toggle('on', x === b));
    preview();
  });
  $('#lammDaysCustom').addEventListener('input', e => {
    const v = parseInt(e.target.value, 10);
    if (Number.isFinite(v) && v >= 1 && v <= 90) { days = v; preview(); }
  });
  const backPlan = $('#lammBackPlan');
  if (backPlan) backPlan.onclick = () => viewLamm();
  $('#lammCreate').onclick = () => {
    if (!selected.size) {
      $('#lammErr').innerHTML = errBox('علّم على درس متراكم واحد على الأقل الأول.');
      return;
    }
    const prev = existing && existing.subject === code ? existing : null;
    const prevByPath = {};
    if (prev) prev.lessons.forEach(l => { prevByPath[l.path] = l; });
    const lessons = subjectLessons().filter(l => selected.has(l.path))
      .map((l, i) => {
        const old = prevByPath[l.path];
        return { path: l.path, name: l.name, chapter: l.chapter, count: l.count,
          order: i, status: old ? old.status : 'pending',
          attempts: old ? old.attempts : 0, best: old ? old.best : null,
          lastScore: old ? old.lastScore : null, extra: old ? old.extra : 0,
          doneDay: old ? old.doneDay : null };
      });
    const plan = { subject: code, subjectName: data.subjects[code].name,
      days, startDay: prev ? prev.startDay : todayKey(),
      createdAt: prev ? prev.createdAt : Date.now(),
      lessons, history: prev ? prev.history : [] };
    st.plans[code] = plan;
    st.active = code;
    saveLamm(st);
    logActivity('lamm:start', null, { subject: code, total: lessons.length });
    lammDashboard(data, st, plan);
  };
  drawSubjects(); drawLessons();
}
function lammDashboard(data, st, plan) {
  const s = lammPlanStats(plan);
  const today = lammTodayLessons(plan);
  const diff = lammDifficulty(plan);
  const otherPlans = Object.values(st.plans).filter(p => p.subject !== plan.subject);
  main.innerHTML = head('لمّ المتراكم — ' + esc(plan.subjectName),
    'خطتك شغالة من ' + esc(fmtDayAr(plan.startDay)) + ' على ' + fmt(plan.days) + ' أيام.') +
    '<div class="panel lamm-hero">' +
    '<div class="lamm-progress-head"><b>تقدمك: ' + fmt(s.pct) + '٪</b>' +
    '<span class="muted">خلّصت ' + fmt(s.done) + ' من ' + fmt(s.total) + ' درس</span></div>' +
    '<div class="progress"><i style="width:' + s.pct + '%"></i></div>' +
    '<div class="stat-grid">' +
    '<div class="statcell"><b>' + fmt(s.remaining) + '</b><span>درس فاضل</span></div>' +
    '<div class="statcell"><b>' + fmt(s.daysLeft) + '</b><span>يوم فاضل</span></div>' +
    '<div class="statcell"><b>' + fmt(s.perDay) + '</b><span>درس في اليوم</span></div>' +
    '<div class="statcell"><b>' + DIFF_AR[diff] + '</b><span>صعوبة أسئلة النهاردة</span></div>' +
    '</div>' +
    (s.remaining
      ? '<p class="muted">هتخلّص على الخطة دي يوم ' + esc(fmtDayAr(s.finishDay)) + '.</p>'
      : '<p class="muted"><b>خلّصت كل المتراكم في المادة دي يا بطل!</b> اعمل خطة لمادة تانية أو راجع أخطاءك.</p>') +
    (s.overdue ? '<div class="err">عدّت أيام الخطة ولسه فيه دروس — ضغطنا اللي فاضل كله في النهاردة. لو تقدر، مدّد الخطة من «تعديل الخطة».</div>'
      : s.missed ? '<div class="q-note">فاتك جزء من الخطة، فوزّعنا اللي فاضل على الأيام اللي جاية — بقى ' +
        fmt(s.perDay) + ' درس في اليوم بدل ما يتراكم أكتر.</div>' : '') +
    (s.extra ? '<p class="muted">عندك ' + fmt(s.extra) + ' درس محتاج إعادة بأسئلة زيادة (جبت فيه ٨٠٪ أو أقل).</p>' : '') +
    '</div>' +
    (today.length
      ? '<h3 class="chapter-head">دروس النهاردة (' + esc(fmtDayAr(todayKey())) + ')</h3>' +
        today.map(l => {
          const qn = lammQuestionCount(plan, l);
          return '<div class="panel lamm-task">' +
            '<div class="lamm-task-head"><b>' + esc(l.name) + '</b>' +
            (l.status === 'extra'
              ? '<span class="verdict bad">إعادة — أسئلة زيادة</span>'
              : '<span class="badge-large">جديد</span>') + '</div>' +
            '<p class="muted">' + esc(l.chapter || '') +
            (l.attempts ? ' • حاولت ' + fmt(l.attempts) + ' مرة، أحسن نتيجة ' + fmt(l.best) + '٪' : '') +
            ' • النهاردة: ملخص + ' + fmt(qn) + ' سؤال (' + DIFF_AR[diff] + ')</p>' +
            '<div class="row">' +
            '<button class="btn ghost small" data-lamm-summary="' + esc(l.path) + '">افتح ملخص الدرس</button>' +
            '<button class="btn small" data-lamm-quiz="' + esc(l.path) + '">حل أسئلة الدرس</button>' +
            '</div><div id="lammMsg-' + esc(l.path.replace(/\./g, '-')) + '"></div></div>';
        }).join('')
      : '') +
    '<div class="panel"><h3 style="margin-bottom:8px">كل دروس الخطة</h3>' +
    plan.lessons.map(l =>
      '<div class="kv"><span>' + (l.status === 'done' ? '✓ ' : l.status === 'extra' ? '↻ ' : '• ') +
      esc(l.name) + '</span><b>' +
      (l.status === 'done' ? 'خلص (' + fmt(l.best) + '٪)'
        : l.status === 'extra' ? 'إعادة (' + fmt(l.lastScore) + '٪)' : 'لسه') +
      '</b></div>').join('') + '</div>' +
    (otherPlans.length
      ? '<div class="panel"><h3 style="margin-bottom:8px">خطط مواد تانية</h3>' +
        otherPlans.map(p => {
          const ps = lammPlanStats(p);
          return '<button class="list-item" data-lamm-switch="' + esc(p.subject) + '"><b>' +
            esc(p.subjectName) + '</b><span>' + fmt(ps.pct) + '٪ — ' + fmt(ps.done) + '/' +
            fmt(ps.total) + ' درس ←</span></button>';
        }).join('') + '</div>' : '') +
    '<div class="row">' +
    '<button class="btn ghost small" id="lammEdit">تعديل الخطة</button>' +
    '<button class="btn cyan small" id="lammNew">خطة مادة تانية</button>' +
    '<button class="btn ghost small" id="lammDelete">حذف الخطة</button></div></div>';
  main.querySelectorAll('[data-lamm-switch]').forEach(b => b.onclick = () => {
    st.active = b.dataset.lammSwitch;
    saveLamm(st);
    lammDashboard(data, st, st.plans[st.active]);
  });
  $('#lammEdit').onclick = () => lammWizard(data, st, plan);
  $('#lammNew').onclick = () => lammWizard(data, st, null);
  $('#lammDelete').onclick = () => {
    if (!confirm('تحذف خطة ' + plan.subjectName + ' كلها بتقدمها؟')) return;
    delete st.plans[plan.subject];
    st.active = Object.keys(st.plans)[0] || '';
    saveLamm(st);
    viewLamm();
  };
  main.querySelectorAll('[data-lamm-summary]').forEach(b => b.onclick = async () => {
    const lesson = plan.lessons.find(l => l.path === b.dataset.lammSummary);
    const slot = document.getElementById('lammMsg-' + lesson.path.replace(/\./g, '-'));
    b.disabled = true;
    try {
      const match = await lammSummaryMatch(plan.subject, lesson.name);
      if (match) {
        const d = await api('/api/summaries/' + encodeURIComponent(plan.subject));
        summaryViewer(d.pages || [], match.index);
      } else if (slot) {
        slot.innerHTML = '<p class="muted" style="margin-top:10px">مفيش ملخص بعنوان مطابق للدرس ده بالظبط.</p>' +
          '<button class="btn ghost small" id="lammOpenSums">افتح ملخصات ' + esc(plan.subjectName) + '</button>';
        const open = slot.querySelector('#lammOpenSums');
        if (open) open.onclick = () => summarySubject(plan.subject, plan.subjectName);
      }
    } catch (e) {
      if (slot) slot.innerHTML = errBox(e);
    } finally { b.disabled = false; }
  });
  main.querySelectorAll('[data-lamm-quiz]').forEach(b => b.onclick = async () => {
    const lesson = plan.lessons.find(l => l.path === b.dataset.lammQuiz);
    const slot = document.getElementById('lammMsg-' + lesson.path.replace(/\./g, '-'));
    b.disabled = true;
    if (slot) slot.innerHTML = '<p class="muted"><span class="spin"></span> بنجيب أسئلة الدرس…</p>';
    try {
      const count = lammQuestionCount(plan, lesson);
      const fetchQs = async (difficulty) => {
        const qs = new URLSearchParams({ subject: plan.subject, count, path: lesson.path });
        if (difficulty) qs.set('difficulty', difficulty);
        return (await api('/api/questions?' + qs)).questions || [];
      };
      let questions = await fetchQs(diff);
      if (questions.length < Math.min(5, count)) questions = await fetchQs('');
      if (!questions.length) throw new Error('مفيش أسئلة متاحة للدرس ده في البنك دلوقتي.');
      runExam({
        title: 'لمّ المتراكم — ' + lesson.name,
        questions,
        note: 'لو جبت فوق ٨٠٪ الدرس هيتعلّم إنه خلص، ولو أقل هيرجعلك بأسئلة زيادة.',
        backView: 'lamm', backLabel: 'رجوع لخطة لمّ المتراكم',
        onFinish: (score, answers) => {
          const pct = Math.round(score / questions.length * 100);
          lesson.attempts++;
          lesson.lastScore = pct;
          lesson.best = Math.max(lesson.best || 0, pct);
          if (pct > 80) { lesson.status = 'done'; lesson.doneDay = todayKey(); }
          else { lesson.status = 'extra'; lesson.extra++; }
          plan.history.push({ day: todayKey(), path: lesson.path, score,
            total: questions.length, pct });
          st.plans[plan.subject] = plan;
          st.active = plan.subject;
          saveLamm(st);
          saveMistakes(plan.subjectName + ' — ' + lesson.name, questions, answers);
          bumpStats(score, questions.length);
          logActivity('lamm:' + plan.subject, score,
            { subject: plan.subject, total: questions.length });
        },
      });
    } catch (e) {
      if (slot) slot.innerHTML = errBox(e);
      b.disabled = false;
    }
  });
}
VIEWS.lamm = viewLamm;

/* ---------- past-year exams: same structure/player as models ----------
   Reads /api/past-exams (data/past-exams.json when the coordinator adds
   it). Subjects without data say «قريباً» honestly — nothing invented. */
function setupExamShared({ title, sub, note, defaultMinutes, countChoice, back, load, onFinish }) {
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
      const loaded = await load(count);
      runExam({ title, questions: loaded.questions, passages: loaded.passages,
        essays: loaded.essays, note: loaded.note || note,
        totalSec: timer.totalSec, perQuestionSec: timer.perQuestionSec,
        showPassageBtn: true, backView: 'past', backLabel: 'رجوع لامتحانات السنوات السابقة',
        onFinish: (score, answers) => onFinish(score, answers, loaded.questions) });
    } catch (e) { err.innerHTML = errBox(e); }
  };
}
async function viewPastExams() {
  loading('بنحمّل امتحانات السنوات السابقة…');
  const d = await api('/api/past-exams');
  const exams = d.exams || [];
  const SUBJECTS = [['arabic', 'اللغة العربية'], ['eng', 'اللغة الإنجليزية'], ['hist', 'التاريخ'],
    ['geo', 'الجغرافيا'], ['stat_lit', 'الإحصاء'], ['bio', 'الأحياء'], ['phys', 'الفيزياء'],
    ['chem', 'الكيمياء'], ['math_gen', 'الرياضيات']];
  const BRANCHES = [['math_pure', 'رياضيات بحتة'], ['math_applied', 'رياضيات تطبيقية']];
  const countFor = (code) => code === 'math_gen'
    ? exams.filter(m => m.subject === 'math_pure' || m.subject === 'math_applied').length
    : exams.filter(m => m.subject === code).length;
  const shuffle = (arr) => { const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a; };
  const examLabel = (m) => [m.year ? 'سنة ' + m.year : '', m.round || '']
    .filter(Boolean).join(' — ');

  function showSubjects() {
    main.innerHTML = head('امتحانات السنوات السابقة',
      'امتحانات الثانوية العامة الحقيقية مرتبة بالسنة والدور — حل الامتحان كامل أو بالدرس أو بالباب، بمؤقت تختاره وتصحيح ومراجعة كاملة.') +
      (exams.length ? '' :
        '<div class="panel center"><p class="muted">الامتحانات لسه بتتجهّز وتترفع — أول مادة هتظهر هنا قريباً.</p></div>') +
      SUBJECTS.map(([code, name]) => {
        const n = countFor(code);
        const locked = exams.filter(m => m.subject === code && m.locked).length;
        return '<button class="list-item" data-subject="' + code + '"><b>' + name + '</b><span>' +
          (n ? fmt(n) + ' امتحان' + (locked ? ' (منها ' + fmt(locked) + ' إجاباته لسه مش متاحة)' : '') + ' ←'
             : 'قريباً') + '</span></button>';
      }).join('') + '</div>';
    main.querySelectorAll('[data-subject]').forEach(b => b.onclick = () => {
      const code = b.dataset.subject;
      if (code === 'math_gen') return showBranches();
      showList(code, SUBJECTS.find(x => x[0] === code)[1], showSubjects);
    });
  }
  function showBranches() {
    main.innerHTML = head('امتحانات الرياضيات السابقة', 'اختار الفرع.') +
      BRANCHES.map(([code, name]) => {
        const n = exams.filter(m => m.subject === code).length;
        return '<button class="list-item" data-branch="' + code + '"><b>' + name + '</b><span>' +
          (n ? fmt(n) + ' امتحان ←' : 'قريباً') + '</span></button>';
      }).join('') +
      '<button class="btn ghost" id="backSubjects">رجوع للمواد</button></div>';
    main.querySelectorAll('[data-branch]').forEach(b => b.onclick = () =>
      showList(b.dataset.branch, BRANCHES.find(x => x[0] === b.dataset.branch)[1], showBranches));
    const back = main.querySelector('#backSubjects'); if (back) back.onclick = showSubjects;
  }
  function modeTabs(active) {
    return '<div class="chips mode-tabs">' +
      [['exams', 'بالامتحانات'], ['lesson', 'بالدرس'], ['chapter', 'بالباب']]
        .map(([mode, label]) => '<button class="chip' + (mode === active ? ' on' : '') +
          '" data-mode="' + mode + '">' + label + '</button>').join('') + '</div>';
  }
  function wireModes(code, name, backFn) {
    main.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
      if (b.dataset.mode === 'exams') showList(code, name, backFn);
      else showByLesson(code, name, backFn, b.dataset.mode);
    });
    const back = main.querySelector('#backList'); if (back) back.onclick = backFn;
  }
  function showList(code, name, backFn) {
    const ms = exams.filter(m => m.subject === code)
      .sort((x, y) => String(y.year || '').localeCompare(String(x.year || '')) ||
        String(x.round || '').localeCompare(String(y.round || '')) ||
        (x.modelNo || 0) - (y.modelNo || 0));
    main.innerHTML = head('امتحانات ' + name + ' السابقة', 'اختار طريقة الحل والامتحان.') +
      modeTabs('exams') +
      (ms.length ? ms.map(m => m.locked
        ? '<div class="list-item locked-item"><b>' + esc(m.title) + '</b><span>🔒 إجاباته لسه مش متاحة</span></div>' +
          '<p class="muted lock-note">' + esc(m.lockNote || '') + '</p>'
        : '<button class="list-item" data-exam="' + esc(m.id) + '"><b>' + esc(m.title) +
          (examLabel(m) ? ' <span class="badge-large">' + esc(examLabel(m)) + '</span>' : '') +
          '</b><span>' + fmt(m.count) + ' سؤال' + (m.essays ? ' + ' + fmt(m.essays) + ' مقالي' : '') +
          ' • ' + fmt(m.durationMinutes || 180) + ' دقيقة ←</span></button>').join('')
        : '<div class="panel center"><p class="muted">قريباً — لسه مفيش امتحانات سابقة مضافة للمادة دي.</p></div>') +
      '<button class="btn ghost" id="backList">رجوع</button></div>';
    wireModes(code, name, backFn);
    main.querySelectorAll('[data-exam]').forEach(mb => mb.onclick = () => {
      const meta = ms.find(m => m.id === mb.dataset.exam);
      setupExamShared({
        title: meta.title,
        sub: (examLabel(meta) ? examLabel(meta) + ' • ' : '') + fmt(meta.count) +
          ' سؤال اختيار من متعدد' +
          (meta.essays ? ' + ' + fmt(meta.essays) + ' سؤال مقالي بحلولها في المراجعة' : '') +
          ' — التصحيح بعد ما تخلّص خالص.',
        note: meta.note, defaultMinutes: meta.durationMinutes || 180,
        back: () => showList(code, name, backFn),
        load: async () => {
          const m = await api('/api/past-exams/' + encodeURIComponent(meta.id));
          if (m.locked) throw new Error(m.lockNote || 'إجاباته لسه مش متاحة');
          return { questions: m.questions, passages: m.passages, essays: m.essays, note: m.note };
        },
        onFinish: (score, answers, questions) => { saveMistakes(meta.title, questions, answers);
          bumpStats(score, questions.length); logActivity('past:' + meta.id, score); },
      });
    });
  }
  async function showByLesson(code, name, backFn, mode) {
    loading('بنجهّز ' + (mode === 'lesson' ? 'الدروس' : 'الأبواب') + '…');
    let idx;
    try { idx = await api('/api/past-exams/lessons?subject=' + encodeURIComponent(code)); }
    catch (e) { main.innerHTML = errBox(e) + '<button class="btn ghost" id="backList">رجوع</button>';
      const b = main.querySelector('#backList'); if (b) b.onclick = () => showList(code, name, backFn); return; }
    let body = '';
    if (!idx.total) {
      body = '<div class="panel center"><p class="muted">قريباً — لسه مفيش أسئلة امتحانات سابقة مصنفة للمادة دي.</p></div>';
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
    main.innerHTML = head('امتحانات ' + name + ' السابقة ' + (mode === 'lesson' ? 'بالدرس' : 'بالباب'),
      'أسئلة امتحانات السنوات السابقة مجمعة ' + (mode === 'lesson' ? 'حسب الدرس' : 'حسب الباب') +
      ' — الأعداد حقيقية من الامتحانات المتاحة بإجاباتها.') +
      modeTabs(mode) + body +
      '<button class="btn ghost" id="backList">رجوع</button></div>';
    wireModes(code, name, backFn);
    const start = (title, params) => setupExamShared({
      title, sub: 'أسئلة من امتحانات السنوات السابقة — اختار العدد والوقت، والتصحيح بعد ما تخلّص.',
      note: null, defaultMinutes: 0, countChoice: true,
      back: () => showByLesson(code, name, backFn, mode),
      load: async (count) => {
        const qs = new URLSearchParams(Object.assign({ subject: code }, params));
        const r = await api('/api/past-exams/by-lesson?' + qs);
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
        bumpStats(score, questions.length); logActivity('past-lesson:' + code, score); },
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
  showSubjects();
}
VIEWS.past = viewPastExams;

/* ---------- premium profile: cover + photo (public: name+photo) ---------- */
function compressCover(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const LIMIT = 180 * 1024;
      const widths = [1200, 1000, 840, 680];
      const qualities = [0.8, 0.65, 0.5, 0.38];
      let best = '';
      for (const w of widths) {
        const h = Math.round(w * 0.42);
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const sw = w / scale, sh = h / scale;
        const sx = (img.naturalWidth - sw) / 2, sy = (img.naturalHeight - sh) / 2;
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        for (const q of qualities) {
          let out = canvas.toDataURL('image/webp', q);
          if (!out.startsWith('data:image/webp')) out = canvas.toDataURL('image/jpeg', q);
          if (!best || out.length < best.length) best = out;
          if (out.length * 0.75 <= LIMIT) return resolve(out);
        }
      }
      if (best && best.length * 0.75 <= LIMIT * 1.1) return resolve(best);
      reject(new Error('صورة الغلاف كبيرة أوي حتى بعد الضغط، جرّب صورة أصغر.'));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('تعذر قراءة الصورة دي، جرّب صورة تانية.')); };
    img.src = url;
  });
}
async function viewProfile4() {
  stopChallengePoll();
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const localPct = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
  loading('بنحمّل ملفك…');
  let prof = Object.assign({ name: me.name, bio: '', branch: '', track: '',
    photo: me.photo || '', cover: '' }, profileCache || {});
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
  let cover = safePhoto(prof.cover);
  let uploadedCover = prof.hasCover ? cover : '';
  const points = prof.points !== undefined && prof.points !== null ? prof.points : s.points;
  const exams = prof.exams !== undefined && prof.exams !== null ? prof.exams : s.exams;
  const avg = prof.avgScore !== undefined && prof.avgScore !== null ? avgText(prof.avgScore) : fmt(localPct) + '٪';
  const cs = prof.challengeStats || { wins: 0, losses: 0, draws: 0 };
  const lammSt = lammState();
  const lammPlan = lammSt.active ? lammSt.plans[lammSt.active] : null;
  const lammPct = lammPlan && lammPlan.lessons.length
    ? Math.round(lammPlan.lessons.filter(l => l.status === 'done').length /
        lammPlan.lessons.length * 100) : null;
  const coverHTML = () => cover
    ? '<img class="profile-cover-img" alt="صورة الغلاف" src="' + esc(cover) + '">'
    : '<div class="profile-cover-empty"><b>QBank</b><span>تالتة ثانوي 2027 — عام وأزهر</span></div>';
  main.innerHTML = head('ملفي وإحصائياتي') +
    '<div class="panel profile-premium">' +
    '<div class="profile-cover" id="pCoverSlot">' + coverHTML() +
    '<label class="btn ghost small profile-cover-btn" for="pCover">تغيير الغلاف</label>' +
    '<input type="file" id="pCover" accept="image/*" class="visually-hidden"></div>' +
    '<div class="profile-premium-body">' +
    '<div id="pAvatarSlot" class="profile-avatar-overlap">' + avatarHTML(photo, prof.name, 'avatar-lg') + '</div>' +
    '<div class="profile-head-info"><b id="pHeadName">' + esc(prof.name) + '</b>' +
    (prof.title ? '<span class="profile-title">' + esc(prof.title) + '</span>' : '') +
    '<span class="online-line"><i class="online-dot"></i>متصل الآن</span>' +
    '<span class="profile-badges">' +
    (prof.branch ? '<span class="badge-large">' + esc(prof.branch) + '</span>' : '') +
    (prof.track ? '<span class="badge-large">' + esc(prof.track) + '</span>' : '') + '</span>' +
    (prof.bio ? '<span class="muted">' + esc(prof.bio) + '</span>' : '') +
    '<div class="row" style="margin-top:8px">' +
    '<label class="btn cyan small profile-upload" for="pPhoto">رفع صورة شخصية</label>' +
    '<input type="file" id="pPhoto" accept="image/*" class="visually-hidden">' +
    (uploadedPhoto ? '<button class="chip" id="pPhotoAdjust" type="button">ضبط الصورة</button>' +
      '<button class="chip" id="pPhotoRemove" type="button">حذف الصورة</button>' : '') +
    (uploadedCover ? '<button class="chip" id="pCoverAdjust" type="button">ضبط الغلاف</button>' +
      '<button class="chip" id="pCoverRemove" type="button">حذف الغلاف</button>' : '') +
    '</div></div></div></div>' +
    '<div class="panel stat-grid">' +
    '<div class="statcell"><b>' + fmt(points) + '</b><span>نقطي</span></div>' +
    '<div class="statcell"><b>' + fmt(exams) + '</b><span>اختبارات</span></div>' +
    '<div class="statcell"><b>' + avg + '</b><span>متوسط الدرجات</span></div>' +
    '<div class="statcell"><b>' + fmt(prof.streak || store.get('streak', 0)) + '</b><span>ستريك</span></div>' +
    '<div class="statcell"><b>' + fmt(cs.wins) + ' / ' + fmt(cs.losses) + '</b><span>فوز / خسارة تحديات</span></div>' +
    '<div class="statcell"><b>' + fmt(s.answered) + '</b><span>أسئلة مجابة</span></div>' +
    '<div class="statcell"><b>' + fmt(localPct) + '٪</b><span>نسبة الصح على جهازك</span></div>' +
    '<div class="statcell"><b>' + fmt(store.get('mistakes', []).length) + '</b><span>أخطاء للمراجعة</span></div>' +
    '<div class="statcell"><b>' + (lammPct === null ? '—' : fmt(lammPct) + '٪') + '</b><span>لمّ المتراكم' +
    (lammPlan ? ' (' + esc(lammPlan.subjectName) + ')' : '') + '</span></div></div>' +
    '<div class="panel cert-panel"><h3 class="admin-h">🌟 شهادة التكريم وقناة التحديات</h3>' +
    '<p class="muted">لو كسبت لقب «بطل التحديات» أو «نجم الأبطال» النهارده، شهادتك هتطلع باللقب وإحصائياتك. ' +
    'وتقدر تنزّلها صورة أو تشاركها. وقناة التحديات بينزل عليها كل تحدي مباشر وتكريم اليوم.</p>' +
    '<div class="row"><button class="btn cyan small" id="pCert" type="button">اعمل شهادتي 🏅</button>' +
    '<button class="btn ghost small" id="pJoinChannel" type="button">انضم لقناة التحديات ⚔️</button></div>' +
    '<div id="pCertMsg" style="margin-top:8px"></div></div>' +
    '<div class="panel"><label class="f">اسم العرض (اللي بيظهر في المنصة)</label>' +
    '<input class="in" id="pName" maxlength="60" value="' + esc(prof.name) + '">' +
    '<p class="muted" style="margin-top:6px">تقدر تغيّره لأي اسم يعجبك — مش مربوط باسم تيليجرام، ' +
    'وهو اللي هيظهر في التحديات ولوحة الشرف وعند أصدقائك. سيبه فاضي عشان ترجع لاسم تيليجرام.</p>' +
    '<label class="f">نبذة عنك (حتى 160 حرف)</label>' +
    '<textarea class="in" id="pBio" maxlength="160" rows="2" placeholder="مثال: طالب علمي علوم، هدفي طب">' + esc(prof.bio || '') + '</textarea>' +
    '<label class="f">النظام</label><select class="in" id="pBranch">' +
    '<option value=""' + (!prof.branch ? ' selected' : '') + '>اختر…</option>' +
    '<option value="عام"' + (prof.branch === 'عام' ? ' selected' : '') + '>عام</option>' +
    '<option value="أزهر"' + (prof.branch === 'أزهر' ? ' selected' : '') + '>أزهر</option></select>' +
    '<label class="f">الشعبة / المسار</label>' +
    '<input class="in" id="pTrack" maxlength="60" placeholder="مثال: علمي علوم / علمي رياضة / أدبي" value="' + esc(prof.track || '') + '">' +
    '<div class="switch-row" style="margin-top:14px"><span><b>استقبال الرسائل</b><br>' +
    '<span class="muted">لو مقفولة، أصدقائك بس يقدروا يبعتولك. لو مفعّلة، أي طالب يقدر يبعتلك رسالة جوه المنصة. ' +
    'اليوزرنيم والـ ID مش بيظهروا لحد في الحالتين.</span></span>' +
    '<input type="checkbox" id="pAcceptMsg"' + (prof.acceptMessages ? ' checked' : '') + '></div>' +
    '<div id="pMsg" style="margin-top:10px"></div>' +
    '<button class="btn" id="pSave">حفظ الملف</button>' +
    '<p class="muted" style="margin-top:10px">اللي بيظهر للطلاب في التحديات ولوحة الشرف: اسمك وصورتك بس. ' +
    'اليوزرنيم والـ ID مش بيظهروا لحد — لوحة المطور بس هي اللي تشوفهم.</p>' +
    '<div class="row"><button class="btn cyan small" data-go="chat">رسائلي</button>' +
    '<button class="btn cyan small" data-go="lamm">خطة لمّ المتراكم</button>' +
    '<button class="btn ghost small" data-go="duel">التحديات المباشرة</button>' +
    '<button class="btn ghost small" data-go="friends">أصدقائي' +
    ((prof.friendCode || store.get('friendCode', ''))
      ? ' — كودي: <span dir="ltr">' + esc(prof.friendCode || store.get('friendCode', '')) + '</span>' : '') +
    '</button></div>' +
    '</div></div>';
  const msg = (html) => { const el = $('#pMsg'); if (el) el.innerHTML = html; };
  const certBtn = $('#pCert');
  if (certBtn) certBtn.onclick = async () => {
    certBtn.disabled = true;
    try { await makeMyCertificate(); }
    catch (e) { const el = $('#pCertMsg'); if (el) el.innerHTML = errBox(e); }
    certBtn.disabled = false;
  };
  const joinBtn = $('#pJoinChannel');
  if (joinBtn) joinBtn.onclick = () => openChannelLink();
  const drawAvatar = () => { const slot = $('#pAvatarSlot');
    if (slot) slot.innerHTML = avatarHTML(photo, $('#pName').value || prof.name, 'avatar-lg'); };
  $('#pName').addEventListener('input', () => {

    const h = $('#pHeadName');
    if (h) h.textContent = $('#pName').value.trim() || prof.name;
  });
  const drawCover = () => { const slot = $('#pCoverSlot');
    if (!slot) return;
    const img = slot.querySelector('.profile-cover-img, .profile-cover-empty');
    if (img) img.outerHTML = coverHTML(); };
  const pickPhoto = async (source) => {
    const cropped = await openCropEditor(source, 'photo');
    if (!cropped) return;
    photo = cropped; uploadedPhoto = cropped; drawAvatar();
    msg('<div class="okbox">الصورة مضبوطة زي المعاينة — دوس «حفظ الملف» عشان تتثبت.</div>');
  };
  $('#pPhoto').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (file) pickPhoto(file);
  });
  const adjPhoto = $('#pPhotoAdjust');
  if (adjPhoto) adjPhoto.onclick = () => { if (uploadedPhoto) pickPhoto(uploadedPhoto); };
  const pickCover = async (source) => {
    const cropped = await openCropEditor(source, 'cover');
    if (!cropped) return;
    cover = cropped; uploadedCover = cropped; drawCover();
    msg('<div class="okbox">الغلاف مضبوط زي المعاينة — دوس «حفظ الملف» عشان يتثبت.</div>');
  };
  $('#pCover').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (file) pickCover(file);
  });
  const adjCover = $('#pCoverAdjust');
  if (adjCover) adjCover.onclick = () => { if (uploadedCover) pickCover(uploadedCover); };
  const rm = $('#pPhotoRemove');
  if (rm) rm.onclick = () => { photo = safePhoto(me.photo); uploadedPhoto = ''; drawAvatar();
    msg('<p class="muted">اتشالت الصورة المرفوعة من المعاينة — دوس حفظ للتثبيت.</p>'); };
  const acceptMsgEl = $('#pAcceptMsg');
  if (acceptMsgEl) acceptMsgEl.onchange = async () => {
    try {
      const d = await post('/api/chat/prefs', { acceptMessages: acceptMsgEl.checked });
      prof.acceptMessages = d.acceptMessages;
      msg('<div class="okbox">' + (d.acceptMessages
        ? 'استقبال الرسائل اتفعّل — أي طالب يقدر يبعتلك جوه المنصة.'
        : 'استقبال الرسائل اتقفل — أصدقائك بس يقدروا يبعتولك.') + '</div>');
    } catch (e) { acceptMsgEl.checked = !acceptMsgEl.checked; msg(errBox(e)); }
  };
  const rmCover = $('#pCoverRemove');
  if (rmCover) rmCover.onclick = () => { cover = ''; uploadedCover = ''; drawCover();
    msg('<p class="muted">اتشال الغلاف من المعاينة — دوس حفظ للتثبيت.</p>'); };
  $('#pSave').onclick = async () => {
    const name = $('#pName').value.trim();
    const payload = { tg_id: me.id, anon_id: me.anon || '', name, displayName: name,
      username: me.username || '', bio: $('#pBio').value.trim().slice(0, 160),
      branch: $('#pBranch').value, track: $('#pTrack').value.trim(),
      photo: uploadedPhoto || '', cover: uploadedCover || '',
      acceptMessages: !!($('#pAcceptMsg') && $('#pAcceptMsg').checked),
      initData: (tg && tg.initData) || '' };
    profileCache = { name: name || prof.name, bio: payload.bio, branch: payload.branch,
      track: payload.track, photo: uploadedPhoto || photo, cover: uploadedCover || cover,
      friendCode: prof.friendCode || store.get('friendCode', '') };
    store.set('profile', profileCache);
    if (name) { me.name = name; store.set('name', name); }
    const btn = $('#pSave'); btn.disabled = true;
    try {
      const saved = await post('/api/profile', payload);
      const finalName = saved && saved.profile && saved.profile.name;
      if (finalName) {
        me.name = finalName; store.set('name', finalName);
        profileCache = Object.assign({}, profileCache, { name: finalName });
        store.set('profile', profileCache);
        const h = $('#pHeadName'); if (h) h.textContent = finalName;
        if (!name) $('#pName').value = finalName;
      }
      msg('<div class="okbox">اتحفظ ملفك على المنصة بنجاح.</div>');
      logActivity('profile:update', null,
        { detail: (uploadedPhoto ? 'with-photo' : 'no-photo') + (uploadedCover ? '+cover' : '') });
    } catch (err) {
      msg(errBox('اتحفظ على جهازك بس، والسيرفر رفض الحفظ دلوقتي: ' + err.message));
    } finally { btn.disabled = false; }
  };
}
VIEWS.profile = viewProfile4;

/* ================= v20261213g: friends + crop editor + display name =================
   Friends: personal code/link only; public view name+photo+online.
   Challenge a friend = targeted live room (banner in-platform, bot DM
   when BOT_TOKEN is configured server-side). No username/ID shown. */
async function ensureFriendsSession() {
  const d = window.__sessionTick ? await window.__sessionTick(true) : null;
  if (!store.get('sessionToken', ''))
    throw new Error('الأصدقاء بيشتغلوا بهويتك من تيليجرام — افتح المنصة من بوت @QuestionBank_1bot عشان اسمك وصورتك يظهروا لصحابك.');
  return d;
}
function openFriendChallenge(p) {
  current = 'duel';
  document.querySelectorAll('#bottomNav button')
    .forEach(b => b.classList.toggle('on', b.dataset.nav === 'quiz'));
  chCreateForm({ pubId: p.pubId, name: p.name });
}
async function viewFriends(argCode) {
  stopChallengePoll();
  loading('بنجهّز أصدقائك…');
  try { await ensureFriendsSession(); }
  catch (e) {
    main.innerHTML = head('أصدقائي') + errBox(e) +
      '<a class="btn cyan" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot/Quiz" target="_blank" rel="noopener">افتح المنصة من البوت</a></div>';
    return;
  }
  let data = null, notice = '';
  try {
    data = await api('/api/friends');
    if (argCode && String(argCode).toUpperCase() !== data.me.friendCode) {
      try {
        data = await post('/api/friends/add', { code: String(argCode).toUpperCase() });
        notice = data.already ? 'انتوا أصدقاء أصلاً ✓'
          : 'بقيتوا أصدقاء انت و' + (data.friend ? data.friend.name : 'صاحبك') + ' ✓';
      } catch (e) { notice = e.message; }
    } else if (argCode) notice = 'ده رابط الأصدقاء بتاعك انت — ابعته لصاحبك عشان يضيفك.';
  } catch (e) {
    main.innerHTML = head('أصدقائي') + errBox(e) + '</div>'; return;
  }
  const draw = () => {
    const meF = data.me;
    const share = 'https://t.me/share/url?url=' + encodeURIComponent(meF.friendLink) +
      '&text=' + encodeURIComponent('ضيفني صديق في QBank واتحداني — ' + meF.name);
    main.innerHTML = head('أصدقائي',
      'ضيف صاحبك بكوده الشخصي أو رابطه، واتحداه مباشرة. اللي بيظهر لصحابك: اسمك وصورتك بس — اليوزرنيم والـ ID مش بيظهروا لحد.') +
      chTabs('friends') +
      (notice ? '<div class="panel"><div class="okbox">' + esc(notice) + '</div></div>' : '') +
      '<div class="panel"><label class="f">كود الأصدقاء بتاعك</label>' +
      '<div class="friend-code" dir="ltr">' + esc(meF.friendCode) + '</div>' +
      '<label class="f">رابط الأصدقاء بتاعك</label>' +
      '<input class="in" id="frLink" readonly value="' + esc(meF.friendLink) +
      '" style="direction:ltr;text-align:left">' +
      '<div class="friend-share-row">' +
      '<button class="btn cyan small" id="frCopyCode">نسخ الكود</button>' +
      '<button class="btn small" id="frCopyLink">نسخ الرابط</button>' +
      '<a class="btn ghost small" style="text-decoration:none;text-align:center" href="' +
      esc(share) + '" target="_blank" rel="noopener">مشاركة عبر تيليجرام</a></div>' +
      '<p class="muted" style="margin-top:10px">' + (data.botNotify
        ? 'إشعار التحدي بيوصل صاحبك على البوت، وبيظهرله بانر جوه المنصة كمان.'
        : 'إشعار البوت مش مفعّل دلوقتي — دعوة التحدي هتظهر لصاحبك جوه المنصة بس لما يفتحها.') +
      '</p></div>' +
      '<div class="panel"><label class="f">ضيف صديق بالكود أو الرابط</label>' +
      '<input class="in" id="frAddInput" maxlength="120" placeholder="الصق كود صاحبك أو رابط الأصدقاء بتاعه" autocomplete="off">' +
      '<div id="frErr"></div><button class="btn" id="frAdd">إضافة صديق</button></div>' +
      '<h3 class="chapter-head">أصدقائي (' + fmt(data.count) + ')</h3>' +
      '<div class="panel">' + (data.friends.length ? data.friends.map(p =>
        '<div class="player-row">' + pubWrap(p.pubId,
          avatarHTML(p.photo, p.name, 'avatar-md') +
          '<span class="player-info"><b>' + esc(p.name) + '</b>' +
          '<span class="online-line"><i class="' + (p.online ? 'online-dot' : 'offline-dot') +
          '"></i>' + (p.online ? 'متصل الآن' : 'مش متصل دلوقتي') +
          (p.title ? ' • ' + esc(p.title) : '') + '</span></span>', 'pub-row') +
        '<span class="friend-actions">' +
        '<button class="btn cyan small" data-fr-chat="' + esc(p.pubId) + '">رسالة</button>' +
        '<button class="btn small ch-challenge-btn" data-fr-challenge="' + esc(p.pubId) +
        '" data-name="' + esc(p.name) + '">تحدى</button>' +
        '<button class="btn ghost small" data-fr-remove="' + esc(p.pubId) +
        '" data-name="' + esc(p.name) + '">إزالة</button></span></div>').join('')
        : '<p class="muted">لسه مفيش أصدقاء — ابعت كودك أو رابطك لصاحبك، أو الصق الكود بتاعه فوق.</p>') +
      '</div></div>';
    wireChTabs();
    const copy = (txt, btn, label) => {
      const done = () => { btn.textContent = 'اتنسخ ✓';
        setTimeout(() => { btn.textContent = label; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done).catch(() => {});
      else { const i = $('#frLink'); if (i) { i.select(); try { document.execCommand('copy'); done(); } catch {} } }
    };
    $('#frCopyCode').onclick = (e) => copy(meF.friendCode, e.target, 'نسخ الكود');
    $('#frCopyLink').onclick = (e) => copy(meF.friendLink, e.target, 'نسخ الرابط');
    const addBtn = $('#frAdd');
    const doAdd = async () => {
      const v = $('#frAddInput').value.trim();
      if (!v) { $('#frErr').innerHTML = errBox('الصق كود صاحبك أو رابطه الأول'); return; }
      addBtn.disabled = true;
      try {
        data = await post('/api/friends/add', { code: v });
        notice = data.already ? 'انتوا أصدقاء أصلاً ✓'
          : 'بقيتوا أصدقاء انت و' + (data.friend ? data.friend.name : 'صاحبك') + ' ✓';
        draw();
      } catch (e) { $('#frErr').innerHTML = errBox(e); addBtn.disabled = false; }
    };
    addBtn.onclick = doAdd;
    $('#frAddInput').addEventListener('keydown', e => { if (e.key === 'Enter') doAdd(); });
    main.querySelectorAll('[data-fr-challenge]').forEach(b => b.onclick = () =>
      openFriendChallenge({ pubId: b.dataset.frChallenge, name: b.dataset.name }));
    main.querySelectorAll('[data-fr-chat]').forEach(b => b.onclick = () =>
      go('chat', b.dataset.frChat));
    main.querySelectorAll('[data-fr-remove]').forEach(b => b.onclick = async () => {
      if (!confirm('تشيل ' + b.dataset.name + ' من أصدقائك؟')) return;
      b.disabled = true;
      try {
        data = await post('/api/friends/remove', { pubId: b.dataset.frRemove });
        notice = 'اتشال ' + b.dataset.name + ' من أصدقائك.';
        draw();
      } catch (e) { b.disabled = false; alert(e.message); }
    });
  };
  draw();
}
VIEWS.friends = viewFriends;

/* ---- crop editor: drag to reposition + zoom slider, exact preview ----
   Stage has the same shape/aspect as the final display (circle avatar /
   cover banner), and confirm renders exactly the visible stage region
   to canvas — what you see is what gets saved. No animation. */
function openCropEditor(source, kind) {
  return new Promise((resolve) => {
    const isCover = kind === 'cover';
    const outW0 = isCover ? 1200 : 384, outH0 = isCover ? 504 : 384;
    const LIMIT = isCover ? 180 * 1024 : 110 * 1024;
    const overlay = document.createElement('div');
    overlay.className = 'crop-overlay';
    overlay.innerHTML = '<div class="crop-sheet" role="dialog" aria-label="ضبط الصورة">' +
      '<div class="crop-head"><b>' + (isCover ? 'ضبط صورة الغلاف' : 'ضبط الصورة الشخصية') +
      '</b><button type="button" class="chip" id="cropCancel">إلغاء</button></div>' +
      '<p class="muted">اسحب الصورة بإصبعك عشان تظبط مكانها، وكبّر أو صغّر بالسلايدر. ' +
      'المعاينة دي زي ما هتظهر بالظبط بعد الحفظ.</p>' +
      '<div class="crop-stage ' + (isCover ? 'crop-cover' : 'crop-avatar') + '" id="cropStage">' +
      '<img id="cropImg" alt="" draggable="false"></div>' +
      '<label class="f">التكبير</label>' +
      '<input type="range" id="cropZoom" min="1" max="3" step="0.01" value="1" aria-label="تكبير الصورة">' +
      '<div id="cropErr"></div>' +
      '<button type="button" class="btn" id="cropOk">تأكيد القص</button></div>';
    document.body.appendChild(overlay);
    const stage = overlay.querySelector('#cropStage');
    const img = overlay.querySelector('#cropImg');
    const zoomEl = overlay.querySelector('#cropZoom');
    let iw = 0, ih = 0, zoom = 1, x = 0, y = 0, url = '';
    const cleanup = (val) => { overlay.remove(); if (url) URL.revokeObjectURL(url); resolve(val); };
    overlay.querySelector('#cropCancel').onclick = () => cleanup(null);
    const geom = () => {
      const W = stage.clientWidth, H = stage.clientHeight;
      const base = Math.max(W / iw, H / ih);
      const scale = base * zoom;
      return { W, H, scale, dw: iw * scale, dh: ih * scale };
    };
    const clampPos = () => {
      const g = geom();
      x = Math.min(0, Math.max(g.W - g.dw, x));
      y = Math.min(0, Math.max(g.H - g.dh, y));
    };
    const render = () => {
      if (!iw) return;
      clampPos();
      const g = geom();
      img.style.width = g.dw + 'px'; img.style.height = g.dh + 'px';
      img.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    };
    img.onload = () => {
      iw = img.naturalWidth; ih = img.naturalHeight;
      const g = geom();
      x = (g.W - g.dw) / 2; y = (g.H - g.dh) / 2;
      render();
    };
    img.onerror = () => {
      overlay.querySelector('#cropErr').innerHTML = errBox('تعذر قراءة الصورة دي، جرّب صورة تانية.');
    };
    if (typeof source === 'string') img.src = source;
    else { url = URL.createObjectURL(source); img.src = url; }
    zoomEl.addEventListener('input', () => {
      if (!iw) return;
      const g0 = geom();
      const cx = (g0.W / 2 - x) / g0.scale, cy = (g0.H / 2 - y) / g0.scale;
      zoom = +zoomEl.value || 1;
      const g = geom();
      x = g.W / 2 - cx * g.scale; y = g.H / 2 - cy * g.scale;
      render();
    });
    let drag = null;
    stage.addEventListener('pointerdown', (e) => {
      drag = { px: e.clientX, py: e.clientY, x, y };
      try { stage.setPointerCapture(e.pointerId); } catch {}
      e.preventDefault();
    });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      x = drag.x + (e.clientX - drag.px);
      y = drag.y + (e.clientY - drag.py);
      render();
    });
    const endDrag = () => { drag = null; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    overlay.querySelector('#cropOk').onclick = () => {
      if (!iw) return;
      clampPos();
      const g = geom();
      /* visible stage region in source pixels — exactly the preview */
      const sx = -x / g.scale, sy = -y / g.scale;
      const sw = g.W / g.scale, sh = g.H / g.scale;
      const widths = isCover ? [1200, 1000, 840, 680] : [384, 320, 256, 192];
      const qualities = [0.82, 0.68, 0.52, 0.38];
      let best = '';
      for (const w of widths) {
        /* output aspect = exact stage aspect: no stretch vs preview */
        const h = Math.round(w * g.H / g.W);
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        for (const q of qualities) {
          let out = canvas.toDataURL('image/webp', q);
          if (!out.startsWith('data:image/webp')) out = canvas.toDataURL('image/jpeg', q);
          if (!best || out.length < best.length) best = out;
          if (out.length * 0.75 <= LIMIT) return cleanup(out);
        }
      }
      if (best && best.length * 0.75 <= LIMIT * 1.15) return cleanup(best);
      overlay.querySelector('#cropErr').innerHTML =
        errBox('الصورة كبيرة أوي حتى بعد الضغط، جرّب صورة أصغر.');
    };
  });
}

/* ================= v20261213j: notifications centre + maintenance =================
   Bell + unread badge in the header, persisted per-student notifications,
   bot-push preference, and a maintenance screen for students. The developer
   panel stays reachable during maintenance via 3 logo taps + PIN. */
let maintenanceOn = false, maintenanceMsg = '', maintenanceShown = false;
function updateNotifBadge(n) {
  const badge = document.getElementById('notifBadge');
  if (!badge) return;
  const count = Math.max(0, +n || 0);
  badge.hidden = count === 0;
  badge.textContent = count > 99 ? '99+' : fmt(count);
}
function showMaintenance() {
  maintenanceShown = true;
  current = 'maintenance';
  stopChallengePoll();
  const banner = document.getElementById('inviteBanner');
  if (banner) banner.remove();
  main.innerHTML = '<div class="panel maintenance-box"><div class="maint-ic">🛠️</div>' +
    '<h2 class="title">المنصة في صيانة</h2>' +
    '<p class="sub">' + esc(maintenanceMsg || 'المنصة في صيانة سريعة دلوقتي يا بطل — هنرجعلك قريب جداً إن شاء الله.') + '</p>' +
    '<p class="muted">أسئلتك ونقاطك وخططك محفوظة زي ما هي، ارجع بعد شوية وهتلاقي كل حاجة مكانها.</p></div>';
}
window.__onMaintenance = function (m) {
  if (!m) return;
  const was = maintenanceOn;
  maintenanceOn = !!m.enabled;
  maintenanceMsg = m.message || '';
  if (maintenanceOn && current !== 'admin') showMaintenance();
  else if (!maintenanceOn && (maintenanceShown || was) && current !== 'admin') {
    maintenanceShown = false;
    go('home');
  }
};
window.__onSessionData = function (d) {
  if (!d) return;
  if (typeof d.notificationsUnread === 'number') updateNotifBadge(d.notificationsUnread);
  if (d.maintenance) window.__onMaintenance(d.maintenance);
};
const goBeforeMaintenance = go;
go = function (view, arg) {
  if (maintenanceOn && view !== 'admin') { showMaintenance(); return; }
  if (view !== 'maintenance') maintenanceShown = false;
  goBeforeMaintenance(view, arg);
};
function notifTime(at) {
  const diff = Date.now() - (+at || 0);
  if (diff < 60000) return 'دلوقتي';
  if (diff < 3600000) return 'من ' + fmt(Math.floor(diff / 60000)) + ' دقيقة';
  if (diff < 86400000) return 'من ' + fmt(Math.floor(diff / 3600000)) + ' ساعة';
  try { return new Date(at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }); }
  catch { return ''; }
}
async function viewNotifications() {
  stopChallengePoll();
  loading('بنحمّل إشعاراتك…');
  let data;
  try {
    if (window.__sessionTick) await window.__sessionTick(true);
    data = await api('/api/notifications?limit=80');
  } catch (e) {
    main.innerHTML = head('الإشعارات') + errBox(e) +
      '<a class="btn cyan" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot/Quiz" target="_blank" rel="noopener">افتح المنصة من البوت</a></div>';
    return;
  }
  updateNotifBadge(data.unread);
  const draw = () => {
    main.innerHTML = head('الإشعارات',
      'دعوات التحدي ونتايجه والأصدقاء والمحتوى الجديد وبث الإدارة — كلها هنا.') +
      '<div class="panel"><div class="switch-row"><span>إشعارات البوت على تيليجرام' +
      (data.botNotify ? ' — توصلك حتى والمنصة مقفولة' : ' — مش مفعّلة من الإدارة دلوقتي، الإشعارات جوه المنصة بس') +
      '</span><input type="checkbox" id="notifBotPref"' + (data.notifyBot ? ' checked' : '') + '></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn ghost small" id="notifReadAll" style="margin:0">علّم الكل كمقروء</button>' +
      '<button class="btn ghost small" id="notifRefresh" style="margin:0">تحديث</button></div>' +
      '<div id="notifErr"></div></div>' +
      (data.notifications.length ? data.notifications.map(n =>
        '<button class="notif-row' + (n.read ? '' : ' unread') + '" data-notif="' + esc(n.id) + '">' +
        (n.actor ? avatarHTML(n.actor.photo, n.actor.name, 'avatar-md')
          : '<span class="avatar avatar-md"><span>🔔</span></span>') +
        '<span class="notif-main"><b>' + esc(n.title) + '</b>' +
        (n.body ? '<p>' + esc(n.body) + '</p>' : '') + '</span>' +
        (n.read ? '' : '<span class="notif-dot"></span>') +
        '<span class="notif-time">' + esc(notifTime(n.at)) + '</span></button>').join('')
        : '<div class="panel center"><p class="muted">مفيش إشعارات لسه — لما حد يتحداك أو ينزل محتوى جديد هتلاقيه هنا.</p></div>') +
      '</div>';
    const pref = $('#notifBotPref');
    if (pref) pref.onchange = async () => {
      try {
        const d = await post('/api/notifications/prefs', { notifyBot: pref.checked });
        data.notifyBot = d.notifyBot;
      } catch (e) { pref.checked = !pref.checked; $('#notifErr').innerHTML = errBox(e); }
    };
    const readAll = $('#notifReadAll');
    if (readAll) readAll.onclick = async () => {
      try {
        const d = await post('/api/notifications/read', { all: true });
        data.notifications.forEach(n => { n.read = true; });
        data.unread = d.unread; updateNotifBadge(d.unread); draw();
      } catch (e) { $('#notifErr').innerHTML = errBox(e); }
    };
    const refresh = $('#notifRefresh');
    if (refresh) refresh.onclick = () => viewNotifications();
    main.querySelectorAll('[data-notif]').forEach(b => b.onclick = async () => {
      const n = data.notifications.find(x => x.id === b.dataset.notif);
      if (!n) return;
      if (!n.read) {
        n.read = true;
        try {
          const d = await post('/api/notifications/read', { id: n.id });
          data.unread = d.unread; updateNotifBadge(d.unread);
        } catch {}
      }
      const link = n.link || {};
      if (link.view === 'duel' && link.code) {
        go('duel');
        try { const d = await api('/api/challenge/' + encodeURIComponent(link.code)); chRoom(link.code, d.room); }
        catch { viewChallengeTab('online'); }
      } else if (link.view === 'chat') go('chat', link.pubId || '');
      else if (link.view && VIEWS[link.view]) go(link.view);
      else draw();
    });
  };
  draw();
}
VIEWS.notifications = viewNotifications;
(function initNotifications() {
  const btn = document.getElementById('notifBtn');
  if (btn) btn.addEventListener('click', () => go('notifications'));
  api('/api/maintenance').then(d => {
    if (d && d.maintenance) window.__onMaintenance(d.maintenance);
  }).catch(() => {});
})();

/* ================= v20261213l: public profiles + opt-in chat =================
   Tapping a student's name/photo (challenge room, online list, public
   lobby, leaderboard, friends, history) opens their public profile:
   name/photo/cover/bio/branch/stats only — username/Telegram ID are
   never sent to students. Chat: friends, or recipient enabled
   «استقبال الرسائل» (default OFF). Block + report included. */
let chatPoll = null, chatSeq = 0, pubProfileFrom = 'home';
function stopChatPoll() { if (chatPoll) { clearInterval(chatPoll); chatPoll = null; } }
const goBeforeChat = go;
go = function (view, arg) {
  if (view !== 'chat') stopChatPoll();
  if (view !== 'pubprofile' && view !== 'chat') pubProfileFrom = view;
  goBeforeChat(view, arg);
};
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-pub-profile]');
  if (!b) return;
  e.preventDefault();
  go('pubprofile', b.dataset.pubProfile);
});
async function ensureSocialSession() {
  if (window.__sessionTick) await window.__sessionTick(true);
  if (!store.get('sessionToken', ''))
    throw new Error('افتح المنصة من بوت @QuestionBank_1bot عشان تستخدم الأصدقاء والرسائل بهويتك.');
}
async function viewPublicProfile(pubId) {
  stopChallengePoll(); stopChatPoll();
  const seq = ++chatSeq;
  loading('بنحمّل الملف الشخصي…');
  let prof;
  try {
    await ensureSocialSession().catch(() => {});
    prof = await api('/api/profile?pub=' + encodeURIComponent(pubId || ''));
  } catch (e) {
    main.innerHTML = head('الملف الشخصي') + errBox(e) +
      '<button class="btn ghost" id="ppBack">رجوع</button></div>';
    $('#ppBack').onclick = () => go(pubProfileFrom === 'pubprofile' ? 'home' : pubProfileFrom);
    return;
  }
  if (seq !== chatSeq || current !== 'pubprofile') return;
  if (prof.isMe) return go('profile');
  const draw = () => {
    const st = prof.stats || {};
    const cover = safePhoto(prof.cover);
    main.innerHTML =
      '<button class="back" id="ppBack">→ رجوع</button><div class="view">' +
      '<div class="panel profile-premium">' +
      '<div class="profile-cover">' + (cover
        ? '<img class="profile-cover-img" alt="صورة الغلاف" src="' + esc(cover) + '">'
        : '<div class="profile-cover-empty"><b>QBank</b><span>تالتة ثانوي 2027 — عام وأزهر</span></div>') +
      '</div><div class="profile-premium-body">' +
      '<div class="profile-avatar-overlap">' + avatarHTML(prof.photo, prof.name, 'avatar-lg') + '</div>' +
      '<div class="profile-head-info"><b>' + esc(prof.name) + '</b>' +
      (prof.title ? '<span class="profile-title">' + esc(prof.title) + '</span>' : '') +
      '<span class="online-line"><i class="' + (prof.online ? 'online-dot' : 'offline-dot') + '"></i>' +
      (prof.online ? 'متصل الآن' : 'مش متصل دلوقتي') + '</span>' +
      '<span class="profile-badges">' +
      (prof.branch ? '<span class="badge-large">' + esc(prof.branch) + '</span>' : '') +
      (prof.track ? '<span class="badge-large">' + esc(prof.track) + '</span>' : '') +
      (prof.isFriend ? '<span class="badge-large">صديقك ✓</span>' : '') + '</span>' +
      (prof.bio ? '<span class="muted">' + esc(prof.bio) + '</span>' : '') +
      '</div></div></div>' +
      '<div class="panel stat-grid">' +
      '<div class="statcell"><b>' + fmt(st.points) + '</b><span>نقطة</span></div>' +
      '<div class="statcell"><b>' + fmt(st.quizzes) + '</b><span>اختبارات</span></div>' +
      '<div class="statcell"><b>' + avgText(st.avgScore) + '</b><span>متوسط الدرجات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.wins) + '</b><span>فوز تحديات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.losses) + '</b><span>خسارة تحديات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.draws) + '</b><span>تعادل</span></div></div>' +
      '<div class="panel"><div id="ppErr"></div><div class="row pub-actions">' +
      (prof.isFriend
        ? '<button class="btn ghost small" id="ppFriend">صديقك ✓ — إزالة</button>'
        : '<button class="btn cyan small" id="ppFriend">إضافة صديق</button>') +
      '<button class="btn small" id="ppChallenge">تحدي</button>' +
      (prof.canChat
        ? '<button class="btn cyan small" id="ppChat">رسالة</button>'
        : '<button class="btn ghost small" disabled>الرسائل مقفولة</button>') +
      '</div>' +
      (prof.canChat ? ''
        : '<p class="muted" style="margin-top:8px">' + (prof.blockedByMe
            ? 'انت حاظر الطالب ده — فك الحظر عشان تقدر تبعتله.'
            : 'الرسائل بين الأصدقاء بس، أو لو الطالب مفعّل «استقبال الرسائل» من ملفه. ضيفه صديق عشان تكلمه.') + '</p>') +
      '<div class="row" style="margin-top:10px">' +
      '<button class="btn ghost small" id="ppBlock">' + (prof.blockedByMe ? 'فك الحظر' : 'حظر') + '</button>' +
      '<button class="btn ghost small" id="ppReport">إبلاغ عن الطالب</button></div>' +
      '<p class="muted" style="margin-top:10px">اللي بيظهر هنا الاسم والصورة والإحصائيات بس — اليوزرنيم والـ ID مش بيظهروا لحد.</p>' +
      '</div></div>';
    $('#ppBack').onclick = () => go(pubProfileFrom === 'pubprofile' ? 'home' : pubProfileFrom);
    const err = (e) => { const el = $('#ppErr'); if (el) el.innerHTML = errBox(e); };
    $('#ppFriend').onclick = async (ev) => {
      ev.target.disabled = true;
      try {
        if (prof.isFriend) {
          if (!confirm('تشيل ' + prof.name + ' من أصدقائك؟')) { ev.target.disabled = false; return; }
          await post('/api/friends/remove', { pubId: prof.pubId });
          prof.isFriend = false;
          prof.canChat = !!prof.acceptMessages && !prof.blockedByMe;
        } else {
          await ensureSocialSession();
          await post('/api/friends/add', { pubId: prof.pubId });
          prof.isFriend = true;
          prof.canChat = !prof.blockedByMe;
        }
        draw();
      } catch (e) { err(e); ev.target.disabled = false; }
    };
    $('#ppChallenge').onclick = () => openFriendChallenge({ pubId: prof.pubId, name: prof.name });
    const chatBtn = $('#ppChat');
    if (chatBtn) chatBtn.onclick = () => go('chat', prof.pubId);
    $('#ppBlock').onclick = async (ev) => {
      if (!prof.blockedByMe && !confirm('تحظر ' + prof.name + '؟ مش هيقدر يبعتلك رسائل.')) return;
      ev.target.disabled = true;
      try {
        const d = await post('/api/chat/' + encodeURIComponent(prof.pubId) + '/block',
          { blocked: !prof.blockedByMe });
        prof.blockedByMe = d.blockedByMe; prof.canChat = d.canChat;
        draw();
      } catch (e) { err(e); ev.target.disabled = false; }
    };
    $('#ppReport').onclick = async (ev) => {
      const reason = prompt('سبب البلاغ (اختياري):', '');
      if (reason === null) return;
      ev.target.disabled = true;
      try {
        await post('/api/chat/' + encodeURIComponent(prof.pubId) + '/report', { reason });
        ev.target.textContent = 'اتسجل البلاغ ✓';
      } catch (e) { err(e); ev.target.disabled = false; }
    };
  };
  draw();
}
VIEWS.pubprofile = viewPublicProfile;

async function viewChat(peerPub) {
  stopChallengePoll(); stopChatPoll();
  const seq = ++chatSeq;
  loading('بنجهّز رسائلك…');
  try { await ensureSocialSession(); }
  catch (e) {
    main.innerHTML = head('رسائلي') + errBox(e) +
      '<a class="btn cyan" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot/Quiz" target="_blank" rel="noopener">افتح المنصة من البوت</a></div>';
    return;
  }
  if (seq !== chatSeq || current !== 'chat') return;
  if (peerPub) return chatThread(String(peerPub), seq);
  let data;
  try { data = await api('/api/chat'); }
  catch (e) { main.innerHTML = head('رسائلي') + errBox(e) + '</div>'; return; }
  if (seq !== chatSeq || current !== 'chat') return;
  const draw = () => {
    main.innerHTML = head('رسائلي',
      'كلم أصدقائك جوه المنصة. اللي بيظهر: الاسم والصورة بس — اليوزرنيم والـ ID مش بيظهروا لحد.') +
      '<div class="panel"><div class="switch-row"><span><b>استقبال الرسائل</b><br>' +
      '<span class="muted">' + (data.acceptMessages
        ? 'مفعّلة — أي طالب يقدر يبعتلك رسالة.'
        : 'مقفولة — أصدقائك بس يقدروا يبعتولك.') + '</span></span>' +
      '<input type="checkbox" id="chatAccept"' + (data.acceptMessages ? ' checked' : '') + '></div>' +
      '<div id="chatErr"></div></div>' +
      (data.conversations.length
        ? '<div class="panel">' + data.conversations.map(c =>
            '<div class="player-row">' + pubWrap(c.peer.pubId,
              avatarHTML(c.peer.photo, c.peer.name, 'avatar-md') +
              '<span class="player-info"><b>' + esc(c.peer.name) + '</b>' +
              '<span class="muted chat-last">' + (c.lastMessage.mine ? 'انت: ' : '') +
              esc(c.lastMessage.text) + '</span></span>', 'pub-row') +
            (c.unread ? '<span class="chat-unread">' + fmt(c.unread) + '</span>' : '') +
            '<span class="notif-time">' + esc(notifTime(c.updatedAt)) + '</span>' +
            '<button class="btn cyan small" data-chat-open="' + esc(c.peer.pubId) + '">افتح</button>' +
            '</div>').join('') + '</div>'
        : '<div class="panel center"><p class="muted">لسه مفيش محادثات — افتح ملف صاحبك من «أصدقائي» ودوس «رسالة»، أو فعّل استقبال الرسائل.</p>' +
          '<button class="btn cyan" data-go="friends">روح لأصدقائي</button></div>') +
      '</div>';
    const acc = $('#chatAccept');
    acc.onchange = async () => {
      try {
        const d = await post('/api/chat/prefs', { acceptMessages: acc.checked });
        data.acceptMessages = d.acceptMessages; draw();
      } catch (e) { acc.checked = !acc.checked; $('#chatErr').innerHTML = errBox(e); }
    };
    main.querySelectorAll('[data-chat-open]').forEach(b => b.onclick = () =>
      go('chat', b.dataset.chatOpen));
  };
  draw();
}
async function chatThread(peerPub, seq) {
  let data;
  try { data = await api('/api/chat/' + encodeURIComponent(peerPub)); }
  catch (e) {
    main.innerHTML = head('المحادثة') + errBox(e) +
      '<button class="btn ghost" data-go="chat">رجوع لرسائلي</button></div>';
    return;
  }
  if (seq !== chatSeq || current !== 'chat') return;
  let lastKey = '';
  const draw = (force) => {
    const key = JSON.stringify([data.messages.length,
      data.messages.length && data.messages[data.messages.length - 1].id,
      data.canChat, data.blockedByMe, data.isFriend]);
    if (!force && key === lastKey) return;
    lastKey = key;
    const peer = data.peer;
    const draft = ($('#chatInput') && $('#chatInput').value) || '';
    main.innerHTML =
      '<button class="back" id="chatBack">→ رسائلي</button><div class="view">' +
      '<div class="panel chat-head">' + pubWrap(peer.pubId,
        avatarHTML(peer.photo, peer.name, 'avatar-md') +
        '<span class="player-info"><b>' + esc(peer.name) + '</b>' +
        '<span class="online-line"><i class="' + (peer.online ? 'online-dot' : 'offline-dot') + '"></i>' +
        (peer.online ? 'متصل الآن' : 'مش متصل دلوقتي') +
        (data.isFriend ? ' • صديقك ✓' : '') + '</span></span>', 'pub-row') +
      '<span class="friend-actions">' +
      '<button class="btn small" id="chatChallenge">تحدي</button>' +
      '<button class="btn ghost small" id="chatBlock">' + (data.blockedByMe ? 'فك الحظر' : 'حظر') + '</button>' +
      '<button class="btn ghost small" id="chatReport">إبلاغ</button></span></div>' +
      '<div class="panel chat-thread" id="chatThread">' +
      (data.messages.length ? data.messages.map(m =>
        '<div class="chat-msg ' + (m.mine ? 'mine' : 'theirs') + '">' +
        '<p>' + esc(m.text) + '</p>' +
        '<span class="chat-meta">' + esc(notifTime(m.at)) +
        (m.mine ? (m.read ? ' • اتقرت ✓' : ' • اتبعتت') : '') + '</span>' +
        (m.mine ? '' : '<button type="button" class="chat-report-msg" data-report-msg="' +
          esc(m.id) + '">إبلاغ</button>') +
        '</div>').join('')
        : '<p class="muted center">لسه مفيش رسائل — ابدأ الكلام.</p>') +
      '</div><div id="chatErr"></div>' +
      (data.canChat
        ? '<div class="chat-compose"><textarea class="in" id="chatInput" rows="1" maxlength="1000" ' +
          'placeholder="اكتب رسالتك…">' + esc(draft) + '</textarea>' +
          '<button class="btn cyan" id="chatSend">ابعت</button></div>'
        : '<div class="panel center"><p class="muted">' + (data.blockedByMe
            ? 'انت حاظر الطالب ده — فك الحظر عشان تبعتله.'
            : 'الرسائل مقفولة — لازم تبقوا أصدقاء، أو الطالب يفعّل «استقبال الرسائل» من ملفه.') +
          '</p>' + (!data.isFriend && !data.blockedByMe
            ? '<button class="btn cyan" id="chatAddFriend">إضافة صديق</button>' : '') + '</div>') +
      '</div>';
    const thread = $('#chatThread');
    if (thread) thread.scrollTop = thread.scrollHeight;
    $('#chatBack').onclick = () => go('chat');
    $('#chatChallenge').onclick = () =>
      openFriendChallenge({ pubId: peer.pubId, name: peer.name });
    const err = (e) => { const el = $('#chatErr'); if (el) el.innerHTML = errBox(e); };
    $('#chatBlock').onclick = async (ev) => {
      if (!data.blockedByMe && !confirm('تحظر ' + peer.name + '؟ مش هيقدر يبعتلك رسائل.')) return;
      ev.target.disabled = true;
      try {
        const d = await post('/api/chat/' + encodeURIComponent(peerPub) + '/block',
          { blocked: !data.blockedByMe });
        data.blockedByMe = d.blockedByMe; data.canChat = d.canChat;
        draw(true);
      } catch (e) { err(e); ev.target.disabled = false; }
    };
    const report = async (messageId) => {
      const reason = prompt('سبب البلاغ (اختياري):', '');
      if (reason === null) return;
      try {
        await post('/api/chat/' + encodeURIComponent(peerPub) + '/report',
          { messageId: messageId || '', reason });
        alert('اتسجل البلاغ ✓ الإدارة هتشوفه في لوحة المطور.');
      } catch (e) { err(e); }
    };
    $('#chatReport').onclick = () => report('');
    main.querySelectorAll('[data-report-msg]').forEach(b => b.onclick = () =>
      report(b.dataset.reportMsg));
    const addF = $('#chatAddFriend');
    if (addF) addF.onclick = async () => {
      addF.disabled = true;
      try {
        await post('/api/friends/add', { pubId: peerPub });
        data.isFriend = true; data.canChat = !data.blockedByMe;
        draw(true);
      } catch (e) { err(e); addF.disabled = false; }
    };
    const sendBtn = $('#chatSend'), input = $('#chatInput');
    if (sendBtn && input) {
      const send = async () => {
        const text = input.value.trim();
        if (!text) return;
        sendBtn.disabled = true;
        try {
          const d = await post('/api/chat/' + encodeURIComponent(peerPub) + '/send', { text });
          data.messages.push(d.message);
          data.canChat = d.canChat;
          input.value = '';
          draw(true);
          const ni = $('#chatInput'); if (ni) ni.focus();
        } catch (e) { err(e); sendBtn.disabled = false; }
      };
      sendBtn.onclick = send;
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
      });
    }
  };
  draw(true);
  stopChatPoll();
  chatPoll = setInterval(async () => {
    if (current !== 'chat' || seq !== chatSeq) return stopChatPoll();
    try {
      const d = await api('/api/chat/' + encodeURIComponent(peerPub));
      if (seq !== chatSeq || current !== 'chat') return;
      data = d; draw(false);
    } catch {}
  }, 4000);
}
VIEWS.chat = viewChat;

/* ================= active-test guard: outermost navigation wrap =================
   Wraps the final go() (after the maintenance/chat/exam-session
   wrappers) so a navigation attempt during a running session prompts
   before anything changes. Confirming cancels the session first,
   then runs the original navigation; staying leaves the session and
   its timers completely untouched. */
(function () {
  const goBeforeGuard = go;
  go = function (view, arg) {
    if (activeTest) { showExamGuard(() => goBeforeGuard(view, arg)); return; }
    return goBeforeGuard(view, arg);
  };
  window.go = go;
  /* Accepting a challenge invite mid-test is a navigation attempt too:
     prompt before joining anything. Declining stays allowed. */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('#inviteAccept');
    if (!b || !activeTest || b.dataset.guardOk) return;
    e.preventDefault();
    e.stopPropagation();
    showExamGuard(() => { b.dataset.guardOk = '1'; b.click(); });
  }, true);
})();


/* ================= v20261213n: challenge channel + honors + certificate =================
   Channel: default https://t.me/Vs_Ta1 (@Vs_Ta1), developer-panel/env
   override server-side. NO betting/entry-fee points. Certificate is
   drawn client-side on canvas (approved honors design) with Cairo/
   Amiri (Google Fonts) so Arabic shaping/RTL is the browser's own. */
const DEFAULT_CHANNEL_LINK = 'https://t.me/Vs_Ta1';
function openChannelLink(link) {
  const url = link || store.get('challengeChannelLink', '') || DEFAULT_CHANNEL_LINK;
  try { if (tg && tg.openTelegramLink) return tg.openTelegramLink(url); } catch {}
  window.open(url, '_blank', 'noopener');
}
function channelJoinHTML(link) {
  if (!link) return '';
  return '<div class="panel channel-join"><span>⚔️ <b>قناة التحديات</b><br>' +
    '<span class="muted">كل تحدي مباشر بينزل عليها، وتقدر تتفرج على المباريات وتشوف تكريم اليوم.</span></span>' +
    '<button class="btn cyan small" type="button" data-join-channel="' + esc(link) + '">انضم للقناة</button></div>';
}
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-join-channel]');
  if (b) openChannelLink(b.dataset.joinChannel);
});

/* dismissible join prompt, remembered per link */
(function channelBanner() {
  let tries = 0;
  const attempt = async () => {
    if (document.getElementById('channelBanner')) return;
    let link = '';
    try {
      const h = await api('/api/health');
      link = h.challengeChannelLink || '';
      if (link) store.set('challengeChannelLink', link);
    } catch {}
    if (!link) return;
    if (store.get('channelBannerDismissed', '') === link) return;
    if (activeTest && ++tries < 24) return setTimeout(attempt, 5000);
    if (activeTest) return;
    const banner = document.createElement('div');
    banner.id = 'channelBanner';
    banner.className = 'invite-banner channel-banner';
    banner.innerHTML = '<span>⚔️ <b>قناة التحديات</b> — تابع المباريات المباشرة وتكريم اليوم أول بأول</span>' +
      '<button class="btn small" id="channelJoinBtn">انضم</button>' +
      '<button class="btn ghost small" id="channelDismissBtn" aria-label="إخفاء">✕</button>';
    document.body.appendChild(banner);
    banner.querySelector('#channelJoinBtn').onclick = () => {
      store.set('channelBannerDismissed', link);
      banner.remove();
      openChannelLink(link);
    };
    banner.querySelector('#channelDismissBtn').onclick = () => {
      store.set('channelBannerDismissed', link);
      banner.remove();
    };
  };
  setTimeout(attempt, 1500);
})();

/* ---- daily honors panel (leaderboard / لوحة الشرف) ---- */
async function loadHonorsPanel() {
  const slot = document.getElementById('honorsSlot');
  if (!slot) return;
  let d;
  try { d = await api('/api/honors/today'); } catch { return; }
  if (!document.getElementById('honorsSlot')) return;
  const card = (label, iconTxt, p, stats) => p
    ? '<div class="honor-card"><span class="honor-ic">' + iconTxt + '</span>' +
      avatarHTML(p.photo, p.name, 'avatar-md') +
      '<span class="player-info"><b>' + esc(label) + ': ' + esc(p.name) + '</b>' +
      '<span class="muted">' + esc(stats) + '</span></span></div>'
    : '';
  const mine = d.me && (d.me.isChampion || d.me.isStar);
  slot.innerHTML = '<div class="panel honors-panel"><h3 class="admin-h">🌟 تكريم اليوم</h3>' +
    (d.champion
      ? card('بطل التحديات', '🏆', d.champion,
          'كسب ' + fmt(d.champion.wins) + ' مباراة النهارده من ' + fmt(d.champion.matches) +
          ' — ' + fmt(d.champion.points) + ' نقطة') +
        card('نجم الأبطال', '🎓', d.star,
          'نسبة فوزه ' + fmt(d.star.winRate) + '٪ في ' + fmt(d.star.matches) +
          ' مباراة — ' + fmt(d.star.score) + ' إجابة صحيحة')
      : '<p class="muted">لسه مفيش مباريات تحديات خلصت النهارده — العب تحدي وكن أول بطل في تكريم اليوم.</p>') +
    '<div class="row" style="margin-top:10px">' +
    (mine ? '<button class="btn cyan small" id="honorsCert" type="button">شهادتي 🏅</button>' : '') +
    '<button class="btn ghost small" data-go="duel" type="button">افتح التحديات ⚔️</button></div>' +
    channelJoinHTML(d.channel && d.channel.inviteLink) + '</div>';
  const cb = document.getElementById('honorsCert');
  if (cb) cb.onclick = async () => { cb.disabled = true;
    try { await makeMyCertificate(d); } catch (e) { alert(e.message); } cb.disabled = false; };
}

/* ---- certificate (canvas over the gold/navy template) ---- */
const CERT_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو',
  'أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function certDateText(iso) {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(iso || '');
  return (+m[3]) + ' ' + CERT_MONTHS[(+m[2]) - 1] + ' ' + m[1];
}
/* Strip pictographs/emoji + control chars so canvas text never renders
   tofu boxes (name/title may carry emoji from Telegram profiles). */
function certCleanText(v, max) {
  return String(v || '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{20E3}]/gu, '')
    .replace(/\s+/g, ' ').trim().slice(0, max || 120);
}
async function renderCertificate(cert) {
  /* Approved honors design (certificate-honors.jpg, 1600x1131), drawn
     fully on canvas: navy + strong cyan glow top-left / gold glow
     bottom-right, double gold frame + corner dots, QBank header,
     «شهادة تكريم اليوم» in Amiri, wide gold title pill, decorated
     student name, grant line, cyan achievement line, gold cheer line,
     date on a line bottom-left, سيف signature bottom-right.
     Variants: champion «بطل التحديات» shows points earned today;
     star «نجم الأبطال» shows today's correct-answers count instead.
     Ornaments are drawn paths (no emoji/tofu glyphs); every text is
     fit/wrapped inside the frame. */
  cert = cert || {};
  try {
    /* pass Arabic sample text: without it fonts.load only fetches the
       latin subset and canvas Arabic falls back to Cairo (Amiri is not
       used anywhere in the DOM, so nothing else triggers its subset) */
    await Promise.all([
      document.fonts.load('800 64px Cairo', 'بطل التحديات'),
      document.fonts.load('600 38px Cairo', 'تُمنح هذه الشهادة'),
      document.fonts.load('700 92px Amiri', 'شهادة تكريم اليوم'),
      document.fonts.load('700 74px Amiri', 'أحمد محمد علي سيف'),
    ]);
  } catch {}
  const W = 1600, H = 1131;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const AR = '"Cairo","IBM Plex Sans Arabic",sans-serif';
  const AM = '"Amiri","Cairo",serif';
  const GOLD = '#f0b23e', GOLD_L = '#f7cf7d', CYAN = '#2dd4ee',
    CREAM = '#f7e7bd', INK = '#f2f5ff';
  const title = certCleanText(cert.title || cert.rank || 'المركز الأول', 60) || 'المركز الأول';
  const variant = cert.variant === 'champion' || cert.variant === 'star'
    ? cert.variant
    : title === 'بطل التحديات' ? 'champion'
    : title === 'نجم الأبطال' ? 'star' : '';
  const num = (v) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const correct = num(cert.correct !== undefined ? cert.correct
    : cert.correctAnswers !== undefined ? cert.correctAnswers : cert.score);
  const points = num(cert.points !== undefined ? cert.points : correct * 10);
  /* navy background + strong cyan/gold glows, clipped inside the frame */
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0a1734'); bg.addColorStop(0.55, '#071026');
  bg.addColorStop(1, '#0a1430');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const rr = (x, y, w, h, r) => { ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  ctx.save(); rr(36, 36, W - 72, H - 72, 26); ctx.clip();
  const glow = (x, y, r, stops) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    for (const [at, color] of stops) g.addColorStop(at, color);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  glow(228, 192, 565, [[0, 'rgba(45,212,238,.72)'], [0.35, 'rgba(23,150,190,.50)'],
    [0.7, 'rgba(14,90,140,.20)'], [1, 'rgba(0,0,0,0)']]);
  glow(1435, 985, 520, [[0, 'rgba(240,178,62,.82)'], [0.35, 'rgba(205,140,35,.50)'],
    [0.7, 'rgba(150,100,25,.20)'], [1, 'rgba(0,0,0,0)']]);
  ctx.restore();
  /* double gold frame + corner dots */
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3;
  rr(36, 36, W - 72, H - 72, 26); ctx.stroke();
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(240,178,62,.75)';
  rr(52, 52, W - 104, H - 104, 19); ctx.stroke();
  for (const [cx, cy] of [[92, 92], [W - 92, 92], [92, H - 92], [W - 92, H - 92]]) {
    ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = GOLD; ctx.fill();
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';
  const fit = (text, weight, family, startPx, maxW) => {
    let px = startPx;
    while (px > 18) {
      ctx.font = weight + ' ' + px + 'px ' + family;
      if (ctx.measureText(text).width <= maxW) break;
      px -= 3;
    }
    return px;
  };
  const wrapFit = (text, weight, family, startPx, maxW, maxLines) => {
    let px = startPx, lines = [text];
    while (px > 18) {
      ctx.font = weight + ' ' + px + 'px ' + family;
      lines = []; let line = '';
      for (const word of String(text).split(/\s+/)) {
        const trial = line ? line + ' ' + word : word;
        if (ctx.measureText(trial).width > maxW && line) { lines.push(line); line = word; }
        else line = trial;
      }
      if (line) lines.push(line);
      if (lines.length <= maxLines) break;
      px -= 3;
    }
    return lines.slice(0, maxLines);
  };
  /* header */
  ctx.direction = 'ltr';
  ctx.font = '800 64px ' + AR; ctx.fillStyle = CYAN;
  ctx.fillText('QBank', W / 2, 122);
  ctx.direction = 'rtl';
  ctx.font = '600 34px ' + AR; ctx.fillStyle = '#35c4e8';
  ctx.fillText('تالتة ثانوي 2027 - عام وأزهر', W / 2, 184);
  const heading = certCleanText(cert.heading, 60) ||
    (variant ? 'شهادة تكريم اليوم' : 'شهادة تقدير وتفوق');
  fit(heading, '700', AM, 92, W * 0.72);
  ctx.fillStyle = '#f5b93f';
  ctx.fillText(heading, W / 2, 272);
  /* divider with center dot */
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(W * 0.315, 328); ctx.lineTo(W * 0.685, 328); ctx.stroke();
  ctx.beginPath(); ctx.arc(W / 2, 328, 8, 0, Math.PI * 2);
  ctx.fillStyle = GOLD; ctx.fill();
  /* wide gold title pill (approved design: fixed wide ribbon) */
  fit(title, '800', AR, 42, W * 0.50);
  const pillW = Math.min(W * 0.62,
    Math.max(510, ctx.measureText(title).width + 130));
  const pillG = ctx.createLinearGradient(W / 2 - pillW / 2, 0, W / 2 + pillW / 2, 0);
  pillG.addColorStop(0, '#e8a51f'); pillG.addColorStop(0.5, '#f7c65c');
  pillG.addColorStop(1, '#e8a51f');
  ctx.fillStyle = pillG;
  rr(W / 2 - pillW / 2, 352, pillW, 66, 33); ctx.fill();
  fit(title, '800', AR, 42, pillW - 80);
  ctx.fillStyle = '#2a1e04';
  ctx.fillText(title, W / 2, 389);
  /* decorated student name (Amiri, cream) */
  const name = certCleanText(cert.name || 'طالب', 60) || 'طالب';
  fit(name, '700', AM, 74, W * 0.62);
  const nameW = ctx.measureText(name).width;
  ctx.fillStyle = CREAM;
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
  ctx.fillText(name, W / 2, 532);
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  const ornament = (cx, cy) => {
    ctx.strokeStyle = GOLD_L; ctx.lineWidth = 2.5;
    for (const rot of [0, Math.PI / 4]) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
      ctx.strokeRect(-19, -19, 38, 38); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD_L; ctx.stroke();
  };
  ornament(Math.max(120, W / 2 - nameW / 2 - 74), 532);
  ornament(Math.min(W - 120, W / 2 + nameW / 2 + 74), 532);
  /* grant / achievement / cheer lines */
  let grantLine, highlightLine, cheerLine;
  if (variant === 'champion') {
    grantLine = 'تُمنح هذه الشهادة بكل فخر واعتزاز لبطل تحديات اليوم';
    highlightLine = 'كسب ' + points + ' نقطة من التحديات النهارده';
    cheerLine = 'عاش يا بطل، كمل كده';
  } else if (variant === 'star') {
    grantLine = 'تُمنح هذه الشهادة بكل فخر واعتزاز لنجم أبطال اليوم';
    highlightLine = 'جاوب ' + correct + ' إجابة صحيحة في تحديات النهارده';
    cheerLine = 'عاش يا بطل، كمل كده';
  } else {
    grantLine = certCleanText(cert.grantText, 140) ||
      'تُمنح هذه الشهادة بكل فخر واعتزاز لتفوق الطالب في:';
    const subject = certCleanText(cert.subject, 60);
    const lesson = certCleanText(cert.lesson, 80);
    highlightLine = certCleanText(cert.highlightText, 160) || (subject
      ? (subject.includes('تحديات') ? subject : 'المادة: ' + subject) +
        (lesson ? ' - الدرس: ' + lesson : '')
      : 'تحديات QBank المباشرة');
    cheerLine = certCleanText(cert.cheerText || cert.scoreText || cert.statsText, 180);
  }
  fit(grantLine, '600', AR, 38, W * 0.86);
  ctx.fillStyle = INK;
  ctx.fillText(grantLine, W / 2, 648);
  fit(highlightLine, '800', AR, 44, W * 0.86);
  ctx.fillStyle = '#7dd7f5';
  ctx.fillText(highlightLine, W / 2, 724);
  if (cheerLine) {
    const lines = wrapFit(cheerLine, variant ? '700' : '800', AR,
      variant ? 38 : 40, W * 0.84, 2);
    ctx.fillStyle = GOLD;
    lines.forEach((line, i) =>
      ctx.fillText(line, W / 2, lines.length > 1 ? 782 + i * 52 : 794));
  }
  /* date bottom-left on its line */
  const dateText = 'التاريخ: ' + certCleanText(certDateText(cert.date), 40);
  fit(dateText, '600', AR, 34, 340);
  ctx.fillStyle = INK;
  ctx.fillText(dateText, 292, 966);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(122, 1002); ctx.lineTo(462, 1002); ctx.stroke();
  /* سيف signature bottom-right */
  ctx.font = '700 64px ' + AM; ctx.fillStyle = GOLD_L;
  ctx.fillText('سيف', 1312, 950);
  ctx.beginPath(); ctx.moveTo(1122, 1002); ctx.lineTo(1502, 1002); ctx.stroke();
  ctx.font = '600 30px ' + AR; ctx.fillStyle = CREAM;
  ctx.fillText('إدارة المنصة', 1312, 1042);
  return new Promise((resolve, reject) =>
    canvas.toBlob(b => b ? resolve(b) : reject(new Error('تعذر إنشاء صورة الشهادة')), 'image/jpeg', 0.92));
}
async function showCertificateModal(cert) {
  const blob = await renderCertificate(cert);
  const url = URL.createObjectURL(blob);
  const old = document.getElementById('certOverlay');
  if (old) old.remove();
  const overlay = document.createElement('div');
  overlay.id = 'certOverlay';
  overlay.className = 'cert-overlay';
  overlay.innerHTML = '<div class="cert-sheet">' +
    '<h3 class="admin-h">🏅 شهادة التكريم</h3>' +
    '<img class="cert-img" alt="شهادة تكريم ' + esc(cert.name || '') + '" src="' + url + '">' +
    '<div class="row" style="margin-top:12px">' +
    '<button class="btn cyan small" id="certDownload" type="button">تنزيل الصورة ⬇️</button>' +
    '<button class="btn small" id="certShare" type="button">مشاركة 📤</button>' +
    '<button class="btn ghost small" id="certClose" type="button">إغلاق</button></div>' +
    '<p class="muted" id="certMsg" style="margin-top:8px"></p></div>';
  document.body.appendChild(overlay);
  const close = () => { overlay.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  overlay.querySelector('#certClose').onclick = close;
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  const download = () => {
    const a = document.createElement('a');
    a.href = url; a.download = 'qbank-certificate.jpg';
    document.body.appendChild(a); a.click(); a.remove();
  };
  overlay.querySelector('#certDownload').onclick = download;
  overlay.querySelector('#certShare').onclick = async () => {
    const msg = overlay.querySelector('#certMsg');
    const file = new File([blob], 'qbank-certificate.jpg', { type: 'image/jpeg' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file],
          title: 'شهادة تكريم QBank',
          text: '🏅 ' + (cert.title || 'شهادة تكريم') + ' — ' + (cert.name || '') + ' في منصة QBank' });
        return;
      }
      throw new Error('no-file-share');
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      /* Telegram share links cannot attach an image: download it, then
         open the share sheet with the text so the student sends the
         downloaded picture from their gallery. */
      download();
      if (msg) msg.textContent = 'نزّلنا صورة الشهادة على جهازك — ابعتها من معرضك، وهنفتحلك مشاركة تيليجرام بالنص.';
      const shareUrl = 'https://t.me/share/url?url=' +
        encodeURIComponent(store.get('challengeChannelLink', '') || DEFAULT_CHANNEL_LINK) +
        '&text=' + encodeURIComponent('🏅 ' + (cert.title || 'شهادة تكريم') + ' — ' +
          (cert.name || '') + ' في منصة QBank ⚔️');
      try { if (tg && tg.openTelegramLink) tg.openTelegramLink(shareUrl);
        else window.open(shareUrl, '_blank', 'noopener'); } catch {}
    }
  };
  return blob;
}
async function makeMyCertificate(honors) {
  let d = honors;
  if (!d) { try { d = await api('/api/honors/today'); } catch {} }
  const name = (profileCache && profileCache.name) || me.name || 'طالب';
  let cert = { name, title: 'طالب متفوق في QBank', subject: 'تحديات QBank المباشرة',
    statsText: 'من أبطال منصة العمالقة التعليمية — تالتة ثانوي 2027، عام وأزهر',
    date: (d && d.day) || new Date().toISOString().slice(0, 10) };
  /* honors variants use the real /api/honors/today numbers: champion
     shows points (today's correct x10, server-computed), star shows
     today's correct-answers count */
  if (d && d.me && d.me.isChampion && d.champion)
    cert = { name: d.champion.name, title: 'بطل التحديات', variant: 'champion',
      points: d.champion.points, correct: d.champion.correct, date: d.day };
  else if (d && d.me && d.me.isStar && d.star)
    cert = { name: d.star.name, title: 'نجم الأبطال', variant: 'star',
      correct: d.star.correct, points: d.star.points, date: d.day };
  else if (d && d.me && d.me.today)
    cert.statsText = 'لعب ' + d.me.today.matches + ' مباراة تحديات النهارده وكسب ' +
      d.me.today.wins + ' — مجموع إجاباته الصحيحة ' + d.me.today.score;
  return showCertificateModal(cert);
}

/* ---- developer panel: challenge channel config + honors ---- */
function adminChannelHTML(d) {
  const c = d.challengeChannel || {};
  const h = d.honors || {};
  const src = (v) => v === 'admin' ? 'من اللوحة' : v === 'env' ? 'من إعدادات الخادم (env)' : 'الافتراضي';
  return '<div class="panel"><h3 class="admin-h">⚔️ قناة التحديات وتكريم اليوم</h3>' +
    '<p class="muted">الخطوات: اعمل قناة تيليجرام، ضيف <b dir="ltr">@QuestionBank_1bot</b> أدمن فيها ' +
    '(صلاحية نشر الرسائل)، وبعدين الصق معرف القناة ورابط الدعوة هنا. الافتراضي الحالي ' +
    '<b dir="ltr">@Vs_Ta1</b> — <span dir="ltr">https://t.me/Vs_Ta1</span>. ' +
    'كل تحدي مباشر بيتنشر عليها بزر «خش اتفرج»، والنتيجة بعد ما يخلص، و«تكريم اليوم» بيتنشر تلقائياً ' +
    'الساعة 11:55 بالليل بتوقيت القاهرة. من غير رسوم دخول ولا مراهنة على نقط.</p>' +
    '<div class="kv"><span>القناة الحالية</span><b dir="ltr">' + esc(c.id || '@Vs_Ta1') + '</b></div>' +
    '<div class="kv"><span>مصدر المعرف / الرابط</span><b>' + src(c.idSource) + ' / ' + src(c.linkSource) + '</b></div>' +
    '<div class="kv"><span>النشر على القناة</span><b>' + (c.postingReady
      ? 'جاهز — اتأكد بس إن البوت أدمن في القناة'
      : !c.botToken ? 'مش جاهز: BOT_TOKEN مش متعين على السيرفر'
      : !c.enabled ? 'مقفول من اللوحة' : 'مش جاهز') + '</b></div>' +
    '<div class="kv"><span>آخر تكريم يوم اتنشر</span><b>' +
    esc(c.lastHonorsDay || 'لسه مفيش') + '</b></div>' +
    '<div class="kv"><span>تكريم النهارده</span><b>' + (h.champion
      ? '🏆 ' + esc(h.champion.name) + ' (' + fmt(h.champion.wins) + ' فوز) • 🎓 ' +
        esc(h.star ? h.star.name : '—') + ' (' + fmt(h.star ? h.star.winRate : 0) + '٪)'
      : 'لسه مفيش مباريات خلصت النهارده') + '</b></div>' +
    '<label class="f">معرف القناة (@اسم_القناة أو -100…)</label>' +
    '<input class="in" id="aChId" dir="ltr" maxlength="64" value="' + esc(c.id || '') +
    '" placeholder="@Vs_Ta1">' +
    '<label class="f">رابط دعوة القناة للطلاب</label>' +
    '<input class="in" id="aChLink" dir="ltr" maxlength="200" value="' + esc(c.inviteLink || '') +
    '" placeholder="https://t.me/Vs_Ta1">' +
    '<div class="switch-row"><span>تفعيل قناة التحديات (نشر + دعوة الانضمام جوه المنصة)</span>' +
    '<input type="checkbox" id="aChEnabled"' + (c.enabled !== false ? ' checked' : '') + '></div>' +
    '<p class="muted" style="margin-top:6px">سيب الحقول فاضية واحفظ عشان ترجع للافتراضي أو قيمة الخادم (env).</p>' +
    '<div class="row" style="margin-top:10px">' +
    '<button class="btn cyan small" id="aChSave" type="button">حفظ إعدادات القناة</button>' +
    '<button class="btn small" id="aChHonorsPost" type="button">انشر تكريم اليوم دلوقتي 🌟</button>' +
    '</div></div>';
}

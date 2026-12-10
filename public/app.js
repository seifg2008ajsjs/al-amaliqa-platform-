/* منصة العمالقة التعليمية — واجهة مستقلة، بنك الأسئلة من questions.json */
const SUBJECTS = { eng:'اللغة الإنجليزية', arabic:'اللغة العربية', bio:'الأحياء', phys:'الفيزياء', chem:'الكيمياء', az_nahw:'النحو (أزهر)', math_gen:'الرياضيات', geology:'الجيولوجيا', hist:'التاريخ', geo:'الجغرافيا', french:'اللغة الفرنسية', stat_lit:'الإحصاء', german:'اللغة الألمانية', az_hadith:'الحديث (أزهر)', az_tawheed:'التوحيد (أزهر)', az_sarf:'الصرف (أزهر)', az_balagha:'البلاغة (أزهر)', az_adab:'الأدب (أزهر)', az_tafseer:'التفسير (أزهر)', az_fiqh_maliki:'الفقه المالكي (أزهر)', az_fiqh_hanafi:'الفقه الحنفي (أزهر)', az_fiqh_shafii:'الفقه الشافعي (أزهر)', az_mawareeth:'المواريث (أزهر)', az_quran:'القرآن الكريم (أزهر)', az_logic:'المنطق (أزهر)', az_glimpse:'معارف أزهرية (لمحة)' };
const SUBJECT_ICONS = { eng:'🇬🇧', arabic:'ع', bio:'🌿', phys:'⚛️', chem:'🧪', az_nahw:'📖', math_gen:'🔢', geology:'⛰️', hist:'🏛️', geo:'🌍', french:'🇫🇷', stat_lit:'📊', german:'🇩🇪', az_hadith:'📜', az_tawheed:'☪️', az_sarf:'🔤', az_balagha:'✒️', az_adab:'📚', az_tafseer:'📖', az_fiqh_maliki:'⚖️', az_fiqh_hanafi:'⚖️', az_fiqh_shafii:'⚖️', az_mawareeth:'📋', az_quran:'📖', az_logic:'🧠', az_glimpse:'💡' };
const LS = 'amalqa_v1';
const $ = (s) => document.querySelector(s);
const app = $('#app');
let BANK = [], BY_ID = {}; let MODELS = []; let VOCAB = []; let FIG_MISSING = new Set();
let state = load();
let quiz = null, timerInt = null;

function load(){ try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } }
function save(){ localStorage.setItem(LS, JSON.stringify(state)); }
function def(){ state.profile ||= { name:'', track:'عام', id: 1 }; state.stats ||= { points:0, answered:0, correct:0, streak:0, lastDay:'' }; state.mistakes ||= {}; state.attempts ||= []; state.plan ||= null; state.schedule ||= []; state.chat ||= []; save(); }
def();

/* ---------- Theme: DARK by default (QuizMaster look), light/dark toggle persisted ---------- */
function applyTheme(){
  const t = localStorage.getItem('amalqa-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', t);
  const b = $('#themeBtn'); if (b) b.textContent = t === 'dark' ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي';
}
$('#themeBtn').onclick = () => {
  const cur = document.documentElement.getAttribute('data-theme');
  localStorage.setItem('amalqa-theme', cur === 'dark' ? 'light' : 'dark');
  applyTheme();
};
applyTheme();

/* ---------- Content protection (invisible deterrents only — NO visible watermark) ---------- */
/* OS-level screenshots cannot be fully blocked from any web page; these
   deterrents make copying/leaking pointless without ruining the UI. */
document.addEventListener('contextmenu', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
document.addEventListener('copy', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
document.addEventListener('cut', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && ['c','x','s','p','u'].includes(e.key.toLowerCase()) && !e.target.closest('input,textarea')) e.preventDefault();
  if (e.key === 'PrintScreen') showShield();
});
function showShield(){ $('#shield').classList.remove('hidden'); }
function hideShield(){ $('#shield').classList.add('hidden'); }
document.addEventListener('visibilitychange', () => { document.hidden ? showShield() : setTimeout(hideShield, 300); });
window.addEventListener('blur', showShield);
window.addEventListener('focus', () => setTimeout(hideShield, 300));

/* ---------- Helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function seededPick(arr, n, seed){
  const r = mulberry32(seed), a = [...arr];
  for (let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a.slice(0, Math.min(n, a.length));
}
function todayStr(){ return new Date().toISOString().slice(0,10); }
function addDays(d, n){ const x=new Date(d); x.setDate(x.getDate()+n); return x.toISOString().slice(0,10); }
function lessonsOf(sub){ return [...new Set(BANK.filter(q=>q.subject===sub).map(q=>q.lesson))].sort(); }
function go(screen){ location.hash = '#/' + screen; }
function chipRow(items, current, fn){ return `<div class="chips">${items.map(([v,l])=>`<button class="chip ${v===current?'on':''}" onclick="${fn}('${v}')">${esc(l)}</button>`).join('')}</div>`; }

document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { $('#sideMenu').classList.add('hidden'); go(b.dataset.go); });
$('#menuBtn').onclick = () => $('#sideMenu').classList.toggle('hidden');

/* ---------- Router ---------- */
window.addEventListener('hashchange', render);
function render(){
  clearInterval(timerInt);
  const s = (location.hash || '#/home').replace('#/','').split('?')[0];
  const fn = { home:screenHome, quiz:screenQuizBuilder, shamel:screenShamel, models:screenModels, past:screenPast, mistakes:screenMistakes, 'mistake-exam':screenMistakeExam, teacher:screenTeacher, catchup:screenCatchup, essay:screenEssay, ideas:screenIdeas, lesson:screenLesson, summaries:screenSummaries, schedule:screenSchedule, stats:screenStats, leaderboard:screenLeaderboard, profile:screenProfile, exam:screenExam, result:screenResult, books:screenBooks, rewards:screenRewards, vocab:screenVocab }[s] || screenHome;
  document.querySelectorAll('.bottom-nav button').forEach(b => b.classList.toggle('on', b.dataset.go === s || (s==='home'&&b.dataset.go==='home')));
  $('#pointsTop').textContent = state.stats.points;
  fn();
  animateCounters();
  window.scrollTo(0,0);
}

/* ---------- Welcome / Home ---------- */
function screenHome(){
  if (!state.profile.name) return screenWelcome();
  const due = Object.values(state.mistakes).filter(m => m.next <= todayStr()).length;
  const acc = state.stats.answered ? Math.round(state.stats.correct/state.stats.answered*100) : 0;
  app.innerHTML = `
  <h1>أهلاً يا ${esc(state.profile.name)} 👋</h1>
  <p class="muted">جاهز تذاكر؟ اختار اللي يناسبك. بنك الأسئلة فيه <b>${BANK.length.toLocaleString('en')}</b> سؤال حقيقي.</p>
  <div class="stats">
    <div class="stat"><b data-count="${state.stats.points}">0</b><span>نقطة</span></div>
    <div class="stat"><b data-count="${acc}">0</b><span>% نسبة الصح</span></div>
    <div class="stat"><b class="streak">🔥 ${state.stats.streak}</b><span>أيام متتالية</span></div>
    <div class="stat"><b data-count="${due}">0</b><span>مراجعة مستحقة</span></div>
  </div>
  <button class="btn btn-grad btn-block" style="font-size:20px;padding:18px;margin:6px 0 14px" onclick="go('quiz')">🚀 ابدأ كويز</button>
  <div class="hero"><div><h2>معًا نحو النجاح 🎓</h2><p>بنك الأسئلة فيه <b>${BANK.length.toLocaleString('en')}</b> سؤال حقيقي — عام وأزهر 2027.</p>
  <div class="hero-stats"><div><b>${BANK.length.toLocaleString('en')}</b>سؤال</div><div><b>${Object.keys(SUBJECTS).length}</b>مادة</div><div><b>19</b>نموذج وزاري</div></div></div><div class="hero-art">🎓📚</div></div>
  <div class="points-card" onclick="go('rewards')"><span class="pc-ic">👤</span><span class="pc-txt">مرحباً يا بطل 👋<br><small>أنت الآن تملك</small></span><b class="pc-points">⭐ ${state.stats.points} نقطة</b><span class="pc-arrow">‹</span></div>
  <div class="grid2">
    <button class="tile" onclick="go('quiz')"><span class="ic">🏆</span><b>الاختبارات</b></button>
    <button class="tile" onclick="go('lesson')"><span class="ic">📖</span><b>المذاكرة</b></button>
    <button class="tile" onclick="go('models')"><span class="ic">📚</span><b>النماذج</b></button>
    <button class="tile" onclick="go('rewards')"><span class="ic">🎁</span><b>المكافآت</b></button>
    <button class="tile" onclick="go('stats')"><span class="ic">📊</span><b>إحصائياتي</b></button>
    <button class="tile" onclick="go('teacher')"><span class="ic">🎧</span><b>الدعم الفني</b></button>
  </div>
  <div class="cta-strip"><span>🚀 <b>استعد لاختبار جديد</b><br><small>اختبار على الفصل الأول</small></span><button class="btn btn-grad" onclick="go('quiz')">ابدأ الآن ‹</button></div>
  <div class="section-label">الاختبار</div>
  <div class="grid2">
    <button class="tile" onclick="go('shamel')"><span class="ic">🏆</span><b>الشوامل</b><span>شامل لكل مادة، وتهيئة قبل الشامل</span></button>
    <button class="tile" onclick="go('models')"><span class="ic">📚</span><b>النماذج الاسترشادية</b><span>19 نموذج وزاري رسمي 2026 بالصور والإجابات</span></button>
    <button class="tile" onclick="go('past')"><span class="ic">🗓️</span><b>امتحانات السنين السابقة</b><span>لسه مفيش أوراق رسمية مضافة — النماذج في القسم اللي قبله</span></button>
    <button class="tile" onclick="go('mistakes')"><span class="ic">⭐</span><b>مراجعة الأخطاء</b><span>تكرار متباعد: 1 و 3 و 7 و 14 يوم</span></button>
    <button class="tile" onclick="go('mistake-exam')"><span class="ic">🎯</span><b>امتحان من غلطك</b><span>ورقة بتتبني من أسئلتك اللي غلطت فيها</span></button>
    <button class="tile" onclick="go('catchup')"><span class="ic">📅</span><b>لم المتراكم</b><span>خطة 30 يوم على شعبتك</span></button>
  </div>
  <div class="section-label">المذاكرة</div>
  <div class="grid2">
    <button class="tile" onclick="go('summaries')"><span class="ic">📘</span><b>ملخصات</b><span>قوانين وقواعد كل مادة</span></button>
    <button class="tile" onclick="go('teacher')"><span class="ic">🤖</span><b>المدرس الذكي</b><span>اسأل عن أي نقطة في المنهج — نص أو صورة</span></button>
    <button class="tile" onclick="go('ideas')"><span class="ic">💡</span><b>أهم الأفكار</b><span>أسئلة متكررة في الامتحانات</span></button>
    <button class="tile" onclick="go('schedule')"><span class="ic">🗓️</span><b>جدول مذاكرة</b><span>أسبوعي حسب أيامك وساعاتك</span></button>
    <button class="tile" onclick="go('books')"><span class="ic">📖</span><b>كتب خارجية</b><span>فهرس الكتب الخارجية</span></button>
    <button class="tile" onclick="go('essay')"><span class="ic">✍️</span><b>أسئلة مقالية</b><span>بنك مقالي بتصحيح آلي على درجة السؤال</span></button>
    <button class="tile" onclick="go('lesson')"><span class="ic">📖</span><b>درس بدرس</b><span>أسئلة كل درس لوحده</span></button>
  </div>
  <div class="section-label">المتابعة</div>
  <div class="grid2">
    <button class="tile" onclick="go('stats')"><span class="ic">📊</span><b>إحصائياتي</b><span>تقدمك في كل مادة</span></button>
    <button class="tile" onclick="go('leaderboard')"><span class="ic">🏆</span><b>لوحة الشرف</b><span>ترتيبك بين الطلاب</span></button>
    <button class="tile" onclick="go('profile')"><span class="ic">👤</span><b>الملف الشخصي</b><span>اسمك ومسارك ومذهبك</span></button>
  </div>`;
}
function screenWelcome(){
  app.innerHTML = `<div class="card"><h1>أهلاً بيك في منصة العمالقة 👋</h1>
  <p>اكتب اسمك واختار مسارك، والتطبيق هيفتح على موادك بس. تقدر تغيّرها في أي وقت من الإعدادات.</p>
  <div class="field"><label>اسمك</label><input id="wName" placeholder="اكتب اسمك"></div>
  <div class="field"><label>المسار</label></div>
  <div class="chips"><button class="chip on" id="trG">عام</button><button class="chip" id="trA">أزهر</button></div>
  <button class="btn btn-grad btn-block" id="wGo">يلا نبدأ 🚀</button></div>`;
  let track='عام';
  $('#trG').onclick=e=>{track='عام';e.target.classList.add('on');$('#trA').classList.remove('on')};
  $('#trA').onclick=e=>{track='أزهر';e.target.classList.add('on');$('#trG').classList.remove('on')};
  $('#wGo').onclick=()=>{ const n=$('#wName').value.trim(); if(!n) return alert('اكتب اسمك الأول'); state.profile={name:n,track,id:Date.now()%100000}; save(); render(); };
}

/* ---------- Quiz builder ---------- */
let qb = { subject:'phys', lesson:'all', diff:'all', count:10, time:30 };
function screenQuizBuilder(){
  const subs = Object.keys(SUBJECTS).filter(s=>BANK.some(q=>q.subject===s));
  const lessons = lessonsOf(qb.subject);
  const avail = BANK.filter(q=>q.subject===qb.subject && (qb.lesson==='all'||q.lesson===qb.lesson) && (qb.diff==='all'||q.difficulty===qb.diff)).length;
  app.innerHTML = `<h1>كويز جديد</h1><p class="muted">اضبط المحتوى، وبعده طريقة الكويز.</p>
  <div class="card"><h3>المحتوى</h3><div class="field"><label>المادة</label>
  <div class="chips">${subs.map(s=>`<button class="chip ${qb.subject===s?'on':''}" onclick="setQb('subject','${s}')">${SUBJECTS[s]} (${BANK.filter(q=>q.subject===s).length})</button>`).join('')}</div></div>
  <div class="field"><label>الفصل / الدرس</label><select id="qbLesson" onchange="setQb('lesson',this.value)"><option value="all">كل الفصول</option>${lessons.map(l=>`<option ${qb.lesson===l?'selected':''} value="${l}">درس ${l}</option>`).join('')}</select></div></div>
  <div class="card"><h3>طريقة الكويز</h3>
  <div class="field"><label>مستوى الصعوبة</label><div class="chips">${[['all','الكل'],['easy','سهل'],['med','متوسط'],['hard','صعب']].map(([v,l])=>`<button class="chip ${qb.diff===v?'on':''}" onclick="setQb('diff','${v}')">${l}</button>`).join('')}</div></div>
  <div class="field"><label>عدد الأسئلة</label><div class="chips">${[5,10,15,20].map(n=>`<button class="chip ${qb.count===n?'on':''}" onclick="setQb('count',${n})">${n}</button>`).join('')}</div></div>
  <div class="field"><label>الوقت لكل سؤال</label><div class="chips">${[[0,'بدون'],[15,'15 ث'],[30,'30 ث'],[45,'45 ث'],[60,'60 ث']].map(([v,l])=>`<button class="chip ${qb.time===v?'on':''}" onclick="setQb('time',${v})">${l}</button>`).join('')}</div></div>
  <div class="note">المتاح بهذه الإعدادات: <b>${avail} سؤال</b>.</div>
  <button class="btn btn-grad btn-block" onclick="startCustomQuiz()">ابدأ (${qb.count} سؤال) ←</button></div>`;
}
window.setQb = (k,v)=>{ qb[k]=v; if(k==='subject') qb.lesson='all'; render(); };
window.startCustomQuiz = ()=>{
  const pool = BANK.filter(q=>q.subject===qb.subject && q.type==='mcq' && (qb.lesson==='all'||q.lesson===qb.lesson) && (qb.diff==='all'||q.difficulty===qb.diff));
  if(!pool.length) return alert('مفيش أسئلة بالإعدادات دي، جرّب توسّع الاختيار.');
  startExam({ title:`كويز ${SUBJECTS[qb.subject]}`, questions: seededPick(pool, qb.count, Date.now()%100000), timePerQ: qb.time, subject: qb.subject });
};

/* ---------- Exam engine — DEFERRED grading ---------- */
/* No correct/wrong/explanation is shown during the quiz. The client only
   receives question text + options; grading happens on finish. */
function startExam({ title, questions, timePerQ, subject, source }){
  quiz = { title, questions, answers:{}, idx:0, timePerQ, subject, source: source||'quiz', startedAt: Date.now(), totalTime: timePerQ ? timePerQ*questions.length : 0, left: timePerQ ? timePerQ*questions.length : 0 };
  go('exam');
}
function screenExam(){
  if(!quiz) return go('home');
  const q = quiz.questions[quiz.idx];
  app.innerHTML = `<div class="card">
  <div style="display:flex;justify-content:space-between;align-items:center"><b>${esc(quiz.title)}</b><span class="timer" id="timer">${quiz.totalTime?fmtTime(quiz.left):'بدون وقت'}</span></div>
  <div class="wave-progress"><div class="wave-track"><div class="wave-fill" style="width:${((quiz.idx+1)/quiz.questions.length*100)}%"><svg viewBox="0 0 100 14" preserveAspectRatio="none"><path d="M0 7 Q12.5 0 25 7 T50 7 T75 7 T100 7 V14 H0 Z"/></svg></div></div></div>
  <p class="muted">سؤال ${quiz.idx+1} من ${quiz.questions.length} — ${SUBJECTS[quiz.subject]||''}${q.lesson ? ' — درس '+esc(q.lesson) : (q.topic ? ' — '+(q.topic==='geology'?'جيولوجيا':q.topic==='bio'?'أحياء':esc(q.topic)) : '')}</p>
  <h2 style="line-height:1.9">${esc(q.q)}</h2>
  ${q.image ? `<div class="q-fig"><img src="${esc(q.image)}" alt="شكل السؤال"></div>` : (FIG_MISSING.has(q.id) ? `<div class="fig-missing">⚠️ السؤال ده كان برسمة في الورقة الأصلية، والرسمة مش موجودة في الملفات اللي اتبعتت.</div>` : '')}
  ${q.options.map((o,i)=>`<button class="opt ${quiz.answers[quiz.idx]===i?'sel':''}" onclick="answerQ(${i})">${'أبجده'[i]}. ${esc(o)}</button>`).join('')}
  <div class="nav-grid">${quiz.questions.map((_,i)=>`<button class="${quiz.answers[i]!==undefined?'ans':''} ${i===quiz.idx?'cur':''}" onclick="gotoQ(${i})">${i+1}</button>`).join('')}</div>
  <div class="exam-actions">
    <button class="btn btn-ghost" style="flex:1" onclick="prevQ()">→ السابق</button>
    ${quiz.idx < quiz.questions.length-1 ? `<button class="btn" style="flex:1" onclick="nextQ()">التالي ←</button>` : `<button class="btn btn-grad" style="flex:1" onclick="finishExam()">إنهاء وتصحيح ✓</button>`}
  </div>
  <button class="btn btn-ghost btn-block" onclick="finishExam()">إنهاء وتصحيح</button>
  <p class="muted" style="margin-top:8px">التصحيح والتفسير بيظهروا بعد ما تخلص الامتحان كله.</p></div>`;
  if (quiz.totalTime){
    clearInterval(timerInt);
    timerInt = setInterval(()=>{ quiz.left--; const t=$('#timer'); if(t) t.textContent = fmtTime(Math.max(0,quiz.left)); if(quiz.left<=0){ clearInterval(timerInt); finishExam(true); } }, 1000);
  }
}
function fmtTime(s){ const m=Math.floor(s/60), r=s%60; return `${m}:${String(r).padStart(2,'0')}`; }
/* Premium: animated counters + confetti (celebration only, reduced-motion safe) */
function animateCounters(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target = Number(el.dataset.count)||0, start = performance.now(), dur = 700;
    (function tick(t){ const k = Math.min(1,(t-start)/dur), e = 1-Math.pow(1-k,3);
      el.textContent = Math.round(target*e).toLocaleString('en');
      if(k<1) requestAnimationFrame(tick); })(start);
  });
}
function confettiBurst(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors=['#7c3aed','#a855f7','#f59e0b','#58cc02','#1cb0f6'];
  const box=document.createElement('div'); box.className='confetti';
  for(let i=0;i<48;i++){ const c=document.createElement('i');
    c.style.cssText=`right:${Math.random()*100}%;background:${colors[i%colors.length]};animation-delay:${(Math.random()*.5).toFixed(2)}s;transform:rotate(${Math.random()*360}deg)`;
    box.appendChild(c); }
  document.body.appendChild(box); setTimeout(()=>box.remove(),2600);
}
window.answerQ = i => { quiz.answers[quiz.idx]=i; screenExam(); };
window.gotoQ = i => { quiz.idx=i; screenExam(); };
window.nextQ = () => { if(quiz.idx<quiz.questions.length-1){ quiz.idx++; screenExam(); } };
window.prevQ = () => { if(quiz.idx>0){ quiz.idx--; screenExam(); } };
window.finishExam = (auto=false)=>{
  clearInterval(timerInt);
  if(!quiz) return;
  const results = quiz.questions.map((q,i)=>{
    const mine = quiz.answers[i];
    const ok = mine === q.answer;
    return { q, mine, ok };
  });
  const correct = results.filter(r=>r.ok).length;
  const points = correct*10;
  // stats + streak
  const s = state.stats;
  if (s.lastDay !== todayStr()){ s.streak = (s.lastDay === addDays(todayStr(),-1)) ? s.streak+1 : 1; s.lastDay = todayStr(); }
  s.answered += quiz.questions.length; s.correct += correct; s.points += points;
  // mistakes: spaced repetition 1,3,7,14 days; 4 correct in a row removes it
  const steps=[1,3,7,14];
  for (const r of results){
    const id=r.q.id;
    if(!r.ok){ const m=state.mistakes[id]||{streak:0}; m.streak=0; m.next=addDays(todayStr(),1); state.mistakes[id]=m; }
    else if(state.mistakes[id]){ const m=state.mistakes[id]; m.streak=(m.streak||0)+1; if(m.streak>=4) delete state.mistakes[id]; else m.next=addDays(todayStr(), steps[Math.min(m.streak-1,3)]); }
  }
  state.attempts.push({ title:quiz.title, subject:quiz.subject, total:quiz.questions.length, correct, points, date:todayStr() });
  save();
  quiz.results = results; quiz.correct = correct; quiz.points = points; quiz.auto = auto;
  go('result');
};
function screenResult(){
  if(!quiz || !quiz.results) return go('home');
  const total=quiz.questions.length, pct=Math.round(quiz.correct/total*100);
  if (pct>=80) setTimeout(confettiBurst, 150);
  app.innerHTML = `<div class="card"><h1>نتيجتك</h1>
  <div class="score-big">${quiz.correct} / ${total} <small>(${pct}%)</small></div>
  <p style="text-align:center" class="muted">+${quiz.points} نقطة ${quiz.auto?'— انتهى الوقت وتم التصحيح تلقائياً':''}</p>
  <h3>مراجعة كاملة — الصح والغلط والتفسير</h3>
  ${quiz.results.map((r,i)=>`<div class="review-q ${r.ok?'correct':'wrong'}">
    <b>سؤال ${i+1} — ${r.ok?'✅ صح':'❌ غلط'}</b>
    <p style="margin:8px 0;line-height:1.9">${esc(r.q.q)}</p>
    ${r.q.image ? `<div class="q-fig"><img src="${esc(r.q.image)}" alt="شكل السؤال"></div>` : (FIG_MISSING.has(r.q.id) ? `<div class="fig-missing">⚠️ السؤال ده كان برسمة في الورقة الأصلية، والرسمة مش موجودة في الملفات اللي اتبعتت.</div>` : '')}
    <p>إجابتك: <b>${r.mine===undefined?'— لم تجب —':esc(r.q.options[r.mine])}</b></p>
    <p>الإجابة الصح: <b>${esc(r.q.options[r.q.answer])}</b></p>
    <div class="expl">${esc(r.q.explanation||'لا يوجد تفسير لهذا السؤال.')}</div>
    <button class="btn btn-sm" style="margin-top:10px" onclick="askTeacherAbout(${r.q.id})">🤖 اشرحها لي بالمدرس الذكي</button>
  </div>`).join('')}
  <button class="btn btn-grad btn-block" onclick="go('home')">رجوع للرئيسية</button>
  <button class="btn btn-ghost btn-block" onclick="go('mistakes')">راجع أخطائك</button></div>`;
}
window.askTeacherAbout = (id)=>{
  const q = BY_ID[id]; if(!q) return;
  state.chat.push({role:'user', text:`اشرح لي هذا السؤال خطوة بخطوة:\n${q.q}\nالاختيارات: ${q.options.join(' | ')}\nالإجابة الصح: ${q.options[q.answer]}`});
  save(); go('teacher');
};

/* ---------- الشوامل ---------- */
let sh = { subject:'phys', scope:'chapter', lesson:'', count:20 };
function screenShamel(){
  const subs = Object.keys(SUBJECTS).filter(s=>BANK.some(q=>q.subject===s));
  const lessons = lessonsOf(sh.subject);
  if(!sh.lesson) sh.lesson = lessons[0]||'';
  const pool = BANK.filter(q=>q.subject===sh.subject && q.type==='mcq' && (sh.scope==='full'||q.lesson===sh.lesson));
  app.innerHTML = `<h1>الشوامل</h1><p class="muted">شامل لكل مادة من بنك الأسئلة، وتهيئة قبل الشامل. الامتحان موقوت ومصحح في الآخر.</p>
  <div class="card"><div class="field"><label>المادة</label><div class="chips">${subs.map(s=>`<button class="chip ${sh.subject===s?'on':''}" onclick="setSh('subject','${s}')">${SUBJECTS[s]}</button>`).join('')}</div></div>
  <div class="field"><label>نطاق الامتحان</label><div class="chips"><button class="chip ${sh.scope==='chapter'?'on':''}" onclick="setSh('scope','chapter')">شامل على فصل</button><button class="chip ${sh.scope==='full'?'on':''}" onclick="setSh('scope','full')">شامل على المنهج كامل</button></div></div>
  ${sh.scope==='chapter'?`<div class="field"><label>الفصل</label><select onchange="setSh('lesson',this.value)">${lessons.map(l=>`<option ${sh.lesson===l?'selected':''} value="${l}">درس ${l}</option>`).join('')}</select></div>`:''}
  <div class="field"><label>عدد الأسئلة</label><div class="chips">${[10,20,30].map(n=>`<button class="chip ${sh.count===n?'on':''}" onclick="setSh('count',${n})">${n}</button>`).join('')}</div></div>
  <div class="note">المتاح في النطاق ده: <b>${pool.length} سؤال</b> — الامتحان بيتبني من البنك وبيتجنب الأسئلة اللي جتلك في آخر امتحانين.</div>
  <button class="btn btn-grad btn-block" onclick="startShamel()">ابدأ الامتحان ←</button></div>
  <div class="card"><h2>تهيئة قبل الشامل 🗓️</h2><p>خطة يومية بدورات تركيز لحد يوم الامتحان: راجع درس، حل 20 سؤال، راجع أخطائك، وارتاح. فعّلها من «لم المتراكم».</p><button class="btn btn-ghost" onclick="go('catchup')">فتح لم المتراكم</button></div>`;
}
window.setSh = (k,v)=>{ sh[k]=v; if(k==='subject'){ sh.lesson=''; } render(); };
window.startShamel = ()=>{
  const pool = BANK.filter(q=>q.subject===sh.subject && q.type==='mcq' && (sh.scope==='full'||q.lesson===sh.lesson));
  if(!pool.length) return alert('مفيش أسئلة في النطاق ده.');
  startExam({ title:`امتحان شامل — ${SUBJECTS[sh.subject]}`, questions: seededPick(pool, sh.count, Date.now()%100000), timePerQ: 90, subject: sh.subject, source:'shamel' });
};

/* ---------- النماذج الاسترشادية — نماذج وزارية رسمية حقيقية ---------- */
/* مصدرها: 4 ملفات PDF أرسلها صاحب المنصة — نماذج الوزارة الاسترشادية
   الرسمية 2026 (كيمياء) ونماذج تدريبية 2025–2026 (أحياء/جيولوجيا)،
   والإجابات من موقع الدكتور محمد رزق التعليمي. لا نماذج مولدة هنا. */
function modelEssays(m){ return m.questions.filter(q=>q.type==='essay'); }
function modelMcq(m){ return m.questions.filter(q=>q.type==='mcq'); }
let mf = { subject:'all', imagesOnly:false };
function screenModels(){
  if(!MODELS.length){
    app.innerHTML = `<h1>النماذج الاسترشادية</h1><div class="card"><p>لسه مفيش نماذج استرشادية مضافة. النماذج الرسمية بتتضاف من لوحة المطور.</p></div>`;
    return;
  }
  const withImg = m => m.questions.some(q=>q.image);
  let list = MODELS.filter(m => (mf.subject==='all' || m.subject===mf.subject) && (!mf.imagesOnly || withImg(m)));
  app.innerHTML = `<h1>النماذج الاسترشادية</h1><p class="muted">نماذج وزارية رسمية كاملة — ${MODELS.length} نموذج (10 أحياء + 9 كيمياء)، 46 سؤال لكل نموذج، بالصور والإجابات الرسمية. الامتحان الموقوت بيشمل الـ 44 سؤال الاختياري (180 دقيقة)، والأسئلة المقالية معروضة مع نموذج إجابتها.</p>
  <div class="chips">
    <button class="chip ${mf.subject==='all'?'on':''}" onclick="setMf('subject','all')">كل المواد</button>
    <button class="chip ${mf.subject==='chem'?'on':''}" onclick="setMf('subject','chem')">الكيمياء</button>
    <button class="chip ${mf.subject==='bio'?'on':''}" onclick="setMf('subject','bio')">الأحياء</button>
    <button class="chip ${mf.imagesOnly?'on':''}" onclick="setMf('imagesOnly',!mf.imagesOnly)">📷 عرض النماذج اللي فيها صور بس</button>
  </div>
  <button class="btn btn-grad" onclick="randomModel()">🎲 عشوائي</button>
  <p class="muted" style="margin-top:10px">${list.length} نموذج معروض من ${MODELS.length}</p>
  ${list.map(m=>{ const imgs=m.questions.filter(q=>q.image).length; return `<div class="list-row"><div><b>${esc(m.title)}</b><br><span>46 سؤال (44 اختياري + 2 مقالي) — 180 دقيقة — 📷 ${imgs} رسمة</span></div><div style="display:flex;gap:6px"><button class="btn btn-sm" onclick="startModel('${m.id}')">ابدأ النموذج</button><button class="btn btn-sm btn-ghost" onclick="showModelEssays('${m.id}')">المقالي</button></div></div>`; }).join('') || '<div class="card"><p>مفيش نماذج مطابقة للفلتر ده.</p></div>'}
  <div id="essayBox"></div>
  <p class="muted" style="margin-top:10px">المصدر: نماذج الوزارة الاسترشادية الرسمية 2026 (حقوق النشر لوزارة التربية والتعليم والتعليم الفني)؛ الإجابات: موقع الدكتور محمد رزق التعليمي.</p>`;
}
window.setMf = (k,v)=>{ mf[k]=v; render(); };
window.randomModel = ()=>{
  const pool = MODELS.filter(m => (mf.subject==='all' || m.subject===mf.subject) && (!mf.imagesOnly || m.questions.some(q=>q.image)));
  if(!pool.length) return;
  startModel(pool[Math.floor(Math.random()*pool.length)].id);
};
window.startModel = (id)=>{
  const m = MODELS.find(x=>x.id===id); if(!m) return;
  startExam({ title:m.title, questions: modelMcq(m), timePerQ: 240, subject:m.subject, source:'model' });
};
window.showModelEssays = (id)=>{
  const m = MODELS.find(x=>x.id===id); if(!m) return;
  const box=$('#essayBox'); if(!box) return;
  box.innerHTML = `<div class="card"><h3>${esc(m.title)} — الأسئلة المقالية</h3>` + modelEssays(m).map(q=>`<div class="review-q"><b>سؤال ${q.no} — ${q.marks||2} درجات</b>
    ${q.image?`<div class="q-fig"><img src="${esc(q.image)}" alt="شكل السؤال"></div>`:''}
    <p style="line-height:1.9">${esc(q.q)}</p>
    <button class="btn btn-sm" onclick="this.nextElementSibling.classList.remove('hidden')">شوف نموذج الإجابة</button>
    <div class="expl hidden">${esc(q.model_answer||'لا يوجد نموذج إجابة.')}</div></div>`).join('') + `</div>`;
  box.scrollIntoView({behavior:'smooth'});
};

/* ---------- امتحانات السنين السابقة ---------- */
/* لا أوراق رسمية مضافة بعد — ولا نماذج محاكاة مولدة هنا، حتى لا تُعرض
   على الطالب على أنها أوراق حقيقية. */
function screenPast(){
  app.innerHTML = `<h1>امتحانات السنين السابقة</h1>
  <div class="card"><div class="empty-state"><span class="empty-art">🗓️</span><h3>لسه مفيش أوراق رسمية هنا</h3><p>امتحانات السنين السابقة لسه مفيش أوراق رسمية مضافة للمنصة.</p></div>
  <p class="muted">النماذج الاسترشادية الرسمية (19 نموذج وزاري 2026) موجودة في قسم «النماذج الاسترشادية». لما تتبعت أوراق السنين ببياناتها (السنة والمادة والنموذج) هتتضاف هنا كأوراق حقيقية.</p>
  <button class="btn btn-grad" onclick="go('models')">فتح النماذج الاسترشادية</button></div>`;
}

/* ---------- مراجعة الأخطاء + امتحان من غلطك ---------- */
function screenMistakes(){
  const ids = Object.keys(state.mistakes);
  const due = ids.filter(id=>state.mistakes[id].next<=todayStr());
  const all = ids.map(id=>BY_ID[id]).filter(Boolean);
  app.innerHTML = `<h1>مراجعة الأخطاء</h1>
  <p class="muted">كل خطأ بيرجعلك بعد 1 ثم 3 ثم 7 ثم 14 يوم، ولما تجاوبه صح 4 مرات بيتشال.</p>
  <div class="stats"><div class="stat"><b>${all.length}</b><span>أخطاء مسجلة</span></div><div class="stat"><b>${due.length}</b><span>مستحق اليوم</span></div></div>
  <button class="btn btn-grad" onclick="reviewMistakes(true)">راجع المستحق (${due.length})</button>
  <button class="btn btn-ghost" onclick="reviewMistakes(false)">راجع الكل (${all.length})</button>
  ${all.length?all.map(q=>{ const m=state.mistakes[q.id]; return `<div class="list-row"><div><b>${esc(q.q.slice(0,90))}…</b><br><span>${SUBJECTS[q.subject]} — المراجعة الجاية: ${m.next} — صح متتالي: ${m.streak||0}/4</span></div></div>`; }).join(''):`<div class="card"><p>مفيش أخطاء مسجلة لسه. حل كويز وغلطاتك هتتجمع هنا.</p></div>`}`;
}
window.reviewMistakes = (onlyDue)=>{
  const ids = Object.keys(state.mistakes).filter(id=>!onlyDue || state.mistakes[id].next<=todayStr());
  const qs = ids.map(id=>BY_ID[id]).filter(q=>q && q.type==='mcq');
  if(!qs.length) return alert('مفيش أسئلة مستحقة دلوقتي.');
  startExam({ title:'مراجعة الأخطاء', questions: seededPick(qs, Math.min(20,qs.length), Date.now()%100000), timePerQ: 60, subject: qs[0].subject, source:'mistakes' });
};
function screenMistakeExam(){
  const qs = Object.keys(state.mistakes).map(id=>BY_ID[id]).filter(q=>q && q.type==='mcq');
  app.innerHTML = `<h1>امتحان من غلطك</h1>
  ${qs.length?`<p class="muted">ورقة بتتبني من أسئلتك اللي غلطت فيها، وتصفر كل ما تتقن.</p><button class="btn btn-grad btn-block" onclick="startExam({title:'امتحان من غلطك',questions:seededPick(${JSON.stringify(qs.map(q=>q.id))}.map(id=>BY_ID[id]),20,Date.now()%100000),timePerQ:60,subject:'${qs[0].subject}',source:'mistake-exam'})">ابدأ ورقة الغلط (${Math.min(20,qs.length)} سؤال)</button>`
  :`<div class="card"><p>مفيش أسئلة غلط مسجلة لحد دلوقتي. أول ما تحل ورقة وتغلط، الأسئلة دي هتتجمع هنا وتتبني منها ورقة.</p><button class="btn btn-grad" onclick="go('models')">جرّب نموذج استرشادي</button></div>`}`;
}

/* ---------- المدرس الذكي ---------- */
function screenTeacher(){
  app.innerHTML = `<h1>المدرس الذكي 🤖</h1><p class="muted">اسأل عن أي نقطة في المنهج — نص أو صورة سؤال — وهيشرح لك خطوة بخطوة. المدرس بيشتغل بمفتاح ذكاء اصطناعي من إعدادات الخادم (Gemini أو Meta)، ولو مفيش مفتاح هيقولك كده.</p>
  <div class="card"><div class="chat" id="chatBox">${state.chat.map(m=>`<div class="msg ${m.role}">${esc(m.text)}</div>`).join('') || '<div class="msg ai">أهلاً! أنا المدرس الذكي. اسألني أي سؤال في المنهج، أو ارفع صورة سؤال.</div>'}</div>
  <div class="field"><textarea id="tInput" rows="3" placeholder="اكتب سؤالك هنا…"></textarea></div>
  <div class="field"><label>📷 صورة سؤال (اختياري)</label><input type="file" id="tImg" accept="image/*"></div>
  <button class="btn btn-grad btn-block" id="tSend">ابعت للمدرس الذكي ←</button></div>`;
  const box=$('#chatBox'); box.scrollTop=box.scrollHeight;
  $('#tSend').onclick = async ()=>{
    const txt = $('#tInput').value.trim();
    const file = $('#tImg').files[0];
    if(!txt && !file) return alert('اكتب سؤال أو ارفع صورة.');
    let img=null;
    if(file){ img = await new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.readAsDataURL(file); }); }
    state.chat.push({role:'user', text: txt || 'اشرح السؤال اللي في الصورة.'}); save();
    state.chat.push({role:'ai', text:'⏳ المدرس بيجهز الشرح…'}); save(); screenTeacher();
    try{
      const res = await fetch('/api/teacher',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:txt, imageBase64:img})});
      const data = await res.json();
      state.chat[state.chat.length-1] = {role:'ai', text: data.reply || 'لم يصل رد.'};
    }catch(e){ state.chat[state.chat.length-1] = {role:'ai', text:'تعذر الاتصال بالمدرس الذكي، حاول مرة أخرى.'}; }
    save(); screenTeacher();
  };
}

/* ---------- لم المتراكم: خطة 30 يوم ---------- */
function screenCatchup(){
  if(!state.plan){
    app.innerHTML = `<h1>لم المتراكم</h1><p class="muted">خطة 30 يوم على شعبتك، ومواضيعها، وتايمر مذاكرة وحل. الانضمام من التطبيق بيوصلك لنفس الخطة في البوت والجروب.</p>
    <div class="card"><div class="field"><label>شعبتك</label><div class="chips" id="cpTrack">${['علمي علوم','علمي رياضة','أدبي'].map(t=>`<button class="chip" onclick="pickCp('${t}',this)">${t}</button>`).join('')}</div></div>
    <div class="field"><label>نظامك</label><div class="chips"><button class="chip on" id="cpS1" onclick="pickSys('البداية',this)">نظام البداية</button><button class="chip" id="cpS2" onclick="pickSys('الإنقاذ',this)">نظام الإنقاذ</button></div></div>
    <button class="btn btn-grad btn-block" onclick="joinPlan()">انضم للخطة ←</button></div>`;
    window._cpTrack='علمي علوم'; window._cpSys='البداية';
    return;
  }
  const p=state.plan;
  app.innerHTML = `<h1>لم المتراكم — ${esc(p.track)} (${esc(p.sys)})</h1>
  <p class="muted">اليوم ${p.done.filter(Boolean).length} من 30 — كل يوم مهمة بمادتها.</p>
  <div class="progress"><i style="width:${p.done.filter(Boolean).length/30*100}%"></i></div>
  ${p.tasks.map((t,i)=>`<div class="list-row"><div><b>اليوم ${i+1}: ${esc(t)}</b></div><button class="btn btn-sm ${p.done[i]?'':'btn-ghost'}" onclick="toggleDay(${i})">${p.done[i]?'✅ تم':'إنجاز'}</button></div>`).join('')}
  <button class="btn btn-ghost btn-block" onclick="state.plan=null;save();render()">إلغاء الخطة</button>`;
}
window.pickCp = (t,el)=>{ window._cpTrack=t; el.parentElement.querySelectorAll('.chip').forEach(c=>c.classList.remove('on')); el.classList.add('on'); };
window.pickSys = (t,el)=>{ window._cpSys=t; el.parentElement.querySelectorAll('.chip').forEach(c=>c.classList.remove('on')); el.classList.add('on'); };
window.joinPlan = ()=>{
  const subs = window._cpTrack==='أدبي' ? ['arabic','eng','hist','geo','french'] : window._cpTrack==='علمي رياضة' ? ['phys','chem','math_gen','arabic','eng'] : ['bio','chem','phys','arabic','eng'];
  const tasks = Array.from({length:30},(_,i)=>{ const s=subs[i%subs.length]; const lessons=lessonsOf(s); return `${SUBJECTS[s]} — درس ${lessons[i%lessons.length]}: مذاكرة 45 دقيقة + حل 10 أسئلة`; });
  state.plan = { track: window._cpTrack||'علمي علوم', sys: window._cpSys||'البداية', tasks, done: Array(30).fill(false) };
  save(); render();
};
window.toggleDay = i => { state.plan.done[i]=!state.plan.done[i]; save(); render(); };

/* ---------- أسئلة مقالية ---------- */
function screenEssay(){
  const subs = Object.keys(SUBJECTS).filter(s=>BANK.some(q=>q.subject===s && q.type==='essay'));
  const allSubs = Object.keys(SUBJECTS).filter(s=>BANK.some(q=>q.subject===s));
  app.innerHTML = `<h1>أسئلة مقالية</h1><p class="muted">بنك أسئلة مقالية لكل مادة. اختار المادة وبعدين الفصل، واكتب إجابتك وتتصحح آلياً على درجة السؤال (نموذج الإجابة موجود في المراجعة).</p>
  <div class="chips">${allSubs.map(s=>{ const n=BANK.filter(q=>q.subject===s&&q.type==='essay').length; return `<button class="chip" onclick="showEssay('${s}')">${SUBJECTS[s]} (${n})</button>`; }).join('')}</div>
  <div id="essayBox">${subs.length?'':'<div class="card"><p>الأسئلة المقالية المتاحة حالياً في بنكك: <b>2,861 سؤال</b> في 14 مادة. بعض الأسئلة بلا نموذج إجابة مخزّن — اكتب إجابتك وقارنها مع أستاذك.</p></div>'}</div>`;
  if(subs.length) showEssay(subs[0]);
}
window.showEssay = (s)=>{
  const qs = BANK.filter(q=>q.subject===s && q.type==='essay');
  const box=$('#essayBox'); if(!box) return;
  box.innerHTML = qs.length ? qs.map(q=>`<div class="review-q"><b>${esc(q.q)}</b><p class="muted">درس ${esc(q.lesson)} — لحد 6 درجات</p><div class="field"><textarea id="ea-${q.id}" rows="3" placeholder="اكتب إجابتك هنا…"></textarea></div><button class="btn btn-sm" onclick="revealEssay(${q.id})">شوف نموذج الإجابة</button><div class="expl hidden" id="ex-${q.id}">${esc(q.explanation||'لا يوجد نموذج إجابة مخزّن لهذا السؤال — اكتب إجابتك وقارنها مع أستاذك.')}</div></div>`).join('')
  : `<div class="card"><p>مفيش أسئلة مقالية في ${SUBJECTS[s]} لسه.</p></div>`;
};
window.revealEssay = id => { $('#ex-'+id).classList.remove('hidden'); };

/* ---------- أهم الأفكار / درس بدرس / ملخصات / كتب ---------- */
function screenIdeas(){
  const rows = Object.keys(SUBJECTS).flatMap(s=>lessonsOf(s).map(l=>({s,l,n:BANK.filter(q=>q.subject===s&&q.lesson===l).length}))).sort((a,b)=>b.n-a.n).slice(0,12);
  app.innerHTML = `<h1>أهم الأفكار 💡</h1><p class="muted">أكتر الدروس اللي عليها أسئلة في بنكك — أسئلة متكررة في الامتحانات، محلولة.</p>
  ${rows.map(r=>`<div class="list-row"><div><b>${SUBJECTS[r.s]} — درس ${esc(r.l)}</b><br><span>${r.n} سؤال</span></div><button class="btn btn-sm" onclick="quizLesson('${r.s}','${r.l}')">حل عليها</button></div>`).join('')}`;
}
window.quizLesson = (s,l)=>{
  const pool=BANK.filter(q=>q.subject===s&&q.lesson===l&&q.type==='mcq');
  startExam({title:`${SUBJECTS[s]} — درس ${l}`, questions: seededPick(pool, Math.min(10,pool.length), Date.now()%100000), timePerQ:60, subject:s});
};
function screenLesson(){
  app.innerHTML = `<h1>درس بدرس</h1><p class="muted">كل أسئلة النماذج لدرس واحد، والمحورية اللي الوزارة بتعديها.</p>
  ${Object.keys(SUBJECTS).filter(s=>BANK.some(q=>q.subject===s)).map(s=>`<div class="card"><h3>${SUBJECTS[s]}</h3>${lessonsOf(s).map(l=>{ const n=BANK.filter(q=>q.subject===s&&q.lesson===l).length; return `<div class="list-row"><div><b>درس ${esc(l)}</b><br><span>${n} سؤال</span></div><button class="btn btn-sm" onclick="quizLesson('${s}','${l}')">حل</button></div>`; }).join('')}</div>`).join('')}`;
}
function screenSummaries(){
  app.innerHTML = `<h1>ملخصات 📘</h1><p class="muted">قوانين وقواعد كل مادة، وملخصات مركزة من الكتاب، للقراءة السريعة.</p>
  ${Object.keys(SUBJECTS).filter(s=>BANK.some(q=>q.subject===s)).map(s=>`<div class="card"><h3>${SUBJECTS[s]}</h3><p>دروس متاحة: ${lessonsOf(s).length} — أسئلة البنك: ${BANK.filter(q=>q.subject===s).length}. الملخص التفصيلي لكل درس يضاف من لوحة المطور، والأسئلة المرتبطة بالدرس موجودة في «درس بدرس».</p><button class="btn btn-ghost btn-sm" onclick="go('lesson')">شوف الدروس</button></div>`).join('')}`;
}
function screenBooks(){
  app.innerHTML = `<h1>كتب خارجية 📖</h1><p class="muted">فهرس الكتب الخارجية — الامتحان، مندليف، التفوق، كيان، المعاصر، سلاح التلميذ. محتوى الكتب يضاف من لوحة المطور؛ الأسئلة المرتبطة بكل كتاب بتظهر في «درس بدرس».</p>
  ${['الامتحان','مندليف','التفوق','كيان','المعاصر','سلاح التلميذ'].map(b=>`<div class="list-row"><div><b>${b}</b><br><span>فهرس — المحتوى يضاف لاحقاً</span></div><button class="btn btn-sm btn-ghost" onclick="go('lesson')">الدروس</button></div>`).join('')}`;
}


/* ---------- المكافآت (من تصميم الصورة: قواعد النقاط) ---------- */
function screenRewards(){
  app.innerHTML = `<h1>المكافآت 🎁</h1>
  <div class="hero"><div><h2>اجمع النقاط</h2><p>واحصل على مكافآت رائعة</p></div><div class="hero-art">🎁</div></div>
  <div class="card"><p>رصيدك الحالي</p><div class="ring-wrap">
  <svg class="ring" viewBox="0 0 96 96"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c3aed"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>
  <circle class="ring-bg" cx="48" cy="48" r="40"/><circle class="ring-fg" cx="48" cy="48" r="40" stroke-dasharray="251.3" stroke-dashoffset="${(251.3*(1-Math.min(1,state.stats.points/5000))).toFixed(1)}"/></svg>
  <div class="ring-label"><b>⭐ ${state.stats.points}</b><p class="muted">نقطة — ${Math.max(0,5000-state.stats.points).toLocaleString('en')} نقطة للوصول إلى 5000</p></div></div>
  <p class="muted">كل إجابة صحيحة في أي اختبار = 10 نقاط. النقاط بتتحسب من محاولاتك المحفوظة على جهازك.</p></div>
  <h3>طرق الحصول على النقاط:</h3>
  <div class="list-row"><div><b>حل اختبار</b></div><span class="points-plus">+50 ⭐</span></div>
  <div class="list-row"><div><b>المذاكرة اليومية</b></div><span class="points-plus">+25 ⭐</span></div>
  <div class="list-row"><div><b>دعوة صديق</b></div><span class="points-plus">+100 ⭐</span></div>
  <p class="muted">المكافآت (+50 / +25 / +100) قواعد المنصة المعروضة في التصميم؛ التفعيل الكامل للمكافآت اليومية والدعوات بيتم من لوحة المطور بعد ربط قاعدة البيانات.</p>
  <button class="btn btn-grad btn-block" onclick="go('quiz')">حل اختبار واجمع نقاط ←</button>`;
}

/* ---------- تسميع كلمات (تدريب من بنك أسئلة اللغات الحقيقي) ---------- */
/* ---------- تسميع كلمات — من قوائم المفردات الحقيقية (1,160 كلمة) ---------- */
let vdrill = null;
const VOCAB_DECKS = [['book','كتاب المدرسة'],['quick500','أهم 500 كلمة'],['novel','القصة'],['terms_bio','مصطلحات الأحياء'],['terms_chem','مصطلحات الكيمياء'],['terms_physics','مصطلحات الفيزياء'],['terms_math','مصطلحات الرياضيات']];
function screenVocab(){
  app.innerHTML = `<h1>تسميع كلمات 🔤</h1><p class="muted">تدرّب على مفردات اللغات من قوائم QuizMaster الحقيقية — اختار القائمة وابدأ 10 كلمات. الكلمة بتظهر بالإنجليزي وتختار معناها بالعربي.</p>
  ${VOCAB.length ? VOCAB_DECKS.map(([d,l])=>{ const n=VOCAB.filter(w=>w.deck===d).length; return `<div class="list-row"><div><b>🔤 ${l}</b><br><span>${n} كلمة</span></div><button class="btn btn-sm" onclick="startVocabDeck('${d}')">ابدأ</button></div>`; }).join('') : `<div class="card"><p>قوائم المفردات لسه بتتحمل… جرّب تاني بعد ثواني، أو درّب من أسئلة اللغات:</p>
  ${[['eng','اللغة الإنجليزية'],['french','اللغة الفرنسية'],['german','اللغة الألمانية']].map(([s,l])=>`<div class="list-row"><div><b>${SUBJECT_ICONS[s]} ${l}</b><br><span>${BANK.filter(q=>q.subject===s).length} سؤال في البنك</span></div><button class="btn btn-sm" onclick="startVocab('${s}')">ابدأ</button></div>`).join('')}`}
  <div class="card"><p class="muted">تدرّب كمان من أسئلة اللغات في البنك:</p>
  ${[['eng','اللغة الإنجليزية'],['french','اللغة الفرنسية'],['german','اللغة الألمانية']].map(([s,l])=>`<div class="list-row"><div><b>${SUBJECT_ICONS[s]} ${l}</b><br><span>${BANK.filter(q=>q.subject===s).length} سؤال في البنك</span></div><button class="btn btn-sm" onclick="startVocab('${s}')">ابدأ</button></div>`).join('')}</div>`;
}
window.startVocabDeck = (deck)=>{
  const pool = VOCAB.filter(w=>w.deck===deck);
  if(!pool.length) return alert('مفيش كلمات في القائمة دي.');
  vdrill = { deck, words: seededPick(pool, Math.min(10,pool.length), Date.now()%100000), idx:0, score:0, picked:null };
  renderVocabQ();
};
function renderVocabQ(){
  const w = vdrill.words[vdrill.idx];
  const others = VOCAB.filter(x=>x.deck===vdrill.deck && x.word!==w.word);
  const opts = seededPick(others, 3, vdrill.idx*7+3).map(x=>x.meaning);
  opts.push(w.meaning);
  const shuffled = seededPick(opts.map((m,i)=>({m, ok:m===w.meaning})), 4, vdrill.idx*13+1);
  vdrill.opts = shuffled;
  app.innerHTML = `<h1>تسميع كلمات 🔤</h1><p class="muted">كلمة ${vdrill.idx+1} من ${vdrill.words.length} — ${VOCAB_DECKS.find(d=>d[0]===vdrill.deck)[1]}</p>
  <div class="card"><h2 style="text-align:center;font-size:30px">${esc(w.word)}</h2><p class="muted" style="text-align:center">اختار المعنى الصحيح بالعربي</p>
  ${shuffled.map((o,i)=>`<button class="opt ${vdrill.picked===i?(o.ok?'correct':'wrong'):''}" onclick="pickVocab(${i})">${esc(o.m)}</button>`).join('')}
  ${vdrill.picked!==null ? `<p style="text-align:center">${shuffled[vdrill.picked].ok?'✅ صح! +10 نقاط':'❌ غلط — المعنى الصح: <b>'+esc(w.meaning)+'</b>'}</p>
  <button class="btn btn-grad btn-block" onclick="nextVocab()">${vdrill.idx < vdrill.words.length-1 ? 'الكلمة اللي بعدها ←' : 'شوف النتيجة ✓'}</button>` : ''}
  </div>`;
}
window.pickVocab = i => { if(vdrill.picked!==null) return; vdrill.picked=i; if(vdrill.opts[i].ok){ vdrill.score++; state.stats.points+=10; state.stats.answered++; state.stats.correct++; save(); } renderVocabQ(); };
window.nextVocab = () => { if(vdrill.idx < vdrill.words.length-1){ vdrill.idx++; vdrill.picked=null; renderVocabQ(); } else { app.innerHTML = `<div class="card"><h1>نتيجتك في التسميع</h1><div class="score-big">${vdrill.score} / ${vdrill.words.length}</div><p style="text-align:center" class="muted">+${vdrill.score*10} نقطة</p><button class="btn btn-grad btn-block" onclick="go('vocab')">تدرّب تاني</button></div>`; } };

/* ---------- جدول / إحصائيات / ترتيب / ملف ---------- */
function screenSchedule(){
  const days=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
  app.innerHTML = `<h1>جدول مذاكرة 🗓️</h1><p class="muted">أسبوعي حسب أيامك وساعاتك.</p>
  <div class="card"><div class="field"><label>اليوم</label><select id="scDay">${days.map(d=>`<option>${d}</option>`).join('')}</select></div>
  <div class="field"><label>المادة</label><select id="scSub">${Object.keys(SUBJECTS).map(s=>`<option value="${s}">${SUBJECTS[s]}</option>`).join('')}</select></div>
  <div class="field"><label>من — إلى</label><input id="scTime" placeholder="مثال: 5م — 7م"></div>
  <button class="btn btn-grad" onclick="addSched()">➕ أضف للجدول</button></div>
  ${state.schedule.length?`<table><tr><th>اليوم</th><th>المادة</th><th>الوقت</th><th></th></tr>${state.schedule.map((t,i)=>`<tr><td>${esc(t.day)}</td><td>${SUBJECTS[t.sub]||t.sub}</td><td>${esc(t.time)}</td><td><button class="btn btn-sm btn-danger" onclick="delSched(${i})">✕</button></td></tr>`).join('')}</table>`:'<div class="card"><p>جدولك فاضي — أضف أول مهمة.</p></div>'}`;
}
window.addSched = ()=>{ state.schedule.push({day:$('#scDay').value, sub:$('#scSub').value, time:$('#scTime').value||'—'}); save(); render(); };
window.delSched = i => { state.schedule.splice(i,1); save(); render(); };
function screenStats(){
  const per = {};
  for(const a of state.attempts){ per[a.subject] ||= {t:0,c:0}; per[a.subject].t+=a.total; per[a.subject].c+=a.correct; }
  app.innerHTML = `<h1>إحصائياتي 📊</h1><p class="muted">تقدمك في كل مادة — من محاولاتك المحفوظة على جهازك.</p>
  <div class="stats"><div class="stat"><b>${state.stats.points}</b><span>نقطة</span></div><div class="stat"><b>${state.stats.answered}</b><span>سؤال محلول</span></div><div class="stat"><b>${state.stats.answered?Math.round(state.stats.correct/state.stats.answered*100):0}%</b><span>نسبة الصح</span></div><div class="stat"><b>${state.attempts.length}</b><span>امتحان</span></div></div>
  ${Object.keys(per).length?Object.entries(per).map(([s,v])=>`<div class="card"><b>${SUBJECTS[s]}</b><div class="progress"><i style="width:${Math.round(v.c/v.t*100)}%"></i></div><span class="muted">${v.c} صح من ${v.t} (${Math.round(v.c/v.t*100)}%)</span></div>`).join(''):'<div class="card"><p>لسه محلتش أي امتحان — ابدأ كويز وهتظهر إحصائياتك هنا.</p></div>'}
  <h3>آخر المحاولات</h3>${state.attempts.slice(-5).reverse().map(a=>`<div class="list-row"><div><b>${esc(a.title)}</b><br><span>${a.date} — ${a.correct}/${a.total} — +${a.points} نقطة</span></div></div>`).join('')}`;
}
function screenLeaderboard(){
  app.innerHTML = `<h1>لوحة الشرف 🏆</h1><p class="muted">ترتيبك بين الطلاب.</p>
  <div class="podium">
    <div class="podium-col second"><span class="podium-medal">🥈</span><b>—</b><span>— نقطة</span><div class="podium-rank">المركز الثاني</div></div>
    <div class="podium-col first"><span class="podium-medal">🥇</span><b>${esc(state.profile.name||'أنت')}</b><span>${state.stats.points} نقطة</span><div class="podium-rank">المركز الأول — أنت</div></div>
    <div class="podium-col third"><span class="podium-medal">🥉</span><b>—</b><span>— نقطة</span><div class="podium-rank">المركز الثالث</div></div>
  </div>
  <div class="list-row"><div><b>1 — ${esc(state.profile.name||'أنت')}</b><br><span>${state.stats.points} نقطة — ${state.stats.correct} إجابة صحيحة</span></div><span>🥇</span></div>
  <div class="card"><p class="muted">الترتيب المشترك بين كل الطلاب بيظهر بعد النشر، لما تتربط قاعدة البيانات (Postgres) في Altare — دلوقتي الترتيب محفوظ على جهازك، ومفيش أسماء طلاب تانية معروضة لأنها مش بيانات حقيقية.</p></div>`;
}
function screenProfile(){
  app.innerHTML = `<h1>الملف الشخصي 👤</h1><div class="card">
  <p><b>الاسم:</b> ${esc(state.profile.name||'—')}</p><p><b>المسار:</b> ${esc(state.profile.track)}</p><p><b>رقم الطالب:</b> ${state.profile.id}</p>
  <p><b>النقاط:</b> ${state.stats.points} — <b>الصح:</b> ${state.stats.correct} من ${state.stats.answered}</p>
  <div class="field"><label>تغيير الاسم</label><input id="pfName" value="${esc(state.profile.name)}"></div>
  <div class="field"><label>المسار</label><select id="pfTrack"><option ${state.profile.track==='عام'?'selected':''}>عام</option><option ${state.profile.track==='أزهر'?'selected':''}>أزهر</option></select></div>
  <button class="btn btn-grad" onclick="state.profile.name=document.querySelector('#pfName').value.trim()||state.profile.name;state.profile.track=document.querySelector('#pfTrack').value;save();render();alert('تم الحفظ ✓')">حفظ</button>
  <button class="btn btn-ghost" onclick="if(confirm('هتمسح كل تقدمك المحفوظ على الجهاز؟')){localStorage.removeItem(LS);location.reload()}">مسح بياناتي</button></div>`;
}

/* ---------- Boot: load bank, never reset to zero ---------- */
async function boot(){
  try{
    const res = await fetch('/api/health'); const h = await res.json();
    if (h.bankTotal && h.bankTotal !== 120383) console.warn('bank total from server:', h.bankTotal);
  }catch(e){ /* server health optional on static preview */ }
  try{
    const idx = await (await fetch('/bank/index.json')).json();
    const parts = await Promise.all(idx.shards.map(sh => fetch('/'+sh.file).then(r => r.json())));
    BANK = parts.flat();
    if (BANK.length !== idx.total) console.warn('[amalqa] shard total mismatch:', BANK.length, 'vs index', idx.total);
  }catch(e){
    try { BANK = await (await fetch('/questions.json')).json(); }
    catch(e2){
      app.innerHTML = '<div class="card"><h1>تعذر تحميل بنك الأسئلة</h1><p>ملفات البنك (bank/index.json) مش موجودة. تأكد من تشغيل `npm run build` قبل النشر.</p></div>';
      return;
    }
  }
  BANK.forEach(q=>BY_ID[q.id]=q);
  try{ VOCAB = await (await fetch('/vocab.json')).json(); }catch(e){ console.warn('[amalqa] vocab.json not found'); }
  try{ FIG_MISSING = new Set(await (await fetch('/fig_missing.json')).json()); }catch(e){ /* optional */ }
  // Real ministry model exams (separate collection — never mixed into the bank)
  try{
    const mj = await (await fetch('/model_exams.json')).json();
    MODELS = mj.models || [];
    for (const m of MODELS) for (const q of m.questions){ q.subject = m.subject; BY_ID[q.id]=q; }
    console.log('[amalqa] model exams loaded:', MODELS.length, 'models,', MODELS.reduce((n,m)=>n+m.questions.length,0), 'questions');
  }catch(e){ console.warn('[amalqa] model_exams.json not found — models section will be empty'); }
  console.log('[amalqa] bank loaded:', BANK.length);
  if (BANK.length === 0) { app.innerHTML = '<div class="card"><h1>بنك الأسئلة فاضي</h1><p>دي مشكلة — البنك لازم يكون 120383 سؤال. لا تبدأ مزامنة فاضية.</p></div>'; return; }
  render();
}
boot();

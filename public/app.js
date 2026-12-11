/* منصة العمالقة التعليمية — واجهة مستقلة، بنك الأسئلة من questions.json */
const SUBJECTS = { eng:'اللغة الإنجليزية', arabic:'اللغة العربية', bio:'الأحياء', phys:'الفيزياء', chem:'الكيمياء', az_nahw:'النحو (أزهر)', math_gen:'الرياضيات', geology:'الجيولوجيا', hist:'التاريخ', geo:'الجغرافيا', french:'اللغة الفرنسية', stat_lit:'الإحصاء', german:'اللغة الألمانية', az_hadith:'الحديث (أزهر)', az_tawheed:'التوحيد (أزهر)', az_sarf:'الصرف (أزهر)', az_balagha:'البلاغة (أزهر)', az_adab:'الأدب (أزهر)', az_tafseer:'التفسير (أزهر)', az_fiqh_maliki:'الفقه المالكي (أزهر)', az_fiqh_hanafi:'الفقه الحنفي (أزهر)', az_fiqh_shafii:'الفقه الشافعي (أزهر)', az_mawareeth:'المواريث (أزهر)', az_quran:'القرآن الكريم (أزهر)', az_logic:'المنطق (أزهر)', az_glimpse:'معارف أزهرية (لمحة)' };
const SUBJECT_ICONS = { eng:'languages', arabic:'book-open', bio:'leaf', phys:'atom', chem:'flask', az_nahw:'book-open', math_gen:'calculator', geology:'mountain', hist:'landmark', geo:'globe', french:'languages', stat_lit:'bar-chart', german:'languages', az_hadith:'scroll', az_tawheed:'moon-star', az_sarf:'type', az_balagha:'pen-tool', az_adab:'book', az_tafseer:'book-open', az_fiqh_maliki:'scale', az_fiqh_hanafi:'scale', az_fiqh_shafii:'scale', az_mawareeth:'clipboard', az_quran:'book-open', az_logic:'brain', az_glimpse:'lightbulb' };
/* ---------- Modern line icons — Lucide-style inline SVG, STATIC ---------- */
/* 1.75px stroke, round caps/joins, single accent colour (Meta blue #0095F6);
   gold is used ONLY for trophy/medal icons. No animation of any kind. */
const ICONS = {
  'trophy': '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  'grad-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'flame': '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  'clipboard-list': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  'clipboard': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/>',
  'book': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  'calendar': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  'calendar-days': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
  'wand': '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>',
  'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  'gamepad': '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  'bot': '<rect width="18" height="10" x="3" y="11" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" x2="8" y1="16" y2="16"/><line x1="16" x2="16" y1="16" y2="16"/>',
  'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  'pen-line': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  'bar-chart': '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  'gift': '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  'pencil': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
  'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  'check': '<polyline points="20 6 9 17 4 12"/>',
  'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  'camera': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  'shuffle': '<path d="m18 14 4 4-4 4"/><path d="m14 4 4 4-4 4"/><path d="M2 20h.01"/><path d="M2 14h.01"/><path d="M2 10h.01"/><path d="M2 4h.01"/><path d="m10 4-4 4 4 4"/><path d="M18 20h-1.34a2 2 0 0 1-1.67-1l-5-5"/><path d="m14 14-5 5"/>',
  'languages': '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  'flask': '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  'atom': '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
  'leaf': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  'mountain': '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  'landmark': '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  'scroll': '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',
  'moon-star': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
  'type': '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
  'pen-tool': '<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  'brain': '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/>',
  'medal': '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><circle cx="12" cy="12" r="4"/><path d="M9 15 8 21l4-2 4 2-1-6"/>',
  'grid': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="3" y2="21"/><line x1="15" x2="15" y1="3" y2="21"/>',
  'image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  'rocket': '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  'hand': '<path d="M18 11V6.5a1.5 1.5 0 0 0-3 0V11m0-5.5v-2a1.5 1.5 0 0 0-3 0V11m0-7.5a1.5 1.5 0 0 0-3 0v8"/><path d="M18 8a2.1 2.1 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  'calculator': '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
};
function ic(name, size){ const s = size || 24; return '<svg class="ic-svg" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>'; }
const LS = 'amalqa_v1';
const $ = (s) => document.querySelector(s);
/* ---------- Cache busting + TRUE on-demand bank loading (Dec 2026) ----------
   Old behaviour: boot() fetched ALL 32 shards (~62 MB) — first with
   Promise.all before render, later in the background — so a phone on
   mobile data downloaded the whole bank on every visit. New behaviour:
   boot() fetches ONLY the tiny bank/index.json and renders the home
   immediately. A subject's shard(s) load ONLY when the user actually
   needs them (quiz builder, quiz, shamel, vocab, lesson, catch-up day,
   mistakes review for that subject) via ensureSubject/ensureBranch,
   with a small inline "جارٍ تحميل أسئلة المادة…" state — never the
   whole app. Shards are fetched with ?v=APP_VERSION and served with
   immutable 1-year cache headers, so a second visit reuses the shards
   already on the phone and downloads nothing again. Bump APP_VERSION
   on each deploy (it also busts the shard cache once, on purpose). */
const APP_VERSION = '20261211h';
const vurl = p => p + (p.includes('?') ? '&' : '?') + 'v=' + APP_VERSION;
let BANK_INDEX = null; let BANK_TOTAL = 0;
let LOADED_SHARDS = new Set(); const SHARD_PROMISES = {};
let bankProgress = { loaded: 0, total: 32 };
async function fetchJSON(p){ const r = await fetch(vurl(p)); if(!r.ok) throw new Error('HTTP '+r.status+' '+p); return r.json(); }
function currentScreen(){ return (location.hash || '#/home').replace('#/','').split('?')[0]; }
function updateBankProgress(){
  const el = document.getElementById('bankProgressText');
  if (el) el.innerHTML = bankProgress.loaded >= bankProgress.total && bankProgress.loaded > 0
    ? `${ic('check-circle',16)} بنك الأسئلة جاهز — ${BANK_TOTAL.toLocaleString('en')} سؤال (${bankProgress.loaded}/${bankProgress.total} ملف)`
    : bankProgress.loaded > 0
    ? `${ic('clock',16)} جارٍ تحميل أسئلة المادة… ${BANK.length.toLocaleString('en')} سؤال جاهز من ${BANK_TOTAL.toLocaleString('en')}`
    : `${ic('book',16)} بنك الأسئلة جاهز — ${BANK_TOTAL.toLocaleString('en')} سؤال · بيتحمل عند الحاجة بس`;
  const bar = document.getElementById('bankProgressBar');
  if (bar) bar.style.width = (bankProgress.total ? Math.round(bankProgress.loaded/bankProgress.total*100) : 0) + '%';
  document.querySelectorAll('[data-bank-total]').forEach(e=>{ e.textContent = BANK_TOTAL.toLocaleString('en'); });
}
function loadShard(sh){
  if (LOADED_SHARDS.has(sh.file)) return Promise.resolve();
  if (SHARD_PROMISES[sh.file]) return SHARD_PROMISES[sh.file];
  const p = fetchJSON('/'+sh.file).then(arr=>{
    for (const q of arr) BY_ID[q.id]=q;
    BANK.push(...arr);
    LOADED_SHARDS.add(sh.file);
    bankProgress.loaded++;
    updateBankProgress();
  }).catch(e=>{ delete SHARD_PROMISES[sh.file]; console.warn('[amalqa] shard failed:', sh.file, e); throw e; });
  SHARD_PROMISES[sh.file]=p; return p;
}
async function ensureSubject(subject){
  if (!BANK_INDEX) return;
  const todo = BANK_INDEX.shards.filter(sh=>sh.subject===subject && !LOADED_SHARDS.has(sh.file));
  await Promise.allSettled(todo.map(loadShard));
}
async function ensureBranch(b){
  const map = { phys:['phys'], chem:['chem'], bio:['bio'], 'ar-nahw':['arabic'], 'ar-read':['arabic'], 'ar-adab':['arabic'] };
  for (const sub of (map[b]||[b])) await ensureSubject(sub);
}
/* ensureAll exists ONLY for an explicit user tap ("حمّل باقي المواد" in
   mistakes review). Nothing calls it on boot or in the background. */
async function ensureAll(){
  if (!BANK_INDEX) return;
  const todo = BANK_INDEX.shards.filter(sh=>!LOADED_SHARDS.has(sh.file));
  for (let i=0;i<todo.length;i+=2) await Promise.allSettled(todo.slice(i,i+2).map(loadShard));
}
/* Mistakes review, on-demand: load ONLY the subjects the user's own
   mistakes/attempts belong to (mistake records now store their subject;
   older records fall back to the subjects of saved attempts). */
let mistakesLoading = null;
async function ensureMistakes(){
  if (mistakesLoading) return mistakesLoading;
  mistakesLoading = (async()=>{
    const subs = new Set();
    for (const id of Object.keys(state.mistakes)){ const m = state.mistakes[id]; if (m && m.subject) subs.add(m.subject); }
    for (const a of (state.attempts||[])) if (a.subject) subs.add(a.subject);
    await Promise.allSettled([...subs].map(ensureSubject));
  })();
  try { await mistakesLoading; } finally { mistakesLoading = null; }
}
window.loadRestMistakes = ()=>{ ensureAll().then(()=>render()); };
function subjectLoaded(subject){
  return !!BANK_INDEX && BANK_INDEX.shards.filter(sh=>sh.subject===subject).every(sh=>LOADED_SHARDS.has(sh.file));
}
function branchLoaded(b){
  const map = { phys:['phys'], chem:['chem'], bio:['bio'], 'ar-nahw':['arabic'], 'ar-read':['arabic'], 'ar-adab':['arabic'] };
  return (map[b]||[b]).every(subjectLoaded);
}
function maybeRerender(screen){
  if (currentScreen()===screen) render();
}
const app = $('#app');
let BANK = [], BY_ID = {}; let MODELS = []; let VOCAB = []; let FIG_MISSING = new Set();
let FIGDATA = {};
/* Figures embedded as base64 data-URIs in /figs/<model_id>.json (text files, so they
   can be pushed to GitHub) — used when the binary models/ folder is not on GitHub yet. */
function figSrc(q){ if(!q || !q.image) return null; const key = q.image.replace(/^models\//,'').replace(/\.png$/,''); return FIGDATA[key] || q.image; }
async function loadFigs(modelId){ if(!modelId || FIGDATA._model===modelId) return; try { const d = await fetchJSON('/figs/'+modelId+'.json'); FIGDATA = d; FIGDATA._model = modelId; } catch(e){ /* no embedded figures for this model */ } }
let state = load();
let quiz = null, timerInt = null;

function load(){ try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } }
function save(){ localStorage.setItem(LS, JSON.stringify(state)); }
function def(){ state.profile ||= { name:'', track:'عام', id: 1, branch:'علمي علوم', lang2:'الفرنسية', botUrl:'', showSupport:true, showBot:true }; state.profile.branch ||= 'علمي علوم'; state.profile.lang2 ||= 'الفرنسية'; state.profile.botUrl ||= ''; if(state.profile.showSupport===undefined) state.profile.showSupport=true; if(state.profile.showBot===undefined) state.profile.showBot=true; state.stats ||= { points:0, answered:0, correct:0, streak:0, lastDay:'' }; state.mistakes ||= {}; state.attempts ||= []; state.plan ||= null; state.schedule ||= []; state.chat ||= []; save(); }
def();

/* ---------- Theme: DARK by default, light/dark toggle persisted ---------- */
function applyTheme(){
  const t = localStorage.getItem('amalqa-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', t);
  const b = $('#themeBtn'); if (b) b.innerHTML = '<span class="theme-ic">' + ic(t === 'dark' ? 'moon' : 'sun', 20) + '</span>';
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
const _mb = $('#menuBtn'); if (_mb) _mb.onclick = () => { const sm=$('#sideMenu'); if (sm) sm.classList.toggle('hidden'); };
const _fs = document.getElementById('floatSupport'); if(_fs) _fs.onclick = () => go('teacher');
const _fb = document.getElementById('floatBot'); if(_fb) _fb.onclick = () => { if(state.profile.botUrl){ window.open(state.profile.botUrl, '_blank'); } else { alert('حط رابط البوت من الملف الشخصي الأول.'); go('profile'); } };

/* ---------- Router ---------- */
window.addEventListener('hashchange', render);
function render(){
  clearInterval(timerInt);
  const s = (location.hash || '#/home').replace('#/','').split('?')[0];
  const fn = { home:screenHome, quiz:screenQuizBuilder, shamel:screenShamel, models:screenModels, past:screenPast, mistakes:screenMistakes, 'mistake-exam':screenMistakeExam, teacher:screenTeacher, catchup:screenCatchup, essay:screenEssay, ideas:screenIdeas, lesson:screenLesson, summaries:screenSummaries, schedule:screenSchedule, stats:screenStats, leaderboard:screenLeaderboard, profile:screenProfile, exam:screenExam, result:screenResult, books:screenBooks, rewards:screenRewards, vocab:screenVocab, zat:screenZat }[s] || screenHome;
  $('#pointsTop').textContent = state.stats.points;
  fn();
  if (s !== 'home' && state.profile.name) app.insertAdjacentHTML('afterbegin', backLink());
  const fb = $('#floatBtns');
  if (fb) { fb.style.display = (s==='exam'||s==='result') ? 'none' : (state.profile.name ? 'flex' : 'none'); const fs=$('#floatSupport'), fbo=$('#floatBot'); if(fs) fs.style.display = state.profile.showSupport===false ? 'none' : ''; if(fbo) fbo.style.display = state.profile.showBot===false ? 'none' : ''; }
  const bn = $('#bottomNav');
  if (bn) {
    const hideNav = (s==='exam'||s==='result'||!state.profile.name);
    bn.style.display = hideNav ? 'none' : 'flex';
    const navMap = { home:'home', quiz:'quiz', shamel:'quiz', models:'models', past:'models', profile:'profile', stats:'profile', rewards:'profile', leaderboard:'profile' };
    bn.querySelectorAll('button').forEach(b=>b.classList.toggle('on', navMap[s]===b.dataset.nav));
  }
  animateCounters();
  window.scrollTo(0,0);
}

/* ---------- Welcome / Home ---------- */
function screenHome(){
  if (!state.profile.name) return screenWelcome();
  const due = Object.values(state.mistakes).filter(m => m.next <= todayStr()).length;
  const wrongs = Object.keys(state.mistakes).length;
  const acc = state.stats.answered ? Math.round(state.stats.correct/state.stats.answered*100) : 0;
  const total = (BANK_TOTAL||BANK.length).toLocaleString('en');
  const today = todayStr();
  const answeredToday = state.attempts.filter(a=>a.date===today).reduce((n,a)=>n+a.total,0);
  const weekAgo = addDays(today,-7);
  const weekPoints = state.attempts.filter(a=>a.date>=weekAgo).reduce((n,a)=>n+(a.points||0),0);
  const dailyGoal = 5;
  const last7 = Array.from({length:7},(_,i)=>{ const d=addDays(today,-6+i); return { d, hit: state.attempts.some(a=>a.date===d) }; });
  const goalPct = Math.min(100, Math.round(answeredToday/dailyGoal*100));
  const trackLabel = state.profile.track==='أزهر' ? 'ثانوية أزهرية' : 'ثانوية عامة';
  app.innerHTML = `
  <div class="hero hero-home" onclick="go('rewards')">
    <div class="hero-cap">${ic('grad-cap',52)}</div>
    <p class="hero-hello">مرحباً يا ${esc(state.profile.name)}</p>
    <h2 class="hero-title">معاً نحو <span class="hero-blue">النجاح</span></h2>
    <p class="hero-sub">بنك أسئلة فيه <b data-bank-total>${total}</b> سؤال — اختبارات ومراجعة ومذاكرة في مكان واحد.</p>
    <p class="hero-points"><span class="hp-star">${ic('star',20)}</span> أنت الآن تملك <b data-count="${state.stats.points}">0</b> نقطة <span class="hp-chev">‹</span></p>
  </div>
  <div class="stats stats-home">
    <div class="stat"><b data-count="${state.stats.points}">0</b><span>نقطة</span></div>
    <div class="stat"><b data-count="${acc}">0</b><span>% نسبة الصح</span></div>
    <div class="stat"><b class="streak"><span class="streak-flame">${ic('flame',20)}</span> ${state.stats.streak}</b><span>أيام متتالية</span></div>
    <div class="stat"><b data-count="${due}">0</b><span>مراجعة مستحقة</span></div>
  </div>
  <div class="streak-dots" title="سلسلة آخر 7 أيام">${last7.map(x=>`<span class="sdot ${x.hit?'hit':''}"></span>`).join('')}<span>سلسلة آخر 7 أيام</span></div>
  <div class="rank-line"><span>${trackLabel} — ترتيبك <b class="rank-num">#1</b></span><span>نقاط الأسبوع <b>${weekPoints}</b></span><span>هدف اليوم <b>${answeredToday}/${dailyGoal}</b></span></div>
  <div class="goal-bar"><i style="width:${goalPct}%"></i></div>
  <button class="quiz-hero-card" onclick="go('quiz')"><span class="qhc-txt"><b>ابدأ كويز</b><small>مادة وفصل وعدد أسئلة ووقت — اختار اللي يناسبك</small></span><span class="qhc-ic">${ic('clipboard-list',34)}</span><span class="qhc-chev">‹</span></button>
  <div class="bank-progress"><div class="bp-bar"><i id="bankProgressBar" style="width:0%"></i></div><span id="bankProgressText" class="muted">بنك الأسئلة جاهز — بيتحمل عند الحاجة بس</span></div>
  <div class="section-label">اختبار</div>
  <div class="grid2">
    ${homeTile('shamel','trophy','الشوامل','شامل لكل مادة PDF للطباعة، ومعاه تهيئة قبل الشامل')}
    ${homeTile('models','book-open','النماذج الاسترشادية','أوراق الوزارة كاملة، بأسئلتها وصورها')}
    ${homeTile('past','calendar','امتحانات السنين السابقة','أوراق امتحانات سابقة: بالوقت أو سؤال سؤال')}
    ${homeTile('mistakes','wand','مراجعة الأخطاء','تكرار متباعد: 1 و3 و7 و14 يوم', wrongs||'')}
    ${homeTile('mistake-exam','target','امتحان من غلطك','ورقة بتتبني من أسئلتك اللي غلطت فيها، وتصغّر كل ما تتقن', wrongs||'')}
    ${homeTile('vocab','gamepad','تسميع كلمات','تسميع بالكتابة في الاتجاهين، والكلمة اللي تغلط فيها ترجع لحد ما تتقنها', VOCAB.filter(w=>w.deck==='book').length||'')}
    ${homeTile('catchup','calendar-days','لم المتراكم','خطة 20 يوم على شعبتك')}
  </div>
  <div class="section-label">مذاكرة</div>
  <div class="grid2">
    ${homeTile('summaries','book','ملخصات','قوانين وقواعد كل مادة')}
    ${homeTile('teacher','bot','مساعد الطالب','اسأل عن أي نقطة في المنهج — نص أو صورة')}
    ${homeTile('zat','sparkles','زتونة المنهج','خلاصة كل درس في سطور')}
    ${homeTile('schedule','calendar','جدول مذاكرة','جدولك على أيامك وساعاتك')}
    ${homeTile('books','book-open','كتب خارجية','الامتحان، مندليف، التفوق، كيان، المعاصر — بوسم الكتاب')}
    ${homeTile('ideas','lightbulb','أهم الأفكار','أسئلة متكررة، إجابتها محلولة مش من مفتاح الوزارة')}
    ${homeTile('essay','pen-line','أسئلة مقالية','بنك مقالي بتصحيح على درجة السؤال')}
    ${homeTile('lesson','book-open','درس بدرس','أسئلة كل درس لوحده')}
  </div>
  <div class="section-label">متابعة</div>
  <div class="grid2">
    ${homeTile('stats','bar-chart','إحصائياتي','تقدمك في كل مادة')}
    ${homeTile('leaderboard','trophy','لوحة الشرف','ترتيبك بين الطلاب')}
    ${homeTile('profile','user','الملف الشخصي','اسمك ومسارك وشعبتك')}
    ${homeTile('rewards','gift','المكافآت','اجمع النقاط وبدّلها')}
  </div>`;
}
function screenWelcome(){
  app.innerHTML = `<div class="card"><h1>أهلاً بيك في منصة العمالقة ${ic('hand',26)}</h1>
  <p>اكتب اسمك واختار مسارك، والتطبيق هيفتح على موادك بس. تقدر تغيّرها في أي وقت من الإعدادات.</p>
  <div class="field"><label>اسمك</label><input id="wName" placeholder="اكتب اسمك"></div>
  <div class="field"><label>المسار</label></div>
  <div class="chips"><button class="chip on" id="trG">عام</button><button class="chip" id="trA">أزهر</button></div>
  <button class="btn btn-grad btn-block" id="wGo">يلا نبدأ ${ic('rocket',18)}</button>
  <div class="bank-progress"><div class="bp-bar"><i id="bankProgressBar" style="width:0%"></i></div><span id="bankProgressText" class="muted">بنك الأسئلة جاهز — بيتحمل عند الحاجة بس</span></div></div>`;
  let track='عام';
  $('#trG').onclick=e=>{track='عام';e.target.classList.add('on');$('#trA').classList.remove('on')};
  $('#trA').onclick=e=>{track='أزهر';e.target.classList.add('on');$('#trG').classList.remove('on')};
  $('#wGo').onclick=()=>{ const n=$('#wName').value.trim(); if(!n) return alert('اكتب اسمك الأول'); state.profile={name:n,track,id:Date.now()%100000}; save(); render(); };
}

/* ---------- Quiz builder ---------- */
const QB_BRANCHES = [
  ['phys','فيزياء'],['chem','كيمياء'],['bio','أحياء'],
  ['ar-nahw','عربي نحو وصرف'],['ar-read','عربي قراءة'],['ar-adab','عربي أدب وبلاغة ونقد']
];
function qbBranchTest(b){
  if (b==='ar-nahw') return q => q.subject==='arabic' && (/نحو|صرف/.test(q.lesson||'') || /^(1\.1|1\.2|1\.3)\./.test(q.lesson||''));
  if (b==='ar-read') return q => q.subject==='arabic' && (/قراءة|الموضوع|قصة/.test(q.lesson||'') || /^(1\.4|1\.5|1\.6)\./.test(q.lesson||''));
  if (b==='ar-adab') return q => q.subject==='arabic' && (/أدب|بلاغة|نصوص/.test(q.lesson||'') || /^2\./.test(q.lesson||''));
  return q => q.subject===b;
}
let qb = { branch:'phys', chapter:'all', lesson:'all', diff:'all', count:10, time:10 };
function qbPool(){
  const test = qbBranchTest(qb.branch);
  return BANK.filter(q=>test(q) && q.type==='mcq' && (qb.chapter==='all' || (q.lesson||'').split('.')[0]===qb.chapter || (q.lesson||'')===qb.chapter) && (qb.lesson==='all'||q.lesson===qb.lesson) && (qb.diff==='all'||q.difficulty===qb.diff));
}
function qbChapters(){
  const test = qbBranchTest(qb.branch);
  const set = new Set();
  BANK.filter(q=>test(q)).forEach(q=>{ const l=q.lesson||''; set.add(/^\d+\./.test(l) ? l.split('.')[0] : 'عام'); });
  return [...set].sort((a,b)=> (a==='عام'?1:0)-(b==='عام'?1:0) || (parseInt(a)||99)-(parseInt(b)||99));
}
function screenQuizBuilder(){
  if (!branchLoaded(qb.branch)) ensureBranch(qb.branch).then(()=>maybeRerender('quiz'));
  const pool = qbPool();
  const chapters = qbChapters();
  const lessons = [...new Set(BANK.filter(q=>qbBranchTest(qb.branch)(q) && (qb.chapter==='all' || (q.lesson||'').split('.')[0]===qb.chapter || (q.lesson||'')===qb.chapter)).map(q=>q.lesson))].sort();
  const avail = pool.length;
  app.innerHTML = `<h1>كويز جديد</h1><p class="muted">اختار المادة والفصل وعدد الأسئلة والوقت، وبعدين ابدأ.</p>
  <h3 class="section-label">المادة</h3><div class="chips">${QB_BRANCHES.map(([v,l])=>{ const n=branchLoaded(v)?BANK.filter(qbBranchTest(v)).length:null; return `<button class="chip ${qb.branch===v?'on':''}" onclick="setQb('branch','${v}')">${l} (${n===null?'… بيتحمل':n.toLocaleString('en')})</button>`; }).join('')}</div>
  <div class="field"><label>الفصل</label><div class="chips"><button class="chip ${qb.chapter==='all'?'on':''}" onclick="setQb('chapter','all')">كل الفصول</button>${chapters.map(c=>`<button class="chip ${qb.chapter===c?'on':''}" onclick="setQb('chapter','${c}')">${c==='عام'?'عام':'الباب '+c}</button>`).join('')}</div></div>
  <div class="field"><label>الدرس</label><select id="qbLesson" onchange="setQb('lesson',this.value)"><option value="all">كل الدروس</option>${lessons.map(l=>`<option ${qb.lesson===l?'selected':''} value="${esc(l)}">درس ${esc(l)}</option>`).join('')}</select></div>
  <h3 class="section-label">طريقة الكويز</h3>
  <div class="field"><label>مستوى الصعوبة</label><div class="chips">${[['all','الكل'],['easy','سهل'],['med','متوسط'],['hard','صعب']].map(([v,l])=>`<button class="chip ${qb.diff===v?'on':''}" onclick="setQb('diff','${v}')">${l}</button>`).join('')}</div></div>
  <div class="field"><label>عدد الأسئلة</label><div class="chips">${[5,10,15,20,30].map(n=>`<button class="chip ${qb.count===n?'on':''}" onclick="setQb('count',${n})">${n}</button>`).join('')}</div></div>
  <div class="field"><label>الوقت لكل سؤال</label><div class="chips">${[5,10,15,20,30].map(n=>`<button class="chip ${qb.time===n?'on':''}" onclick="setQb('time',${n})">${n} ث</button>`).join('')}</div></div>
  <div class="note">${branchLoaded(qb.branch)?`المتاح بهذه الإعدادات: <b>${avail.toLocaleString('en')} سؤال</b>.`:`${ic('clock',16)} جارٍ تحميل أسئلة المادة… — ثواني وهتظهر أعدادها.`}</div>
  <button class="btn btn-grad btn-block" onclick="startCustomQuiz()">ابدأ الكويز (${qb.count}) ‹</button>`;
}
window.setQb = (k,v)=>{ qb[k]=v; if(k==='branch'){ qb.chapter='all'; qb.lesson='all'; } if(k==='chapter') qb.lesson='all'; render(); };
window.startCustomQuiz = async ()=>{
  await ensureBranch(qb.branch);
  const pool = qbPool();
  if(!pool.length) return alert('مفيش أسئلة بالإعدادات دي، جرّب توسّع الاختيار.');
  const label = QB_BRANCHES.find(b=>b[0]===qb.branch)[1];
  startExam({ title:`كويز ${label}`, questions: seededPick(pool, qb.count, Date.now()%100000), timePerQ: qb.time, subject: qb.branch.startsWith('ar')?'arabic':qb.branch });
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
  app.innerHTML = `<div>
  <div style="display:flex;justify-content:space-between;align-items:center"><b>${esc(quiz.title)}</b><span class="timer" id="timer">${quiz.totalTime?fmtTime(quiz.left):'بدون وقت'}</span></div>
  <div class="wave-progress"><div class="wave-track"><div class="wave-fill" style="width:${((quiz.idx+1)/quiz.questions.length*100)}%"><svg viewBox="0 0 100 14" preserveAspectRatio="none"><path d="M0 7 Q12.5 0 25 7 T50 7 T75 7 T100 7 V14 H0 Z"/></svg></div></div></div>
  <p class="muted">سؤال ${quiz.idx+1} من ${quiz.questions.length} — ${SUBJECTS[quiz.subject]||''}${q.lesson ? ' — درس '+esc(q.lesson) : (q.topic ? ' — '+(q.topic==='geology'?'جيولوجيا':q.topic==='bio'?'أحياء':esc(q.topic)) : '')}</p>
  <h2 style="line-height:1.9">${esc(q.q)}</h2>
  ${figSrc(q) ? `<div class="q-fig"><img src="${esc(figSrc(q))}" alt="شكل السؤال" onerror="this.closest('.q-fig').style.display='none'"></div>` : ((FIG_MISSING.has(q.id)||q.has_figure) ? `<div class="fig-missing">${ic('alert-triangle',16)} السؤال ده كان برسمة في الورقة الأصلية، والرسمة مش موجودة في الملفات اللي اتبعتت.</div>` : '')}
  ${q.options.map((o,i)=>`<button class="opt ${quiz.answers[quiz.idx]===i?'sel':''}" onclick="answerQ(${i})">${'أبجده'[i]}. ${esc(o)}</button>`).join('')}
  <div class="nav-grid">${quiz.questions.map((_,i)=>`<button class="${quiz.answers[i]!==undefined?'ans':''} ${i===quiz.idx?'cur':''}" onclick="gotoQ(${i})">${i+1}</button>`).join('')}</div>
  <div class="exam-actions">
    <button class="btn btn-ghost" style="flex:1" onclick="prevQ()">→ السابق</button>
    ${quiz.idx < quiz.questions.length-1 ? `<button class="btn" style="flex:1" onclick="nextQ()">التالي ←</button>` : `<button class="btn btn-grad" style="flex:1" onclick="finishExam()">إنهاء وتصحيح ${ic('check',16)}</button>`}
  </div>
  <button class="btn btn-ghost btn-block" onclick="finishExam()">إنهاء وتصحيح</button>
  <p class="muted" style="margin-top:8px">التصحيح والتفسير بيظهروا بعد ما تخلص الامتحان كله.</p></div>`;
  if (quiz.totalTime){
    clearInterval(timerInt);
    timerInt = setInterval(()=>{ quiz.left--; const t=$('#timer'); if(t) t.textContent = fmtTime(Math.max(0,quiz.left)); if(quiz.left<=0){ clearInterval(timerInt); finishExam(true); } }, 1000);
  }
}
function fmtTime(s){ const m=Math.floor(s/60), r=s%60; return `${m}:${String(r).padStart(2,'0')}`; }
/* Animated counters (numbers only — no icon/decorative animation) */
function animateCounters(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target = Number(el.dataset.count)||0, start = performance.now(), dur = 700;
    (function tick(t){ const k = Math.min(1,(t-start)/dur), e = 1-Math.pow(1-k,3);
      el.textContent = Math.round(target*e).toLocaleString('en');
      if(k<1) requestAnimationFrame(tick); })(start);
  });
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
    if(!r.ok){ const m=state.mistakes[id]||{streak:0}; m.streak=0; m.next=addDays(todayStr(),1); m.subject=r.q.subject; state.mistakes[id]=m; }
    else if(state.mistakes[id]){ const m=state.mistakes[id]; if(!m.subject) m.subject=r.q.subject; m.streak=(m.streak||0)+1; if(m.streak>=4) delete state.mistakes[id]; else m.next=addDays(todayStr(), steps[Math.min(m.streak-1,3)]); }
  }
  state.attempts.push({ title:quiz.title, subject:quiz.subject, total:quiz.questions.length, correct, points, date:todayStr() });
  save();
  quiz.results = results; quiz.correct = correct; quiz.points = points; quiz.auto = auto;
  go('result');
};
function screenResult(){
  if(!quiz || !quiz.results) return go('home');
  const total=quiz.questions.length, pct=Math.round(quiz.correct/total*100);
  app.innerHTML = `<div class="card"><h1>نتيجتك</h1>
  <div class="score-big">${quiz.correct} / ${total} <small>(${pct}%)</small></div>
  <p style="text-align:center" class="muted">+${quiz.points} نقطة ${quiz.auto?'— انتهى الوقت وتم التصحيح تلقائياً':''}</p>
  <h3>مراجعة كاملة — الصح والغلط والتفسير</h3>
  ${quiz.results.map((r,i)=>`<div class="review-q ${r.ok?'correct':'wrong'}">
    <b>سؤال ${i+1} — ${r.ok?ic('check-circle',16)+' صح':ic('x-circle',16)+' غلط'}</b>
    <p style="margin:8px 0;line-height:1.9">${esc(r.q.q)}</p>
    ${figSrc(r.q) ? `<div class="q-fig"><img src="${esc(figSrc(r.q))}" alt="شكل السؤال" onerror="this.closest('.q-fig').style.display='none'"></div>` : (FIG_MISSING.has(r.q.id) ? `<div class="fig-missing">${ic('alert-triangle',16)} السؤال ده كان برسمة في الورقة الأصلية، والرسمة مش موجودة في الملفات اللي اتبعتت.</div>` : '')}
    <p>إجابتك: <b>${r.mine===undefined?'— لم تجب —':esc(r.q.options[r.mine])}</b></p>
    <p>الإجابة الصح: <b>${esc(r.q.options[r.q.answer])}</b></p>
    <div class="expl">${esc(r.q.explanation||'لا يوجد تفسير لهذا السؤال.')}</div>
    <button class="btn btn-sm" style="margin-top:10px" onclick="askTeacherAbout(${r.q.id})">${ic('bot',16)} اشرحها لي بالمدرس الذكي</button>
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
const SHAMEL_SUBJECTS = [['phys','فيزياء'],['chem','كيمياء'],['bio','أحياء'],['arabic','اللغة العربية'],['eng','اللغة الإنجليزية'],['math_gen','الرياضيات'],['hist','التاريخ'],['geo','الجغرافيا']];
let shm = { subject:'phys', scope:'full', chapter:'all', size:'full', count:20 };
function shamelCounts(){
  const pool = BANK.filter(q=>q.subject===shm.subject && (shm.scope==='full' || (q.lesson||'').split('.')[0]===shm.chapter));
  return { mcq: pool.filter(q=>q.type==='mcq').length, essay: pool.filter(q=>q.type==='essay').length };
}
function screenShamel(){
  if (!subjectLoaded(shm.subject)) ensureSubject(shm.subject).then(()=>maybeRerender('shamel'));
  const c = shamelCounts();
  const chapters = [...new Set(BANK.filter(q=>q.subject===shm.subject).map(q=>{ const l=q.lesson||''; return /^\d+\./.test(l)?l.split('.')[0]:'عام'; }))].sort((a,b)=> (a==='عام'?1:0)-(b==='عام'?1:0) || (parseInt(a)||99)-(parseInt(b)||99));
  const size = shm.size==='full' ? {mcq:30, essay:15, label:'كامل (30 اختياري + 15 مقالي)'} : {mcq:15, essay:7, label:'مختصر (15 اختياري + 7 مقالي)'};
  app.innerHTML = `<h1>الشوامل</h1><p class="muted">شامل لكل مادة من بنك الأسئلة — ${SHAMEL_SUBJECTS.length} مواد، تقدر تطلع حوالي ٤٥ شامل كامل. اختار المادة والنطاق والحجم، واطبع الورقة PDF أو حلها جوه المنصة.</p>
  <h3 class="section-label">الشامل PDF — للطباعة</h3>
  <div class="field"><label>المادة</label><div class="chips">${SHAMEL_SUBJECTS.map(([v,l])=>`<button class="chip ${shm.subject===v?'on':''}" onclick="setShm('subject','${v}')">${l}</button>`).join('')}</div></div>
  <div class="field"><label>النطاق</label><div class="chips"><button class="chip ${shm.scope==='full'?'on':''}" onclick="setShm('scope','full')">المنهج كامل</button><button class="chip ${shm.scope==='chapter'?'on':''}" onclick="setShm('scope','chapter')">فصل واحد</button></div></div>
  ${shm.scope==='chapter'?`<div class="field"><label>الفصل</label><div class="chips">${chapters.map(ch=>`<button class="chip ${shm.chapter===ch?'on':''}" onclick="setShm('chapter','${ch}')">${ch==='عام'?'عام':'الباب '+ch}</button>`).join('')}</div></div>`:''}
  <div class="field"><label>حجم الشامل</label><div class="chips"><button class="chip ${shm.size==='full'?'on':''}" onclick="setShm('size','full')">كامل (30 اختياري + 15 مقالي)</button><button class="chip ${shm.size==='short'?'on':''}" onclick="setShm('size','short')">مختصر (15 اختياري + 7 مقالي)</button></div></div>
  <div class="note">${subjectLoaded(shm.subject)?`المتاح في النطاق ده: <b>${c.mcq.toLocaleString('en')} اختياري</b> + <b>${c.essay.toLocaleString('en')} مقالي</b>.`:`${ic('clock',16)} جارٍ تحميل أسئلة المادة…`}</div>
  <button class="btn btn-grad btn-block" onclick="printShamel()">${ic('file-text',18)} تحميل الشامل PDF — ${size.label}</button>
  <p class="muted" style="margin-top:8px">الـ PDF بيتفتح كصفحة طباعة — منها تقدر تحفظه PDF من المتصفح.</p>
  <h3 class="section-label">امتحان شامل جوه المنصة</h3>
  <div class="field"><label>النطاق</label><div class="chips"><button class="chip ${shm.scope==='full'?'on':''}" onclick="setShm('scope','full')">المنهج كامل</button><button class="chip ${shm.scope==='chapter'?'on':''}" onclick="setShm('scope','chapter')">فصل واحد</button></div></div>
  <div class="field"><label>المادة</label><div class="chips">${SHAMEL_SUBJECTS.map(([v,l])=>`<button class="chip ${shm.subject===v?'on':''}" onclick="setShm('subject','${v}')">${l}</button>`).join('')}</div></div>
  <div class="field"><label>الفصل</label><select onchange="setShm('chapter',this.value)"><option value="all">كل الفصول</option>${chapters.map(ch=>`<option ${shm.chapter===ch?'selected':''} value="${ch}">${ch==='عام'?'عام':'الباب '+ch}</option>`).join('')}</select></div>
  <div class="field"><label>عدد الأسئلة</label><div class="chips">${[10,20,30].map(n=>`<button class="chip ${shm.count===n?'on':''}" onclick="setShm('count',${n})">${n}</button>`).join('')}</div></div>
  <button class="btn btn-grad btn-block" onclick="startShamelExam()">ابدأ الامتحان ‹</button>
  <h3 class="section-label">${ic('calendar',18)} تهيئة قبل الشامل</h3><p>خطة يومية بدورات تركيز لحد يوم الامتحان: راجع درس، حل 20 سؤال، راجع أخطائك، وارتاح. فعّلها من «لم المتراكم».</p><button class="btn btn-ghost" onclick="go('catchup')">فتح لم المتراكم</button>
  <div id="printArea" class="print-area"></div>`;
}
window.setShm = (k,v)=>{ shm[k]=v; if(k==='subject'){ shm.chapter='all'; } render(); };
window.startShamelExam = async ()=>{
  await ensureSubject(shm.subject);
  const pool = BANK.filter(q=>q.subject===shm.subject && q.type==='mcq' && (shm.scope==='full' || shm.chapter==='all' || (q.lesson||'').split('.')[0]===shm.chapter));
  if(!pool.length) return alert('مفيش أسئلة في النطاق ده.');
  startExam({ title:`امتحان شامل — ${SUBJECTS[shm.subject]}`, questions: seededPick(pool, shm.count, Date.now()%100000), timePerQ: 90, subject: shm.subject, source:'shamel' });
};
window.printShamel = async ()=>{
  await ensureSubject(shm.subject);
  const size = shm.size==='full' ? {mcq:30, essay:15} : {mcq:15, essay:7};
  const pool = BANK.filter(q=>q.subject===shm.subject && (shm.scope==='full' || shm.chapter==='all' || (q.lesson||'').split('.')[0]===shm.chapter));
  const mcq = seededPick(pool.filter(q=>q.type==='mcq'), size.mcq, Date.now()%100000);
  const essay = seededPick(pool.filter(q=>q.type==='essay'), size.essay, Date.now()%100000);
  const area = $('#printArea'); if(!area) return;
  area.innerHTML = `<h2>منصة العمالقة التعليمية — امتحان شامل — ${SUBJECTS[shm.subject]} (${shm.size==='full'?'كامل':'مختصر'})</h2>
  <h3>أولاً: الأسئلة الاختيارية (${mcq.length})</h3>` + mcq.map((q,i)=>`<p><b>${i+1}.</b> ${esc(q.q)}<br>${q.options.map((o,j)=>`(${'أبجده'[j]}) ${esc(o)} `).join('')}</p>`).join('') +
  `<h3>ثانياً: الأسئلة المقالية (${essay.length})</h3>` + essay.map((q,i)=>`<p><b>${i+1}.</b> ${esc(q.q)}</p>`).join('');
  document.body.classList.add('printing');
  setTimeout(()=>{ window.print(); setTimeout(()=>document.body.classList.remove('printing'), 500); }, 50);
};

/* ---------- النماذج الاسترشادية — نماذج الوزارة + نماذج الأوراق (فارغة حالياً، بانتظار ملفات جديدة) ---------- */
let mf = { subject:'all', imagesOnly:false };
function screenModels(){
  const withImg = m => m.questions.some(q=>q.image);
  const paperList = PAPERS_MODELS.filter(m => (mf.subject==='all' || m.key===mf.subject) && (!mf.imagesOnly || m.figs>0));
  const subjects = [...new Set(PAPERS_MODELS.map(m=>m.key))];
  const subjName = k => (PAPERS_MODELS.find(m=>m.key===k)||{}).subject || SUBJECTS[k] || k;
  const emptyModels = `<div class="empty-state"><span class="empty-art">${ic('book-open',52)}</span><h3>لسه مفيش نماذج مضافة — هتتضاف قريب</h3><p>النماذج الاسترشادية لسه متضافتش. ابعت ملفات النماذج الجديدة (PDF أو صور) وهنقصّها ونضيفها هنا كاملة بأسئلتها وصورها.</p></div>`;
  app.innerHTML = `<h1>النماذج الاسترشادية</h1><p class="muted">أوراق كاملة زي ما جت من الوزارة، بأسئلتها وصورها.</p>
  <h3>نماذج الوزارة الرسمية — ${MODELS.length} نموذج</h3>
  ${MODELS.length ? `<p class="muted">نماذج وزارية رسمية كاملة — ${MODELS.length} نموذج، بالصور والإجابات الرسمية. الامتحان الموقوت بيشمل الأسئلة الاختيارية، والأسئلة المقالية معروضة مع نموذج إجابتها.</p>
  ${MODELS.map(m=>{ const imgs=m.questions.filter(q=>q.image).length; return `<div class="model-card" onclick="startModel('${m.id}')">${subjAvatar(m.subject, avatarLetter(SUBJECTS[m.subject]||m.subject))}<div class="model-txt"><b>${esc(m.title)}</b><span class="badge">كتاب الوزارة</span><span>${m.questions.length} سؤال — ${ic('camera',16)} ${imgs} رسمة</span></div><div style="display:flex;gap:6px"><button class="btn btn-sm" onclick="event.stopPropagation();startModel('${m.id}')">ابدأ النموذج</button><button class="btn btn-sm btn-ghost" onclick="event.stopPropagation();showModelEssays('${m.id}')">المقالي</button></div></div>`; }).join('')}
  <div id="essayBox"></div>` : emptyModels}
  <h3>نماذج استرشادية من الأوراق — ${PAPERS_MODELS.length} نموذج (${PAPERS_MODELS.reduce((n,m)=>n+m.questions.length,0).toLocaleString('en')} سؤال)</h3>
  ${PAPERS_MODELS.length ? `<div class="chips">
    <button class="chip ${mf.subject==='all'?'on':''}" onclick="setMf('subject','all')">كل المواد</button>
    ${subjects.map(k=>`<button class="chip ${mf.subject===k?'on':''}" onclick="setMf('subject','${k}')">${esc(subjName(k))}</button>`).join('')}
    <button class="chip ${mf.imagesOnly?'on':''}" onclick="setMf('imagesOnly',!mf.imagesOnly)">${ic('camera',16)} عرض النماذج اللي فيها صور بس</button>
  </div>
  <button class="btn btn-grad" onclick="randomModel()">${ic('shuffle',18)} عشوائي</button>
  <p class="muted" style="margin-top:10px">${paperList.length} نموذج معروض من ${PAPERS_MODELS.length}</p>
  ${paperList.map(m=>{ return `<div class="model-card" onclick="startPaperExam('${m.slug}','timed')">${subjAvatar(m.key, avatarLetter(m.subject))}<div class="model-txt"><b>${esc(m.subject)} — ${esc(m.name)}</b><span class="badge">استرشادي</span><span>${m.total||m.questions.length} سؤال${m.figs?` — ${ic('camera',16)} ${m.figs} رسمة`:''}${m.essay?` — ${m.essay} مقالي`:''}</span></div><span class="model-count"><b>${m.total||m.questions.length}</b>سؤال</span></div>`; }).join('') || '<p class="muted">مفيش نماذج مطابقة للفلتر ده.</p>'}
  <p class="muted" style="margin-top:10px">المصدر: نماذج الوزارة الاسترشادية الرسمية 2026 (حقوق النشر لوزارة التربية والتعليم والتعليم الفني)؛ الإجابات: موقع الدكتور محمد رزق التعليمي. الأسئلة اللي كان لها رسمة في الورقة الأصلية والرسمة مش موجودة في الملفات بتظهر عليها ملاحظة بدل الصورة.</p>` : emptyModels}`;
}
window.setMf = (k,v)=>{ mf[k]=v; render(); };
window.randomModel = ()=>{
  const pool = PAPERS_MODELS.filter(m => (mf.subject==='all' || m.key===mf.subject) && (!mf.imagesOnly || m.figs>0));
  if(!pool.length) return;
  startPaperExam(pool[Math.floor(Math.random()*pool.length)].slug, 'timed');
};
window.startModel = async (id)=>{
  const m = MODELS.find(x=>x.id===id); if(!m) return;
  await loadFigs(id);
  startExam({ title:m.title, questions: modelMcq(m), timePerQ: 240, subject:m.subject, source:'model' });
  if (quiz) screenExam();
};
window.showModelEssays = (id)=>{
  const m = MODELS.find(x=>x.id===id); if(!m) return;
  const box=$('#essayBox'); if(!box) return;
  box.innerHTML = `<h3 class="section-label">${esc(m.title)} — الأسئلة المقالية</h3>` + modelEssays(m).map(q=>`<div class="review-q"><b>سؤال ${q.no} — ${q.marks||2} درجات</b>
    ${figSrc(q)?`<div class="q-fig"><img src="${esc(figSrc(q))}" alt="شكل السؤال" onerror="this.closest('.q-fig').style.display='none'"></div>`:''}
    <p style="line-height:1.9">${esc(q.q)}</p>
    <button class="btn btn-sm" onclick="this.nextElementSibling.classList.remove('hidden')">شوف نموذج الإجابة</button>
    <div class="expl hidden">${esc(q.model_answer||'لا يوجد نموذج إجابة.')}</div></div>`).join('') + ``;
  box.scrollIntoView({behavior:'smooth'});
};

/* ---------- امتحانات السنين السابقة — أوراق حقيقية من الملفات ---------- */
let pf = { subject:'all' };
function screenPast(){
  if(!PAPERS_EXAMS.length){
    app.innerHTML = `<h1>امتحانات السنين السابقة</h1><div class="empty-state"><span class="empty-art">${ic('calendar',52)}</span><h3>لسه مفيش نماذج مضافة — هتتضاف قريب</h3><p>امتحانات السنين السابقة لسه متضافتش. ابعت أوراق السنين وهنضيفها هنا كاملة بأسئلتها وصورها.</p></div><button class="btn btn-grad" onclick="go('home')">رجوع للرئيسية</button>`;
    return;
  }
  const subjects = [...new Set(PAPERS_EXAMS.map(m=>m.subject))];
  const list = PAPERS_EXAMS.filter(m => pf.subject==='all' || m.subject===pf.subject);
  app.innerHTML = `<h1>امتحانات السنين السابقة</h1><p class="muted">أوراق امتحانات سابقة كاملة — ${PAPERS_EXAMS.length} ورقة (${PAPERS_EXAMS.reduce((n,m)=>n+m.total,0).toLocaleString('en')} سؤال): كيمياء 2021–2024، فيزياء وأحياء 2023، رياضيات 2026، وأوراق أزهرية 1447هـ.</p>
  <div class="chips"><button class="chip ${pf.subject==='all'?'on':''}" onclick="setPf('subject','all')">كل المواد</button>${subjects.map(k=>`<button class="chip ${pf.subject===k?'on':''}" onclick="setPf('subject','${k}')">${esc(k)}</button>`).join('')}</div>
  ${subjects.filter(k=>pf.subject==='all'||pf.subject===k).map(sub=>{
    const papers = list.filter(m=>m.subject===sub);
    if(!papers.length) return '';
    return `<h3>${esc(sub)}</h3>` + papers.map(m=>`<div class="exam-card"><b style="font-size:18px">${esc(m.subject)} — ${m.year?m.year+' — ':''}${esc(m.round)}</b><br><span class="muted">${esc(m.name)}</span><p class="muted">${m.year||''} · ${esc(m.round)} · ${m.total} سؤال · من ${m.total} · ${m.duration} دقيقة</p>
    <div class="exam-btns"><button class="btn btn-grad btn-sm" onclick="startPaperExam('${m.slug}','timed')">ابدأ بالوقت (${m.duration} دقيقة)</button><button class="btn btn-ghost btn-sm" onclick="startPaperExam('${m.slug}','qbyq')">سؤال سؤال</button>${m.essay?`<button class="btn btn-ghost btn-sm" onclick="showPaperEssays('${m.slug}')">المقالي بس (${m.essay})</button>`:''}</div></div>`).join('');
  }).join('') || '<p class="muted">مفيش أوراق مطابقة للفلتر ده.</p>'}
  <div id="essayBox"></div>`;
}
window.setPf = (k,v)=>{ pf[k]=v; render(); };

/* ---------- مراجعة الأخطاء + امتحان من غلطك ---------- */
function screenMistakes(){
  const ids = Object.keys(state.mistakes);
  const unresolved = ids.filter(id=>!BY_ID[id]);
  if (unresolved.length) ensureMistakes().then(()=>maybeRerender('mistakes'));
  const due = ids.filter(id=>state.mistakes[id].next<=todayStr());
  const all = ids.map(id=>BY_ID[id]).filter(Boolean);
  app.innerHTML = `<h1>مراجعة الأخطاء</h1>
  <p class="muted">كل خطأ بيرجعلك بعد 1 ثم 3 ثم 7 ثم 14 يوم، ولما تجاوبه صح 4 مرات بيتشال.</p>
  <div class="stats"><div class="stat"><b>${all.length}</b><span>أخطاء مسجلة</span></div><div class="stat"><b>${due.length}</b><span>مستحق اليوم</span></div></div>
  <button class="btn btn-grad" onclick="reviewMistakes(true)">راجع المستحق (${due.length})</button>
  <button class="btn btn-ghost" onclick="reviewMistakes(false)">راجع الكل (${all.length})</button>
  ${unresolved.length?`<div class="list-row"><div><b>${ic('clock',16)} جارٍ تحميل أسئلة غلطك…</b><br><span>${unresolved.length} سؤال لسه بيتحمل من مادته — ثواني</span></div><button class="btn btn-sm btn-ghost" onclick="loadRestMistakes()">حمّل باقي المواد</button></div>`:''}
  ${all.length?all.map(q=>{ const m=state.mistakes[q.id]; return `<div class="list-row"><div><b>${esc(q.q.slice(0,90))}…</b><br><span>${SUBJECTS[q.subject]} — المراجعة الجاية: ${m.next} — صح متتالي: ${m.streak||0}/4</span></div></div>`; }).join(''):`<p class="muted">مفيش أخطاء مسجلة لسه. حل كويز وغلطاتك هتتجمع هنا.</p>`}`;
}
window.reviewMistakes = async (onlyDue)=>{
  await ensureMistakes();
  const ids = Object.keys(state.mistakes).filter(id=>!onlyDue || state.mistakes[id].next<=todayStr());
  const qs = ids.map(id=>BY_ID[id]).filter(q=>q && q.type==='mcq');
  if(!qs.length) return alert('مفيش أسئلة مستحقة دلوقتي.');
  startExam({ title:'مراجعة الأخطاء', questions: seededPick(qs, Math.min(20,qs.length), Date.now()%100000), timePerQ: 60, subject: qs[0].subject, source:'mistakes' });
};
function screenMistakeExam(){
  const unresolved = Object.keys(state.mistakes).filter(id=>!BY_ID[id]);
  if (unresolved.length) ensureMistakes().then(()=>maybeRerender('mistake-exam'));
  const accBySub = {};
  for(const a of state.attempts){ accBySub[a.subject] ||= {t:0,c:0}; accBySub[a.subject].t+=a.total; accBySub[a.subject].c+=a.correct; }
  const weak = q => { const v=accBySub[q.subject]; return v? (1 - v.c/v.t) : 1; };
  const qs = Object.keys(state.mistakes).map(id=>BY_ID[id]).filter(q=>q && q.type==='mcq')
    .sort((a,b)=> (weak(b)-weak(a)) || ((state.mistakes[b.id].streak||0)-(state.mistakes[a.id].streak||0)));
  app.innerHTML = `<h1>امتحان من غلطك</h1>
  ${qs.length?`<p class="muted">ورقة بتتبني من أسئلتك اللي غلطت فيها — الأضعف الأول — وتصفر كل ما تتقن. عندك <b>${qs.length} سؤال غلط</b> مسجل.</p><button class="btn btn-grad btn-block" onclick="startMistakeExamRun()">ابدأ ورقة الغلط (${Math.min(20,qs.length)} سؤال)</button>
  ${unresolved.length?`<div class="list-row"><div><b>${ic('clock',16)} جارٍ تحميل أسئلة غلطك…</b><br><span>${unresolved.length} سؤال لسه بيتحمل من مادته</span></div><button class="btn btn-sm btn-ghost" onclick="loadRestMistakes()">حمّل باقي المواد</button></div>`:''}
  ${qs.slice(0,20).map(q=>`<div class="list-row"><div><b>${esc(q.q.slice(0,90))}…</b><br><span>${SUBJECTS[q.subject]||q.subjectName||''} — صح متتالي: ${state.mistakes[q.id].streak||0}/4</span></div></div>`).join('')}`
  :`<div class="empty-state"><span class="empty-art">${ic('target',52)}</span><h3>مفيش أسئلة غلط لسه</h3><p>مفيش أسئلة غلط مسجلة لحد دلوقتي. أول ما تحل ورقة وتغلط، الأسئلة دي هتتجمع هنا وتتبني منها ورقة — الأضعف الأول.</p></div><button class="btn btn-grad" onclick="go('models')">جرّب نموذج استرشادي</button>`}`;
}
window.startMistakeExamRun = async ()=>{
  await ensureMistakes();
  const accBySub = {};
  for(const a of state.attempts){ accBySub[a.subject] ||= {t:0,c:0}; accBySub[a.subject].t+=a.total; accBySub[a.subject].c+=a.correct; }
  const weak = q => { const v=accBySub[q.subject]; return v? (1 - v.c/v.t) : 1; };
  const qs = Object.keys(state.mistakes).map(id=>BY_ID[id]).filter(q=>q && q.type==='mcq')
    .sort((a,b)=> (weak(b)-weak(a)) || ((state.mistakes[b.id].streak||0)-(state.mistakes[a.id].streak||0)));
  if(!qs.length) return alert('مفيش أسئلة غلط مسجلة.');
  startExam({ title:'امتحان من غلطك', questions: qs.slice(0,20), timePerQ:60, subject: qs[0].subject, source:'mistake-exam' });
};

/* ---------- مساعد الطالب — اختار المادة الأول ---------- */
function screenTeacher(){
  const subj = state.teacherSubject || 'chem';
  const subs = Object.keys(BANK_INDEX ? BANK_INDEX.subjects : SUBJECTS);
  app.innerHTML = `<h1>مساعد الطالب ${ic('bot',26)}</h1><p class="muted">اختار المادة الأول، وبعدين اسأل — المدرس بيجاوب من منهج المادة دي بس. اسأل عن أي نقطة — نص أو صورة سؤال — وهيشرح لك خطوة بخطوة.</p>
  <div class="card"><div class="field"><label>المادة</label><div class="chips">${subs.map(k=>`<button class="chip ${subj===k?'on':''}" onclick="setTeacherSub('${k}')">${SUBJECTS[k]}</button>`).join('')}</div></div>
  <p class="note">${ic('book-open',16)} نص الكتاب لسه مجاش — المدرس بيجاوب من منهج ${SUBJECTS[subj]} العام لحد ما نص الكتاب يترفع.</p>
  <div class="chat" id="chatBox">${state.chat.map(m=>`<div class="msg ${m.role}">${esc(m.text)}</div>`).join('') || '<div class="msg ai">أهلاً! أنا مساعد الطالب. اختار المادة واسألني أي سؤال في المنهج، أو ارفع صورة سؤال.</div>'}</div>
  <div class="field"><textarea id="tInput" rows="3" placeholder="اكتب سؤالك هنا…"></textarea></div>
  <div class="field"><label>${ic('camera',16)} صورة سؤال (اختياري)</label><input type="file" id="tImg" accept="image/*"></div>
  <button class="btn btn-grad btn-block" id="tSend">ابعت لمساعد الطالب ←</button></div>`;
  const box=$('#chatBox'); box.scrollTop=box.scrollHeight;
  $('#tSend').onclick = async ()=>{
    const txt = $('#tInput').value.trim();
    const file = $('#tImg').files[0];
    if(!txt && !file) return alert('اكتب سؤال أو ارفع صورة.');
    let img=null;
    if(file){ img = await new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.readAsDataURL(file); }); }
    state.chat.push({role:'user', text: txt || 'اشرح السؤال اللي في الصورة.'}); save();
    state.chat.push({role:'ai', text:'المساعد بيجهز الشرح…'}); save(); screenTeacher();
    try{
      const res = await fetch('/api/teacher',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:txt, subject: state.teacherSubject||'chem', imageBase64:img})});
      const data = await res.json();
      state.chat[state.chat.length-1] = {role:'ai', text: data.reply || 'لم يصل رد.'};
    }catch(e){ state.chat[state.chat.length-1] = {role:'ai', text:'تعذر الاتصال بمساعد الطالب، حاول مرة أخرى.'}; }
    save(); screenTeacher();
  };
}
window.setTeacherSub = (k)=>{ state.teacherSubject=k; save(); render(); };

/* ---------- لم المتراكم: خطة 20 يوم ---------- */
function screenCatchup(){
  if(state.plan && state.plan.tasks && state.plan.tasks.length!==20){
    state.plan.tasks = state.plan.tasks.slice(0,20); state.plan.done = (state.plan.done||[]).slice(0,20); save();
  }
  if(!state.plan){
    app.innerHTML = `<h1>لم المتراكم</h1><p class="muted">خطة 20 يوم على شعبتك — كل يوم مهمة بمادتها: دقائق مذاكرة + عدد أسئلة تحلها. الانضمام من التطبيق بيوصلك لنفس الخطة في البوت والجروب.</p>
    <div class="field"><label>شعبتك</label><div class="chips" id="cpTrack">${['علمي علوم','علمي رياضة','أدبي'].map(t=>`<button class="chip" onclick="pickCp('${t}',this)">${t}</button>`).join('')}</div></div>
    <div class="field"><label>نظامك</label><div class="chips"><button class="chip on" id="cpS1" onclick="pickSys('البداية',this)">نظام البداية</button><button class="chip" id="cpS2" onclick="pickSys('الإنقاذ',this)">نظام الإنقاذ</button></div></div>
    <button class="btn btn-grad btn-block" onclick="joinPlan()">انضم للخطة ←</button>`;
    window._cpTrack='علمي علوم'; window._cpSys='البداية';
    return;
  }
  const p=state.plan;
  const doneCount = p.done.filter(Boolean).length;
  const todayIdx = p.done.findIndex(d=>!d); const cur = todayIdx===-1?19:todayIdx;
  const t = p.tasks[cur];
  app.innerHTML = `<h1>لم المتراكم — ${esc(p.track)} (${esc(p.sys)})</h1>
  <p class="muted">اليوم ${doneCount} من 20 — كل يوم مهمة بمادتها.</p>
  <div class="progress"><i style="width:${doneCount/20*100}%"></i></div>
  <div class="catch-path">${p.tasks.map((_,i)=>`<button class="path-node ${i%2?'alt':''} ${i===cur?'cur':''} ${p.done[i]?'done':''}" onclick="gotoCatchDay(${i})" aria-label="اليوم ${i+1}"><span class="pn-dot">${p.done[i]?ic('check',18):i+1}</span></button>`).join('')}</div>
  <h3 class="section-label">${ic('calendar',18)} مهمة اليوم ${cur+1}</h3>
  <p><b>${esc(t.subjectName)}</b> — درس ${esc(t.lesson)}</p>
  <div class="stats"><div class="stat"><b>${t.studyMin}</b><span>دقيقة مذاكرة</span></div><div class="stat"><b>${t.solveN}</b><span>سؤال تحله</span></div><div class="stat"><b>${t.studyMin+t.solveN*2}</b><span>دقيقة تقريباً</span></div></div>
  <button class="btn btn-grad btn-block" onclick="startCatchDay(${cur})">ابدأ حل أسئلة اليوم (${t.solveN} سؤال) ←</button>
  <button class="btn ${p.done[cur]?'':'btn-ghost'} btn-block" onclick="toggleDay(${cur})">${p.done[cur]?ic('check-circle',16)+' تم — إلغاء الإنجاز':ic('check',16)+' علّم اليوم كمُنجز'}</button>
  ${p.tasks.map((tk,i)=>`<div class="list-row"><div><b>اليوم ${i+1}: ${esc(tk.subjectName)} — درس ${esc(tk.lesson)}</b><br><span>مذاكرة ${tk.studyMin} دقيقة + حل ${tk.solveN} سؤال</span></div><button class="btn btn-sm ${p.done[i]?'':'btn-ghost'}" onclick="toggleDay(${i})">${p.done[i]?ic('check-circle',16)+' تم':'إنجاز'}</button></div>`).join('')}
  <button class="btn btn-ghost btn-block" onclick="state.plan=null;save();render()">إلغاء الخطة</button>`;
}
window.pickCp = (t,el)=>{ window._cpTrack=t; el.parentElement.querySelectorAll('.chip').forEach(c=>c.classList.remove('on')); el.classList.add('on'); };
window.pickSys = (t,el)=>{ window._cpSys=t; el.parentElement.querySelectorAll('.chip').forEach(c=>c.classList.remove('on')); el.classList.add('on'); };
window.joinPlan = ()=>{
  const subs = window._cpTrack==='أدبي' ? ['arabic','eng','hist','geo','french'] : window._cpTrack==='علمي رياضة' ? ['phys','chem','math_gen','arabic','eng'] : ['bio','chem','phys','arabic','eng'];
  const tasks = Array.from({length:20},(_,i)=>{ const s=subs[i%subs.length]; const lessons=lessonsOf(s); const l=lessons[i%lessons.length]; return { subject:s, subjectName:SUBJECTS[s], lesson:l, studyMin:45, solveN:10 }; });
  state.plan = { track: window._cpTrack||'علمي علوم', sys: window._cpSys||'البداية', tasks, done: Array(20).fill(false) };
  save(); render();
};
window.toggleDay = i => { state.plan.done[i]=!state.plan.done[i]; save(); render(); };
window.gotoCatchDay = i => { const d = state.plan.done.findIndex(x=>!x); state.plan.done = state.plan.done.map((v,j)=> j<i ? true : v); save(); render(); };
window.startCatchDay = async i => {
  const t = state.plan.tasks[i];
  await ensureSubject(t.subject);
  const pool = BANK.filter(q=>q.subject===t.subject && q.lesson===t.lesson && q.type==='mcq');
  const qs = pool.length ? pool : BANK.filter(q=>q.subject===t.subject && q.type==='mcq');
  startExam({ title:`لم المتراكم — اليوم ${i+1}: ${t.subjectName}`, questions: seededPick(qs, Math.min(t.solveN, qs.length), Date.now()%100000), timePerQ:60, subject:t.subject, source:'catchup' });
};

/* ---------- أسئلة مقالية — من ملف المقاليات الحقيقي (3,194) ---------- */
const ESSAY_ORDER = [['ar','اللغة العربية'],['chem','الكيمياء'],['chm','الكيمياء (بنك إضافي)'],['phy','الفيزياء'],['bio','الأحياء'],['en','اللغة الإنجليزية'],['hist','التاريخ'],['geo','الجغرافيا'],['nh','الثانوية الأزهرية | النحو'],['sf','الثانوية الأزهرية | الصرف'],['hd','الثانوية الأزهرية | الحديث الشريف'],['tw','الثانوية الأزهرية | التوحيد'],['tf','الثانوية الأزهرية | التفسير'],['fh','الثانوية الأزهرية | الفقه'],['fm','فقه مالكي'],['fs','فقه شافعي']];
let essaySub = 'chem', essayShown = 20;
function screenEssay(){
  app.innerHTML = `<h1>أسئلة مقالية</h1><p class="muted">بنك أسئلة مقالية حقيقي — ${ESSAYS.length.toLocaleString('en')} سؤال بدرجاته. اكتب إجابتك وقيّمها على درجة السؤال. نموذج الإجابة مش مخزّن في الملفات — تقدر تطلبه من مساعد الطالب.</p>
  <div class="chips">${ESSAY_ORDER.map(([k,l])=>{ const n=ESSAYS.filter(e=>e.subject_key===k).length; return n?`<button class="chip ${essaySub===k?'on':''}" onclick="setEssaySub('${k}')">${l} (${n})</button>`:''; }).join('')}</div>
  <div id="essayBox"></div>`;
  showEssaySub();
}
window.setEssaySub = (k)=>{ essaySub=k; essayShown=20; render(); };
function showEssaySub(){
  const box=$('#essayBox'); if(!box) return;
  const qs = ESSAYS.filter(e=>e.subject_key===essaySub);
  const shown = qs.slice(0, essayShown);
  box.innerHTML = shown.map(e=>{ const g=(state.essayGrades||{})[e.id]; return `<div class="review-q"><b>سؤال ${e.number} — ${e.marks} درجات</b><p style="line-height:1.9">${esc(e.question)}</p>
  <div class="field"><textarea id="ea-${e.id}" rows="3" placeholder="اكتب إجابتك هنا…"></textarea></div>
  ${g!==undefined?`<p>${ic('check-circle',16)} قيّمت إجابتك: <b>${g===1?'كاملة ('+e.marks+'/'+e.marks+')':g===0.5?'نصف الدرجة ('+(e.marks/2)+'/'+e.marks+')':'صفر'}</b></p>`:`<p class="muted">قيّم إجابتك على درجة السؤال:</p><div class="chips"><button class="chip" onclick="gradeEssay(${e.id},1,${e.marks})">كاملة (${e.marks})</button><button class="chip" onclick="gradeEssay(${e.id},0.5,${e.marks})">نصف الدرجة</button><button class="chip" onclick="gradeEssay(${e.id},0,${e.marks})">صفر — أعيدها</button></div>`}
  <button class="btn btn-sm btn-ghost" onclick="askTeacherEssay(${e.id})">${ic('bot',16)} اطلب نموذج إجابة من مساعد الطالب</button></div>`; }).join('') +
  (qs.length>essayShown?`<button class="btn btn-ghost btn-block" onclick="essayShown+=20;showEssaySub()">عرض المزيد (${qs.length-essayShown} باقي)</button>`:`<p class="muted">دي كل الأسئلة المقالية في ${ESSAY_ORDER.find(x=>x[0]===essaySub)[1]} (${qs.length}).</p>`);
}
window.gradeEssay = (id, frac, marks)=>{
  const txt = ($('#ea-'+id)||{}).value || '';
  if(!txt.trim()) return alert('اكتب إجابتك الأول قبل التقييم.');
  state.essayGrades ||= {}; state.essayGrades[id]=frac;
  state.stats.points += Math.round(10*frac); state.stats.answered++; if(frac===1) state.stats.correct++;
  save(); showEssaySub();
};
window.askTeacherEssay = (id)=>{
  const e = ESSAYS.find(x=>x.id===id); if(!e) return;
  state.chat.push({role:'user', text:`اديني نموذج إجابة للسؤال المقالي ده (من ${e.marks} درجات):\n${e.question}`});
  save(); go('teacher');
};

/* ---------- أهم الأفكار / درس بدرس / ملخصات / كتب ---------- */
function screenIdeas(){
  app.innerHTML = `<h1>أهم الأفكار ${ic('lightbulb',26)}</h1><p class="muted">أسئلة متكررة، إجابتها محلولة مش من مفتاح الوزارة.</p>
  <div class="empty-state"><span class="empty-art">${ic('lightbulb',52)}</span><h3>مفيش أسئلة أفكار متاحة لسه</h3><p>مجموعات الأفكار المعروفة من الفهرس — «أهم ١٠٠ فكرة مكررة» (كيمياء، 100) و«خلاصة أفكار النماذج الاسترشادية 2025» (كيمياء، 178) — أسئلتها مش موجودة في الملفات المستخرجة لسه، فمفيش أسئلة معروضة هنا. أول ما تتوفر أسئلتها هتظهر هنا بأسئلتها المحلولة.</p></div>`;
}
const LESSON_SUBJ_MAP = {ar:'arabic', hist:'hist', en:'eng', bio:'bio', phys:'phys', stats:'stat_lit', geo:'geo', math:'math_gen', appl:'math_gen'};
function screenLesson(){
  if(!LESSONS){
    app.innerHTML = `<h1>درس بدرس</h1><p class="muted">فهرس الدروس لسه بيتحمل…</p>`; return;
  }
  app.innerHTML = `<h1>درس بدرس</h1><p class="muted">أسئلة كل درس لوحده — من أسئلة النماذج الاسترشادية، ${LESSONS.total.toLocaleString('en')} سؤال في ${LESSONS.subjects.length} مواد.</p>
  ${LESSONS.subjects.map(sub=>`<h3 class="section-label">${sub.name} — ${sub.n.toLocaleString('en')} سؤال</h3>${sub.lessons.map(l=>`<div class="list-row"><div><b>${esc(l.lesson)}</b><br><span>${l.n} سؤال · ${l.papers} نموذج</span></div><button class="btn btn-sm" onclick="quizLessonPaper('${sub.key}','${esc(l.lesson).replace(/'/g,"\\'")}')">حل</button></div>`).join('')}`).join('')}`;
}
window.quizLessonPaper = (subKey, lesson)=>{
  const pool = LESSON_QS[LESSON_SUBJ_MAP[subKey]+'|'+lesson] || [];
  if(!pool.length) return alert('مفيش أسئلة للدرس ده في النماذج.');
  startExam({title:`درس ${lesson}`, questions: seededPick(pool, Math.min(10,pool.length), Date.now()%100000), timePerQ:60, subject: LESSON_SUBJ_MAP[subKey]});
};
function screenSummaries(){
  app.innerHTML = `<h1>ملخصات ${ic('book',26)}</h1>
  <div class="empty-state"><span class="empty-art">${ic('book',52)}</span><h3>مفيش ملخصات مضافة لسه.</h3><p>لما تتضاف ملخصات (قوانين وقواعد كل مادة) هتظهر هنا.</p></div>
  <button class="btn btn-grad" onclick="go('lesson')">شوف الدروس وأسئلتها</button>`;
}
function screenBooks(){
  app.innerHTML = `<h1>كتب خارجية ${ic('book-open',26)}</h1>
  <div class="empty-state"><span class="empty-art">${ic('book-open',52)}</span><h3>جاري التجهيز</h3><p>فهرس الكتب الخارجية — الامتحان، مندليف، التفوق، كيان، المعاصر — بوسم الكتاب، لسه بيتجهز ومفيش كتب معروضة دلوقتي.</p></div>`;
}

/* ---------- زتونة المنهج ---------- */
function screenZat(){
  if (!subjectLoaded('chem')) ensureSubject('chem').then(()=>maybeRerender('zat'));
  const chemLessons = {};
  BANK.filter(q=>q.subject==='chem').forEach(q=>{ chemLessons[q.lesson] = (chemLessons[q.lesson]||0)+1; });
  const chaps = [
    {n:'الباب الأول', lessons:['1.1','1.2','العناصر الانتقالية']},
    {n:'الباب الثاني', lessons:['2.4','2.5','التحليل الكيميائي']},
    {n:'الباب الثالث', lessons:['3.1','3.2','3.3','3.4','3.5','الاتزان الكيميائي']},
    {n:'الباب الرابع', lessons:['4.1','4.2','4.3','4.4','4.5','الكيمياء الكهربية']},
    {n:'الباب الخامس', lessons:['الكيمياء العضوية']},
  ];
  app.innerHTML = `<h1>زتونة المنهج ${ic('sparkles',26)}</h1><p class="muted">خلاصة كل درس في سطور — الكيمياء جاهزة من دروس البنك وأعداد أسئلتها. أرقام صفحات الكتاب مش موجودة في الملفات المستخرجة، فالكروت دي بتعرض الدرس وعدد أسئلته بدل رقم الصفحة.</p>
  <h3>الكيمياء — ${Object.keys(chemLessons).length} درس</h3>
  ${chaps.map(c=>`<h3 class="section-label">${c.n}</h3>${c.lessons.filter(l=>chemLessons[l]).map(l=>`<div class="list-row"><div><b>درس ${esc(l)}</b><br><span>${chemLessons[l]} سؤال في البنك</span></div><button class="btn btn-sm" onclick="quizLesson('chem','${esc(l).replace(/'/g,"\\'")}')">حل عليها</button></div>`).join('') || '<p class="muted">مفيش دروس في الباب ده.</p>'}`).join('')}
  <div class="empty-state"><span class="empty-art">${ic('sparkles',52)}</span><h3>باقي المواد</h3><p>زتونة باقي المواد لسه متضافتش — الكيمياء بس اللي جاهزة دلوقتي.</p></div>`;
}

/* ---------- المكافآت (من تصميم الصورة: قواعد النقاط) ---------- */
function screenRewards(){
  app.innerHTML = `<h1>المكافآت ${ic('gift',26)}</h1>
  <div class="hero"><div><h2>اجمع النقاط</h2><p>واحصل على مكافآت رائعة</p></div><div class="hero-art">${ic('gift',46)}</div></div>
  <p>رصيدك الحالي</p><div class="ring-wrap">
  <svg class="ring" viewBox="0 0 96 96"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0095F6"/><stop offset="1" stop-color="#FFC800"/></linearGradient></defs>
  <circle class="ring-bg" cx="48" cy="48" r="40"/><circle class="ring-fg" cx="48" cy="48" r="40" stroke-dasharray="251.3" stroke-dashoffset="${(251.3*(1-Math.min(1,state.stats.points/5000))).toFixed(1)}"/></svg>
  <div class="ring-label"><b>${ic('star',20)} ${state.stats.points}</b><p class="muted">نقطة — ${Math.max(0,5000-state.stats.points).toLocaleString('en')} نقطة للوصول إلى 5000</p></div></div>
  <p class="muted">كل إجابة صحيحة في أي اختبار = 10 نقاط. النقاط بتتحسب من محاولاتك المحفوظة على جهازك.</p>
  <h3>طرق الحصول على النقاط:</h3>
  <div class="list-row"><div><b>حل اختبار</b></div><span class="points-plus">+50 ${ic('star',16)}</span></div>
  <div class="list-row"><div><b>المذاكرة اليومية</b></div><span class="points-plus">+25 ${ic('star',16)}</span></div>
  <div class="list-row"><div><b>دعوة صديق</b></div><span class="points-plus">+100 ${ic('star',16)}</span></div>
  <p class="muted">المكافآت (+50 / +25 / +100) قواعد المنصة المعروضة في التصميم؛ التفعيل الكامل للمكافآت اليومية والدعوات بيتم من لوحة المطور بعد ربط قاعدة البيانات.</p>
  <button class="btn btn-grad btn-block" onclick="go('quiz')">حل اختبار واجمع نقاط ←</button>`;
}

/* ---------- تسميع كلمات — 1,160 كلمة حقيقية في 7 قوائم ---------- */
let vdrill = null;
let vdir = 'en-ar';
const VOCAB_DECKS = [['all','كل الكلمات'],['book','كلمات الكتاب'],['novel','الرواية'],['quick500','مراجعة سريعة'],['terms_bio','مصطلحات الأحياء'],['terms_chem','مصطلحات الكيمياء'],['terms_physics','مصطلحات الفيزياء'],['terms_math','مصطلحات الرياضيات']];
function vocabCount(deck){ return deck==='all' ? VOCAB.length : VOCAB.filter(w=>w.deck===deck).length; }
function screenVocab(){
  const bookUnits = [1,2,3,4,5,6,7,8,9,10,11,12].map(u=>({u, n: VOCAB.filter(w=>w.deck==='book'&&w.unit===u).length}));
  app.innerHTML = `<h1>تسميع كلمات ${ic('languages',26)}</h1><p class="muted">تدرّب على مفردات اللغات من قوائم حقيقية — ${VOCAB.length.toLocaleString('en')} كلمة. اختار الاتجاه والقائمة وابدأ 10 كلمات. والكلمة اللي تغلط فيها ترجع لحد ما تتقنها.</p>
  <div class="field"><label>اتجاه التسميع</label><div class="chips"><button class="chip ${vdir==='en-ar'?'on':''}" onclick="setVdir('en-ar')">إنجليزي ← عربي</button><button class="chip ${vdir==='ar-en'?'on':''}" onclick="setVdir('ar-en')">عربي ← إنجليزي</button></div></div>
  ${VOCAB_DECKS.map(([d,l])=>`<div class="list-row"><div><b>${ic('languages',18)} ${l}</b><br><span>${vocabCount(d).toLocaleString('en')} كلمة</span></div><button class="btn btn-sm" onclick="startVocabDeck('${d}')">ابدأ</button></div>`).join('')}
  <h3 class="section-label">كلمات الكتاب — الوحدات (1–12)</h3>
  ${bookUnits.map(x=>`<div class="list-row"><div><b>الوحدة ${x.u}</b><br><span>${x.n} كلمة</span></div><button class="btn btn-sm" onclick="startVocabUnit(${x.u})">ابدأ</button></div>`).join('')}</div>
  <p class="muted">تدرّب كمان من أسئلة اللغات في البنك:</p>
  ${[['eng','اللغة الإنجليزية'],['french','اللغة الفرنسية'],['german','اللغة الألمانية']].map(([s2,l])=>`<div class="list-row"><div><b>${ic(SUBJECT_ICONS[s2],20)} ${l}</b><br><span>${(BANK_INDEX?BANK_INDEX.subjects[s2]:BANK.filter(q=>q.subject===s2).length).toLocaleString('en')} سؤال في البنك</span></div><button class="btn btn-sm" onclick="startVocab('${s2}')">ابدأ</button></div>`).join('')}`;
}
window.setVdir = (d)=>{ vdir=d; render(); };
window.startVocabUnit = (u)=>{
  const pool = VOCAB.filter(w=>w.deck==='book'&&w.unit===u);
  if(!pool.length) return alert('مفيش كلمات في الوحدة دي.');
  vdrill = { label:'الوحدة '+u, words: seededPick(pool, Math.min(10,pool.length), Date.now()%100000), idx:0, score:0, picked:null };
  renderVocabQ();
};
window.startVocabDeck = (deck)=>{
  const pool = deck==='all' ? VOCAB : VOCAB.filter(w=>w.deck===deck);
  if(!pool.length) return alert('مفيش كلمات في القائمة دي.');
  vdrill = { label: VOCAB_DECKS.find(d=>d[0]===deck)[1], words: seededPick(pool, Math.min(10,pool.length), Date.now()%100000), idx:0, score:0, picked:null };
  renderVocabQ();
};
function renderVocabQ(){
  const w = vdrill.words[vdrill.idx];
  const pool = VOCAB.filter(x=>x.word!==w.word);
  let shown, opts;
  if (vdir==='en-ar'){
    shown = w.word; opts = seededPick(pool, 3, vdrill.idx*7+3).map(x=>({t:x.meaning, ok:false})); opts.push({t:w.meaning, ok:true});
  } else {
    shown = w.meaning; opts = seededPick(pool, 3, vdrill.idx*7+3).map(x=>({t:x.word, ok:false})); opts.push({t:w.word, ok:true});
  }
  const shuffled = seededPick(opts, 4, vdrill.idx*13+1);
  vdrill.opts = shuffled;
  app.innerHTML = `<h1>تسميع كلمات ${ic('languages',26)}</h1><p class="muted">كلمة ${vdrill.idx+1} من ${vdrill.words.length} — ${esc(vdrill.label)} — ${vdir==='en-ar'?'إنجليزي ← عربي':'عربي ← إنجليزي'}</p>
  <div class="card"><h2 style="text-align:center;font-size:30px">${esc(shown)}</h2><p class="muted" style="text-align:center">${vdir==='en-ar'?'اختار المعنى الصحيح بالعربي':'اختار الكلمة الإنجليزية الصحيحة'}</p>
  ${shuffled.map((o,i)=>`<button class="opt ${vdrill.picked===i?(o.ok?'correct':'wrong'):''}" onclick="pickVocab(${i})">${esc(o.t)}</button>`).join('')}
  ${vdrill.picked!==null ? `<p style="text-align:center">${shuffled[vdrill.picked].ok?ic('check-circle',16)+' صح! +10 نقاط':ic('x-circle',16)+' غلط — الصح: <b>'+esc(vdir==='en-ar'?w.meaning:w.word)+'</b>'}</p>
  <button class="btn btn-grad btn-block" onclick="nextVocab()">${vdrill.idx < vdrill.words.length-1 ? 'الكلمة اللي بعدها ←' : 'شوف النتيجة '+ic('check',16)}</button>` : ''}
  </div>`;
}
window.pickVocab = i => { if(vdrill.picked!==null) return; vdrill.picked=i; if(vdrill.opts[i].ok){ vdrill.score++; state.stats.points+=10; state.stats.answered++; state.stats.correct++; save(); } renderVocabQ(); };
window.nextVocab = () => { if(vdrill.idx < vdrill.words.length-1){ vdrill.idx++; vdrill.picked=null; renderVocabQ(); } else { app.innerHTML = `<div class="card"><h1>نتيجتك في التسميع</h1><div class="score-big">${vdrill.score} / ${vdrill.words.length}</div><p style="text-align:center" class="muted">+${vdrill.score*10} نقطة</p><button class="btn btn-grad btn-block" onclick="go('vocab')">تدرّب تاني</button></div>`; } };
/* ---------- جدول / إحصائيات / ترتيب / ملف ---------- */
function screenSchedule(){
  const trackSubs = (state.profile.track==='أزهر')
    ? [['az_nahw','النحو'],['az_sarf','الصرف'],['az_balagha','البلاغة'],['az_adab','الأدب'],['az_tafseer','التفسير'],['az_hadith','الحديث'],['az_tawheed','التوحيد'],['arabic','اللغة العربية'],['eng','اللغة الإنجليزية']]
    : [['phys','الفيزياء'],['chem','الكيمياء'],['bio','الأحياء'],['math_gen','الرياضيات'],['arabic','اللغة العربية'],['eng','اللغة الإنجليزية'],['hist','التاريخ'],['geo','الجغرافيا']];
  const plan = state.tablePlan;
  app.innerHTML = `<h1>جدول مذاكرة ${ic('calendar',26)}</h1><p class="muted">ابنِ جدولك: مسارك وشعبتك والمحاضرات المتبقية في كل مادة، وعدد الأيام، وموعد أول امتحان.</p>
  <div class="card">
  <div class="field"><label>المسار</label><div class="chips"><button class="chip ${state.profile.track==='عام'?'on':''}" onclick="setProfileTrack('عام')">عام</button><button class="chip ${state.profile.track==='أزهر'?'on':''}" onclick="setProfileTrack('أزهر')">أزهر</button></div></div>
  <div class="field"><label>الشعبة</label><div class="chips">${['علمي علوم','علمي رياضة','أدبي'].map(b=>`<button class="chip ${state.profile.branch===b?'on':''}" onclick="setProfileBranch('${b}')">${b}</button>`).join('')}</div></div>
  <div class="field"><label>المحاضرات المتبقية في كل مادة (0 = مفيش)</label>
  ${trackSubs.map(([k,l])=>`<div class="backlog-row"><span>${l}</span><input type="number" min="0" max="30" value="${(state.backlog||{})[k]??0}" data-backlog="${k}" style="width:80px"> محاضرة</div>`).join('')}</div>
  <div class="field"><label>طول المحاضرة (ساعة)</label><div class="chips">${[1,2,3,4].map(n=>`<button class="chip ${(state.tableCfg?.lecH||2)===n?'on':''}" onclick="setTableCfg('lecH',${n})">${n} ساعة</button>`).join('')}</div></div>
  <div class="field"><label>عدد أيام الجدول</label><input type="number" id="tbDays" min="1" max="30" value="${state.tableCfg?.days||14}"> <span class="muted">(1–30 يوم)</span></div>
  <div class="field"><label>ساعات النوم</label><div class="chips">${[4,5,6,7,8,9].map(n=>`<button class="chip ${(state.tableCfg?.sleep||7)===n?'on':''}" onclick="setTableCfg('sleep',${n})">${n} ساعات</button>`).join('')}</div></div>
  <div class="field"><label>نظام اليوم</label><div class="chips"><button class="chip ${(state.tableCfg?.shift||'صباحي')==='صباحي'?'on':''}" onclick="setTableCfg('shift','صباحي')">${ic('sun',16)} صباحي</button><button class="chip ${(state.tableCfg?.shift||'صباحي')==='ليلي'?'on':''}" onclick="setTableCfg('shift','ليلي')">${ic('moon',16)} ليلي</button></div></div>
  <div class="field"><label>محاضرات جديدة كل أسبوع</label><input type="number" id="tbWeekly" min="0" max="20" value="${state.tableCfg?.weekly??5}"></div>
  <div class="field"><label>وقت بداية المذاكرة</label><input type="time" id="tbStart" value="${state.tableCfg?.start||'16:00'}"></div>
  <div class="field"><label>تاريخ أول امتحان</label><input type="date" id="tbExam" value="${state.tableCfg?.exam||'2027-06-20'}"></div>
  <button class="btn btn-grad btn-block" onclick="buildTable()">اعمل الجدول ←</button></div>
  ${plan?`<h3 class="section-label">جدولك — ${plan.days} يوم (${plan.shift}) — أول امتحان ${plan.exam}</h3><p class="muted">بداية المذاكرة ${plan.start} كل يوم — ${plan.sleep} ساعات نوم — ${plan.totalLec} محاضرة متبقية موزعة على ${plan.days} يوم.</p>${plan.rows.map(r=>`<div class="list-row"><div><b>اليوم ${r.day}: ${esc(r.subject)}</b><br><span>${r.lectures} محاضرة × ${plan.lecH} ساعة = ${r.lectures*plan.lecH} ساعات مذاكرة</span></div></div>`).join('')}`:'<p class="muted">لسه معملتش جدول — املأ البيانات فوق ودوس «اعمل الجدول».</p>'}`;
}
window.setProfileTrack = (t)=>{ state.profile.track=t; save(); render(); };
window.setProfileBranch = (b)=>{ state.profile.branch=b; save(); render(); };
window.setTableCfg = (k,v)=>{ state.tableCfg ||= {}; state.tableCfg[k]=v; save(); render(); };
window.buildTable = ()=>{
  state.backlog ||= {};
  document.querySelectorAll('[data-backlog]').forEach(inp=>{ state.backlog[inp.dataset.backlog]=Math.max(0,Math.min(30,parseInt(inp.value)||0)); });
  state.tableCfg ||= {};
  const days = Math.max(1,Math.min(30,parseInt($('#tbDays').value)||14));
  const weekly = parseInt($('#tbWeekly').value)||0;
  const start = $('#tbStart').value||'16:00';
  const exam = $('#tbExam').value||'2027-06-20';
  const lecH = state.tableCfg.lecH||2, sleep = state.tableCfg.sleep||7, shift = state.tableCfg.shift||'صباحي';
  const subs = Object.entries(state.backlog).filter(([k,v])=>v>0);
  const totalLec = subs.reduce((n,[,v])=>n+v,0);
  if(!totalLec) return alert('حط عدد المحاضرات المتبقية في مادة واحدة على الأقل.');
  const rows=[]; let day=1; let qi=0;
  const queue=[]; for(const [k,v] of subs) for(let i=0;i<v;i++) queue.push(k);
  const perDay = Math.max(1, Math.ceil(queue.length/days));
  while(queue.length && day<=days){
    const chunk = queue.splice(0, perDay);
    const bySub={}; chunk.forEach(k=>bySub[k]=(bySub[k]||0)+1);
    for(const [k,n] of Object.entries(bySub)) rows.push({day, subject:SUBJECTS[k]||k, lectures:n});
    day++;
  }
  state.tableCfg = {days, weekly, start, exam, lecH, sleep, shift};
  state.tablePlan = {days, weekly, start, exam, lecH, sleep, shift, totalLec, rows};
  save(); render();
};
function screenStats(){
  const per = {};
  for(const a of state.attempts){ per[a.subject] ||= {t:0,c:0}; per[a.subject].t+=a.total; per[a.subject].c+=a.correct; }
  app.innerHTML = `<h1>إحصائياتي ${ic('bar-chart',26)}</h1><p class="muted">تقدمك في كل مادة — من محاولاتك المحفوظة على جهازك.</p>
  <div class="stats"><div class="stat"><b>${state.stats.points}</b><span>نقطة</span></div><div class="stat"><b>${state.stats.answered}</b><span>سؤال محلول</span></div><div class="stat"><b>${state.stats.answered?Math.round(state.stats.correct/state.stats.answered*100):0}%</b><span>نسبة الصح</span></div><div class="stat"><b>${state.attempts.length}</b><span>امتحان</span></div></div>
  ${Object.keys(per).length?Object.entries(per).map(([s,v])=>{ const mis = Object.keys(state.mistakes).filter(id=>BY_ID[id]&&BY_ID[id].subject===s).length; return `<div class="stat-open"><b>${SUBJECTS[s]||s}</b><div class="progress"><i style="width:${Math.round(v.c/v.t*100)}%"></i></div><span class="muted">${v.c} صح من ${v.t} (${Math.round(v.c/v.t*100)}%) — ${mis} خطأ مسجل</span></div>`; }).join(''):'<p class="muted">لسه محلتش أي امتحان — ابدأ كويز وهتظهر إحصائياتك هنا.</p>'}
  <p class="muted">إجمالي الأخطاء المسجلة: <b>${Object.keys(state.mistakes).length}</b> — المقاليات المقيّمة ذاتياً: <b>${Object.keys(state.essayGrades||{}).length}</b></p>
  <h3>آخر المحاولات</h3>${state.attempts.slice(-5).reverse().map(a=>`<div class="list-row"><div><b>${esc(a.title)}</b><br><span>${a.date} — ${a.correct}/${a.total} — +${a.points} نقطة</span></div></div>`).join('')}`;
}
function screenLeaderboard(){
  app.innerHTML = `<h1>لوحة الشرف ${ic('trophy',26)}</h1><p class="muted">ترتيبك بين الطلاب.</p>
  <div class="podium">
    <div class="podium-col second"><span class="podium-medal medal-silver">${ic('medal',32)}</span><b>—</b><span>— نقطة</span><div class="podium-rank">المركز الثاني</div></div>
    <div class="podium-col first"><span class="podium-medal medal-gold">${ic('medal',32)}</span><b>${esc(state.profile.name||'أنت')}</b><span>${state.stats.points} نقطة</span><div class="podium-rank">المركز الأول — أنت</div></div>
    <div class="podium-col third"><span class="podium-medal medal-bronze">${ic('medal',32)}</span><b>—</b><span>— نقطة</span><div class="podium-rank">المركز الثالث</div></div>
  </div>
  <div class="list-row"><div><b>1 — ${esc(state.profile.name||'أنت')}</b><br><span>${state.stats.points} نقطة — ${state.stats.correct} إجابة صحيحة</span></div><span class="medal-gold">${ic('medal',24)}</span></div>
  <p class="muted">الترتيب المشترك بين كل الطلاب بيظهر بعد النشر، لما تتربط قاعدة البيانات (Postgres) في Altare — دلوقتي الترتيب محفوظ على جهازك، ومفيش أسماء طلاب تانية معروضة لأنها مش بيانات حقيقية.</p>`;
}
let profileTab = 'posts';
function screenProfile(){
  const att = state.attempts;
  const per = {};
  for(const a of att){ per[a.subject] ||= {t:0,c:0}; per[a.subject].t+=a.total; per[a.subject].c+=a.correct; }
  const first = (state.profile.name||'؟').trim().charAt(0);
  const handle = '@' + (state.profile.name||'طالب').trim().replace(/\s+/g,'_');
  app.innerHTML = `<h1>حسابي</h1>
  <div class="ig-head">
    <div class="ig-avatar"><span>${esc(first)}</span></div>
    <div class="ig-id"><b>${esc(state.profile.name||'—')}</b><span>${esc(handle)} · رقم الطالب ${state.profile.id}</span></div>
  </div>
  <div class="ig-bio"><b>${esc(state.profile.track||'')} — ${esc(state.profile.branch||'')}</b>${state.profile.lang2?esc('اللغة الثانية: '+state.profile.lang2):''}${state.profile.botUrl?'<br>'+ic('bot',16)+' البوت مربوط':''}</div>
  <div class="ig-stats">
    <div class="stat"><b>${state.stats.answered}</b><span>سؤال محلول</span></div>
    <div class="stat"><b>${state.stats.points}</b><span>نقطة</span></div>
    <div class="stat"><b>${ic('flame',20)} ${state.stats.streak}</b><span>أيام متتالية</span></div>
  </div>
  <div class="ig-highlights">
    <button class="ig-hl" onclick="go('mistakes')"><span class="hl-ring"><span>${ic('target',26)}</span></span><small>أخطائي</small></button>
    <button class="ig-hl" onclick="go('rewards')"><span class="hl-ring"><span>${ic('star',26)}</span></span><small>نقطي</small></button>
    <button class="ig-hl" onclick="go('catchup')"><span class="hl-ring"><span>${ic('calendar',26)}</span></span><small>خطتي</small></button>
    <button class="ig-hl" onclick="go('leaderboard')"><span class="hl-ring"><span>${ic('trophy',26)}</span></span><small>ترتيبي</small></button>
    <button class="ig-hl" onclick="go('vocab')"><span class="hl-ring"><span>${ic('gamepad',26)}</span></span><small>كلماتي</small></button>
  </div>
  <div class="ig-tabs">
    <button class="${profileTab==='posts'?'on':''}" onclick="setProfileTab('posts')">${ic('grid',16)} محاولاتي</button>
    <button class="${profileTab==='stats'?'on':''}" onclick="setProfileTab('stats')">${ic('bar-chart',16)} إحصائياتي</button>
    <button class="${profileTab==='settings'?'on':''}" onclick="setProfileTab('settings')">${ic('settings',16)} الإعدادات</button>
  </div>
  ${profileTab==='posts' ? (att.length?`<div class="ig-grid">${att.slice(-9).reverse().map(a=>`<button class="ig-cell" onclick="go('stats')"><b>${a.correct}/${a.total}</b><span>${esc(a.title).slice(0,20)}</span><span>${a.date}</span></button>`).join('')}</div>`:`<div class="empty-state"><span class="empty-art">${ic('image',52)}</span><h3>لسه مفيش محاولات</h3><p>حل أول كويز وهتظهر محاولاتك هنا زي شبكة إنستجرام.</p></div>`) : ''}
  ${profileTab==='stats' ? (Object.keys(per).length?Object.entries(per).map(([s2,v])=>`<div class="stat-open"><b>${SUBJECTS[s2]||s2}</b><div class="progress"><i style="width:${Math.round(v.c/v.t*100)}%"></i></div><span class="muted">${v.c} صح من ${v.t} (${Math.round(v.c/v.t*100)}%)</span></div>`).join(''):`<p class="muted">لسه محلتش أي امتحان — ابدأ كويز وهتظهر إحصائياتك هنا.</p>`) : ''}
  ${profileTab==='settings' ? `<div class="field"><label>الاسم</label><input id="pfName" value="${esc(state.profile.name)}"></div>
  <div class="field"><label>المسار</label><select id="pfTrack"><option ${state.profile.track==='عام'?'selected':''}>عام</option><option ${state.profile.track==='أزهر'?'selected':''}>أزهر</option></select></div>
  <div class="field"><label>الشعبة</label><select id="pfBranch">${['علمي علوم','علمي رياضة','أدبي'].map(b=>`<option ${state.profile.branch===b?'selected':''}>${b}</option>`).join('')}</select></div>
  <div class="field"><label>اللغة الثانية</label><select id="pfLang2">${['الفرنسية','الألمانية','الإيطالية','الإسبانية'].map(b=>`<option ${state.profile.lang2===b?'selected':''}>${b}</option>`).join('')}</select></div>
  <div class="field"><label>رابط بوت التليجرام (اختياري — بيفتح من زر «البوت» العائم)</label><input id="pfBot" value="${esc(state.profile.botUrl||'')}" placeholder="https://t.me/..." dir="ltr"></div>
  <div class="field"><label>الأزرار العائمة</label>
  <label><input type="checkbox" id="pfSup" ${state.profile.showSupport!==false?'checked':''}> إظهار زر «الدعم الفني هنا»</label><br>
  <label><input type="checkbox" id="pfBotBtn" ${state.profile.showBot!==false?'checked':''}> إظهار زر «البوت»</label></div>
  <button class="btn btn-grad" onclick="saveProfile()">حفظ</button>
  <button class="btn btn-ghost" onclick="if(confirm('هتمسح كل تقدمك المحفوظ على الجهاز؟')){localStorage.removeItem(LS);location.reload()}">مسح بياناتي</button>` : ''}`;
}
window.setProfileTab = (t)=>{ profileTab=t; render(); };
window.saveProfile = ()=>{
  state.profile.name=document.querySelector('#pfName').value.trim()||state.profile.name;
  state.profile.track=document.querySelector('#pfTrack').value;
  state.profile.branch=document.querySelector('#pfBranch').value;
  state.profile.lang2=document.querySelector('#pfLang2').value;
  state.profile.botUrl=document.querySelector('#pfBot').value.trim();
  state.profile.showSupport=document.querySelector('#pfSup').checked;
  state.profile.showBot=document.querySelector('#pfBotBtn').checked;
  save(); render(); alert('تم الحفظ');
};

/* ---------- Shared: back link, avatars, paper data ---------- */
function backLink(){ return `<button class="back-link" onclick="go('home')">‹ الرئيسية</button>`; }
const AVATAR_COLORS = {phys:'#059669',chem:'#7c3aed',bio:'#16a34a',arabic:'#db2777',eng:'#2563eb',stat_lit:'#0891b2',hist:'#b45309',geo:'#0d9488',math_gen:'#4f46e5',other:'#6b7280',azhar:'#0f766e'};
function subjAvatar(key, letter){ const c = AVATAR_COLORS[key]||'#6b7280'; return `<span class="subj-avatar" style="background:${c}26;color:${c}">${esc(letter)}</span>`; }
function avatarLetter(name){ return (name||'؟').trim().charAt(0); }
let PAPERS_MODELS = [], PAPERS_EXAMS = [], LESSONS = null, ESSAYS = [];
let LESSON_QS = {};
function paperToBank(q, paper){
  return { id:q.id, q:q.q, options:q.o||[], answer:(q.a===null||q.a===undefined)?-1:q.a, explanation:q.e||'', lesson:q.l||'', type:(q.t==='mcq'||q.t==='tf')?'mcq':q.t, subject:paper.key, subjectName:paper.subject, image:null, has_figure:!!q.f, paper:paper.slug };
}
function registerPapers(list){
  for (const paper of list) for (const q of paper.questions){
    const b = paperToBank(q, paper); BY_ID[b.id] = b;
    if (b.type==='mcq'){ const k = paper.key+'|'+(q.l||'عام'); (LESSON_QS[k] ||= []).push(b); }
  }
}
function paperMcq(paper){ return paper.questions.filter(q=>q.t==='mcq'||q.t==='tf').map(q=>paperToBank(q, paper)); }
function paperEssays(paper){ return paper.questions.filter(q=>q.t==='essay'||q.t==='short'||q.t==='fill').map(q=>paperToBank(q, paper)); }
window.startPaperExam = (slug, mode)=>{
  const paper = [...PAPERS_MODELS, ...PAPERS_EXAMS].find(x=>x.slug===slug); if(!paper) return;
  const qs = paperMcq(paper); if(!qs.length) return alert('الورقة دي مفيهاش أسئلة اختيار من متعدد.');
  const perQ = mode==='timed' ? Math.max(30, Math.round(180*60/qs.length)) : 0;
  startExam({ title:`${paper.subject} — ${paper.name}`, questions: qs, timePerQ: perQ, subject: paper.key, source:'paper' });
};
window.showPaperEssays = (slug)=>{
  const paper = [...PAPERS_MODELS, ...PAPERS_EXAMS].find(x=>x.slug===slug); if(!paper) return;
  const es = paperEssays(paper);
  const box = $('#essayBox'); if(!box) return;
  box.innerHTML = `<h3 class="section-label">${esc(paper.subject)} — ${esc(paper.name)} — الأسئلة المقالية (${es.length})</h3>` + (es.length ? es.map(q=>`<div class="review-q"><b>${esc(q.q)}</b><p class="muted">${q.lesson?('درس '+esc(q.lesson)+' — '):''}اكتب إجابتك وقارنها مع المدرس الذكي</p><div class="field"><textarea rows="3" placeholder="اكتب إجابتك هنا…"></textarea></div><button class="btn btn-sm" onclick="askTeacherAbout('${q.id}')">${ic('bot',16)} اطلب نموذج إجابة من المدرس الذكي</button></div>`).join('') : '<p>الورقة دي مفيهاش أسئلة مقالية.</p>') + ``;
  box.scrollIntoView({behavior:'smooth'});
};
function homeTile(goTo, icon, title, desc, badge){
  return `<button class="tile" onclick="go('${goTo}')"><span class="ic">${ic(icon,44)}</span><b>${title}${badge?`<span class="tile-badge">${badge}</span>`:''}</b><span class="tile-desc">${desc}</span></button>`;
}

/* ---------- Restored helpers ---------- */
function modelEssays(m){ return m.questions.filter(q=>q.type==='essay'); }
function modelMcq(m){ return m.questions.filter(q=>q.type==='mcq'); }
window.quizLesson = async (s,l)=>{
  await ensureSubject(s);
  const pool=BANK.filter(q=>q.subject===s&&q.lesson===l&&q.type==='mcq');
  if(!pool.length) return alert('مفيش أسئلة للدرس ده.');
  startExam({title:`${SUBJECTS[s]} — درس ${l}`, questions: seededPick(pool, Math.min(10,pool.length), Date.now()%100000), timePerQ:60, subject:s});
};
window.startVocab = async (s2)=>{
  await ensureSubject(s2);
  const pool=BANK.filter(q=>q.subject===s2&&q.type==='mcq');
  if(!pool.length) return alert('مفيش أسئلة في المادة دي.');
  startExam({title:`تسميع — ${SUBJECTS[s2]}`, questions: seededPick(pool, 10, Date.now()%100000), timePerQ:30, subject:s2});
};

/* ---------- Boot: render FIRST, load bank ONLY on demand (Dec 2026) ---------- */
/* Old boot waited for all 32 shards (~62 MB) before the first render, then
   kept downloading them in the background — the phone hung on
   "جارٍ تحميل بنك الأسئلة…" and burned mobile data. Now: tiny index.json
   first, render the home immediately, and NO shard loads at boot at all.
   Shards load only when the user needs a subject (ensureSubject). */
async function boot(){
  try{
    const res = await fetch(vurl('/api/health')); const h = await res.json();
    if (h.bankTotal && h.bankTotal !== 120383) console.warn('bank total from server:', h.bankTotal);
  }catch(e){ /* server health optional on static preview */ }
  try{
    BANK_INDEX = await fetchJSON('/bank/index.json');
    BANK_TOTAL = BANK_INDEX.total || 0;
    bankProgress.total = BANK_INDEX.shards.length;
  }catch(e){
    try { BANK = await fetchJSON('/questions.json'); BANK_TOTAL = BANK.length; BANK.forEach(q=>BY_ID[q.id]=q); }
    catch(e2){
      app.innerHTML = '<div class="card"><h1>تعذر تحميل بنك الأسئلة</h1><p>ملفات البنك (bank/index.json) مش موجودة. تأكد من تشغيل `npm run build` قبل النشر.</p></div>';
      return;
    }
  }
  // Small data files load in parallel — none of them blocks the first render.
  const small = (async()=>{
    try{ VOCAB = await fetchJSON('/vocab.json'); }catch(e){ console.warn('[amalqa] vocab.json not found'); }
    try{ const pm = await fetchJSON('/papers_models.json'); PAPERS_MODELS = pm.papers||[]; registerPapers(PAPERS_MODELS); console.log('[amalqa] paper models loaded:', PAPERS_MODELS.length, 'papers'); }catch(e){ console.warn('[amalqa] papers_models.json not found'); }
    try{ const pe = await fetchJSON('/papers_exams.json'); PAPERS_EXAMS = pe.papers||[]; registerPapers(PAPERS_EXAMS); console.log('[amalqa] past exam papers loaded:', PAPERS_EXAMS.length, 'papers'); }catch(e){ console.warn('[amalqa] papers_exams.json not found'); }
    try{ LESSONS = await fetchJSON('/lessons.json'); }catch(e){ console.warn('[amalqa] lessons.json not found'); }
    try{ ESSAYS = await fetchJSON('/essays.json'); }catch(e){ console.warn('[amalqa] essays.json not found'); }
    try{ FIG_MISSING = new Set(await fetchJSON('/fig_missing.json')); }catch(e){ /* optional */ }
    try{
      const mj = await fetchJSON('/model_exams.json');
      MODELS = mj.models || [];
      for (const m of MODELS) for (const q of m.questions){ q.subject = m.subject; BY_ID[q.id]=q; }
      console.log('[amalqa] model exams loaded:', MODELS.length, 'models,', MODELS.reduce((n,m)=>n+m.questions.length,0), 'questions');
    }catch(e){ console.warn('[amalqa] model_exams.json not found — models section will be empty'); }
  })();
  render();                 // <-- home renders NOW, before any shard loads
  updateBankProgress();
  small.then(()=>{ const sc=currentScreen(); if(['home','models','past','lesson','essay','vocab'].includes(sc)) render(); });
  // No background bank download: shards load ONLY on demand per subject
  // (ensureSubject/ensureBranch), so opening the site stays instant and
  // light. Downloaded shards are cached by the browser (immutable ?v=
  // URLs) and reused on the next visit.
  if (BANK_INDEX && BANK_TOTAL === 0) { app.innerHTML = '<div class="card"><h1>بنك الأسئلة فاضي</h1><p>دي مشكلة — البنك لازم يكون 120383 سؤال. لا تبدأ مزامنة فاضية.</p></div>'; return; }
}
boot();

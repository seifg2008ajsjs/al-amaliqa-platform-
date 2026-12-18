'use strict';
/* QuizGiant frontend — Arabic RTL SPA. Lazy: nothing heavy loads until its section opens. */
const $ = (s, el) => (el || document).querySelector(s);
const main = $('#main');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('ar-EG');

/* Verification seals copied literally from Seif's approved preview
   (workspace/work/quizgiant-verification-badges-20261218/make_badges.py):
   same scallop formula, lobes, depth, sharpness, colors, gloss and check. */
const QG_BADGE_SPECS = {
  facebook:{kind:'scallop',c1:'#2D9CFF',c2:'#0B63E5',lobes:10,depth:.13,sharp:.8,label:'حساب موثق'},
  x:{kind:'scallop',c1:'#1D9BF0',c2:'#1D9BF0',lobes:11,depth:.15,sharp:1.1,label:'حساب موثق'},
  instagram:{kind:'scallop',c1:'#00B2FF',c2:'#0095F6',lobes:12,depth:.17,sharp:1.05,label:'حساب موثق'},
  threads:{kind:'scallop',c1:'#000000',c2:'#000000',lobes:12,depth:.17,sharp:1.05,label:'حساب موثق'},
  tiktok:{kind:'circle',c1:'#25C3E8',c2:'#0FA8C9',label:'حساب موثق'},
  youtube:{kind:'checkonly',c1:'#606060',c2:'#606060',label:'حساب موثق'},
  telegram:{kind:'scallop',c1:'#37AEE2',c2:'#1E96C8',lobes:12,depth:.14,sharp:.9,label:'حساب موثق'},
  snapchat:{kind:'star',c1:'#FFD60A',c2:'#F5B301',label:'حساب موثق'},
  whatsapp:{kind:'scallop',c1:'#2BD46B',c2:'#00A884',lobes:10,depth:.13,sharp:.8,label:'حساب موثق'},
  linkedin:{kind:'shield',c1:'#0A66C2',c2:'#084E96',label:'حساب موثق'},
  twitch:{kind:'scallop',c1:'#9146FF',c2:'#772CE8',lobes:12,depth:.16,sharp:1.1,label:'حساب موثق'},
  black:{kind:'scallop',c1:'#2B2B2B',c2:'#000000',lobes:11,depth:.15,sharp:1.1,label:'حساب رسمي'},
  gold:{kind:'scallop',c1:'#F6D365',c2:'#C98A12',lobes:11,depth:.15,sharp:1.1,label:'حساب رسمي'}
};
const QG_BADGE_TYPES = Object.keys(QG_BADGE_SPECS);
const QG_OWNER_BADGE_TYPES = ['crown','facebook','x','instagram','threads','tiktok','youtube','telegram','snapchat','whatsapp','linkedin','twitch','black','gold','none'];
const qgBadgeType = (t) => t === 'blue' ? 'x' : t;
let qgBadgeUid = 0;
function qgScallopPath(spec) {
  const cx = 12, cy = 12, r = 24 * .46, pts = [], steps = spec.lobes * 40;
  for (let i = 0; i < steps; i++) {
    const th = 2 * Math.PI * i / steps;
    let c = Math.cos(spec.lobes * th);
    if (spec.sharp !== 1) c = Math.sign(c) * Math.pow(Math.abs(c), spec.sharp);
    const rr = r * (1 - spec.depth / 2 + spec.depth / 2 * c), a = th - Math.PI / 2;
    pts.push((cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2));
  }
  return 'M' + pts.join('L') + 'Z';
}
function qgStarPath() {
  const cx=12,cy=12,r=24*.46*1.02,pts=[];
  for(let i=0;i<10;i++){const rr=i%2===0?r:r*.52,a=-Math.PI/2+i*Math.PI/5;
    pts.push((cx+rr*Math.cos(a)).toFixed(2)+' '+(cy+rr*Math.sin(a)).toFixed(2));}
  return 'M'+pts.join('L')+'Z';
}
function qgShieldPath() {
  const cx=12,cy=12,r=24*.46*.98,pts=[];
  for(let i=0;i<=20;i++){const t=i/20;
    pts.push((cx-.72*r+1.44*r*t).toFixed(2)+' '+(cy-.78*r+.14*r*Math.sin(Math.PI*t)).toFixed(2));}
  for(let i=1;i<=40;i++){const t=i/40;
    pts.push((cx+.72*r*(1-Math.pow(t,2.2))).toFixed(2)+' '+(cy-.72*r+1.48*r*t).toFixed(2));}
  for(let i=39;i>0;i--){const t=i/40;
    pts.push((cx-.72*r*(1-Math.pow(t,2.2))).toFixed(2)+' '+(cy-.72*r+1.48*r*t).toFixed(2));}
  return 'M'+pts.join('L')+'Z';
}
function qgBadgeShapePath(spec) {
  if(spec.kind==='star')return qgStarPath();
  if(spec.kind==='shield')return qgShieldPath();
  return qgScallopPath(spec);
}
function verifiedBadgeHTML(personOrType, extraClass) {
  const v = personOrType && typeof personOrType === 'object' ? personOrType.verification : personOrType;
  /* hk: a student seal never renders, even from stale cached data.
     Only Seif (owner), Abqarino and official QuizGiant basics (official). */
  if (personOrType && typeof personOrType === 'object' && v &&
      !(v.owner || v.official)) return '';
  const type = qgBadgeType(v && typeof v === 'object' ? v.type : v);
  const spec = QG_BADGE_SPECS[type];
  if (!spec) return '';
  const label = (v && v.label) || spec.label;
  const owner = !!(v && typeof v === 'object' && v.owner);
  const uid = 'qg-seal-' + type + '-' + (++qgBadgeUid);
  const open = '<span class="verified-badge verified-' + type + (owner ? ' verified-owner' : '') + (extraClass ? ' ' + extraClass : '') +
    '" role="img" aria-label="' + esc(label) + '" title="' + esc(label) + '">';
  /* YouTube preview is a bare grey check: scale 1.15, width ratio .42 of r. */
  if (spec.kind === 'checkonly')
    return open + '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path class="verified-check verified-check-only" d="M6.53 12.25L10.28 16.07L17.67 7.71"/></svg></span>';
  const d = spec.kind === 'circle' ? '' : qgBadgeShapePath(spec);
  const shape = spec.kind === 'circle'
    ? '<circle class="verified-seal" cx="12" cy="12" r="11.04" fill="url(#' + uid + ')"/>'
    : '<path class="verified-seal" fill="url(#' + uid + ')" d="' + d + '"/>';
  const clipShape = spec.kind === 'circle' ? '<circle cx="12" cy="12" r="11.04"/>' : '<path d="' + d + '"/>';
  /* Snapchat preview star carries no check; LinkedIn check is smaller and
     dropped by .04r, exactly as drawn in make_badges.py. */
  const check = type === 'snapchat' ? ''
    : type === 'linkedin' ? '<path class="verified-check verified-check-shield" d="M7.73 12.64L10.68 15.69L16.67 8.99"/>'
    : '<path class="verified-check" d="M7.73 12.20L10.68 15.25L16.67 8.55"/>';
  return open +
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2=".82">' +
    '<stop offset="0" stop-color="' + spec.c1 + '"/><stop offset="1" stop-color="' + spec.c2 + '"/>' +
    '</linearGradient><clipPath id="' + uid + '-clip">' + clipShape + '</clipPath></defs>' +
    shape +
    '<g clip-path="url(#' + uid + '-clip)"><ellipse class="verified-shine" cx="12" cy="5.93" rx="9.38" ry="7.73"/></g>' +
    check +
    '</svg></span>';
}
function verifiedLabelHTML(person) {
  const v = person && person.verification;
  if (v && v.owner) {
    const bt = QG_OWNER_BADGE_TYPES.includes(qgBadgeType(v.badgeType)) ? qgBadgeType(v.badgeType) : 'crown';
    const marker = bt === 'crown' ? ownerCrownHTML(person)
      : QG_BADGE_TYPES.includes(bt) ? verifiedBadgeHTML(person) : '';
    const open = window.__qbOwnerSelf ? ' data-owner-badge-open="' + bt + '" title="دوس عشان تغيّر علامتك"' : '';
    return '<button type="button" class="verified-label verified-label-owner"' + open +
      ' data-verification-detail="ده الحساب الرسمي لمؤسس QuizGiant." aria-label="مؤسس QuizGiant">' +
      marker + 'مؤسس QuizGiant</button>';
  }
  if (!v || !QG_BADGE_TYPES.includes(qgBadgeType(v.type))) return '';
  const label = v.label || QG_BADGE_SPECS[qgBadgeType(v.type)].label;
  const detail = v.owner ? 'ده الحساب الرسمي لمؤسس QuizGiant.'
    : (v.type === 'gold' || v.type === 'black') ? 'ده حساب رسمي تابع لمنصة QuizGiant.'
    : 'إدارة QuizGiant أكدت هوية صاحب الحساب.';
  return '<button type="button" class="verified-label verified-label-' + v.type + (v.owner ? ' verified-label-owner' : '') +
    '" data-verification-detail="' + esc(detail) + '" aria-label="معنى التوثيق: ' + esc(label) + '">' +
    verifiedBadgeHTML(person) + esc(label) + '</button>';
}

/* X profile meta: bio, place/track, link, joined month (real data only).
   Username is shown only on the owner's own profile / Seif's public
   @S_v_i_f; other students' usernames never leave the server. */
function xJoinedText(ts) {
  const n = Number(ts || 0);
  if (!n) return '';
  try { return 'انضم في ' + new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' }).format(new Date(n)); }
  catch { return ''; }
}
function xProfileMetaHTML(prof, opts) {
  opts = opts || {};
  const owner = isOwnerProfile(prof);
  const handle = ''; /* username/ID are never shown to students */
  const subtitle = handle || prof.title || [prof.branch, prof.track].filter(Boolean).join(' · ');
  const place = owner ? '' : (prof.title ? [prof.branch, prof.track].filter(Boolean).join(' · ') : '');
  const joined = xJoinedText(prof.joinedAt);
  const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  const link = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9"/><path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1"/></svg>';
  const cal = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  return (subtitle ? '<div class="x-handle"' + (handle ? ' dir="ltr"' : '') + '>' + esc(subtitle) + '</div>' : '') +
    (prof.bio ? '<p class="x-bio">' + esc(prof.bio) + '</p>' : '') +
    '<div class="x-meta">' +
    (place ? '<span>' + pin + esc(place) + '</span>' : '') +
    '<span>' + link + '<a href="https://t.me/QuestionBank_1bot/Quiz" target="_blank" rel="noopener">t.me/QuestionBank_1bot</a></span>' +
    (joined ? '<span>' + cal + esc(joined) + '</span>' : '') +
    '</div>' +
    followCountsHTML(prof);
}

function followCountsHTML(prof) {
  const followers = prof.followers || { count: 0, people: [] };
  const following = prof.following || { count: prof.followingCount || 0, people: [] };
  const pub = esc(prof.pubId || '');
  return '<div class="x-follow qb-follow-counts">' +
    '<button type="button" class="qb-follow-count" data-follow-list="following" data-follow-pub="' + pub + '">' +
      '<b>' + numW(following.count || prof.followingCount || 0) + '</b><span>بيتابع</span></button>' +
    '<button type="button" class="qb-follow-count" data-follow-list="followers" data-follow-pub="' + pub + '">' +
      '<b>' + numW(followers.count || 0) + '</b><span>متابِع</span></button></div>';
}
async function openFollowSheet(pub, kind) {
  const title = kind === 'following' ? 'بيتابع' : 'المتابِعون';
  openBottomSheet(title, '<p class="muted center">بنحمّل القائمة…</p>');
  try {
    await ensureSocialSession();
    const d = await api('/api/social/follow-list?pub=' + encodeURIComponent(pub || '') +
      '&kind=' + encodeURIComponent(kind));
    const people = d.people || [];
    const body = !d.canView
      ? '<div class="panel center"><b>القائمة دي خاصة</b><p class="muted">صاحب الحساب مخلي ' +
        (kind === 'following' ? 'اللي بيتابعهم' : 'متابعينه') + ' مش ظاهرين للكل.</p></div>'
      : !people.length
        ? '<div class="panel center"><b>لسه مفيش حد هنا</b><p class="muted">' +
          (kind === 'following' ? 'مش بيتابع حد لسه.' : 'محدش تابعه لسه.') + '</p></div>'
        : '<div class="qb-follow-sheet-list">' + people.map(person =>
            '<button type="button" class="qb-follow-person" data-follow-person="' + esc(person.pubId || '') + '">' +
            avatarHTML(person.photo, person.name, 'avatar-md') +
            '<span class="qb-follow-person-copy"><b>' + nameWithBadge(person) + '</b>' +
            '<small>' + esc('') +
            esc(person.title || presenceText(person)) + '</small></span>' +
            '<span class="qb-follow-chev" aria-hidden="true">‹</span></button>').join('') + '</div>' +
          (d.count > people.length ? '<p class="muted center">ظاهر أول ' + numW(people.length) +
            ' من ' + numW(d.count) + '</p>' : '');
    openBottomSheet(title + ' · ' + numW(d.count || 0), body, el => {
      el.querySelectorAll('[data-follow-person]').forEach(btn => btn.onclick = () => {
        closeBottomSheet(); go('pubprofile', btn.dataset.followPerson);
      });
    });
  } catch (e) {
    openBottomSheet(title, errBox(e));
  }
}
document.addEventListener('click', e => {
  const btn = e.target.closest && e.target.closest('[data-follow-list]');
  if (!btn) return;
  e.preventDefault();
  openFollowSheet(btn.dataset.followPub, btn.dataset.followList);
});

function xRepliesHTML(prof) {
  const replies = [];
  (prof.posts || []).forEach(post => (post.comments || []).forEach(c => {
    if (c.mine || (c.author && prof.pubId && c.author.pubId === prof.pubId))
      replies.push({ post, c });
  }));
  if (!replies.length)
    return '<div class="panel center"><p class="muted">لسه مفيش ردود ظاهرة هنا.</p></div>';
  return replies.map(({post, c}) =>
    '<article class="panel post-card x-reply"><div class="post-head">' +
    pubWrap(c.author.pubId, avatarHTML(c.author.photo, c.author.name, 'avatar-md') +
    '<span class="player-info"><b>' + nameWithBadge(c.author) + '</b></span>', 'pub-row') +
    '<span class="player-info">' +
    '<span class="muted">رد على: ' + esc(String(post.text || '').slice(0, 80)) + ' · ' + esc(notifTime(c.at)) + '</span></span></div>' +
    '<p class="post-text">' + esc(c.text) + '</p></article>').join('');
}
document.addEventListener('click', e => {
  const btn = e.target.closest && e.target.closest('[data-verification-detail]');
  if (!btn) return;
  let box = document.querySelector('.verification-detail-box');
  if (!box) {
    box = document.createElement('div');
    box.className = 'verification-detail-box';
    box.setAttribute('role', 'status');
    document.body.appendChild(box);
  }
  box.textContent = btn.dataset.verificationDetail + ' التوثيق من QuizGiant ومش بيتباع ولا بيتنقل.';
  box.classList.add('show');
  clearTimeout(box._hideTimer);
  box._hideTimer = setTimeout(() => box.classList.remove('show'), 5200);
});
function closeOwnerBadgeChooser() {
  const old = document.querySelector('.owner-badge-chooser-backdrop');
  if (old) old.remove();
}
function openOwnerBadgeChooser(currentType, target) {
  target = ['abqarino','announcements'].includes(target) ? target : 'owner';
  if (!window.__qbOwnerSelf) return;
  closeOwnerBadgeChooser();
  const cur = QG_OWNER_BADGE_TYPES.includes(qgBadgeType(currentType)) ? qgBadgeType(currentType) :
    target !== 'owner' ? 'x' :
    (QG_OWNER_BADGE_TYPES.includes(qgBadgeType(window.__qbOwnerBadgeType)) ? qgBadgeType(window.__qbOwnerBadgeType) : 'crown');
  const opts = [
    ['crown','التاج','علامة مؤسس QuizGiant'],
    ['facebook','Facebook','نفس شكل المعاينة'],
    ['x','X أزرق','نفس شكل المعاينة'],
    ['instagram','Instagram','نفس شكل المعاينة'],
    ['threads','Threads','نفس شكل المعاينة'],
    ['tiktok','TikTok','نفس شكل المعاينة'],
    ['youtube','YouTube','نفس شكل المعاينة'],
    ['telegram','Telegram','نفس شكل المعاينة'],
    ['snapchat','Snapchat','نفس شكل المعاينة'],
    ['whatsapp','WhatsApp','نفس شكل المعاينة'],
    ['linkedin','LinkedIn','نفس شكل المعاينة'],
    ['twitch','Twitch','نفس شكل المعاينة'],
    ['black','سودا','ختم أسود رسمي'],
    ['gold','صفرا','ختم ذهبي رسمي'],
    ['none','من غير علامة','الاسم الأبيض بس']
  ];
  const wrap = document.createElement('div');
  wrap.className = 'owner-badge-chooser-backdrop';
  wrap.innerHTML = '<section class="owner-badge-chooser" role="dialog" aria-modal="true" aria-label="اختيار علامة التوثيق">' +
    '<button type="button" class="owner-badge-chooser-close" data-owner-badge-close aria-label="اقفل">×</button>' +
     '<h3>' + (target === 'abqarino' ? 'علامة توثيق عبقرينو' : target === 'announcements' ? 'علامة توثيق إعلانات QuizGiant' : 'علامة التوثيق بتاعتك') + '</h3><p>' + (target === 'abqarino' ? 'اختار العلامة اللي تظهر جنب اسم عبقرينو في كل مكان، أو شيلها خالص. ده تحكمك انت بس.' : target === 'announcements' ? 'اختار العلامة اللي تظهر جنب إعلانات QuizGiant في كل مكان، أو شيلها خالص. ده تحكمك انت بس.' : 'اختار العلامة اللي تظهر جنب اسمك، وتقدر تغيّرها أي وقت بدوسة عليها.') + '</p>' +
    '<div class="owner-badge-chooser-options">' +
    opts.map(([type,name,sub]) => '<button type="button" data-owner-badge-pick="' + type + '" class="' + (cur === type ? 'on' : '') + '">' +
      (type === 'crown' ? ownerCrownHTML({verification:{badgeType:'crown',owner:true}},'',true)
        : type === 'none' ? '<span class="owner-badge-none-mark">—</span>' : verifiedBadgeHTML(type)) +
      '<b>' + name + '</b><small>' + sub + '</small></button>').join('') +
    '</div><p class="owner-badge-chooser-msg" role="status"></p></section>';
  document.body.appendChild(wrap);
  wrap.addEventListener('click', async e => {
    if (e.target === wrap || e.target.closest('[data-owner-badge-close]')) { closeOwnerBadgeChooser(); return; }
    const btn = e.target.closest('[data-owner-badge-pick]');
    if (!btn || btn.disabled) return;
    const type = btn.dataset.ownerBadgePick;
    if (type === cur) { closeOwnerBadgeChooser(); return; }
    wrap.querySelectorAll('button').forEach(b => { b.disabled = true; });
    const msg = wrap.querySelector('.owner-badge-chooser-msg');
    msg.textContent = 'بنحفظ اختيارك…';
    try {
      const d = await post(target === 'abqarino' ? '/api/owner/abqarino-badge' : target === 'announcements' ? '/api/owner/announcements-badge' : '/api/owner/badge', { type });
      if (target === 'owner') window.__qbOwnerBadgeType = d.ownerBadgeType || type;
      closeOwnerBadgeChooser();
      let box = document.querySelector('.verification-detail-box');
      if (!box) { box = document.createElement('div'); box.className = 'verification-detail-box'; document.body.appendChild(box); }
      const names = {crown:'التاج',facebook:'Facebook',x:'X أزرق',instagram:'Instagram',threads:'Threads',tiktok:'TikTok',youtube:'YouTube',telegram:'Telegram',snapchat:'Snapchat',whatsapp:'WhatsApp',linkedin:'LinkedIn',twitch:'Twitch',black:'السودا',gold:'الصفرا'};
      box.textContent = target === 'abqarino' ? (type === 'none' ? 'اتشالت علامة عبقرينو.' : 'بقت علامة عبقرينو ' + names[type] + '.') : target === 'announcements' ? (type === 'none' ? 'اتشالت علامة الإعلانات.' : 'بقت علامة الإعلانات ' + names[type] + '.') : (type === 'none' ? 'اتشالت العلامة، اسمك الأبيض بس.' : 'بقت علامتك ' + names[type] + '.');
      box.classList.add('show');
      clearTimeout(box._hideTimer);
      box._hideTimer = setTimeout(() => box.classList.remove('show'), 4200);
      if (typeof go === 'function') go(typeof current !== 'undefined' ? current : 'profile');
    } catch (err) {
      wrap.querySelectorAll('button').forEach(b => { b.disabled = false; });
      msg.textContent = err.message || 'معرفناش نحفظ الاختيار، حاول تاني.';
    }
  });
}
document.addEventListener('click', e => {
  const annB = e.target.closest && e.target.closest('[data-announcements-badge-open]');
  if (annB && window.__qbOwnerSelf) {
    e.preventDefault(); e.stopPropagation();
    openOwnerBadgeChooser(annB.dataset.announcementsBadgeOpen, 'announcements'); return;
  }
  const abq = e.target.closest && e.target.closest('[data-abqarino-badge-open]');
  if (abq && window.__qbOwnerSelf) {
    e.preventDefault(); e.stopPropagation();
    openOwnerBadgeChooser(abq.dataset.abqarinoBadgeOpen, 'abqarino'); return;
  }
  const crown = e.target.closest && e.target.closest('[data-owner-crown],[data-owner-badge-open]');
  if (!crown || !window.__qbOwnerSelf) return;
  e.preventDefault(); e.stopPropagation();
  openOwnerBadgeChooser(crown.dataset.ownerBadgeCurrent || crown.dataset.ownerBadgeOpen);
}, true);
document.addEventListener('keydown', e => {
  const crown = e.target.closest && e.target.closest('[data-owner-crown],[data-owner-badge-open]');
  if (!crown || !window.__qbOwnerSelf || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault(); openOwnerBadgeChooser(crown.dataset.ownerBadgeCurrent || crown.dataset.ownerBadgeOpen);
});
const PLACEHOLDER_NAMES = new Set(['anonymous participant','anonymous user','anonymous','participant','unknown user','unknown','telegram user','user','مشارك مجهول','مستخدم مجهول','مجهول','طالب']);
const realDisplayName = (value) => {
  const name = String(value || '')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u2726-\u2728\u2605\u2606]/gu, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 60).trim();
  return (!/[\p{L}\p{N}]/u.test(name) || PLACEHOLDER_NAMES.has(name.toLowerCase())) ? '' : name;
};
const displayNameOrStudent = (value) => realDisplayName(value) || 'طالب';
window.__qbOwnerSelf = false;
window.__qbOwnerBadgeType = 'crown';
function ownerCrownHTML(person, extraClass, plain) {
  const badgeType = (person && person.verification && person.verification.badgeType) ||
    (person && person.verification && person.verification.type) || 'none';
  const inner = '<svg viewBox="0 0 32 28" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="qbCrownGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7ad"/><stop offset=".32" stop-color="#ffd21f"/><stop offset=".72" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient>' +
    '<linearGradient id="qbCrownSide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbbf24"/><stop offset="1" stop-color="#92400e"/></linearGradient></defs>' +
    '<ellipse class="owner-crown-glow" cx="16" cy="15" rx="13" ry="10"/>' +
    '<path class="owner-crown-depth" d="M5.2 22.2 3.4 9.7l6.2 4L16 5.2l6.4 8.5 6.2-4-1.8 12.5H5.2Z"/>' +
    '<path class="owner-crown-face" d="M5.8 20.7 4.6 9.2l5.5 3.7L16 5.8l5.9 7.1 5.5-3.7-1.2 11.5H5.8Z"/>' +
    '<path class="owner-crown-shine" d="M7.1 18.9 6.3 11.2l3.8 2.5 3.1-4.2c-1.6 2.8-2.5 6-2.7 9.4H7.1Z"/>' +
    '<circle class="owner-crown-gem gem-red" cx="16" cy="16.7" r="2"/><circle class="owner-crown-gem gem-blue" cx="9.4" cy="17.4" r="1.45"/><circle class="owner-crown-gem gem-violet" cx="22.6" cy="17.4" r="1.45"/>' +
    '<path class="owner-crown-band" d="M5.2 21.7h21.6v3H5.2z"/><path class="owner-crown-band-light" d="M6 22.3h20"/>' +
    '<circle class="owner-crown-tip" cx="4.6" cy="8.4" r="1.7"/><circle class="owner-crown-tip" cx="16" cy="4.9" r="1.9"/><circle class="owner-crown-tip" cx="27.4" cy="8.4" r="1.7"/>' +
    '</svg>';
  const cls = 'owner-crown-mini' + (extraClass ? ' ' + extraClass : '');
  if (window.__qbOwnerSelf && !plain)
    return '<span class="' + cls + ' owner-crown-button" data-owner-crown data-owner-badge-current="' +
      esc(badgeType) + '" role="button" tabindex="0" aria-label="غيّر علامة التوثيق" title="دوس على العلامة عشان تغيّرها">' + inner + '</span>';
  return '<span class="' + cls + '" role="img" aria-label="مؤسس QuizGiant" title="مؤسس QuizGiant">' + inner + '</span>';
}
const nameBadgeHTML = (name, person, extraClass, suffix) => {
  const rawText = esc(displayNameOrStudent(name));
  const fx = person && person.verification && person.verification.owner && person.nameEffect;
  const fxType = fx && ['gold','lightning','color'].includes(fx.type) ? fx.type : '';
  const fxColor = fx && /^#[0-9a-fA-F]{6}$/.test(String(fx.color || '')) ? fx.color : '#f5c542';
  const text = fxType ? '<span class="qb-name-fx qb-name-fx-' + fxType + '" style="--name-fx:' + fxColor + '">' + rawText + '</span>' : rawText;
  const owner = !!(person && person.verification && person.verification.owner);
  let badge = verifiedBadgeHTML(person, extraClass);
  if (owner) {
    const bt = QG_OWNER_BADGE_TYPES.includes(qgBadgeType(person.verification.badgeType))
      ? qgBadgeType(person.verification.badgeType) : 'crown';
    if (bt === 'crown') badge = ownerCrownHTML(person);
    else if (bt === 'none') badge = '';
    else if (window.__qbOwnerSelf)
      badge = '<span class="owner-badge-button" data-owner-crown data-owner-badge-current="' + bt +
        '" role="button" tabindex="0" aria-label="غيّر علامة التوثيق" title="دوس على العلامة عشان تغيّرها">' + badge + '</span>';
  }
  const isAbq = !!(person && (person.isAbqarino || person.pubId === 'abqarino'));
  const isAnn = !!(person && person.isAnnouncements);
  if ((isAbq || isAnn) && person.verification && qgBadgeType(person.verification.badgeType) === 'crown')
    badge = ownerCrownHTML({verification:{badgeType:'crown',owner:true}},'',true);
  if (isAnn && window.__qbOwnerSelf && badge) {
    const bt = (person.verification && (person.verification.badgeType || person.verification.type)) || 'x';
    badge = '<span class="owner-badge-button" data-announcements-badge-open="' + esc(bt) +
      '" role="button" tabindex="0" aria-label="غيّر علامة الإعلانات" title="دوس عشان تغيّر علامة الإعلانات">' + badge + '</span>';
  }
  if (isAbq && window.__qbOwnerSelf && badge) {
    const bt = (person.verification && (person.verification.badgeType || person.verification.type)) || 'x';
    badge = '<span class="owner-badge-button" data-abqarino-badge-open="' + esc(bt) +
      '" role="button" tabindex="0" aria-label="غيّر علامة عبقرينو" title="دوس عشان تغيّر علامة عبقرينو">' + badge + '</span>';
  }
  if (!badge) return text + (suffix || '');
  const rawName = displayNameOrStudent(name);
  const firstStrong = (rawName.match(/[A-Za-z\u0600-\u06FF]/) || [''])[0];
  const ltr = /[A-Za-z]/.test(firstStrong) && !/[\u0600-\u06FF]/.test(rawName);
  return '<span class="verified-name' + (owner ? ' verified-name-owner' : '') +
    (ltr ? ' verified-name-ltr' : '') + '">' +
    '<span class="verified-name-text">' + text + '</span>' + badge + '</span>' + (suffix || '');
};
const nameWithBadge = (person, suffix) =>
  nameBadgeHTML(person && person.name, person, '', suffix);
const REACTION_EMOJI={like:'👍',love:'❤️',fire:'🔥',clap:'👏'};

/* QuizGiant-only living profile signature: generated from real activity.
   Owner receives a permanent founder edition that no grant can imitate. */

function storyRailHTML(prof, own) {
  const stories = Array.isArray(prof && prof.stories) ? prof.stories : [];
  if (!stories.length) return '';
  return '<section class="story-rail" aria-label="الاستوريهات">' +
    stories.map((st,i) => '<button type="button" class="story-thumb' + (st.seen ? ' seen' : '') +
      '" data-story-open="' + i + '">' + avatarHTML(prof.photo, prof.name, 'avatar-md') +
      '<b>' + esc(displayNameOrStudent(prof.name)) + '</b>' + (st.text ? '<small>' + esc(st.text) + '</small>' : '') + '</button>').join('') +
    '</section>';
}
function wireStories(prof, own, redraw) {
  main.querySelectorAll('[data-story-open]').forEach(btn => btn.onclick = () => {
    let i = Number(btn.dataset.storyOpen || 0);
    const box = document.createElement('div'); box.className = 'story-viewer ig-story';
    document.body.appendChild(box);
    let timer = null;
    const close = () => { clearTimeout(timer); const wasOpen = box.isConnected; box.remove(); if (wasOpen && redraw) redraw(); };
    const ago = (at) => { const m = Math.max(0, Math.round((Date.now() - at) / 60000));
      return m < 1 ? 'دلوقتي' : m < 60 ? 'من ' + m + ' د' : m < 1440 ? 'من ' + Math.round(m/60) + ' س' : 'من ' + Math.round(m/1440) + ' يوم'; };
    const QUICK = ['❤️','👍','😂','🤣','😮','😢','😭','😡','😍','🥰','😘','😗','😚','🤩','😎','🥳','🤔','😊','😁','😄','😃','😀','🙂','😉','😌','😋','😜','😝','🤪','😏','🙄','😴','🤤','😷','🤒','🥵','🥶','😱','😳','🥺','😤','🤗','🫡','👏','🙏','💪','🔥','⭐','💯','🎉','🎊','👌','✌️','🤞','🫶'];
    const MORE = [];
    const draw = () => {
      clearTimeout(timer);
      const st = (prof.stories || [])[i]; if (!st) { close(); return; }
      st.seen = true;
      post('/api/social/stories/' + encodeURIComponent(st.id) + '/view', {})
        .then(d => { if (d.story) Object.assign(st, d.story); }).catch(() => {});
      const authorPub = (st.author && st.author.pubId) || prof.pubId || '';
      box.innerHTML = '<div class="ig-story-card' + (st.image ? ' has-img' : '') + (st.mine ? ' mine' : '') + '">' +
        (st.image ? '<img class="ig-story-blur" alt="" aria-hidden="true" src="' + esc(st.image) + '">' +
          '<img class="ig-story-img" alt="" src="' + esc(st.image) + '">' : '<div class="ig-story-bg"></div>') +
        '<div class="ig-story-shade"></div>' +
        '<div class="ig-story-progress">' + prof.stories.map((x,j) =>
          '<span class="ig-seg"><i class="' + (j < i ? 'done' : j === i ? 'run' : '') + '"></i></span>').join('') + '</div>' +
        '<div class="ig-story-head">' + pubWrap(authorPub, avatarHTML(prof.photo, prof.name, 'avatar-sm') +
          '<b>' + nameWithBadge(prof) + '</b>', 'ig-story-author') + '<span class="ig-story-time">' + ago(st.at) + '</span>' +
          '<button type="button" class="ig-story-menu" data-story-menu aria-label="خيارات">•••</button>' +
          '<button type="button" class="ig-story-x" data-story-close aria-label="إغلاق">×</button></div>' +
        (st.text ? '<p class="ig-story-text" data-keep-emoji>' + esc(st.text) + '</p>' : '') +
        '<button type="button" class="ig-tap ig-tap-prev" data-story-prev aria-label="اللي قبلها"></button>' +
        '<button type="button" class="ig-tap ig-tap-next" data-story-next aria-label="اللي بعدها"></button>' +
        '<div class="ig-story-bottom">' +
        (st.mine
          ? '<button type="button" class="ig-story-audience" data-story-audience>' +
            '<span class="ig-aud-avatars">' + (st.audience || []).slice(0,3).map(a => avatarHTML(a.photo, a.name, 'avatar-sm')).join('') + '</span>' +
            '<b>شافها ' + fmt(st.views || 0) + '</b><span>· لاف ' + fmt(st.likes || 0) + ' · رياكت ' + fmt(st.reactionsCount || 0) + '</span>' +
            '<span class="ig-aud-up">⌃</span></button>'
          : '<div class="ig-story-reply"><input type="text" data-story-reply maxlength="300" placeholder="رد على ' + esc(displayNameOrStudent(prof.name)) + '…">' +
            '<button type="button" data-story-send hidden>إرسال</button></div>' +
            '<button type="button" class="ig-story-heart' + (st.liked ? ' liked' : '') + '" data-story-like aria-label="لاف">' +
            '<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button>') +
        '</div>' +
        (!st.mine ? '<div class="ig-story-reacts ia-story-reacts" data-keep-emoji hidden>' +
          QUICK.map(e => '<button type="button" data-story-react="' + e + '" class="' + (st.myReaction === e ? 'on' : '') + '">' + e + '</button>').join('') +
          '</div>' +
          '<div class="ig-story-more" data-keep-emoji hidden>' +
          MORE.map(e => '<button type="button" data-story-react="' + e + '" class="' + (st.myReaction === e ? 'on' : '') + '">' + e + '</button>').join('') + '</div>' : '') +
        '<div class="ig-story-sheet" data-story-sheet hidden></div>' +
        '<div class="ig-story-toast" data-story-toast hidden></div>' +
        '</div>';
      const toast = (msg) => { const el = box.querySelector('[data-story-toast]');
        el.textContent = msg; el.hidden = false; setTimeout(() => { el.hidden = true; }, 2200); };
      const next = () => { i++; if (i >= prof.stories.length) close(); else draw(); };
      timer = setTimeout(next, 6000);
      box.querySelector('[data-story-close]').onclick = close;
      box.querySelector('[data-story-prev]').onclick = () => { if (i > 0) { i--; draw(); } };
      box.querySelector('[data-story-next]').onclick = next;
      const card = box.querySelector('.ig-story-card');
      let iaStoryTimer = 0;
      card.addEventListener('pointerdown', e => { if (e.target.closest('button,input,.ig-story-sheet')) return;
        clearTimeout(timer); card.classList.add('paused');
        iaStoryTimer = setTimeout(() => { const r = box.querySelector('.ig-story-reacts'); if (r && !st.mine) r.hidden = false; }, 450); });
      card.addEventListener('pointerup', () => { clearTimeout(iaStoryTimer); card.classList.remove('paused');
        clearTimeout(timer); timer = setTimeout(next, 6000); });
      const menu = box.querySelector('[data-story-menu]');
      menu.onclick = () => {
        const sheet = box.querySelector('[data-story-sheet]'); clearTimeout(timer);
        sheet.hidden = false;
        sheet.innerHTML = '<div class="ig-sheet-grab"></div>' +
          (st.mine ? '<button type="button" class="danger" data-story-delete>حذف الاستوري</button>'
                   : '<button type="button" class="danger" data-story-report>إبلاغ</button>') +
          '<button type="button" data-sheet-close>إلغاء</button>';
        sheet.querySelector('[data-sheet-close]').onclick = () => { sheet.hidden = true; timer = setTimeout(next, 6000); };
        const del = sheet.querySelector('[data-story-delete]');
        if (del) del.onclick = async () => { await post('/api/social/stories/' + encodeURIComponent(st.id) + '/delete', {});
          prof.stories.splice(i,1); if (prof.stories.length) draw(); else close(); };
        const rep = sheet.querySelector('[data-story-report]');
        if (rep) rep.onclick = async () => { await post('/api/social/stories/' + encodeURIComponent(st.id) + '/report', { reason: '' });
          sheet.hidden = true; toast('وصل البلاغ'); };
      };
      const like = box.querySelector('[data-story-like]');
      if (like) like.onclick = async () => {
        try { const d = await post('/api/social/stories/' + encodeURIComponent(st.id) + '/like', {});
          st.liked = !!d.liked; st.likes = Number(d.likes || 0); draw();
          if (st.liked) toast('عملت لاف');
        } catch { toast('معرفناش نعمل لاف دلوقتي'); }
      };
      box.querySelectorAll('[data-story-react]').forEach(b => b.onclick = async () => {
        const emoji = b.dataset.storyReact;
        try { const d = await post('/api/social/stories/' + encodeURIComponent(st.id) + '/react', { emoji });
          if (d.story) Object.assign(st, d.story); draw();
          toast(d.myReaction ? 'بعت رياكت ' + d.myReaction : 'شلت الرياكت');
        } catch { toast('معرفناش نبعت الرياكت'); }
      });
      const moreBtn = box.querySelector('[data-story-react-more]');
      if (moreBtn) moreBtn.onclick = () => { const m = box.querySelector('.ig-story-more'); m.hidden = !m.hidden; };
      const reply = box.querySelector('[data-story-reply]');
      const sendBtn = box.querySelector('[data-story-send]');
      if (reply && sendBtn) {
        reply.addEventListener('input', () => { sendBtn.hidden = !reply.value.trim(); clearTimeout(timer); });
        reply.addEventListener('focus', () => clearTimeout(timer));
        const send = async () => { const text = reply.value.trim(); if (!text || !authorPub) return;
          sendBtn.disabled = true;
          try { await post('/api/chat/' + encodeURIComponent(authorPub) + '/send',
              { text: 'رد على الاستوري: ' + text });
            reply.value = ''; sendBtn.hidden = true; toast('اتبعت الرد');
          } catch (e) { toast((e && e.message) || 'الرد متبعتش — يمكن قافل الرسايل'); }
          sendBtn.disabled = false; };
        sendBtn.onclick = send;
        reply.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
      }
      const aud = box.querySelector('[data-story-audience]');
      if (aud) aud.onclick = () => {
        clearTimeout(timer);
        const sheet = box.querySelector('[data-story-sheet]'); sheet.hidden = false;
        const row = (a) => '<div class="ig-aud-row">' + pubWrap(a.pubId, avatarHTML(a.photo, a.name, 'avatar-md') +
          '<span><b>' + nameWithBadge(a) + '</b><small>' + ago(a.at) + '</small></span>', 'pub-row') +
          '<span class="ig-aud-marks" data-keep-emoji>' + (a.liked ? '<i class="ig-aud-love">❤️</i>' : '') +
          (a.reaction || a.emoji ? '<i>' + esc(a.reaction || a.emoji) + '</i>' : '') + '</span></div>';
        const list = (arr, empty) => arr && arr.length ? arr.map(row).join('') : '<p class="ig-aud-empty">' + empty + '</p>';
        sheet.innerHTML = '<div class="ig-sheet-grab"></div>' +
          '<div class="ig-aud-head"><span class="ig-aud-eye"><svg viewBox="0 0 24 24"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span>' +
          '<b>' + fmt(st.views || 0) + '</b><span>مشاهدة · لاف ' + fmt(st.likes || 0) + ' · رياكت ' + fmt(st.reactionsCount || 0) + '</span>' +
          '<button type="button" data-sheet-close aria-label="إغلاق">×</button></div>' +
          '<div class="ig-aud-tabs"><button type="button" class="on" data-aud-tab="all">الكل</button>' +
          '<button type="button" data-aud-tab="likes">لاف</button>' +
          '<button type="button" data-aud-tab="reacts">رياكت</button></div>' +
          '<div class="ig-aud-list" data-aud-list>' + list(st.audience, 'لسه محدش شافها') + '</div>';
        sheet.querySelector('[data-sheet-close]').onclick = () => { sheet.hidden = true; timer = setTimeout(next, 6000); };
        sheet.querySelectorAll('[data-aud-tab]').forEach(tb => tb.onclick = () => {
          sheet.querySelectorAll('[data-aud-tab]').forEach(x => x.classList.toggle('on', x === tb));
          const k = tb.dataset.audTab;
          sheet.querySelector('[data-aud-list]').innerHTML =
            k === 'likes' ? list(st.likers, 'لسه مفيش لاف') :
            k === 'reacts' ? list(st.reactors, 'لسه مفيش رياكت') :
            list(st.audience, 'لسه محدش شافها');
        });
      };
    };
    draw();
  });
}
async function shrinkImageDataUrl(file, maxSide, maxLen) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * scale));
    c.height = Math.max(1, Math.round(img.naturalHeight * scale));
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    let q = 0.82, out = c.toDataURL('image/jpeg', q);
    while (out.length > maxLen && q > 0.45) { q -= 0.09; out = c.toDataURL('image/jpeg', q); }
    return out;
  } finally { URL.revokeObjectURL(url); }
}
function openStoryComposer(onDone) {
  let image = '';
  openBottomSheet('استوري جديدة',
    '<div class="story-composer"><textarea class="in" id="storyText" maxlength="180" rows="3" placeholder="اكتب كلام للاستوري…"></textarea>' +
    '<div id="storyPreview"></div>' +
    '<label class="btn ghost small story-pick">اختار صورة<input type="file" id="storyFile" accept="image/*" class="visually-hidden"></label> ' +
    '<button type="button" class="btn cyan small" id="storyPublish">انشر الاستوري</button>' +
    '<p class="muted">الاستوري بتفضل ٢٤ ساعة، وصحابك يقدروا يشوفوها ويعملوا لايك.</p><div id="storyErr"></div></div>',
    el => {
      const file = el.querySelector('#storyFile');
      file.onchange = async () => {
        const f = file.files && file.files[0]; file.value = '';
        if (!f) return;
        try {
          image = await shrinkImageDataUrl(f, 900, 240000);
          el.querySelector('#storyPreview').innerHTML = '<img class="story-preview-img" alt="" src="' + image + '">';
        } catch { el.querySelector('#storyErr').innerHTML = errBox(new Error('الصورة دي مش نافعة، اختار صورة تانية.')); }
      };
      el.querySelector('#storyPublish').onclick = async ev => {
        const text = el.querySelector('#storyText').value.trim();
        if (!text && !image) {
          el.querySelector('#storyErr').innerHTML = errBox(new Error('اكتب كلام أو اختار صورة الأول.')); return;
        }
        ev.currentTarget.disabled = true;
        try {
          await post('/api/social/stories', { text, image });
          closeBottomSheet();
          if (onDone) onDone();
        } catch (e) {
          ev.currentTarget.disabled = false;
          el.querySelector('#storyErr').innerHTML = errBox(e);
        }
      };
    });
}
function openStoryGroup(group, onDone) {
  if (!group || !group.author || !(group.stories || []).length) return;
  const prof = { pubId: group.author.pubId || '', name: group.author.name, photo: group.author.photo,
    verification: group.author.verification, stories: group.stories };
  const holder = document.createElement('div');
  holder.innerHTML = storyRailHTML(prof, !!group.mine);
  const btn = holder.querySelector('[data-story-open]');
  if (!btn) return;
  const realMain = main;
  /* wireStories binds inside `main`; temporarily mount the rail there hidden */
  holder.style.display = 'none';
  realMain.appendChild(holder);
  wireStories(prof, !!group.mine, () => { holder.remove(); if (onDone) onDone(); });
  holder.querySelector('[data-story-open]').click();
}
function profileSignatureHTML(prof, stats) {
  stats = stats || {};
  const owner = !!(prof && prof.verification && prof.verification.owner);
  const level = Math.max(1, Number(stats.level || 1));
  const accuracy = Math.max(0, Math.min(100, Math.round(Number(stats.accuracy || 0))));
  const streak = Math.max(0, Math.round(Number(stats.streak || 0)));
  const wins = Math.max(0, Math.round(Number(stats.wins || 0)));
  const points = Math.max(0, Math.round(Number(stats.points || 0)));
  const trait = owner ? 'مؤسس QuizGiant'
    : accuracy >= 85 ? 'عقل قنّاص — دقة عالية'
    : streak >= 7 ? 'وحش الاستمرارية'
    : wins >= 10 ? 'مقاتل تحديات'
    : level >= 5 ? 'نجم صاعد بسرعة'
    : 'بطل بيبني مجده';
  const aura = owner ? 'owner' : accuracy >= 85 ? 'cyan' : streak >= 7 ? 'violet' : wins >= 10 ? 'pink' : 'gold';
  const initials = displayNameOrStudent(prof && prof.name).trim().split(/\s+/).slice(0,2)
    .map(x => [...x][0] || '').join('').toUpperCase() || 'Q';
  return '<button type="button" class="qb-signature qb-signature-' + aura + (owner ? ' is-owner' : '') +
    '" data-qb-signature aria-expanded="false" title="دوس عشان تشوف سر البصمة">' +
    '<span class="qb-signature-orbit" aria-hidden="true"><i></i><i></i><i></i>' +
      '<span class="qb-signature-core">' + (owner ? (prof.verification.badgeType === 'crown' ? ownerCrownHTML(prof,'',true) : verifiedBadgeHTML(prof,'verified-lg') || esc(initials)) : esc(initials)) + '</span></span>' +
    '<span class="qb-signature-copy"><small>' + (owner ? 'QuizGiant' : 'بصمة QuizGiant الحية') + '</small>' +
      '<b>' + esc(trait) + '</b><span class="qb-signature-secret">' +
      (owner ? 'حساب مؤسس QuizGiant موثق من QuizGiant.'
             : 'بصمتك بتتولد من نشاطك الحقيقي وبتتغير كل ما مستواك يعلى.') + '</span></span>' +
    '<span class="qb-signature-metrics">' +
      '<span><b>' + fmt(accuracy) + '٪</b><small>دقة</small></span>' +
      '<span><b>' + fmt(owner ? wins : (streak || wins)) + '</b><small>' + (owner ? 'فوز' : (streak ? 'يوم سلسلة' : 'فوز')) + '</small></span>' +
      '<span><b>' + fmt(points) + '</b><small>نقطة</small></span></span></button>';
}
document.addEventListener('click', e => {
  const card = e.target.closest && e.target.closest('[data-qb-signature]');
  if (!card) return;
  const open = card.classList.toggle('is-open');
  card.setAttribute('aria-expanded', open ? 'true' : 'false');
});

const isOwnerProfile = (prof) => !!(prof && prof.verification && prof.verification.owner);
function ownerFounderHTML(prof, stats, own) {
  if (!isOwnerProfile(prof)) return '';
  stats = stats || {};
  return '<section class="qb-founder qb-founder-simple" aria-label="مؤسس QuizGiant">' +
    '<div class="qb-founder-aurora" aria-hidden="true"><i></i><i></i><i></i></div>' +
    '<div class="qb-founder-top"><div class="qb-founder-seal">' +
      (prof.verification.badgeType === 'crown' ? ownerCrownHTML(prof, 'owner-crown-founder')
        : verifiedBadgeHTML(prof,'verified-xl')) + '</div>' +
      '<div class="qb-founder-copy"><small>QuizGiant</small>' +
      '<h2>مؤسس QuizGiant</h2>' +
      '<p>الحساب الرسمي لمؤسس QuizGiant · <span dir="ltr">@S_v_i_f</span></p></div></div>' +
    '<div class="qb-founder-live">' +
      '<div><b data-founder-bank>…</b><small>سؤال في البنك</small></div>' +
      '<div><b data-founder-books>…</b><small>كتاب وملخص</small></div>' +
      '<div><b>' + fmt(stats.wins || 0) + '</b><small>فوز تحديات</small></div>' +
      '<div><b>' + fmt(stats.points || 0) + '</b><small>نقطة</small></div></div>' +
    '<div class="qb-founder-actions">' +
      '<button type="button" data-go="teacher">عبقرينو</button>' +
      '<button type="button" data-go="duel">التحديات</button>' +
      '<button type="button" data-go="leaderboard">لوحة الشرف</button>' +
      (own ? '<button type="button" data-founder-panel>لوحة المطور</button>'
           : '<button type="button" data-go="quiz">ابدأ اختبار</button>') +
    '</div></section>';
}
document.addEventListener('click', e => {
  if (e.target.closest && e.target.closest('[data-founder-panel]')) {
    const logo = document.querySelector('.brand, .logo, [data-dev-entry]');
    if (logo) logo.scrollIntoView({behavior:'smooth', block:'center'});
  }
});
function wireOwnerFounder() {
  const bank = document.querySelector('[data-founder-bank]');
  if (!bank || bank.dataset.loaded) return; bank.dataset.loaded = '1';
  fetch('/api/health', {cache:'no-store'}).then(r => r.json()).then(h => {
    bank.textContent = fmt(h.bank || h.questions || 79731);
    const books = document.querySelector('[data-founder-books]');
    if (books) books.textContent = fmt((h.books || 0) + (h.summaries || 0));
  }).catch(() => { bank.textContent = fmt(79731); });
}

const store = {
  get(k, d) { try { const v = localStorage.getItem('qbank_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('qbank_' + k, JSON.stringify(v)); } catch {} },
};
/* Cache-bust (Seif 2026-12-15, APK WebView kept the old design): every
   asset URL carries ASSET_V, and if the server reports a newer build than
   this bundle, reload once with a bust param so no student stays on a
   stale cached design. */
const ASSET_V = '20261218id-light-natural-name';
const EXPECTED_VERSION = 'quizgiant-20261218id-light-natural-name';
/* smart-teacher identity, set by the owner in the developer panel;
   cached so the home tile + teacher screen show it instantly */
let teacherProfileCache = store.get('teacherProfile', null);
function teacherProfile() {
  const p = (window.__panelConfig && window.__panelConfig.aiTeacher) || teacherProfileCache || {};
  return { name: String(p.name || 'عبقرينو').slice(0, 60),
    avatarUrl: /^\/(api\/ai-teacher\/avatar|icons3d\/teacher\.webp)(\?v=[\w-]+)?$/.test(String(p.avatarUrl || ''))
      ? p.avatarUrl : '/icons3d/teacher.webp?v=' + ASSET_V,
    hasCustomAvatar: !!p.hasCustomAvatar, updatedAt: +p.updatedAt || 0,
    pubId: 'abqarino', isAbqarino: true,
    verification: (p.verification && typeof p.verification === 'object') ? p.verification
      : p.verification === null ? null
      : { type:'x', badgeType:'x', label:'حساب موثق', official:true, abqarino:true } };
}
const announcementsAvatarHTML = (cls) => '<span class="avatar ' + (cls || 'avatar-md') + ' announcements-avatar"><img alt="إعلانات QuizGiant" src="/announcements.png?v=' + ASSET_V + '"></span>';
function setTeacherProfile(p) {
  if (!p || typeof p !== 'object') return;
  teacherProfileCache = { name: String(p.name || 'عبقرينو').slice(0, 60),
    avatarUrl: String(p.avatarUrl || ''), hasCustomAvatar: !!p.hasCustomAvatar,
    updatedAt: +p.updatedAt || 0,
    verification: (p.verification && typeof p.verification === 'object') ? p.verification : null };
  store.set('teacherProfile', teacherProfileCache);
}
(function selfUpdate() {
  try {
    window.__healthPromise = fetch('/api/health', { cache: 'no-store' }).then(r => r.json());
    window.__healthPromise.then(h => {
      if (!h || !h.version || h.version === EXPECTED_VERSION) return;
      const key = 'qbank_reloaded_for_' + h.version;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
      const u = new URL(location.href);
      u.searchParams.set('v', h.version);
      location.replace(u.toString());
    }).catch(() => {});
  } catch {}
})();

/* Telegram Mini App */
const tg = window.Telegram && window.Telegram.WebApp;
let me = { id: '', name: realDisplayName(store.get('name', '')) };
try {
  if (tg) { tg.ready(); tg.expand(); }
  const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
  if (u) me = { id: String(u.id || ''), username: u.username || '', photo: u.photo_url || '',
    name: realDisplayName([u.first_name, u.last_name].filter(Boolean).join(' ')) };
} catch {}
if (!me.id) { const savedLogin = store.get('appLogin', null);
  if (savedLogin && savedLogin.id) me = { id: String(savedLogin.id), username: savedLogin.username || '',
    photo: savedLogin.photo || '', name: displayNameOrStudent(savedLogin.name), appLogin: true }; }
if (!me.name) me.name = 'طالب';
/* APK file only: remove any old PWA service worker/cache from earlier versions. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.getRegistrations()
      .then((regs) => Promise.all(regs.map((r) => r.unregister()))).catch(() => {});
    if (window.caches) caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('qbank-shell-')).map((k) => caches.delete(k))))
      .catch(() => {});
  });
}
const isStandaloneApp = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const inTelegram = () => !!(tg && tg.initData);
/* stable per-device id: app-login sessions are bound to it server-side */
const deviceId = (() => { let d = store.get('deviceId', '');
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(d)) {
    d = (window.crypto && crypto.randomUUID) ? crypto.randomUUID().replace(/-/g, '')
      : Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    store.set('deviceId', d); }
  return d; })();
/* Outside Telegram the bot-code login is the FIRST screen (Seif
   2026-12-14: «اول ما يفتح ف وشه لازم عشان ميتوهش»). Telegram entry
   and an already logged-in app account skip it. */
const needsAppLogin = () => !inTelegram() && !me.appLogin;
const helloEl = $('#hello'); if (helloEl) helloEl.textContent = 'أهلاً بيك يا ' + me.name;
/* light/dark like QuizGiant QuizGiant (default dark, saved choice) */
(function theme() {
  const apply = (t) => { document.documentElement.dataset.theme = t; store.set('theme', t); };
  apply(store.get('theme', 'dark') === 'light' ? 'light' : 'dark');
  const btn = $('#themeBtn');
  if (btn) btn.addEventListener('click', () =>
    apply(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
})();
/* Student themes: every student picks freely, saved on account device.
   Verification is NOT part of themes (owner/subscription controlled). */
window.QB_SKINS = [
  ['x','X غامق','linear-gradient(135deg,#1d9bf0,#000)'],
  ['gold','بريميوم ذهبي','linear-gradient(135deg,#f3d27a,#9c7a1e)'],
  ['neon','نيون أورورا','linear-gradient(135deg,#22d3ee,#d946ef)'],
  ['violet','بنفسجي ملكي','linear-gradient(135deg,#c084fc,#ec4899)'],
  ['emerald','زمردي','linear-gradient(135deg,#34d399,#0ea5a4)'],
  ['rose','وردي ناري','linear-gradient(135deg,#fb7185,#f59e0b)']];
window.applySkin = (s) => {
  if (!window.QB_SKINS.some(k => k[0] === s)) s = 'x';
  document.documentElement.dataset.skin = s; store.set('skin', s);
  document.querySelectorAll('[data-skin-opt]').forEach(b =>
    b.classList.toggle('on', b.dataset.skinOpt === s));
};
window.applySkin(store.get('skin', 'x'));

/* ---- appearance prefs: themes (light/dark/custom), auto-by-time, bubble, font ---- */
window.QB_LIGHT_THEMES=[['light','فاتح','#1d9bf0','#ffffff'],['sakura','ساكورا','#ec4899','#fff1f7'],['sky','سماوي','#0284c7','#e0f2fe'],['sand','رملي','#b45309','#fef3c7'],['lavender','لافندر','#7c3aed','#ede9fe'],['snow','ثلجي','#0891b2','#ecfeff'],['peach','خوخي','#ea580c','#fff7ed'],['paper','ورقي','#57534e','#fafaf9']];
window.QB_DARK_THEMES=[['x','المنصة','#1d9bf0','#000000'],['classic','كلاسيك','#1d9bf0','#0f1419'],['ocean','محيط','#38bdf8','#082f49'],['midnight','منتصف الليل','#818cf8','#0b1026'],['violet','عنبي','#c084fc','#2e1065'],['forest','غابة','#4ade80','#052e16'],['rose','وردي','#fb7185','#3b0a1e'],['sunset','غروب','#fb923c','#431407'],['gold','ذهبي','#eab308','#292005'],['teal','نعناعي','#2dd4bf','#042f2e'],['crimson','قرمزي','#f87171','#450a0a'],['indigo','نيلي','#a5b4fc','#1e1b4b'],['emerald','زمردي','#34d399','#022c22'],['neon','نيون أورورا','#22d3ee','#040714']];
window.qbPrefs=()=>Object.assign({autoTime:false,bubble:'#1d9bf0',msgSize:'large',font:'default',personalOrder:true,newsInFeed:false,typing:true},store.get('appearancePrefs',{}));
window.qbSavePrefs=p=>{store.set('appearancePrefs',p);window.qbApplyPrefs();};
window.qbApplyPrefs=()=>{const p=window.qbPrefs(),r=document.documentElement;
 r.style.setProperty('--bubble',p.bubble||'#1d9bf0');
 r.style.setProperty('--msg-size',({small:'14px',normal:'15.5px',large:'17px',xlarge:'19px'})[p.msgSize]||'17px');
 r.dataset.qbFont=p.font||'default';
 if(p.autoTime){const hr=new Date().getHours();const want=(hr>=6&&hr<19)?'light':'dark';
  if(r.dataset.theme!==want){r.dataset.theme=want;store.set('theme',want);}}};
window.qbCustomThemes=()=>store.get('customThemes',[]);
window.qbApplyCustom=t=>{const r=document.documentElement;r.dataset.skin='custom';store.set('skin','custom:'+t.id);
 const dark=t.mode!=='light';
 const vars=dark?{'--bg':t.bg,'--surface':t.bg,'--surface2':t.surface,'--text':'#ffffff','--dim':'#b6c2cc','--border':'#3a4652','--accent':t.accent,'--accent-strong':t.accent,'--accent2':t.accent,'--violet':t.accent,'--skin-glow':t.accent+'55','--skin-grad':'linear-gradient(135deg,'+t.accent+','+t.surface+')'}
 :{'--bg':t.bg,'--surface':'#ffffff','--surface2':t.surface,'--text':'#0f1419','--dim':'#46586a','--border':'#d7dee5','--accent':t.accent,'--accent-strong':t.accent,'--accent2':t.accent,'--violet':t.accent,'--skin-glow':t.accent+'33','--skin-grad':'linear-gradient(135deg,'+t.accent+','+t.surface+')'};
 Object.entries(vars).forEach(([k,val])=>r.style.setProperty(k,val));
 r.dataset.theme=dark?'dark':'light';store.set('theme',r.dataset.theme);};
const _qbApplySkin=window.applySkin;
window.applySkin=(s)=>{const r=document.documentElement;
 ['--bg','--surface','--surface2','--text','--dim','--border','--accent','--accent-strong','--accent2','--violet','--skin-glow','--skin-grad'].forEach(k=>r.style.removeProperty(k));
 if(String(s).startsWith('custom:')){const t=window.qbCustomThemes().find(x=>'custom:'+x.id===s);if(t){window.qbApplyCustom(t);return;}}
 _qbApplySkin(s);};
{const saved=store.get('skin','x');if(String(saved).startsWith('custom:'))window.applySkin(saved);window.qbApplyPrefs();
 setInterval(()=>{if(window.qbPrefs().autoTime)window.qbApplyPrefs();},60000);}

window.skinPickerHTML = () => '<div class="panel"><h3 class="admin-h">شكل المنصة</h3>' +
  '<p class="muted">اختار الشكل اللي يعجبك — بيتحفظ على حسابك وجهازك، والأقسام والتنظيم زي ما هي.</p>' +
  '<div class="skin-picker">' + window.QB_SKINS.map(k =>
    '<button type="button" class="skin-opt' + (document.documentElement.dataset.skin === k[0] ? ' on' : '') +
    '" data-skin-opt="' + k[0] + '"><span class="skin-swatch" style="background:' + k[2] + '"></span>' + k[1] + '</button>').join('') +
  '</div></div>';
window.wireSkinPicker = (scope) => {
  (scope || document).querySelectorAll('[data-skin-opt]').forEach(b =>
    b.onclick = () => window.applySkin(b.dataset.skinOpt));
};

/* logo: small right-sized WebP, preloaded in index.html and cached immutable,
   so it is always there instantly with no JS fetch or loading state. */
const LOGO_URL = '/logo.webp?v=20261217-logo1';
window.__logoURI = LOGO_URL;

/* Developer-panel session: memory only, never local/session storage.
   The PIN is sent once to /api/admin/session; afterwards only this
   short-lived token is used. Entry is by triple-tapping the QuizGiant logo/name (or long-pressing
   the logo), then the owner-account + PIN check on the server. */
let panelSessionToken = '';
let panelSessionExpiresAt = 0;
let panelSessionActor = null;
let panelGestureArmed = false;
let panelGestureTimer = null;
let panelIdleTimer = null;
let panelExpiryTimer = null;
let panelCountdownTimer = null;
const PANEL_IDLE_MS = 5 * 60000;
const panelSessionActive = () => !!panelSessionToken &&
  panelSessionExpiresAt > Date.now();
const panelIsOwner = () => panelSessionActive() &&
  !!(panelSessionActor && panelSessionActor.owner);
function panelHeaders(extra) {
  return Object.assign(panelSessionToken
    ? { 'x-admin-session': panelSessionToken } : {}, extra || {});
}
function adminFetchHeaders(extra) {
  const tok = store.get('sessionToken', '');
  return Object.assign({ 'x-qbank-device': deviceId },
    tok ? { 'x-qbank-session': tok } : {}, panelHeaders(), extra || {});
}
function clearPanelSessionState() {
  panelSessionToken = '';
  panelSessionExpiresAt = 0;
  panelSessionActor = null;
  panelGestureArmed = false;
  clearTimeout(panelGestureTimer); panelGestureTimer = null;
  clearTimeout(panelIdleTimer); panelIdleTimer = null;
  clearTimeout(panelExpiryTimer); panelExpiryTimer = null;
  clearInterval(panelCountdownTimer); panelCountdownTimer = null;
}
async function lockPanelSession(reason) {
  const token = panelSessionToken;
  clearPanelSessionState();
  if (token) {
    try {
      await fetch('/api/admin/session/logout', { method: 'POST',
        headers: adminFetchHeaders({ 'Content-Type': 'application/json',
          'x-admin-session': token }), body: '{}' });
    } catch {}
  }
  if (typeof current !== 'undefined' && current === 'admin') go('home');
  if (reason && typeof toast === 'function') toast(reason);
}
function touchPanelSession() {
  if (!panelSessionActive()) return;
  clearTimeout(panelIdleTimer);
  panelIdleTimer = setTimeout(() => {
    lockPanelSession('اتقفلت لوحة المطور لعدم الاستخدام');
  }, PANEL_IDLE_MS);
}
function armPanelSessionTimers() {
  clearTimeout(panelExpiryTimer);
  clearInterval(panelCountdownTimer);
  const left = panelSessionExpiresAt - Date.now();
  if (left <= 0) { lockPanelSession('خلصت جلسة لوحة المطور واتقفلت'); return; }
  panelExpiryTimer = setTimeout(() => {
    lockPanelSession('خلصت جلسة لوحة المطور واتقفلت');
  }, left);
  panelCountdownTimer = setInterval(() => {
    const el = document.getElementById('aSessionLeft');
    if (!panelSessionActive()) { clearInterval(panelCountdownTimer); return; }
    if (el) {
      const sec = Math.max(0, Math.ceil((panelSessionExpiresAt - Date.now()) / 1000));
      el.textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    }
  }, 1000);
  touchPanelSession();
}
['pointerdown', 'keydown', 'touchstart'].forEach(ev =>
  document.addEventListener(ev, touchPanelSession, { passive: true }));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && panelSessionToken && !panelSessionActive())
    lockPanelSession('خلصت جلسة لوحة المطور واتقفلت');
});
const SECTION_LOCK_NAMES = { models: 'النماذج الاسترشادية', past: 'امتحانات السنوات السابقة', lamm: 'لمّ المتراكم', essay: 'المقالي', quranmem: 'تحفيظ القرآن', religion: 'أسئلة الدين' };
const __apiInflight = new Map();
const __apiCache = new Map();
const __apiTtl = (path) => /^\/api\/(subjects|health)/.test(path) ? 60000
  : /^\/api\/(social\/posts|chat$|leaderboard)/.test(path) ? 12000 : 0;
async function api(path, opts) {
  opts = opts || {};
  const __method = String(opts.method || 'GET').toUpperCase();
  if (__method !== 'GET') __apiCache.clear();
  if (__method === 'GET' && !opts.body) {
    const ttl = __apiTtl(path), cached = ttl && __apiCache.get(path);
    if (cached && Date.now() - cached.at < ttl) return cached.data;
    const hit = __apiInflight.get(path);
    if (hit) return hit;
    const promise = apiOnce(path, opts).then(data => {
      if (ttl) __apiCache.set(path, { at: Date.now(), data });
      return data;
    }).finally(() => {
      if (__apiInflight.get(path) === promise) __apiInflight.delete(path);
    });
    __apiInflight.set(path, promise);
    return promise;
  }
  return apiOnce(path, opts);
}
async function apiOnce(path, opts) {
  opts = opts || {};
  if (panelSessionToken && /^\/api\/(admin\/|models|past-exams|profile|quran-mem|religion|custom-exams|section-access)/.test(path))
    opts.headers = Object.assign({ 'x-admin-session': panelSessionToken }, opts.headers || {});
  const tok = store.get('sessionToken', '');
  if (tok) opts.headers = Object.assign({ 'x-qbank-session': tok }, opts.headers || {});
  opts.headers = Object.assign({ 'x-qbank-device': deviceId }, opts.headers || {});
  let r = await fetch(path, opts);
  let data = null; try { data = await r.json(); } catch {}
  /* content endpoints require a signed session: refresh it once and retry
     (covers first load race / session invalidated by a redeploy) */
  if (r.status === 401 && window.__sessionTick &&
      /^\/api\/(questions|models|past-exams|summaries|religion|duel)/.test(path)) {
    try { await window.__sessionTick(false); } catch {}
    const tok2 = store.get('sessionToken', '');
    if (tok2) {
      opts.headers = Object.assign({}, opts.headers || {}, { 'x-qbank-session': tok2 });
      r = await fetch(path, opts);
      data = null; try { data = await r.json(); } catch {}
    }
  }
  if (!r.ok) {
    if (data && data.panelSessionExpired && path !== '/api/admin/session')
      clearPanelSessionState();
    throw Object.assign(new Error((data && data.error) || 'حصلت مشكلة، حاول تاني'), { status: r.status, data });
  }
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
let __renderSeq = 0;
new MutationObserver(() => { __renderSeq++; }).observe(main, { childList: true });
const loading = (t) => {
  const seq = __renderSeq;
  main.setAttribute('aria-busy', 'true');
  setTimeout(() => {
    if (__renderSeq !== seq) return; /* data arrived: no loading screen at all */
    main.innerHTML = '<div class="hs-skeleton id-skeleton" aria-label="بيفتح">' +
      '<div class="hs-sk-head"><span class="hs-sk-circle"></span><span class="hs-sk-lines"><i></i><i></i></span></div>' +
      '<div class="hs-sk-card short"></div><div class="hs-sk-card short"></div></div>';
  }, 450);
};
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
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 1.9z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',
  unlock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.3"/><circle cx="12" cy="15.5" r="1.4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  megaphone: '<path d="m3 11 14-6v14L3 13z"/><path d="M7 13v5a2 2 0 0 0 4 0v-3.5"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  download: '<path d="M12 3v12m0 0 5-5m-5 5-5-5"/><path d="M4 19h16"/>',
  upload: '<path d="M12 15V3m0 0 5 5m-5-5L7 8"/><path d="M4 19h16"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/>',
  save: '<path d="M5 3h12l4 4v14H5z"/><path d="M8 3v5h8V3M8 21v-7h8v7"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5"/>',
  alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v5M12 18.2v.1"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M16 7l3 3M13.5 9.5l2 2"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>',
  gift: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/><path d="M12 21c4 0 2-4 5-4h2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  rocket: '<path d="M12 15c5-4 7-9 7-12-3 0-8 2-12 7l-2 6 6-2z"/><circle cx="14.5" cy="8.5" r="1.8"/><path d="M5 15c-1.5 1-2.5 3-3 6 3-.5 5-1.5 6-3"/>',
  door: '<path d="M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17"/><path d="M3 21h18"/><circle cx="13" cy="12" r="1"/>',
  pencil: '<path d="m15 4 5 5L8 21H3v-5z"/><path d="m13 6 5 5"/>',
  inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
  signal: '<path d="M4 20v-6M9 20V10M14 20V6M19 20V3"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1.3"/><circle cx="15.5" cy="15.5" r="1.3"/><circle cx="15.5" cy="8.5" r="1.3"/><circle cx="8.5" cy="15.5" r="1.3"/>',
  shuffle: '<path d="M3 6h4l10 12h4m0 0-3-3m3 3-3 3M3 18h4l2.5-3M14.5 9 17 6h4m0 0-3-3m3 3-3 3"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/>',
  receipt: '<path d="M6 2h12v20l-2-1.5L14 22l-2-1.5L10 22l-2-1.5L6 22z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  grad: '<path d="m12 4 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v6"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  heart2: '<path d="M12 20.5S3.5 15.5 3.5 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 3.3c0 6.2-8.5 11.2-8.5 11.2z"/>',
  thumb: '<path d="M7 11v9H4v-9zM7 11l4-7c1.8 0 3 1.2 3 3l-.6 3H20l-1.2 8.2a2 2 0 0 1-2 1.8H7"/>',
  wave: '<path d="M8 12V6a1.6 1.6 0 0 1 3.2 0V5a1.6 1.6 0 0 1 3.2 0v1a1.6 1.6 0 0 1 3.2 0v7c0 5-3 8-7.6 8S4.5 18 3.6 14.5L2.4 10c-.3-1.2 1.4-2 2.2-1L6 10.5V7a1.6 1.6 0 0 1 2-1.6"/>',
  party: '<path d="m4 20 3.5-10.5L18 6l-3.5 10.5z"/><path d="M18 3v3M21 6h-3M15 2l1.5 2.5M20.5 10 18 11.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  bank: '<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10"/><path d="m2 10 10-7 10 7z"/>',
  broom: '<path d="m15 3 6 6-8.5 8.5-6-6z"/><path d="M6.5 11.5 3 21l3-1 1 1 1-3 2.5-4.5"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 17c.6-1.6 5.4-1.6 6 0M14 9h5M14 13h5"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
};
/* Approved aurora design (mockups 43-47): vivid 3D icons, light WebP */
const ICON3D = { quiz:'quiz3d', teacher:'teacher', games:'gamepad', xo:'xo', chess:'chess', models:'exam', past:'clipboard', duel:'swords',
  customexams:'customexams', mistakes:'mistakes', leaderboard:'trophy', lamm:'steps',
  summaries:'summaries', books:'bookshelf', pomodoro:'pomodoro', camp:'camp', schedule:'schedule',
  calculator:'calculator', azkar:'beads', quranlisten:'quranlisten', quranmem:'rehal', religion:'religion',
  profilebadge:'profilebadge', posts:'chat', friends:'friends', online:'speech', chat:'chat', invite:'invite', addbot:'addbot', guide:'guide',
  notebook:'mistakes', scroll:'summaries', tent:'camp', calc:'calculator', moon:'beads',
  bookmark:'rehal', profile:'profilebadge', users:'friends', crown:'trophy', flame:'bolt', play:'bolt' };
const icon3d = (n) => ICON3D[n]
  ? '<img class="ic3d" alt="" loading="lazy" decoding="async" src="/icons3d/' + ICON3D[n] + '.webp">'
  : icon(n);
const icon = (n) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';

/* Seif 2026-12-15: NO ordinary emoji in the platform UI. Every pictograph
   the UI/server strings emit is swapped in-place for a vivid 3D icon or a
   clean gradient SVG. Question text, passages, chat/post bodies (student
   content) are left untouched. */
const EMOJI_ICON = {
  '⭐':'3d:trophy','🌟':'3d:trophy','👑':'3d:trophy','🏆':'3d:trophy','🏅':'3d:trophy',
  '🥇':'3d:trophy','🥈':'3d:trophy','🥉':'3d:trophy','🎓':'3d:exam','📝':'3d:clipboard',
  '📚':'3d:bookshelf','📖':'3d:bookshelf','📑':'3d:bookshelf','🕌':'3d:rehal','📿':'3d:beads',
  '⚔️':'3d:swords','⚔':'3d:swords','🎯':'3d:target','🔥':'3d:bolt','💪':'3d:bolt',
  '🚀':'3d:bolt','📱':'3d:phone','🔔':'3d:bell','💬':'3d:chat','👥':'3d:speech',
  '🗓️':'3d:exam','🗓':'3d:exam','📅':'3d:exam','🧠':'3d:dna','💡':'3d:bolt','💎':'3d:target',
  '🔒':'lock','🔓':'unlock','✅':'check','✔️':'check','✔':'check','❌':'x','✕':'x','✖️':'x',
  '🗑️':'trash','🗑':'trash','📢':'megaphone','📣':'megaphone','➕':'plus','👁️':'eye','👁':'eye',
  '👀':'eye','⏱️':'timer','⏱':'timer','⏰':'timer','⬇️':'download','⬇':'download','📥':'download',
  '📤':'upload','⬆️':'upload','⬆':'upload','▶️':'play','▶':'play','🌍':'globe','🌐':'globe',
  '⚠️':'alert','⚠':'alert','💾':'save','♻️':'refresh','♻':'refresh','🔁':'refresh','🔄':'refresh',
  '🛠️':'settings','🛠':'settings','🔧':'settings','⚙️':'settings','⚙':'settings','🎛️':'settings','🎛':'settings',
  '🛡️':'shield','🛡':'shield','🎁':'gift','🎨':'palette','🏠':'home','📡':'signal','🚪':'door',
  '✏️':'pencil','✏':'pencil','✍️':'pencil','✍':'pencil','🎙️':'mic','🎙':'mic','🏁':'flag',
  '🙈':'eye','🆔':'id','🔗':'link','⬅️':'x','➡️':'x','❓':'search','🔑':'key','👋':'wave',
  '📩':'inbox','👍':'thumb','❤️':'heart2','❤':'heart2','🎉':'party','🎲':'dice','🔀':'shuffle',
  '🟠':'dot-orange','⏹️':'stop','⏹':'stop','👤':'profile','🚫':'ban','🔢':'calc','🔘':'target',
  '🏦':'bank','🧾':'receipt','🗂️':'layers','🗂':'layers','🧹':'broom','🗳️':'inbox','🗳':'inbox',
  '👏':'thumb','⏸️':'pause','⏸':'pause','↩️':'refresh','↩':'refresh','↻':'refresh','⟲':'refresh',
  '🟢':'dot-green','🔴':'dot-red','⚡':'3d:bolt','✨':'','🤍':'heart2','🧮':'3d:calculator','🆕':'party','💭':'3d:chat','📌':'bookmark','🖼️':'palette','🖼':'palette','📊':'target','📘':'3d:bookshelf','🌙':'3d:beads','🌈':'palette','🫧':'','🔠':'pencil','📏':'pencil','🪟':'layers','🃏':'layers','⚪':'dot-green','🟦':'dot-green','🟨':'dot-orange','❓':'search','🤝':'thumb','🎮':'3d:gamepad','⛔':'ban','🔍':'search'
};
const emojiIconHTML = (spec) => {
  if (!spec) return '';
  if (spec.startsWith('dot-')) return '<span class="status-dot ' + spec.slice(4) + '" aria-hidden="true"></span>';
  if (spec.startsWith('3d:')) return '<img class="ic-inline3d" alt="" loading="lazy" decoding="async" src="/icons3d/' + spec.slice(3) + '.webp">';
  return '<span class="ic-inline">' + icon(spec) + '</span>';
};
const EMOJI_RE = /(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2300}-\u{23FF}\u{203C}\u{2049}\u{3030}\u{303D}\u{3297}\u{3299}](?:\uFE0F|\u{1F3FB}|\u{1F3FC}|\u{1F3FD}|\u{1F3FE}|\u{1F3FF})?(?:\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}](?:\uFE0F)?)*)/gu;
const EMOJI_SKIP = '.qtext,.passage,.ce-passage,.qm-question,.opt,.qm-option,.chat-msg,.post-text,.post-comment,textarea,script,style,[data-keep-emoji],.ho-react-bar,.ho-react-grid,.ho-react-summary,.ig-react-bar,.ig-react-badge,.ig-story-reacts,.ig-story-more,.ig-aud-marks,.xm-emoji-grid,.teacher-reaction,.chat-reactions,[data-ho-pick],[data-react-pick],[data-story-react]'; /* hw: reactions stay yellow social emoji, never swapped for drawn icons */
function swapEmojiInText(node) {
  const text = node.nodeValue;
  if (!text || !EMOJI_RE.test(text)) { EMOJI_RE.lastIndex = 0; return; }
  EMOJI_RE.lastIndex = 0;
  const frag = document.createDocumentFragment();
  let last = 0, m;
  while ((m = EMOJI_RE.exec(text))) {
    if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
    const spec = EMOJI_ICON[m[0]] ?? EMOJI_ICON[m[0].replace(/\uFE0F/g, '')] ?? ''; /* hy: unknown/sparkle emoji removed, never a purple sparkle */
    const tmp = document.createElement('span');
    tmp.innerHTML = emojiIconHTML(spec);
    while (tmp.firstChild) frag.appendChild(tmp.firstChild);
    last = m.index + m[0].length;
  }
  if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
  node.parentNode && node.parentNode.replaceChild(frag, node);
}
function swapEmoji(root) {
  if (!root || root.nodeType !== 1) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && n.parentElement.closest('textarea,script,style'))
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    if (n.parentElement && n.parentElement.closest(EMOJI_SKIP)) {
      if (/[✨✦✧]/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/[✨✦✧]\uFE0F?/gu, '').replace(/ {2,}/g, ' ');
      return;
    }
    swapEmojiInText(n);
  });
  root.querySelectorAll && root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => {
    ['placeholder','title','aria-label'].forEach(a => {
      const v = el.getAttribute(a);
      if (v && EMOJI_RE.test(v)) { EMOJI_RE.lastIndex = 0;
        el.setAttribute(a, v.replace(EMOJI_RE, '').replace(/\s{2,}/g, ' ').trim()); }
      EMOJI_RE.lastIndex = 0;
    });
  });
}
(function watchEmoji() {
  const run = () => swapEmoji(document.body);
  if (document.body) run();
  let queued = false; const pending = [];
  new MutationObserver((muts) => {
    muts.forEach(mu => {
      if (mu.type === 'characterData') pending.push(mu.target);
      mu.addedNodes && mu.addedNodes.forEach(n => pending.push(n));
    });
    if (queued) return; queued = true;
    setTimeout(() => { queued = false;
      pending.splice(0).forEach(n => {
        if (!n.isConnected) return;
        if (n.nodeType === 1) swapEmoji(n);
        else if (n.nodeType === 3 && n.parentElement && !n.parentElement.closest(EMOJI_SKIP)) swapEmojiInText(n);
      });
    }, 0);
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
/* Same groups/tiles/order/colors as the QuizGiant QuizGiant home, plus newest sections. */
const GROUPS = [
  ['الاختبار والتحدي', [
    ['quiz','quiz','اختبر نفسك','مادة ودرس ومستوى وعدد أسئلة ووقت','#f0b23e','bank'],
    ['models','models','النماذج الاسترشادية','عربي وفيزياء ورياضيات وأحياء — ١٠ نماذج لكل مادة','#2dd4ee','models'],
    ['past','past','امتحانات السنوات السابقة','امتحانات حقيقية بالسنة والدور، بالدرس أو بالباب','#f5c15c','past'],
    ['essay','quill','المقالي','أسئلة مقالية في كل المواد — اكتب إجابتك وتتصحح خطوة خطوة','#f472b6','essay'],
    ['duel','duel','تحدي 1 ضد 1 مباشر','متصلون الآن ومباريات مباشرة وتاريخ تحدياتك','#ff8fb2',''],
    ['teacher','teacher','عبقرينو','اسأله في أي مادة أو ابعت صورة سؤال وهيشرح لك خطوة خطوة','#22d3ee','teacher'],
    ['games','games','الألعاب','شطرنج وإكس أوه وذاكرة وحساب وكلمات وألعاب سريعة كتير','#a78bfa',''],
    ['online','online','المتصلون الآن','شوف مين موجود دلوقتي واتحداه في البنك أو في اللعب','#3ddc84','online'],
    ['customexams','customexams','امتحاناتي الخاصة','امتحانات وكويزات من إعداد سيف بمعاد ومدة محددة','#f0b23e','customexams'],
    ['mistakes','mistakes','بنك أخطائي','راجع غلطاتك وامتحن نفسك فيها','#ff5c73','mistakes'],
    ['leaderboard','leaderboard','الأبطال','منصة التتويج وترتيب الكل والأسبوع والشهر','#f5c15c',''],
  ]],
  ['المذاكرة والأدوات', [
    ['lamm','lamm','لمّ المتراكم','علّم على الدروس المتراكمة وهنعملك خطة يومية لحد ما تخلّصها','#ff8fb2','lamm'],
    ['summaries','summaries','الملخصات','٣١٣ ملخص بريميوم لكل المواد + أصلية Eng. Saif','#34d3be','summaries'],
    ['books','books','مكتبة الكتب','٣٠٬٧٩٧ كتاب ومذكرة ومراجعة — بحث وتحميل','#5cc8ff','books'],
    ['pomodoro','pomodoro','البومودورو','تركيز وراحة ومهام ونقاط','#9a8cff',''],
    ['countdown','camp','معسكر المذاكرة','خطة يومية وعدّاد الامتحان','#3ddc84','days'],
    ['schedule','schedule','جدول المذاكرة','دروس أسبوعية ومهام بتاريخ','#6bd5e0',''],
    ['calc','calculator','الآلة الحاسبة','علمية DEG/RAD مع سجل','#b8c25c',''],
    ['azkar','azkar','الأذكار','أذكار الصباح والمساء بالصور مع زوم','#2dd4ee',''],
    ['quran','quranlisten','القرآن الكريم','ابحث عن قارئ وسورة واسمع وانت بتحل','#3ddc84',''],
    ['quranmem','bookmark','تحفيظ القرآن','المقرر عليك وحفظ حر — ورد يومي وتسميع ومراجعات','#3ddc84','quranmem'],
    ['religion','religion','أسئلة الدين','تربية دينية ومواد شرعية بالنظام والمادة والدرس','#f5c15c','religion'],
  ]],
  ['حسابي والمجتمع', [
    ['profile','profilebadge','ملفي وإحصائياتي','نقاطك ومستواك في كل مادة','#f0b23e','points'],
    ['posts','posts','المنشورات','شارك تقدمك وتابع زمايلك زي منصات التواصل','#2196f3',''],
    ['friends','friends','أصدقائي','ضيف صاحبك بكوده الشخصي واتحداه مباشرة — الاسم والصورة بس','#34d3be',''],
    ['chat','chat','المحادثات','إعلانات QuizGiant وأصدقائك في مكان واحد','#5cc8ff',''],
    ['invite','invite','الدعوات والنقاط','كود دعوتك ونقاطك','#ff8fb2',''],
    ['addbot','addbot','أضف البوت لجروبك','شغّل البوت في جروبك أو قناتك','#5cc8ff',''],
    ['guide','guide','دليل المنصة','كل قسم بيعمل إيه بالظبط','#9aa6c2',''],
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
let examGuard = null; /* { el, token, onLeave, onStay } */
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
function showExamGuard(onLeave, onStay) {
  if (!activeTest) { onLeave(); return; }
  if (examGuard) { examGuard.token = activeTest; examGuard.onLeave = onLeave; examGuard.onStay = onStay; return; }
  const el = document.createElement('div');
  el.className = 'exam-guard-overlay';
  el.setAttribute('role', 'alertdialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'انت في اختبار دلوقتي');
  el.innerHTML = '<div class="exam-guard-sheet">' +
    '<h3 class="exam-guard-title">انت في اختبار دلوقتي</h3>' +
    '<p class="muted exam-guard-sub">' + (activeTest.kind === 'challenge-live'
      ? 'لو خرجت دلوقتي التحدي هيتوقف مؤقتًا، ولما ترجع هتكمل من نفس السؤال وبنفس الوقت اللي فاضل.'
      : activeTest.kind === 'challenge'
      ? 'لو خرجت دلوقتي هتتحسب سايب المباراة والطرف التاني هيكسب. كمّل، انت قدها!'
      : 'لو خرجت دلوقتي الاختبار هيتلغي وإجاباتك مش هتتحسب. كمّل، انت قدها!') + '</p>' +
    '<button type="button" class="btn exam-guard-stay">ارجع أكمل</button>' +
    '<button type="button" class="btn ghost exam-guard-leave">' +
    (activeTest.kind === 'challenge-live' ? 'خروج مؤقتًا — هرجع أكمل' : 'إلغاء الاختبار والخروج') +
    '</button></div>';
  document.body.appendChild(el);
  examGuard = { el, token: activeTest, onLeave, onStay };
  const stay = () => { const g = examGuard; closeExamGuard(); if (g && g.onStay) g.onStay(); };
  el.querySelector('.exam-guard-stay').onclick = stay;
  el.addEventListener('click', e => { if (e.target === el) stay(); });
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
  if (e.key === 'Escape' && examGuard) {
    const g = examGuard; closeExamGuard(); if (g.onStay) g.onStay();
  }
});
function viewSectionLocked(section) {
  main.innerHTML = head(SECTION_LOCK_NAMES[section] || 'القسم') +
    '<div class="panel center" style="padding:38px 20px">' +
    '<img class="result-3d" alt="" src="/icons3d/shield.webp?v=20261215-ai-teacher-1">' +
    '<h2 class="title" style="margin-top:14px">القسم ده مقفول حالياً</h2>' +
    '<p class="sub">قسم ' + esc(SECTION_LOCK_NAMES[section] || '') +
    ' مقفول من الإدارة دلوقتي، وهنعلن أول ما يفتح إن شاء الله.</p>' +
    '<button class="btn gold pill" data-go="home">رجوع للرئيسية</button></div></div>';
}
let sectionAccessCache = null;
async function fetchSectionAccess() {
  if (panelIsOwner()) return null;
  try {
    if (!store.get('sessionToken', '') && window.__sessionTick) await window.__sessionTick(false);
    const d = await api('/api/section-access');
    sectionAccessCache = d.sectionAccess || null;
    return sectionAccessCache;
  } catch { return sectionAccessCache; }
}
function sectionAccessible(section, access) {
  if (panelIsOwner()) return true;
  const a = access && access[section];
  return !!(a && a.accessible);
}
async function sectionIsLocked(section) {
  if (panelIsOwner()) return false;
  const access = await fetchSectionAccess();
  if (access && access[section]) return !access[section].accessible;
  try { const h = await api('/api/health');
    healthCache = h;
    if (!h.sectionLocks || !h.sectionLocks[section]) return ['models','past','lamm','essay'].includes(section);
    return h.sectionLocks[section].locked === true;
  } catch { return true; }
}

/* ===== tab cache 2026-12-16: switching tabs restores the exact DOM
   (listeners/state/scroll kept), data syncs in background, no reload.
   Tapping the same tab again forces a fresh load. ===== */
const __tabCache = {};
let __tabKey = null;
const __CACHEABLE = { home:1, quiz:1, pomodoro:1, leaderboard:1, profile:1, chat:1, posts:1 };
function __snapshotTab() {
  if (!__tabKey || !main.firstChild || main.querySelector('.spin')) return;
  const frag = document.createDocumentFragment();
  while (main.firstChild) frag.appendChild(main.firstChild);
  __tabCache[__tabKey] = { frag, scroll: window.scrollY || 0,
    exact: document.body.classList.contains('exact45'), at: Date.now() };
}
function __backgroundSync(view, arg) {
  try { if (window.__sessionTick) window.__sessionTick(true); } catch {}
  try { if (typeof updatePointsPill === 'function') updatePointsPill(); } catch {}
  if (view === 'chat' && arg) {
    api('/api/chat/' + encodeURIComponent(arg)).then(d => {
      const shown = main.querySelectorAll('.chat-msg').length;
      if (current === 'chat' && d && Array.isArray(d.messages) &&
          d.messages.length !== shown) chatThread(arg, ++chatSeq);
    }).catch(() => {});
  }
}

function go(view, arg) {
  if (needsAppLogin() && view !== 'admin') {
    if (view !== 'home') window.__pendingGo = [view, arg];
    current = 'applogin';
    document.querySelectorAll('#bottomNav button').forEach(b => b.classList.remove('on'));
    window.scrollTo(0, 0);
    viewAppLogin();
    return;
  }
  document.body.classList.remove('app-login-gate');
  document.body.classList.remove('teacher-expanded-open');
  document.body.classList.toggle('qb-immersive', (view === 'chat' && !!arg) || view === 'teacher');
  if (view === 'support' || view === 'ai') view = 'teacher';
  const NAVMAP = { pomodoro:'home', models:'quiz', past:'quiz', lamm:'quiz', essay:'quiz', duel:'quiz', games:'quiz', online:'quiz', teacher:'quiz', mistakes:'profile', schedule:'profile', invite:'profile', friends:'profile', pubprofile:'chat', quranmem:'quiz', religion:'quiz', customexams:'quiz' };
  document.querySelectorAll('#bottomNav button').forEach(b => b.classList.toggle('on', b.dataset.nav === (NAVMAP[view] || view)));
  const __key = __CACHEABLE[view] ? view + ':' + (arg || '') : null;
  if (__key && __key === __tabKey) delete __tabCache[__key]; /* same tab = refresh */
  else __snapshotTab();
  __tabKey = __key;
  current = view;
  const __hit = __key && __tabCache[__key];
  if (__hit && Date.now() - __hit.at < 5 * 60 * 1000) {
    delete __tabCache[__key];
    document.body.classList.toggle('exact45', __hit.exact);
    main.replaceChildren(__hit.frag);
    window.scrollTo(0, __hit.scroll);
    __backgroundSync(view, arg);
    return;
  }
  document.body.classList.remove('exact45');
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
/* Developer entry for the owner: triple-tap the QuizGiant logo or name
   (long-pressing the logo still works too). This only opens the PIN
   gate — the server still requires the owner account + correct PIN,
   with lockout after repeated wrong attempts. */
(function () {
  const slot = document.getElementById('logoSlot');
  const brand = document.querySelector('.brand');
  if (!slot) return;
  const openPanelGate = () => {
    panelGestureArmed = true;
    clearTimeout(panelGestureTimer);
    panelGestureTimer = setTimeout(() => { panelGestureArmed = false; }, 30000);
    if (navigator.vibrate) navigator.vibrate(35);
    go('admin');
  };
  if (brand) {
    let taps = [];
    brand.addEventListener('click', e => {
      const now = Date.now();
      taps = taps.filter(t => now - t < 1200);
      taps.push(now);
      if (taps.length >= 3) {
        taps = [];
        e.preventDefault(); e.stopPropagation();
        openPanelGate();
      }
    }, true);
  }
  let timer = null, startX = 0, startY = 0, suppressClick = false;
  const cancel = () => { clearTimeout(timer); timer = null; };
  slot.addEventListener('pointerdown', e => {
    cancel();
    startX = e.clientX || 0; startY = e.clientY || 0;
    timer = setTimeout(() => {
      timer = null;
      suppressClick = true;
      openPanelGate();
    }, 1200);
  });
  slot.addEventListener('pointermove', e => {
    if (Math.abs((e.clientX || 0) - startX) > 14 ||
        Math.abs((e.clientY || 0) - startY) > 14) cancel();
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev =>
    slot.addEventListener(ev, cancel));
  slot.addEventListener('contextmenu', e => e.preventDefault());
  slot.addEventListener('click', e => {
    if (!suppressClick) return;
    suppressClick = false;
    e.preventDefault(); e.stopPropagation();
  }, true);
})();
const backBtn = () => '<button class="back" data-back-step="1">→ رجوع</button>';
/* Lalezar is only for home group/section titles and the matching opened
   section title; descriptions, questions and ordinary UI keep their fonts. */
const SECTION_FONT_TITLES = new Set([
  ...SECTIONS.map(s => s[2]),
  'تحدي 1 ضد 1', 'الكتب', 'بومودورو', 'آلة حاسبة علمية',
  'جدول مذاكرة', 'دعوات ونقاط', 'دليل الاستخدام'
]);
const sectionFontClass = (title) => SECTION_FONT_TITLES.has(String(title || '').trim()) ? ' section-font' : '';
const head = (title, sub) => backBtn() + '<div class="view"><h2 class="title' + sectionFontClass(title) + '">' + title + '</h2>' +
  (sub ? '<p class="sub">' + sub + '</p>' : '');

/* ---------------- home (same layout as QuizGiant QuizGiant) ---------------- */
function examDaysLeft() {
  const target = new Date('2027-06-26T09:00:00+03:00').getTime();
  return Math.max(0, Math.ceil((target - Date.now()) / 86400000));
}

/* ===== bottom sheet 2026-12-16: less-used actions live here so pages
   stay light and fit the screen; nothing is deleted, just organised. ===== */
function closeBottomSheet() {
  const el = document.querySelector('.qb-sheet-overlay');
  if (el) el.remove();
  document.removeEventListener('keydown', __sheetKey, true);
}
function __sheetKey(e) { if (e.key === 'Escape') closeBottomSheet(); }
function openBottomSheet(title, bodyHTML, wire) {
  closeBottomSheet();
  const el = document.createElement('div');
  el.className = 'qb-sheet-overlay';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', title);
  el.innerHTML = '<div class="qb-sheet"><div class="qb-sheet-grab" aria-hidden="true"></div>' +
    '<div class="qb-sheet-head"><b>' + esc(title) + '</b>' +
    '<button type="button" class="qb-sheet-x" aria-label="إغلاق">✕</button></div>' +
    '<div class="qb-sheet-body">' + bodyHTML + '</div></div>';
  document.body.appendChild(el);
  document.addEventListener('keydown', __sheetKey, true);
  el.addEventListener('click', e => { if (e.target === el) closeBottomSheet(); });
  el.querySelector('.qb-sheet-x').onclick = closeBottomSheet;
  el.querySelectorAll('[data-go]').forEach(b =>
    b.addEventListener('click', () => closeBottomSheet()));
  if (wire) wire(el);
  return el;
}
const sheetRow = (attrs, ic, title, sub, danger) =>
  '<button type="button" class="qb-sheet-row' + (danger ? ' danger' : '') + '" ' + attrs + '>' +
  '<span class="qb-sheet-ic">' + ic + '</span>' +
  '<span class="qb-sheet-copy"><b>' + title + '</b>' +
  (sub ? '<small>' + sub + '</small>' : '') + '</span>' +
  '<span class="qb-sheet-chev" aria-hidden="true">‹</span></button>';


async function loadHomeStories() {
  const box = $('#homeStories'); if (!box) return;
  const render = (groups) => {
    if (!document.body.contains(box)) return;
    const mine = (groups || []).find(g => g.mine);
    box.innerHTML = '<button type="button" class="qx-story" id="homeStoryAdd"><span class="qx-story-ring own">' +
      avatarHTML(me.photo || '', me.name, 'avatar-md') + '<i>+</i></span><b>استوريك</b></button>' +
      (groups || []).filter(g => !g.mine).slice(0, 20).map((g, i) =>
        '<button type="button" class="qx-story" data-home-story="' + i + '"><span class="qx-story-ring' +
        (g.unseen ? '' : ' seen') + '">' + avatarHTML(g.author.photo, g.author.name, 'avatar-md') +
        '</span><b>' + esc(displayNameOrStudent(g.author.name)) + '</b></button>').join('');
    const add = $('#homeStoryAdd');
    if (add) add.onclick = () => {
      if (mine && (mine.stories || []).length)
        openBottomSheet('استوريك',
          sheetRow('id="homeStoryView"', icon('search'), 'شوف استوريهاتك', mine.stories.length + ' استوري نشطة') +
          sheetRow('id="homeStoryNew"', icon('pencil'), 'ضيف استوري جديدة', 'صورة أو كلام · ٢٤ ساعة'),
          el => {
            el.querySelector('#homeStoryView').onclick = () => { closeBottomSheet(); openStoryGroup(mine, () => viewHome()); };
            el.querySelector('#homeStoryNew').onclick = () => { closeBottomSheet(); openStoryComposer(() => viewHome()); };
          });
      else openStoryComposer(() => viewHome());
    };
    box.querySelectorAll('[data-home-story]').forEach(b => b.onclick = () => {
      const others = (groups || []).filter(g => !g.mine);
      openStoryGroup(others[Number(b.dataset.homeStory || 0)], () => viewHome());
    });
  };
  render([]);
  try {
    await ensureSocialSession();
    const d = await api('/api/social/stories');
    render(d.groups || []);
  } catch {}
}

async function viewHome() {
  const st = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const pct = st.answered ? Math.round(st.correct / st.answered * 100) : 0;
  const mistakes = store.get('mistakes', []).length;
  const days = examDaysLeft();
  const badge = (kind, h) => {
    if (kind === 'bank') return h ? fmt(h.bankTotal) : '٨٠٬٠٩٠';
    if (kind === 'models') return h && h.sectionAccess && !h.sectionAccess.models.accessible ? '🔒 مقفول' : h ? fmt(h.models) : '١٠';
    if (kind === 'past') return h && h.sectionAccess && !h.sectionAccess.past.accessible ? '🔒 مقفول' : h && h.pastExams ? fmt(h.pastExams) : 'قريباً';
    if (kind === 'essay') return !h || (h.sectionAccess && h.sectionAccess.essay && !h.sectionAccess.essay.accessible) ? '🔒 مقفول' : 'قريباً';
    if (kind === 'lamm') { if (h && h.sectionAccess && !h.sectionAccess.lamm.accessible) return '🔒 مقفول';
      const lp = store.get('lammState', null);
      const plan = lp && lp.plans && lp.active ? lp.plans[lp.active] : null;
      if (plan && plan.lessons && plan.lessons.length) {
        const w = { 'new': 0, 'done': 0.6, 'stabilizing': 0.85, 'stable': 1 };
        const sum = plan.lessons.reduce((a, l) => a + (l.needsStabilization ? 0.5
          : (w[l.state] !== undefined ? w[l.state] : (l.status === 'done' ? 0.6 : 0))), 0);
        return fmt(Math.round(sum / plan.lessons.length * 100)) + '٪ جاهزية';
      }
      return 'خطة جديدة'; }
    if (kind === 'quranmem') return h && h.sectionAccess && h.sectionAccess.quranmem && !h.sectionAccess.quranmem.accessible ? '🔒 مقفول' : 'ورد ومراجعة';
    if (kind === 'customexams') return h && h.customExams && h.customExams.live ? '🟢 ' + fmt(h.customExams.live) + ' شغال' : h && h.customExams && h.customExams.upcoming ? '🗓️ ' + fmt(h.customExams.upcoming) + ' جاي' : 'قريباً';
    if (kind === 'religion') return h && h.sectionAccess && h.sectionAccess.religion && !h.sectionAccess.religion.accessible ? '🔒 مقفول' : (h && h.religionQuestions ? fmt(h.religionQuestions) : 'قريباً');
    if (kind === 'summaries') return h ? fmt(h.summaries) : '٣٣٩';
    if (kind === 'books') return h ? fmt(h.books) : '٣٠٬٧٩٧';
    if (kind === 'teacher') return h ? (h.aiTeacher ? 'متاح دلوقتي' : 'قريبًا') : 'اسأل بالصورة';
    if (kind === 'mistakes') return mistakes ? fmt(mistakes) : '';
    if (kind === 'days') return fmt(days) + ' يوم';
    if (kind === 'points') return st.points ? fmt(st.points) : '';
    if (kind === 'online') return h && h.onlineCount ? fmt(h.onlineCount) + ' متصل' : 'لايف';
    return '';
  };
  const examBanner = (() => {
    const now = new Date();
    const cairo = new Date(now.getTime() + (2 * 60 + now.getTimezoneOffset()) * 60000);
    const start = new Date(cairo); start.setHours(22, 0, 0, 0);
    const end = new Date(start.getTime() + 3 * 3600000);
    if (cairo >= end) return '';
    if (store.get('examBannerDismissed', '') === cairo.toISOString().slice(0, 10)) return '';
    const live = cairo >= start;
    const txt = live
      ? '🔴 اختبار شامل على الدعامة والحركة والهرمونات شغال دلوقتي — ادخل من «امتحاناتي الخاصة» وحل قبل ما يقفل ⏰'
      : '📢 النهارده الساعة 10 بالليل: اختبار شامل على الدعامة والحركة والهرمونات — 3 ساعات، درجات وترتيب أوائل 🏆 جهز نفسك يا بطل 💪';
    return '<div class="exam-ticker" role="status"><div class="exam-ticker-track"><span>' +
      esc(txt) + '</span><span aria-hidden="true">' + esc(txt) + '</span></div>' +
      '<button type="button" class="exam-ticker-x" id="examTickerX" aria-label="إخفاء الشريط">✕</button></div>';
  })();
  main.innerHTML = examBanner +
    '<section class="hero">' +
      '<div class="hero-top"><span class="hero-track">' + icon3d('crown') + 'الثانوية العامة — دفعة ٢٠٢٧</span>' +
      '<div class="hero-logo" id="heroLogo">' + (window.__logoURI ? '<img alt="QuizGiant" src="' + esc(window.__logoURI) + '">' : '<div class="logo-fallback">Q</div>') + '</div></div>' +
      '<h2>أهلاً يا ' + esc(me.name) + '،<br>جاهز تبقى من <span class="gold-text">QuizGiant</span>؟</h2>' +
      '<p class="hero-brand"><span dir="ltr">QuizGiant</span> | تالتة ثانوي 2027 — عام وأزهر</p>' +
      '<p class="hero-sub">بنك أسئلة البوت كامل قدامك: <b id="heroBank">٨٠٬٠٩٠</b> سؤال في ٢٦ مادة، بالتفسير لكل سؤال</p>' +
      '<div class="hero-actions"><button class="btn gold pill" data-go="quiz">' + icon3d('play') + 'ابدأ اختبار دلوقتي</button>' +
      '<span class="hero-count">باقي على الامتحان ' + fmt(days) + ' يوم</span></div>' +
    '</section>' +
    '<section class="promo-live"><div class="promo-live-head"><span class="live-dot"></span><b>التحديات شغالة لايف</b><small id="promoLiveMeta">اتحدى طالب متصل دلوقتي أو اتفرج على مباراة مباشرة</small></div>' +
      '<div class="promo-live-actions"><button type="button" class="exact-btn grad" data-go="online">المتصلون الآن</button>' +
      '<button type="button" class="exact-btn glass" data-go="duel">مباريات مباشرة</button>' +
      '<button type="button" class="exact-btn glass" data-join-channel="https://t.me/Vs_Ta1">قناة التحديات</button></div></section>' +
    pwaCardHTML() +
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
        '<span class="tile-ic">' + icon3d(t[1]) + '</span><b>' + t[2] + '</b><span class="desc">' + t[3] + '</span></button>').join('') +
      '</div></section>').join('');
  updatePointsPill();
  wirePwaCard();
  const tickerX = $('#examTickerX');
  if (tickerX) tickerX.onclick = () => {
    const now = new Date();
    const cairo = new Date(now.getTime() + (2 * 60 + now.getTimezoneOffset()) * 60000);
    store.set('examBannerDismissed', cairo.toISOString().slice(0, 10));
    const t = tickerX.closest('.exam-ticker'); if (t) t.remove();
  };
  try {
    if (!store.get('sessionToken', '') && window.__sessionTick) await window.__sessionTick(false);
    const h = healthCache || await (window.__healthPromise || api('/api/health')); healthCache = h;
    if (h.sectionAccess) sectionAccessCache = h.sectionAccess;
    const hb = $('#heroBank'); if (hb) hb.textContent = fmt(h.bankTotal);
    const pm = $('#promoLiveMeta'); if (pm) pm.textContent = fmt(h.onlineCount||0) + ' متصل الآن • ' + fmt(h.liveChallenges||0) + ' مباراة مباشرة • ' + fmt(h.openChallenges||0) + ' تحدي مفتوح — وقناة التحديات بتنشر كل مباراة وتكريم اليوم';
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

/* Image zoom viewer: tap any question/diagram image -> fullscreen,
   pinch to zoom, drag to pan, double-tap toggles zoom, buttons + close.
   Sits BELOW the protection/exam shields (z 9999/10000) so anti-cheat
   still hides it on focus loss / PrintScreen during a custom exam. */
function openImageZoom(src, alt) {
  document.querySelectorAll('.img-zoom').forEach(el => el.remove());
  const el = document.createElement('div');
  el.className = 'img-zoom';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'تكبير الصورة');
  el.innerHTML = '<div class="img-zoom-bar"><span>قرّب بإصبعين أو دوس مرتين</span>' +
    '<button type="button" data-z="out" aria-label="تصغير">−</button>' +
    '<button type="button" data-z="reset" aria-label="الحجم الأصلي">⟲</button>' +
    '<button type="button" data-z="in" aria-label="تكبير">+</button>' +
    '<button type="button" data-z="close" aria-label="إغلاق">✕ إغلاق</button></div>' +
    '<div class="img-zoom-stage"><img draggable="false" alt=""></div>';
  const stage = el.querySelector('.img-zoom-stage');
  const img = el.querySelector('img');
  img.src = src; img.alt = alt || 'صورة مكبرة';
  document.body.appendChild(el);
  let scale = 1, tx = 0, ty = 0;
  const clamp = () => {
    scale = Math.min(6, Math.max(1, scale));
    const mx = Math.max(0, (img.clientWidth * scale - stage.clientWidth) / 2);
    const my = Math.max(0, (img.clientHeight * scale - stage.clientHeight) / 2);
    tx = Math.min(mx, Math.max(-mx, tx));
    ty = Math.min(my, Math.max(-my, ty));
    if (scale === 1) { tx = 0; ty = 0; }
  };
  const apply = () => { clamp();
    img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')'; };
  const zoomAt = (next, cx, cy) => {
    const r = stage.getBoundingClientRect();
    const px = (cx == null ? r.left + r.width / 2 : cx) - r.left - r.width / 2;
    const py = (cy == null ? r.top + r.height / 2 : cy) - r.top - r.height / 2;
    const ns = Math.min(6, Math.max(1, next));
    tx = px - (px - tx) * (ns / scale);
    ty = py - (py - ty) * (ns / scale);
    scale = ns; apply();
  };
  const close = () => { el.remove(); document.removeEventListener('keydown', onKey, true); };
  const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
  document.addEventListener('keydown', onKey, true);
  el.querySelectorAll('[data-z]').forEach(b => b.onclick = () => {
    if (b.dataset.z === 'close') close();
    else if (b.dataset.z === 'in') zoomAt(scale * 1.4);
    else if (b.dataset.z === 'out') zoomAt(scale / 1.4);
    else { scale = 1; tx = 0; ty = 0; apply(); }
  });
  const pointers = new Map();
  let pinchDist = 0, pinchScale = 1, lastTap = 0, moved = 0, lastX = 0, lastY = 0;
  stage.addEventListener('pointerdown', (e) => {
    try { stage.setPointerCapture(e.pointerId); } catch {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = 0; lastX = e.clientX; lastY = e.clientY;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDist = Math.hypot(a.x - b.x, a.y - b.y); pinchScale = scale;
    }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDist > 0) zoomAt(pinchScale * d / pinchDist, (a.x + b.x) / 2, (a.y + b.y) / 2);
      moved = 99;
    } else if (pointers.size === 1) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (scale > 1) { tx += dx; ty += dy; apply(); }
      lastX = e.clientX; lastY = e.clientY;
    }
  });
  const endPointer = (e) => {
    const wasSingle = pointers.size === 1 && pointers.has(e.pointerId);
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchDist = 0;
    if (wasSingle && moved < 12) {
      const now = Date.now();
      if (now - lastTap < 350) { lastTap = 0; zoomAt(scale > 1.05 ? 1 : 2.5, e.clientX, e.clientY); }
      else lastTap = now;
    }
  };
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  stage.addEventListener('wheel', (e) => { e.preventDefault();
    zoomAt(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); }, { passive: false });
  stage.addEventListener('dblclick', (e) => e.preventDefault());
  img.onload = apply; apply();
}
document.addEventListener('click', (e) => {
  const im = e.target.closest && e.target.closest(
    'img.qfig, img.ce-qimage, .viewer .stage img, .adhkar-stage img, img.cert-img');
  if (im && im.src) { e.preventDefault(); openImageZoom(im.currentSrc || im.src, im.alt); }
});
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
  /* Per-question timed mode (Seif 2026-12-15): once the student answers
     and presses «التالي» — or the question time runs out — that question
     is LOCKED forever: no going back, no changing the answer. Timeout
     auto-advances (unanswered = expired). Deadlines are absolute so
     re-rendering/navigation can never reset a question's clock. */
  const timed = !!(perQuestionSec && perQuestionSec > 0);
  const locked = new Array(questions.length).fill(false);
  const deadlines = new Array(questions.length).fill(0);
  const session = (window._examSession = (window._examSession || 0) + 1);
  const guardToken = setActiveTest('exam', () => {
    finished = true;
    clearInterval(timerId); clearInterval(qTimerId);
    window._examSession = (window._examSession || 0) + 1;
  });
  let i = 0, left = totalSec ? totalSec : (minutes ? minutes * 60 : null), timerId = null;
  const marked = new Set(); const startedAt = Date.now();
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
    const el = $('#examTimer');
    if (el) el.textContent = 'الوقت ' + fmtClock(left !== null ? Math.max(0, left)
      : Math.floor((Date.now() - startedAt) / 1000));
    if (left !== null && --left < 0) { clearInterval(timerId); finish(); }
  }
  function lockCurrent(expireIfBlank) {
    if (expireIfBlank && answers[i] === null) expired[i] = true;
    locked[i] = true;
    clearInterval(qTimerId); qTimerId = null; qLeft = null;
  }
  function advanceLocked() {
    lockCurrent(true);
    if (i < questions.length - 1) { i++; draw(); window.scrollTo(0, 0); }
    else finish();
  }
  function qTick() {
    if (session !== window._examSession) { clearInterval(qTimerId); return; }
    if (!timed || finished || locked[i]) return;
    qLeft = Math.ceil((deadlines[i] - Date.now()) / 1000);
    const el = $('#qTimer');
    if (qLeft <= 0) {
      if (el) el.textContent = 'وقت السؤال 00:00';
      advanceLocked(); /* time out: lock + auto next, answered or not */
      return;
    }
    if (el) {
      el.textContent = 'وقت السؤال ' + fmtClock(qLeft);
      el.classList.toggle('q-timer-low', qLeft <= 5);
    }
  }
  function armQuestionTimer() {
    clearInterval(qTimerId); qTimerId = null; qLeft = null;
    if (!timed || finished || locked[i]) return;
    if (!deadlines[i]) deadlines[i] = Date.now() + perQuestionSec * 1000;
    qLeft = Math.max(0, Math.ceil((deadlines[i] - Date.now()) / 1000));
    const el = $('#qTimer');
    if (el) { el.textContent = 'وقت السؤال ' + fmtClock(qLeft);
      el.classList.toggle('q-timer-low', qLeft <= 5); }
    qTimerId = setInterval(qTick, 250);
  }
  function draw() {
    if (session !== window._examSession) { clearInterval(timerId); clearInterval(qTimerId); return; }
    const q = questions[i];
    const here = passageAt[i] || [];
    const answeredCount = answers.filter(a => a !== null).length;
    document.body.classList.add('exact45');
    const lessonLabel = q.lessonName || q.lesson || q.path || title.replace(/^اختبار\s+/, '');
    const subjectLabel = title.replace(/^اختبار\s+/, '');
    main.innerHTML = '<div class="exact-screen exact-quiz-screen">' +
      exactTop('اختبر نفسك', subjectLabel + (lessonLabel && lessonLabel !== subjectLabel ? ' · ' + lessonLabel : '')) +
      '<div class="exact-quiz-chips">' +
        '<span class="exact-chip gold" id="examTimer">الوقت 00:00</span>' +
        '<span class="exact-chip">السؤال ' + numW(i + 1) + ' من ' + numW(questions.length) + '</span>' +
        (perQuestionSec ? '<span class="exact-chip" id="qTimer"></span>' : '') +
        '<span class="exact-chip green" id="examAnswered">جاوبت ' + numW(answeredCount) + ' / ' + numW(questions.length) + '</span></div>' +
      '<div class="exact-segments" aria-hidden="true">' + questions.map((x, di) =>
        '<i data-segment="' + di + '" class="' + (answers[di] !== null || di <= i ? 'done' : '') +
        (di === i ? ' current' : '') + '"></i>').join('') + '</div>' +
      (note ? '<div class="q-note">' + esc(note) + '</div>' : '') +
      here.map(p => '<div class="passage"><h4>' + esc(p.title || 'القطعة') + (p.kind ? ' — ' + esc(p.kind) : '') + (p.range ? ' (أسئلة ' + p.range[0] + '–' + p.range[1] + ')' : '') + '</h4>' + esc(p.text) + '</div>').join('') +
      (showPassageBtn && passageFor(i) && !here.length
        ? '<button class="chip" id="showPassage" style="margin-bottom:12px">القطعة</button><div id="passageSlot"></div>' : '') +
      '<div class="exact-glass exact-question-card">' +
        '<div class="exact-question-meta">' +
          '<span class="exact-question-ic">' + exactIcon(exactSubjectIcon(subjectLabel + ' ' + lessonLabel)) + '</span>' +
          '<span class="exact-chip">' + esc(lessonLabel) + '</span>' +
          '<span class="exact-chip gold">درجة واحدة</span>' +
          '<button type="button" class="exact-mark-btn' + (marked.has(i) ? ' on' : '') + '" id="markQ">' +
            (marked.has(i) ? 'معلّم للمراجعة' : 'علّم للمراجعة') + '</button>' +
          '<button type="button" class="exact-calc-btn" data-calc-open aria-label="الآلة الحاسبة">' + icon('calc') + '</button></div>' +
        (expired[i] ? '<div class="verdict bad">انتهى وقت السؤال ده</div>' : '') +
        '<div class="qtext exact-qtext">' + esc(q.q) + '</div>' +
        (q.figure ? '<div class="exact-figure"><img class="qfig" id="qFig" src="' + q.figure + '" alt="رسمة السؤال"></div>' +
          '<small class="exact-figure-hint">دوس على الرسمة عشان تكبرها</small>' : '') +
      '</div>' +
      '<div class="exact-options">' +
      (roundNumbers ? quizDisplay(q).o : q.o).map((o, oi) =>
        '<button class="opt exam-opt exact-opt' + (answers[i] === oi ? ' sel' : '') + '" data-opt="' + oi + '"' +
        ((expired[i] || locked[i]) ? ' disabled' : '') + '><b class="opt-letter">' + ['أ','ب','ج','د','هـ','و'][oi] +
        '</b><span>' + esc(o) + '</span></button>').join('') + '</div>' +
      '<div class="exact-quiz-nav">' +
        '<button class="exact-btn glass" id="prevQ" ' + ((i === 0 || timed) ? 'disabled title="في وضع وقت لكل سؤال مفيش رجوع"' : '') + '>السابق</button>' +
        (i < questions.length - 1
          ? '<button class="exact-btn grad" id="nextQ">التالي</button>'
          : '<button class="exact-btn grad" id="finishQ">إنهاء وتصحيح</button>') + '</div>' +
      (i < questions.length - 1 ? '<button class="btn gold exact-submit" id="finishQ2">سلّم دلوقتي وصحّح</button>' : '') +
      '<div class="ce-dots exam-dots exact-dots">' + questions.map((x, di) =>
        '<button type="button" class="ce-dot' + (di === i ? ' on' : '') + (answers[di] !== null ? ' done' : '') +
        (locked[di] ? ' locked' : '') +
        (marked.has(di) ? ' marked' : '') + '" data-exam-dot="' + di + '"' +
        ((timed && di !== i) ? ' disabled' : '') + '>' + fmt(di + 1) + '</button>').join('') + '</div>' +
      (timed ? '<p class="exact-timed-note">وضع وقت لكل سؤال: أول ما تدوس «التالي» أو الوقت يخلص، السؤال بيتقفل ومفيش رجوع ليه.</p>' : '') +
      '</div>' + exactDock('quiz');
    { const el = $('#examTimer'); if (el) el.textContent = 'الوقت ' + fmtClock(left !== null ? Math.max(0, left) : Math.floor((Date.now() - startedAt) / 1000)); }
    armQuestionTimer();
    const optBtns = main.querySelectorAll('[data-opt]');
    const answeredEl = main.querySelector('#examAnswered');
    main.querySelectorAll('[data-exam-dot]').forEach(b =>
      b.onclick = () => { if (timed) return; i = +b.dataset.examDot; draw(); window.scrollTo(0, 0); });
    optBtns.forEach(b => b.addEventListener('click', () => {
      if (expired[i] || locked[i]) return;
      const v = +b.dataset.opt;
      if (answers[i] === v) return;
      answers[i] = v;
      /* timed mode: the clock keeps running after selecting — pressing
         «التالي» locks it, timeout locks + auto-advances. */
      optBtns.forEach(x => x.classList.toggle('sel', x === b));
      const doneN = answers.filter(a => a !== null).length;
      if (answeredEl) answeredEl.textContent = 'جاوبت ' + numW(doneN) + ' / ' + numW(questions.length);
      const seg = main.querySelector('[data-segment="' + i + '"]'); if (seg) seg.classList.add('done');
      const dot = main.querySelector('[data-exam-dot="' + i + '"]'); if (dot) dot.classList.add('done');
    }));
    const markBtn = $('#markQ');
    if (markBtn) markBtn.onclick = () => {
      if (marked.has(i)) marked.delete(i); else marked.add(i);
      markBtn.classList.toggle('on', marked.has(i));
      markBtn.textContent = marked.has(i) ? 'معلّم للمراجعة' : 'علّم للمراجعة';
      const dot = main.querySelector('[data-exam-dot="' + i + '"]');
      if (dot) dot.classList.toggle('marked', marked.has(i));
    };
    const prev = $('#prevQ'), next = $('#nextQ');
    if (prev) prev.onclick = () => { if (timed || i === 0) return; i--; draw(); window.scrollTo(0, 0); };
    if (next) next.onclick = () => {
      if (timed) { advanceLocked(); return; }
      i++; draw(); window.scrollTo(0, 0);
    };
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
    if (timed) locked.fill(true);
    finish();
  }
  function finish() {
    if (finished) return; finished = true;
    clearActiveTest(guardToken);
    clearInterval(timerId); clearInterval(qTimerId);
    const score = questions.reduce((s, q, qi) => s + (answers[qi] === q.c ? 1 : 0), 0);
    if (onFinish) onFinish(score, answers);
    main.innerHTML = '<div class="exact-screen">' + exactTop('نتيجتك', title) + '<div class="view"><h2 class="title">نتيجتك في ' + esc(title) + '</h2>' +
      '<div class="panel center"><div class="big-score">' + score + ' / ' + questions.length + '</div>' +
      '<p class="muted">' + (score / questions.length >= 0.85 ? 'ممتاز يا بطل!' : score / questions.length >= 0.6 ? 'كويس، كمّل وراجع أخطاءك' : 'راجع الشرح تحت وحاول تاني، هتتحسن') + '</p></div>' +
      (note ? '<div class="q-note">' + esc(note) + '</div>' : '') +
      '<h3 style="margin:14px 0 10px">المراجعة الكاملة</h3>' +
      questions.map((q, qi) => reviewCard(q, answers[qi],
        { label: 'سؤال ' + (qi + 1), expired: expired[qi], roundNumbers })).join('') +
      ((essays && essays.length) ? '<h3 style="margin:14px 0 10px">الأسئلة المقالية وحلولها</h3>' + essays.map(es => '<div class="panel review"><div class="qhead"><span>سؤال مقالي ' + esc(es.n) + '</span></div><div class="qtext">' + esc(es.question) + '</div>' + (es.figure ? '<img class="qfig" src="' + es.figure + '" alt="رسمة السؤال" loading="lazy">' : '') + explHTML(es.solution) + '</div>').join('') : '') +
      (backView ? '<button class="btn" data-go="' + backView + '">' + esc(backLabel || 'رجوع') + '</button>' : '') +
      '<button class="btn ghost" data-go="home">رجوع للرئيسية</button></div></div>' + exactDock('quiz');
    window.scrollTo(0, 0);
  }
  timerId = setInterval(tick, 1000);
  draw();
}
function mistakeId(m) {
  return String((m && m.q) || '').slice(0, 120) + '|' + (+(m && m.at) || 0);
}
function normalizedMistakesRemoved(list) {
  const byId = new Map();
  (Array.isArray(list) ? list : []).forEach(r => {
    if (!r || !r.id) return;
    const id = String(r.id).slice(0, 160), at = +r.at || 0;
    if (!byId.has(id) || at > byId.get(id)) byId.set(id, at);
  });
  return [...byId.entries()].map(([id, at]) => ({ id, at }))
    .sort((a, b) => b.at - a.at).slice(0, 1000);
}
function recordMistakesRemoved(items) {
  const now = Date.now();
  const removed = normalizedMistakesRemoved([
    ...(Array.isArray(items) ? items : []).map(m => ({ id: mistakeId(m), at: now })),
    ...store.get('mistakesRemoved', []),
  ]);
  store.set('mistakesRemoved', removed);
  return removed;
}
function saveMistakes(subjectName, questions, answers) {
  const list = store.get('mistakes', []);
  questions.forEach((q, qi) => { if (answers[qi] !== q.c)
    list.unshift({ subject: subjectName, q: q.q, o: q.o, c: q.c, e: q.e || '', figure: q.figure || null, mine: answers[qi], at: Date.now() }); });
  store.set('mistakes', list.slice(0, 500));
}
function bumpStats(score, total, subjectName) {
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  s.exams++; s.answered += total; s.correct += score; s.points += score * 10;
  store.set('stats', s);
  if (subjectName) {
    const by = store.get('subjectStats', {});
    const cur = by[subjectName] || { answered: 0, correct: 0 };
    cur.answered += total; cur.correct += score; by[subjectName] = cur;
    store.set('subjectStats', by);
  }
}

function markSolvedQuestions(code, path, questions, answers) {
  const qids = questions.filter((q, qi) => answers[qi] !== null && q.qid).map(q => q.qid);
  if (!qids.length) return;
  const paths = Array.isArray(path) ? path : (path ? [path] : []);
  post('/api/questions/solved', { subject: code, paths, qids }).catch(() => {});
}
function noRepeatNote(d, requested) {
  const n = d && d.noRepeat;
  if (!n) return '';
  if (n.reset) return 'خلصت كل أسئلة الاختيار ده قبل كده، فبدأنا دورة جديدة. الأسئلة مش هتتكرر لحد ما تخلصها تاني.';
  if (d.questions.length < requested)
    return 'دي آخر ' + fmt(d.questions.length) + ' أسئلة جديدة في الاختيار ده. بعد ما تخلصهم، الدورة هتتصفر وتبدأ من الأول.';
  if (n.remainingNew > 0)
    return 'الأسئلة اللي حلتها قبل كده مش هتتكرر. لسه باقي ' + fmt(n.remainingNew) + ' سؤال جديد بعد الاختبار ده.';
  return 'دي آخر أسئلة جديدة في الاختيار ده. بعد ما تخلصهم، الدورة هتتصفر وتبدأ من الأول.';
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
      const selectedPath = pathSel.value || null;
      const d = await api('/api/questions?' + qs);
      if (!d.questions.length) { $('#quizErr').innerHTML = errBox('لا توجد أسئلة مطابقة لاختيارك بعد، جرّب درس أو صعوبة تانية.'); return; }
      const sName = data.subjects[code].name;
      runExam({ title: 'اختبار ' + sName, questions: d.questions, minutes: minutes || null, roundNumbers: true,
        note: noRepeatNote(d, +count),
        onFinish: (score, answers) => { saveMistakes(sName, d.questions, answers); bumpStats(score, d.questions.length, sName);
          markSolvedQuestions(code, selectedPath, d.questions, answers);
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
      '<div class="panel exam-qcard"><div class="qtext">' + esc(q.q) + '</div>' + (q.figure ? '<img class="qfig" id="qFig" src="' + q.figure + '" alt="رسمة السؤال">' : '') +
      q.o.map((o, oi) => '<button class="opt exam-opt' + (answers[i] === oi ? ' sel' : '') + '" data-opt="' + oi + '"' +
        (expired[i] ? ' disabled' : '') + '><b class="opt-letter">' + ['أ','ب','ج','د','هـ','و'][oi] + '</b><span>' + esc(o) + '</span></button>').join('') +
      '<div class="ce-dots exam-dots">' + questions.map((x, di) =>
        '<button type="button" class="ce-dot' + (di === i ? ' on' : '') + (answers[di] !== null ? ' done' : '') +
        '" data-duel-dot="' + di + '">' + fmt(di + 1) + '</button>').join('') + '</div></div>' +
      '<div class="row"><button class="btn ghost small" id="prevQ" ' + (i === 0 ? 'disabled' : '') + '>السابق</button>' +
      (i < questions.length - 1 ? '<button class="btn cyan small" id="nextQ">التالي</button>'
        : '<button class="btn small" id="sendAns">إرسال الإجابات</button>') + '</div><div id="duelErr"></div></div>';
    if (left !== null) { const el = $('#duelTimer'); if (el) el.textContent = fmtClock(Math.max(0, left)); }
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
    main.querySelectorAll('[data-duel-dot]').forEach(b =>
      b.onclick = () => { i = +b.dataset.duelDot; draw(); window.scrollTo(0, 0); });
  }
  if (left !== null) timerId = setInterval(() => {
    const el = $('#duelTimer');
    if (el) el.textContent = fmtClock(Math.max(0, left));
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
  main.innerHTML = '<button class="back" data-back-step="1">→ رجوع</button>' +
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
  main.innerHTML = head('الكتب', 'ابحث بالعنوان أو صفّي بالمادة والتصنيف والنظام، وحمّل الكتاب مباشرة من المنصة.') +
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
          ((b.proxy_url || b.download_url) ? '<a class="dl" href="' + esc(b.proxy_url || b.download_url) + '" download="' + esc(b.file_name || '') +
            '" data-proxy-url="' + esc(b.proxy_url || '') + '" data-dl-url="' + esc(b.download_url || '') +
            '" data-dl-name="' + esc(b.file_name || '') + '" data-dl-size="' + esc(b.size_mb || '') + '">تحميل</a>' : '') +
          '</div>' +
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
    while (true) {
      if (peek() === '*' || peek() === '/' || peek() === '%') { const op = s[pos++]; const r = parseFactor();
        v = op === '*' ? v * r : op === '/' ? v / r : v % r; }
      else if (peek() === '(' || /[0-9a-zπ]/.test(peek() || '')) { v = v * parseFactor(); }
      else break;
    } return v; }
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
    const f = /^(sinh|cosh|tanh|asin|acos|atan|sin|cos|tan|sec|csc|cot|sqrt|cbrt|log2|log|ln|exp|abs|floor|ceil|round|pi|e)\b/.exec(s.slice(pos));
    if (f) { pos += f[0].length;
      if (f[0] === 'pi') return Math.PI;
      if (f[0] === 'e') return Math.E;
      if (peek() !== '(') throw new Error('افتح قوس بعد ' + f[0]);
      pos++; const v = parseExpr(); if (peek() !== ')') throw new Error('قوس ناقص'); pos++;
      const rad = DEG ? v * Math.PI / 180 : v;
      const inv = DEG ? 180 / Math.PI : 1;
      return { sin: Math.sin(rad), cos: Math.cos(rad), tan: Math.tan(rad),
        sec: 1/Math.cos(rad), csc: 1/Math.sin(rad), cot: 1/Math.tan(rad),
        sinh: Math.sinh(v), cosh: Math.cosh(v), tanh: Math.tanh(v),
        asin: Math.asin(v) * inv, acos: Math.acos(v) * inv,
        atan: Math.atan(v) * inv, sqrt: Math.sqrt(v), cbrt: Math.cbrt(v),
        log: Math.log10(v), log2: Math.log2(v), ln: Math.log(v), exp: Math.exp(v),
        abs: Math.abs(v), floor: Math.floor(v), ceil: Math.ceil(v), round: Math.round(v) }[f[0]]; }
    throw new Error('تعبير غير صالح');
  }
  const v = parseExpr();
  if (pos !== s.length) throw new Error('تعبير غير صالح');
  if (!Number.isFinite(v)) throw new Error('النتيجة غير معرفة');
  return Math.round(v * 1e10) / 1e10;
}
function viewCalc() {
  const keys = [
    ['C','clear'],['⌫','back'],['(', '('],[')',')'],['÷','÷'],
    ['sin','sin('],['cos','cos('],['tan','tan('],['π','π'],['×','×'],
    ['sin⁻¹','asin('],['cos⁻¹','acos('],['tan⁻¹','atan('],['e','e'],['−','−'],
    ['√','sqrt('],['∛','cbrt('],['x²','^2'],['xʸ','^'],['+','+'],
    ['log','log('],['ln','ln('],['10ˣ','10^('],['eˣ','exp('],['%','/100'],
    ['7','7'],['8','8'],['9','9'],['1/x','inv'],['!','!'],
    ['4','4'],['5','5'],['6','6'],['|x|','abs('],['mod','%'],
    ['1','1'],['2','2'],['3','3'],['ANS','ans'],['=','='],
    ['0','0'],['.','.'],['DEG','deg'],['floor','floor('],['ceil','ceil(']];
  main.innerHTML = head('آلة حاسبة علمية', 'كل العمليات: مثلثات وعكسها، لوغاريتمات، قوى وجذور، مضروب ونسبة. اضغط الأزرار.') +
    '<div class="panel"><div class="calc-display" id="calcDisp">0</div>' +
    '<div class="calc-grid calc-grid-full" data-keep-emoji>' + keys.map(([label,k]) =>
      '<button type="button" data-k="' + esc(k) + '" class="' + (k === '=' ? 'eq' : '×÷−+^%!'.includes(k) ? 'op' : '') + '">' + esc(label) + '</button>').join('') +
    '</div><p class="muted" style="margin-top:10px">مثال: sin(30) + √9 + 2π — الضرب الضمني شغال.</p></div></div>';
  let expr = '', deg = true, ans = '';
  const disp = $('#calcDisp');
  const show = () => { disp.textContent = expr || '0'; };
  main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === 'clear') expr = '';
    else if (k === 'back') expr = expr.replace(/(sinh\(|cosh\(|tanh\(|asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|sec\(|csc\(|cot\(|sqrt\(|cbrt\(|log2\(|log\(|ln\(|exp\(|abs\(|floor\(|ceil\(|round\()$/, '').slice(0, -1) || expr.slice(0, -1);
    else if (k === 'deg') { deg = !deg; b.textContent = deg ? 'DEG' : 'RAD'; return; }
    else if (k === 'inv') expr = expr ? '1/(' + expr + ')' : '1/(';
    else if (k === 'ans') expr += ans;
    else if (k === '=') { try { const v = calcEval(expr, deg); ans = String(v); expr = String(v); }
      catch (e) { disp.textContent = e.message; return; } }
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
  let mode = 'solve'; /* حل بنفسي is the default; review stays available */
  const picked = {};   /* index -> chosen option (not yet confirmed) */
  const done = {};     /* index -> confirmed chosen option */
  function draw() {
    const list = store.get('mistakes', []);
    const toggle = list.length
      ? '<div class="row" style="margin:0 0 12px;gap:8px">' +
        '<button class="btn' + (mode === 'solve' ? '' : ' ghost') + '" id="mistakesSolveMode" style="flex:1">✍️ حل بنفسي</button>' +
        '<button class="btn' + (mode === 'review' ? '' : ' ghost') + '" id="mistakesReviewMode" style="flex:1">📖 مراجعة بالتفسير</button></div>'
      : '';
    let body = '';
    if (!list.length) {
      body = '<div class="panel center"><p class="muted">لسه مفيش أخطاء مسجلة — حل اختبار وهتظهر هنا لو غلطت</p></div>';
    } else if (mode === 'review') {
      body = list.map(m => reviewCard(m, m.mine, { label: m.subject || '' })).join('');
    } else {
      body = list.map((m, idx) => {
        if (done[idx] !== undefined) {
          const right = done[idx] === m.c;
          return reviewCard(m, done[idx], { label: m.subject || '' }) +
            (right
              ? '<div class="panel center"><p class="muted">جاوبتها صح 🎉 تشيلها من بنك أخطائك ولا تسيبها للمراجعة؟</p>' +
                '<div class="row" style="gap:8px"><button class="btn" data-mistake-remove="' + idx + '" style="flex:1">شيلها من بنك أخطائي</button>' +
                '<button class="btn ghost" data-mistake-keep="' + idx + '" style="flex:1">سيبها للمراجعة</button></div></div>'
              : '<div class="panel center"><button class="btn ghost" data-mistake-retry="' + idx + '">حاول تاني</button></div>');
        }
        return '<div class="panel review">' +
          '<div class="qhead"><span>' + esc(m.subject || '') + '</span><span class="verdict none">حل بنفسك</span></div>' +
          '<div class="qtext">' + esc(m.q) + '</div>' +
          (m.figure ? '<img class="qfig" src="' + m.figure + '" alt="رسمة السؤال" loading="lazy">' : '') +
          (m.o || []).map((o, oi) =>
            '<button type="button" class="opt" data-mistake-pick="' + idx + ':' + oi + '" style="display:block;width:100%;text-align:right;cursor:pointer' +
            (picked[idx] === oi ? ';outline:2px solid var(--accent,#7c5cff);outline-offset:-2px' : '') + '">' +
            optLetter(oi) + ') ' + esc(o) + '</button>').join('') +
          '<button class="btn" data-mistake-confirm="' + idx + '" style="margin-top:10px"' +
          (picked[idx] === undefined ? ' disabled' : '') + '>تأكيد الإجابة</button></div>';
      }).join('');
    }
    main.innerHTML = head('بنك أخطائي', 'الأسئلة اللي غلطت فيها بتتجمع هنا. حلها بنفسك الأول، والتفسير يظهر بعد ما تأكد إجابتك.') +
      toggle +
      (list.length ? '<button class="btn ghost" id="clearMistakes" style="margin:0 0 12px">مسح الكل</button>' : '') +
      body + '</div>';
    const sm = $('#mistakesSolveMode'), rm = $('#mistakesReviewMode');
    if (sm) sm.onclick = () => { mode = 'solve'; draw(); };
    if (rm) rm.onclick = () => { mode = 'review'; draw(); };
    const c = $('#clearMistakes');
    if (c) c.onclick = () => { if (confirm('تمسح كل أخطاءك المسجلة؟')) { recordMistakesRemoved(list); store.set('mistakes', []); viewMistakes(); } };
    main.querySelectorAll('[data-mistake-pick]').forEach(b => b.onclick = () => {
      const [idx, oi] = b.dataset.mistakePick.split(':').map(Number);
      picked[idx] = oi; draw();
    });
    main.querySelectorAll('[data-mistake-confirm]').forEach(b => b.onclick = () => {
      const idx = +b.dataset.mistakeConfirm;
      if (picked[idx] === undefined) return;
      done[idx] = picked[idx]; draw();
    });
    main.querySelectorAll('[data-mistake-retry]').forEach(b => b.onclick = () => {
      const idx = +b.dataset.mistakeRetry;
      delete done[idx]; delete picked[idx]; draw();
    });
    main.querySelectorAll('[data-mistake-keep]').forEach(b => b.onclick = () => {
      const idx = +b.dataset.mistakeKeep;
      delete done[idx]; delete picked[idx]; draw();
    });
    main.querySelectorAll('[data-mistake-remove]').forEach(b => b.onclick = () => {
      const idx = +b.dataset.mistakeRemove;
      const cur = store.get('mistakes', []);
      const target = list[idx];
      const at = cur.findIndex(m => m.q === target.q && m.at === target.at);
      if (at >= 0) cur.splice(at, 1);
      recordMistakesRemoved([target]);
      store.set('mistakes', cur);
      viewMistakes();
    });
  }
  draw();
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
    encodeURIComponent(link) + '&text=' + encodeURIComponent('منصة QuizGiant لتالتة ثانوي 2027 — بنك أسئلة وملخصات وكتب، جرّبها!') + '">مشاركة على تليجرام</a></div></div>';
  $('#copyInvite').onclick = (e) => { (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject())
    .then(() => { e.target.textContent = 'اتنسخ'; }).catch(() => prompt('انسخ الرابط:', link)); };
}
function viewGuide() {
  const rows = [
    ['اختبر نفسك', 'اختار مجموعة ومادة ودرس وصعوبة وعدد أسئلة، جاوب براحتك والتصحيح والشرح هيظهروا في الآخر، وأخطاءك بتتحفظ في بنك أخطائي.'],
    ['تحدي 1 ضد 1', 'اعمل غرفة وابعت رابط المشاركة لصاحبك، أو ادخل بالكود اللي يبعتهولك. النتيجة تظهر لما الاتنين يخلّصوا.'],
    ['الملخصات', 'مجموعة ← مادة ← درس، واضغط أي صفحة لعرضها ملء الشاشة مع زوم وتنقّل.'],
    ['الكتب', 'ابحث بالعنوان أو صفّي بالمادة والتصنيف والنظام، وحمّل الكتاب مباشرة من المنصة.'],
    ['النماذج الاسترشادية', 'نماذج رسمية لكل مادة، تحلها بالنماذج أو بالدرس أو بالباب وبمؤقت تختاره.'],
    ['امتحانات السنوات السابقة', 'امتحانات حقيقية مرتبة بالسنة والدور، وبالدرس أو بالباب زي النماذج.'],
    ['المقالي', 'قسم الأسئلة المقالية في كل المواد، بيفتح من الإدارة أو بصلاحية خاصة لطالب معين.'],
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
/* light/dark like QuizGiant QuizGiant (default dark, saved choice) */
(function theme() {
  const apply = (t) => { document.documentElement.dataset.theme = t; store.set('theme', t); };
  apply(store.get('theme', 'dark') === 'light' ? 'light' : 'dark');
  const btn = $('#themeBtn');
  if (btn) btn.addEventListener('click', () =>
    apply(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
})(); viewProfile(); };
}
function viewAdmin() {
  /* Replaced by viewAdmin3 below; kept only so the initial VIEWS map is
     valid before the hardened panel definition loads. */
  main.innerHTML = head('لوحة المطور') +
    '<div class="panel center"><p class="sub">اللوحة مقفولة.</p>' +
    '<button class="btn ghost" data-go="home">رجوع للرئيسية</button></div></div>';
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
    if (param === 'certificates') go('certificates');
    else if (param === 'chat') go('chat');
    else if (param === 'teacher') go('teacher');
    else if (/^ce_[A-Za-z0-9_-]{3,64}$/.test(param)) go('customexams', param.slice(3));
    else if (/^f_[A-Za-z0-9]{8}$/i.test(param)) go('friends', param.slice(2).toUpperCase());
    else if (/^g_[A-Za-z0-9]{6,10}$/i.test(param)) go('games', param);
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
  shield.innerHTML = '<div><b>المحتوى محمي</b><p>منصة QuizGiant — ارجع للمنصة للمتابعة</p></div>';
  document.body.appendChild(shield);
  let hideTimer = null;
  const showShield = (ms) => { shield.classList.add('on'); clearTimeout(hideTimer);
    hideTimer = setTimeout(() => shield.classList.remove('on'), ms || 1600); };
  const protOn = () => window.__protectionEnabled !== false;
  document.addEventListener('contextmenu', e => { if (protOn() && !e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('copy', e => { if (protOn() && !e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('cut', e => { if (protOn() && !e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (protOn()) e.preventDefault(); });
  document.addEventListener('selectstart', e => { if (protOn() && !e.target.closest('input,textarea')) e.preventDefault(); });
  document.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase();
    if (!protOn()) return;
    if (k === 'printscreen') { showShield(2500); try { const pr = navigator.clipboard && navigator.clipboard.writeText(''); if (pr && pr.catch) pr.catch(() => {}); } catch {} }
    if ((e.ctrlKey || e.metaKey) && ['c','x','s','p','u'].includes(k) && !e.target.closest('input,textarea')) e.preventDefault();
    if (k === 'f12') e.preventDefault();
  });
  document.addEventListener('visibilitychange', () => { if (protOn() && document.hidden) showShield(1200); });
  window.addEventListener('blur', () => { if (protOn()) showShield(900); });
  window.addEventListener('beforeprint', () => { if (protOn()) showShield(3000); });
})();


/* ---- app account: login persists on device, clear login/logout ---- */
async function appLogout(btn) {
  if (btn) btn.disabled = true;
  try { await post('/api/app-login/logout', {}); } catch {}
  store.set('appLogin', null); store.set('sessionToken', ''); store.set('profile', null);
  location.reload();
}
function accountPanelHTML() {
  if (me.appLogin)
    return '<div class="panel"><h3 class="admin-h">حساب التطبيق</h3>' +
      '<p class="muted">✅ مسجل دخولك يا ' + esc(me.name) + ' — حسابك محفوظ على الجهاز ده — سجلت مرة واحدة بس ومش هيطلب كود تاني كل ما تفتح التطبيق.</p>' +
      '<button type="button" class="btn ghost small" id="profileLogoutBtn">تسجيل الخروج</button></div>';
  if (inTelegram())
    return '<div class="panel"><h3 class="admin-h">حساب التطبيق</h3>' +
      '<p class="muted">✅ داخل من تيليجرام بحسابك. في تطبيق QuizGiant سجل مرة واحدة بس بكود من البوت الرسمي (من غير باسورد) وهيتحفظ دخولك على الجهاز، ومش هتحتاج الكود تاني.</p>' +
      '</div>';
  return '<div class="panel"><h3 class="admin-h">حساب التطبيق</h3>' +
    '<p class="muted">مش مسجل دخولك في التطبيق.</p>' +
    '<button type="button" class="btn gold small" id="profileLoginBtn">تسجيل الدخول</button></div>';
}
function wireAccountPanel() {
  const out = $('#profileLogoutBtn'); if (out) out.onclick = () => appLogout(out);
  const inn = $('#profileLoginBtn'); if (inn) inn.onclick = () => viewAppLogin();
}
function applyAppLogin(d) {
  if (String(me.id || '') !== String(d.me.id || '')) {
    store.set('profile', null);
    try { profileCache = null; } catch {}
  }
  if (d.session) store.set('sessionToken', d.session);
  store.set('appLogin', { id: d.me.id, name: d.me.name, username: d.me.username,
    photo: d.me.photo || '', savedAt: Date.now() });
  me = { id: String(d.me.id), username: d.me.username || '', photo: d.me.photo || '',
    name: d.me.name, appLogin: true };
  window.__qbOwnerSelf = !!(d.me.verification && d.me.verification.owner);
  window.__qbOwnerBadgeType = (d.me.verification && d.me.verification.badgeType) || 'none';
  store.set('name', d.me.name);
  if (window.__sessionTick) window.__sessionTick(true);
  const pending = window.__pendingGo; window.__pendingGo = null;
  if (pending) go(pending[0], pending[1]); else go('home');
}
/* ---- APK download + bot-code login card (home) ---- */
function pwaCardHTML() {
  const standalone = isStandaloneApp();
  const loggedIn = !!me.appLogin;
  if (standalone && loggedIn)
    return '<section class="panel pwa-card"><b>✅ إنت داخل تطبيق QuizGiant بحسابك</b>' +
      '<p class="muted">نفس حسابك ونقاطك وتقدمك زي البوت بالظبط، ودخولك محفوظ على الجهاز.</p>' +
      '<button type="button" class="btn ghost small" id="pwaLogoutBtn">تسجيل الخروج من التطبيق</button></section>';
  let html = '<section class="panel pwa-card" id="pwaCard"><b>📱 تطبيق QuizGiant على موبايلك</b>' +
    '<p class="muted">دوس الزر وهيوصلك ملف التطبيق في البوت على تيليجرام، نزّله وثبّته على موبايلك، وبعدين سجل مرة واحدة بس بكود من البوت الرسمي — من غير باسورد — ودخولك هيتحفظ على جهازك بنفس حسابك.</p>' +
    '<a class="btn cyan small" href="/QuizGiant.apk?v=20261217-quizgiant-6" download="QuizGiant.apk" id="apkDownloadBtn">⬇️ نزّل تطبيق QuizGiant APK</a>';
  if (loggedIn) {
    html += '<p class="muted">✅ داخل بحسابك يا ' + esc(me.name) + ' — نفس النقاط والتقدم.</p>' +
      '<button type="button" class="btn ghost small" id="pwaLogoutBtn">تسجيل الخروج من التطبيق</button>';
  }
  return html + '</section>';
}
/* ---- first screen outside Telegram: bot-code login, fullscreen ---- */
function viewAppLogin() {
  document.body.classList.add('app-login-gate');
  const savedId = store.get('appLoginIdentifier', '');
  main.innerHTML =
    '<section class="app-login-screen" aria-label="تسجيل الدخول">' +
      '<div class="app-login-logo" id="appLoginLogo">' +
        (window.__logoURI ? '<img alt="QuizGiant" src="' + esc(window.__logoURI) + '">' : '<div class="logo-fallback">Q</div>') +
      '</div>' +
      '<h2 class="app-login-title">أهلاً بيك في QuizGiant</h2>' +
      '<p class="app-login-sub">ادخل بنفس حسابك اللي في البوت، بنقاطك وتقدمك زي ما هما.</p>' +
      '<div class="app-login-trust">' +
        '<img class="app-login-trust-icon" alt="" src="/icons3d/shield.webp?v=20261215-login-trust-1">' +
        '<div><b>دخول آمن — من غير باسورد خالص</b>' +
        '<p>مش هنطلب منك باسورد تيليجرام ولا كود تيليجرام أبداً. الكود اللي هنا 6 أرقام بيوصلك من البوت الرسمي بس ' +
        '<a href="https://t.me/QuestionBank_1bot" target="_blank" rel="noopener" dir="ltr">@QuestionBank_1bot</a>، ' +
        'صالح 10 دقايق وبيشتغل مرة واحدة. <b>متبعتش الكود لأي حد</b>، حتى لو قالك إنه من الإدارة — الإدارة مش هتطلبه منك أبداً.</p>' +
        '<p><b>تسجيل الدخول مرة واحدة بس:</b> بعد ما تدخل، حسابك بيتحفظ على جهازك ومش هنطلب الكود تاني كل مرة تفتح التطبيق.</p>' +
        '<p class="app-login-why">ليه الكود؟ عشان نتأكد إنك صاحب الحساب فعلاً، ونفتحلك نفس نقاطك وتقدمك اللي في البوت.</p></div>' +
      '</div>' +
      '<ol class="app-login-steps">' +
        '<li><b>١</b><span>اكتب يوزر تيليجرام بتاعك بس — من غير أي باسورد</span></li>' +
        '<li><b>٢</b><span>دوس «ابعتلي الكود» وهيوصلك في البوت الرسمي <span dir="ltr">@QuestionBank_1bot</span></span></li>' +
        '<li><b>٣</b><span>اكتب الكود هنا في التطبيق بنفسك ودوس «دخول» — وخلاص، مرة واحدة بس</span></li>' +
      '</ol>' +
      '<label class="app-login-label" for="pwaIdentifier">يوزر تيليجرام (مش باسورد)</label>' +
      '<input id="pwaIdentifier" class="pwa-input app-login-input" dir="ltr" autocomplete="username" ' +
        'autocapitalize="none" spellcheck="false" placeholder="@username" value="' + esc(savedId) + '">' +
      '<button type="button" class="btn cyan app-login-btn" id="pwaRequestBtn">ابعتلي الكود في البوت الرسمي</button>' +
      '<label class="app-login-label" for="pwaCode">الكود اللي وصلك من <span dir="ltr">@QuestionBank_1bot</span> — اكتبه هنا بس ومتشاركهوش مع حد</label>' +
      '<input id="pwaCode" class="pwa-input app-login-input app-login-code" dir="ltr" inputmode="numeric" ' +
        'autocomplete="one-time-code" maxlength="6" placeholder="------" aria-label="كود الدخول 6 أرقام">' +
      '<button type="button" class="btn gold app-login-btn" id="pwaVerifyBtn">دخول — مرة واحدة ويتحفظ على جهازي</button>' +
      '<p class="app-login-msg" id="pwaLoginMsg" role="status"></p>' +
      '<p class="muted app-login-note">لازم تكون بدأت البوت الرسمي <span dir="ltr">@QuestionBank_1bot</span> قبل كده ودخلت المنصة منه مرة واحدة على الأقل. ' +
        'لسه ما عملتش كده؟ <a href="https://t.me/QuestionBank_1bot" target="_blank" rel="noopener">افتح البوت الأول</a></p>' +
      (isStandaloneApp() ? '' :
        '<a class="btn cyan app-login-btn" href="/QuizGiant.apk?v=20261217-quizgiant-6" download="QuizGiant.apk" id="apkDownloadBtn">نزّل تطبيق QuizGiant APK</a>') +
    '</section>';
  wirePwaCard();
  const idEl = $('#pwaIdentifier');
  if (idEl && !savedId) { try { idEl.focus({ preventScroll: true }); } catch {} }
}
function wirePwaCard() {
  const apkBtn = $('#apkDownloadBtn');
  if (apkBtn) apkBtn.onclick = (e) => {
    /* direct QuizGiant.apk download from the platform */
  };
  const logoutBtn = $('#pwaLogoutBtn');
  if (logoutBtn) logoutBtn.onclick = () => appLogout(logoutBtn);
  const msg = $('#pwaLoginMsg');
  const identifier = () => ($('#pwaIdentifier') && $('#pwaIdentifier').value || '').trim();
  const requestBtn = $('#pwaRequestBtn');
  if (requestBtn) requestBtn.onclick = async () => {
    if (!identifier()) { if (msg) msg.textContent = 'اكتب يوزر تيليجرام الأول'; return; }
    requestBtn.disabled = true;
    store.set('appLoginIdentifier', identifier());
    try { const d = await post('/api/app-login/request', { identifier: identifier() });
      if (msg) msg.textContent = d.message || 'شوف البوت الرسمي @QuestionBank_1bot في تيليجرام، الكود هيوصلك هناك — اكتبه هنا بس ومتشاركهوش مع حد';
      const codeEl = $('#pwaCode'); if (codeEl) codeEl.focus();
    } catch (e) { if (msg) msg.textContent = e.message; }
    requestBtn.disabled = false;
  };
  const idInput = $('#pwaIdentifier'), codeInput = $('#pwaCode');
  if (idInput && requestBtn) idInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); requestBtn.click(); } });
  const verifyBtn = $('#pwaVerifyBtn');
  if (codeInput && verifyBtn) codeInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); verifyBtn.click(); } });
  if (verifyBtn) verifyBtn.onclick = async () => {
    const code = ($('#pwaCode') && $('#pwaCode').value || '').trim();
    if (!identifier() || !code) { if (msg) msg.textContent = 'اكتب اليوزر والكود اللي وصلك في البوت'; return; }
    verifyBtn.disabled = true;
    try { const d = await post('/api/app-login/verify', { identifier: identifier(), code, deviceId });
      applyAppLogin(d);
    } catch (e) { if (msg) msg.textContent = e.message; verifyBtn.disabled = false; }
  };
}

/* session registration (developer panel sees name/username/id) */
if (!me.appLogin) me.username = '';
try { const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user; if (u) me.username = u.username || ''; } catch {}
if (!me.id) { me.anon = store.get('anon', ''); if (!me.anon) { me.anon = 'anon-' + Math.random().toString(36).slice(2, 12); store.set('anon', me.anon); } }
window.__sessionTick = function (heartbeat) {
  return post('/api/session', { tg_id: me.id, anon_id: me.anon || '', name: me.name,
    username: me.username, initData: (tg && tg.initData) || '', heartbeat: !!heartbeat })
    .then(d => {
      if (d && d.banned) showBanned();
      if (d && d.session) store.set('sessionToken', d.session);
      if (me.appLogin && d && d.me) store.set('appLogin', { id: me.id, name: displayNameOrStudent(d.me.name || me.name),
        username: me.username || '', photo: d.me.photo || me.photo || '',
        savedAt: Date.now() });
      if (d && d.me && d.me.photo) me.photo = d.me.photo;
      if (d && d.me) { const wasOwner = window.__qbOwnerSelf;
        window.__qbOwnerSelf = !!(d.me.verification && d.me.verification.owner);
        window.__qbOwnerBadgeType = (d.me.verification && d.me.verification.badgeType) || 'none';
        }
      if (d && d.me && d.me.name) { me.name = displayNameOrStudent(d.me.name); store.set('name', me.name);
        if (profileCache && profileCache.name !== me.name) {
          profileCache = Object.assign({}, profileCache, { name: me.name });
          store.set('profile', profileCache); } }
      if (d && d.me && d.me.friendCode) {
        store.set('friendCode', d.me.friendCode);
        store.set('friendLink', d.me.friendLink || ''); }
      if (window.__onPendingInvite) window.__onPendingInvite(d && d.pendingInvite);
      if (window.__onActiveChallenge) window.__onActiveChallenge(d && d.activeChallenge);
      if (window.__onSessionData) window.__onSessionData(d);
      return d;
    }).catch(() => null);
};
window.__sessionTick(false);
setInterval(() => { if (!document.hidden) window.__sessionTick(true); }, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) window.__sessionTick(true); });
window.addEventListener('focus', () => window.__sessionTick(true));
window.addEventListener('pageshow', () => window.__sessionTick(true));
const myId = () => me.id || me.anon || '';

/* premium lesson picker: real lesson names grouped by chapter */
function lessonPickerHTML(subject, multi) {
  const chapters = (subject && subject.chapters) || [];
  if (!chapters.length) return '<p class="muted">كل الدروس</p>';
  return (multi ? '<p class="muted lesson-multi-hint">اختار درس واحد أو أكتر، أو سيب «كل الدروس».</p>' : '') +
    '<div class="lesson-box" id="lessonBox">' +
    '<button type="button" class="lesson-item on" data-path=""><b>كل الدروس</b><span>' + fmt(subject.count) + ' سؤال</span></button>' +
    chapters.map(ch => (ch.lessons.length > 1 && ch.name
        ? '<div class="lesson-chapter">' + esc(ch.name) + '</div>' : '') +
      ch.lessons.map(l => '<button type="button" class="lesson-item" data-path="' + esc(l.path) + '" data-lcount="' + (+l.count || 0) + '">' +
        '<b>' + esc(l.name) + '</b><span>' + fmt(l.count) + ' سؤال</span></button>').join('')).join('') + '</div>' +
    (multi ? '<p class="muted" id="lessonSelInfo"></p>' : '');
}
function wireLessonPicker(box, multi, onChange) {
  /* multi-select lessons (Seif 2026-12-15): «كل الدروس» is exclusive;
     tapping lessons toggles them, and unselecting the last one falls
     back to «كل الدروس» so a quiz always has a valid scope */
  const selected = new Set();
  const allBtn = box.querySelector('[data-path=""]');
  const info = document.getElementById('lessonSelInfo');
  function paint() {
    box.querySelectorAll('.lesson-item').forEach(x =>
      x.classList.toggle('on', x === allBtn ? selected.size === 0 : selected.has(x.dataset.path)));
    if (info) {
      if (!selected.size) info.textContent = 'المختار: كل الدروس';
      else {
        let total = 0;
        box.querySelectorAll('.lesson-item.on').forEach(x => { total += +x.dataset.lcount || 0; });
        info.textContent = 'المختار: ' + fmt(selected.size) + (selected.size === 1 ? ' درس' : ' دروس') +
          ' — ' + fmt(total) + ' سؤال متاح فيهم';
      }
    }
  }
  box.addEventListener('click', e => { const b = e.target.closest('[data-path]'); if (!b) return;
    if (!b.dataset.path) selected.clear();
    else if (selected.has(b.dataset.path)) selected.delete(b.dataset.path);
    else { if (!multi) selected.clear(); selected.add(b.dataset.path); }
    paint(); if (onChange) onChange([...selected]); });
  paint();
  return multi ? () => [...selected] : () => [...selected][0] || '';
}

/* quiz with real lesson names */
async function viewQuiz2() {
  loading('بنجهّز المواد…');
  const data = await getSubjects();
  const subs = Object.values(data.subjects).filter(s => s.count > 0);
  main.innerHTML = head('اختبر نفسك', 'اختار المجموعة والمادة والدرس باسمه الحقيقي، والتصحيح بعد ما تخلّص خالص.') +
    '<div class="quiz-setup">' +
    '<div class="quiz-hero"><img class="quiz-hero-ic" alt="" src="/icons3d/clipboard.webp?v=20261215-ai-teacher-1">' +
    '<div><b>اختبارات ثابتة كل واحد 20 سؤال</b><span>كل درس ومستوى متقسمين اختبار 1 و2 و3...، والتصحيح والشرح كامل في الآخر.</span></div>' +
    '<img class="quiz-hero-ic quiz-hero-ic2" alt="" src="/icons3d/target.webp?v=20261215-ai-teacher-1"></div>' +
    '<div class="panel quiz-panel">' +
    '<div class="chips quiz-modes" id="quizModeChips">' +
    '<button type="button" class="chip on" data-quiz-mode="packs">اختبارات ثابتة 20</button>' +
    '<button type="button" class="chip" data-quiz-mode="free">اختبار حر</button></div>' +
    '<div class="quiz-step"><span class="quiz-step-n">١</span><label class="f">المجموعة</label></div>' +
    '<div class="chips quiz-grps" id="grpChips">' +
    data.groups.map((g, gi) => '<button class="chip' + (gi === 0 ? ' on' : '') + '" data-grp="' + esc(g) + '">' + esc(g) + '</button>').join('') + '</div>' +
    '<div class="quiz-step"><span class="quiz-step-n">٢</span><label class="f">المادة</label></div>' +
    '<div class="quiz-subjects" id="subjChips"></div>' +
    '<div class="quiz-step"><span class="quiz-step-n">٣</span><label class="f">الدروس بأسمائها الحقيقية (درس أو أكتر)</label></div>' +
    '<div id="lessonSlot"></div>' +
    '<div class="quiz-step"><span class="quiz-step-n">٤</span><label class="f">الصعوبة وعدد الأسئلة والوقت</label></div>' +
    '<div class="chips quiz-diffs" id="diffChips">' +
    [['','الكل'],['easy','سهل'],['med','متوسط'],['hard','صعب']].map((d,di) =>
      '<button class="chip' + (di===0?' on':'') + '" data-diff="' + d[0] + '">' + d[1] + '</button>').join('') + '</div>' +
    '<div id="freeQuizControls" hidden>' +
    '<label class="f">عدد الأسئلة (اكتب أي رقم من 1 لـ 50)</label><div class="chips quiz-counts" id="qCountChips">' +
    [5,10,15,20,30,50].map(n => '<button type="button" class="chip' + (n===10?' on':'') + '" data-qcount="' + n + '">' + fmt(n) + ' سؤال</button>').join('') + '</div>' +
    '<input class="in quiz-count-in" id="qCount" type="number" inputmode="numeric" min="1" max="50" step="1" value="10" aria-label="عدد الأسئلة"></div>' +
    '<div id="fixedPacksSlot"></div>' +
    timerPickerHTML('quizTimer', 0) +
    '<div id="quizErr"></div><button class="btn quiz-start" id="startQuiz" hidden>' +
    '<img class="ic-inline3d" alt="" src="/icons3d/bolt.webp?v=20261215-ai-teacher-1">ابدأ الاختبار دلوقتي</button></div></div></div>';
  const qcBox = $('#qCountChips');
  if (qcBox) qcBox.addEventListener('click', e => { const b = e.target.closest('[data-qcount]'); if (!b) return;
    $('#qCount').value = b.dataset.qcount;
    qcBox.querySelectorAll('[data-qcount]').forEach(x => x.classList.toggle('on', x === b)); });
  const qcIn = $('#qCount');
  if (qcIn) qcIn.addEventListener('input', () => {
    if (qcBox) qcBox.querySelectorAll('[data-qcount]').forEach(x =>
      x.classList.toggle('on', x.dataset.qcount === qcIn.value.trim())); });
  wireTimerPicker('quizTimer');
  let group = data.groups[0], diff = '', code = '', getPaths = () => [],
    quizMode = 'packs', packFetchSeq = 0;
  const diffLabel = () => ({ easy: 'سهل', med: 'متوسط', hard: 'صعب' }[diff] || '');
  const lessonNameOf = (path) => {
    for (const ch of ((data.subjects[code] || {}).chapters || []))
      for (const l of (ch.lessons || [])) if (String(l.path) === String(path)) return l.name;
    return '';
  };
  async function startFixedPack(pack, btn) {
    const paths = getPaths();
    if (paths.length !== 1 || !diff || btn.disabled) return;
    btn.disabled = true;
    const oldText = btn.textContent;
    btn.textContent = 'بنجيب الأسئلة…';
    try {
      const qs = new URLSearchParams({ subject: code, path: paths[0], difficulty: diff, pack });
      const d = await api('/api/questions/pack?' + qs);
      if (!d.questions.length) throw new Error('الاختبار ده لسه فاضي.');
      const sName = data.subjects[code].name, lName = lessonNameOf(paths[0]);
      const timer = readTimerPicker('quizTimer');
      runExam({ title: 'الاختبار ' + fmt(pack) + ' — ' + sName,
        questions: d.questions, roundNumbers: true,
        totalSec: timer.totalSec, perQuestionSec: timer.perQuestionSec,
        note: lName + ' • مستوى ' + diffLabel() + ' • ' + fmt(d.count) + ' سؤال ثابتين في الاختبار ده.',
        backView: 'quiz', backLabel: 'رجوع للاختبارات',
        onFinish: (score, answers) => { saveMistakes(sName, d.questions, answers);
          bumpStats(score, d.questions.length, sName);
          markSolvedQuestions(code, paths, d.questions, answers);
          post('/api/questions/packs/result', { subject: code, path: paths[0],
            difficulty: diff, pack, score, total: d.questions.length }).catch(() => {});
          post('/api/activity', { tg_id: me.id, anon_id: me.anon||'', name: me.name,
            username: me.username, action:'quiz-pack:'+code+':'+paths[0]+':'+diff+':'+pack,
            score }).catch(()=>{}); } });
    } catch (e) {
      btn.disabled = false; btn.textContent = oldText;
      $('#quizErr').innerHTML = errBox(e);
    }
  }
  async function refreshFixedPacks() {
    const slot = $('#fixedPacksSlot');
    if (!slot) return;
    const seq = ++packFetchSeq;
    if (quizMode !== 'packs') { slot.innerHTML = ''; return; }
    const paths = getPaths();
    if (!code || paths.length !== 1 || !diff) {
      slot.innerHTML = '<div class="fixed-packs-hint"><b>اختر درسًا واحدًا ومستوى واحدًا</b>' +
        '<span>هتظهر هنا اختبارات الدرس الثابتة، كل اختبار 20 سؤالًا وآخر اختبار بالباقي.</span></div>';
      return;
    }
    slot.innerHTML = '<p class="muted"><span class="spin"></span> بنقسّم أسئلة الدرس اختبارات…</p>';
    try {
      const qs = new URLSearchParams({ subject: code, path: paths[0], difficulty: diff });
      const d = await api('/api/questions/packs?' + qs);
      if (seq !== packFetchSeq || quizMode !== 'packs') return;
      if (!d.packs.length) {
        slot.innerHTML = '<div class="fixed-packs-hint"><b>مفيش أسئلة في الدرس والمستوى دول لسه</b>' +
          '<span>جرّب مستوى تاني أو درس تاني.</span></div>';
        return;
      }
      const statusText = (p) => p.status === 'done'
        ? 'تم • أفضل نتيجة ' + fmt(p.bestScore) + '/' + fmt(p.bestTotal) +
          (p.attempts > 1 ? ' • آخر نتيجة ' + fmt(p.lastScore) + '/' + fmt(p.lastTotal) : '')
        : (p.status === 'started' ? 'بدأته قبل كده' : 'لم يبدأ');
      slot.innerHTML = '<div class="fixed-packs-head"><b>اختبارات ' + esc(lessonNameOf(paths[0])) +
        ' — ' + esc(diffLabel()) + '</b><span>' + fmt(d.total) + ' سؤال متقسمين ' +
        fmt(d.packs.length) + ' اختبار</span></div><div class="fixed-packs-grid">' +
        d.packs.map(p => '<div class="fixed-pack-card' + (p.status === 'done' ? ' done' : '') + '">' +
          '<b>الاختبار ' + fmt(p.number) + '</b><span>' + fmt(p.count) + ' سؤال</span>' +
          '<small>' + esc(statusText(p)) + '</small>' +
          '<button type="button" class="btn small" data-fixed-pack="' + p.number + '">' +
          (p.status === 'done' ? 'إعادة الاختبار' : 'ابدأ الاختبار') + '</button></div>').join('') + '</div>';
      slot.querySelectorAll('[data-fixed-pack]').forEach(btn =>
        btn.onclick = () => startFixedPack(+btn.dataset.fixedPack, btn));
    } catch (e) {
      if (seq === packFetchSeq) slot.innerHTML = errBox(e);
    }
  }
  function fillSubjects() {
    const list = subs.filter(s => s.group === group);
    code = list[0] && list[0].code;
    const SUBJ3D = { bio:'dna', chem:'tubes', phys:'atom', math_gen:'geometry', stat_lit:'geometry',
      arabic:'quill', eng:'speech', french:'speech', german:'speech', hist:'exam', geo:'target',
az_quran:'rehal', az_tafseer:'rehal', az_hadith:'bookshelf', az_tawheed:'beads',
      az_fiqh_hanafi:'bookshelf', az_fiqh_maliki:'bookshelf', az_fiqh_shafii:'bookshelf',
      az_mawareeth:'geometry', az_nahw:'quill', az_sarf:'quill', az_balagha:'quill', az_adab:'quill',
      az_glimpse:'target' };
    $('#subjChips').innerHTML = list.map((s,i) => '<button class="quiz-subj' + (i===0?' on':'') + '" data-subj="' + s.code + '">' +
      '<img class="quiz-subj-ic" alt="" loading="lazy" src="/icons3d/' + (SUBJ3D[s.code] || 'clipboard') + '.webp">' +
      '<b>' + esc(s.name) + '</b><span>' + fmt(s.count) + ' سؤال</span></button>').join('');
    fillLessons();
  }
  function fillLessons() {
    $('#lessonSlot').innerHTML = lessonPickerHTML(data.subjects[code], true);
    getPaths = wireLessonPicker($('#lessonBox'), true, refreshFixedPacks);
    refreshFixedPacks();
  }
  $('#grpChips').addEventListener('click', e => { const b = e.target.closest('[data-grp]'); if (!b) return;
    group = b.dataset.grp; main.querySelectorAll('[data-grp]').forEach(x => x.classList.toggle('on', x===b)); fillSubjects(); });
  $('#subjChips').addEventListener('click', e => { const b = e.target.closest('[data-subj]'); if (!b) return;
    code = b.dataset.subj; main.querySelectorAll('[data-subj]').forEach(x => x.classList.toggle('on', x===b)); fillLessons(); });
  $('#diffChips').addEventListener('click', e => { const b = e.target.closest('[data-diff]'); if (!b) return;
    diff = b.dataset.diff; main.querySelectorAll('[data-diff]').forEach(x => x.classList.toggle('on', x===b));
    refreshFixedPacks(); });
  $('#quizModeChips').addEventListener('click', e => {
    const b = e.target.closest('[data-quiz-mode]'); if (!b) return;
    quizMode = b.dataset.quizMode;
    main.querySelectorAll('[data-quiz-mode]').forEach(x => x.classList.toggle('on', x === b));
    $('#freeQuizControls').hidden = quizMode !== 'free';
    $('#startQuiz').hidden = quizMode !== 'free';
    $('#quizErr').innerHTML = '';
    refreshFixedPacks();
  });
  fillSubjects();
  $('#startQuiz').onclick = async (ev) => {
    if (!code) { $('#quizErr').innerHTML = errBox('اختار مادة الأول.'); return; }
    const startBtn = ev.currentTarget;
    if (startBtn.disabled) return;
    const requestedRaw = String($('#qCount').value || '').trim();
    if (!/^\d+$/.test(requestedRaw) || +requestedRaw < 1 || +requestedRaw > 50) {
      $('#quizErr').innerHTML = errBox('عدد الأسئلة لازم يكون رقم صحيح من 1 لـ 50، زي 12 أو 17 أو 45.');
      $('#qCount').focus(); return; }
    startBtn.disabled = true;
    const timer = readTimerPicker('quizTimer');
    $('#quizErr').innerHTML = '<p class="muted"><span class="spin"></span> بنجيب الأسئلة…</p>';
    try {
      const requested = +requestedRaw;
      const selectedPaths = getPaths();
      const qs = new URLSearchParams({ subject: code, count: requested });
      if (selectedPaths.length) qs.set('paths', selectedPaths.join(','));
      if (diff) qs.set('difficulty', diff);
      const d = await api('/api/questions?' + qs);
      if (!d.questions.length) { startBtn.disabled = false;
        $('#quizErr').innerHTML = errBox('لا توجد أسئلة مطابقة لاختيارك بعد.'); return; }
      const sName = data.subjects[code].name;
      runExam({ title: 'اختبار ' + sName, questions: d.questions, roundNumbers: true,
        totalSec: timer.totalSec, perQuestionSec: timer.perQuestionSec,
        note: noRepeatNote(d, requested),
        onFinish: (score, answers) => { saveMistakes(sName, d.questions, answers); bumpStats(score, d.questions.length, sName);
          markSolvedQuestions(code, selectedPaths, d.questions, answers);
          post('/api/activity', { tg_id: me.id, anon_id: me.anon||'', name: me.name, username: me.username, action:'quiz:'+code, score }).catch(()=>{}); } });
    } catch (e) { startBtn.disabled = false; $('#quizErr').innerHTML = errBox(e); }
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
  document.body.classList.add('exact45');
  const todayKey = new Date().toDateString();
  const pomoToday = store.get('pomoToday', { day: todayKey, sessions: 0, minutes: 0 });
  if (pomoToday.day !== todayKey) { pomoToday.day = todayKey; pomoToday.sessions = 0; pomoToday.minutes = 0; }
  main.innerHTML = '<div class="exact-screen pomo-screen">' +
    exactTop('بومودورو', 'ركز وذاكر من غير تشتيت') +
    '<div class="pomo-modes">' +
      '<button type="button" class="pomo-mode on" data-pomo-mode="25,5">تركيز 25</button>' +
      '<button type="button" class="pomo-mode" data-pomo-mode="5,5">راحة 5</button>' +
      '<button type="button" class="pomo-mode" data-pomo-mode="25,15">راحة طويلة 15</button></div>' +
    (meStats.fajr ? '<div class="okbox center">بركة الفجر شغالة دلوقتي (5–8 صباحاً): نقاطك مضاعفة 2x</div>' : '') +
    '<div class="panel" id="pomoStatsPanel"><div class="kv"><span>نقاطي</span><b>' + fmt(meStats.points) + '</b></div>' +
    '<div class="kv"><span>دقائق مذاكرة</span><b>' + fmt(meStats.studyMinutes) + '</b></div>' +
    '<div class="kv"><span>دورات مكتملة</span><b>' + fmt(meStats.cycles) + '</b></div>' +
    '<div class="kv"><span>الستريك</span><b>' + fmt(meStats.streak) + ' يوم' + (meStats.freezes ? ' • دروع: ' + fmt(meStats.freezes) : '') + '</b></div>' +
    (meStats.activeTitle ? '<div class="kv"><span>لقبي</span><b>' + esc(meStats.activeTitle) + '</b></div>' : '') + '</div>' +
    '<div class="panel pomo-main-panel"><p class="center muted">دعاء قبل المذاكرة: اللهم إني أسألك فهم النبيين وحفظ المرسلين، اللهم لا سهل إلا ما جعلته سهلاً.</p>' +
    '<div class="pomo-ring-wrap"><svg class="pomo-ring" viewBox="0 0 220 220" aria-hidden="true">' +
      '<defs><linearGradient id="pomoGrad" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#22D3EE"/><stop offset=".55" stop-color="#7C3AED"/>' +
      '<stop offset="1" stop-color="#EC4899"/></linearGradient></defs>' +
      '<circle class="pomo-ring-bg" cx="110" cy="110" r="96"/>' +
      '<circle class="pomo-ring-fg" id="pomoRing" cx="110" cy="110" r="96"/></svg>' +
      '<div class="pomo-ring-center"><img alt="" src="/icons3d/bolt.webp?v=' + ASSET_V + '">' +
      '<div class="pomo-time" id="pomoTime">25:00</div>' +
      '<p class="pomo-phase" id="pomoPhase">جلسة تركيز</p></div></div>' +
    '<div class="pomo-controls">' +
      '<button type="button" class="pomo-ctrl" id="pResetTop" aria-label="إلغاء الجلسة">' + icon('x') + '</button>' +
      '<button type="button" class="pomo-ctrl main" id="pToggle" aria-label="ابدأ أو أوقف مؤقتاً">' +
        '<span id="pToggleIcon">' + icon('play') + '</span></button>' +
      '<button type="button" class="pomo-ctrl" id="pRestart" aria-label="إعادة الجلسة">' + icon('refresh') + '</button></div>' +
    '<div class="exact-glass pomo-today"><div class="pomo-today-head"><b>جلسات النهاردة</b>' +
      '<span id="pomoTodayCount">' + numW(pomoToday.sessions) + ' من 4</span></div>' +
      '<div class="pomo-today-bars">' + [0,1,2,3].map(i =>
        '<i class="' + (i < pomoToday.sessions ? 'done' : '') + '"></i>').join('') + '</div>' +
      '<small id="pomoTodayText">' + (pomoToday.minutes
        ? 'ذاكرت ' + numW(pomoToday.minutes) + ' دقيقة النهاردة، فاضل جلسة وتكمل هدفك'
        : 'ابدأ أول جلسة تركيز النهاردة يا بطل') + '</small></div>' +
    '<div class="exact-glass pomo-subject"><img alt="" id="pomoSubjectIcon" src="/icons3d/dna.webp?v=' + ASSET_V + '">' +
      '<span><b>المادة الحالية: <span id="pomoSubjectName">مذاكرة عامة</span></b>' +
      '<small id="pomoSubjectSub">اختار مهمة الجلسة من تحت</small></span>' +
      '<button type="button" class="chip" id="pomoChangeSubject">غيّر</button></div>' +
    '<div class="progress" hidden><i id="pomoBar" style="width:0%"></i></div>' +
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
    '<div class="panel"><h3 style="margin-bottom:8px">توب 10 التركيز</h3><div id="topSlot"><p class="muted">بنحمّل…</p></div></div></div>' + exactDock('pomodoro');
  let bet = 0, dumps = [], left = null, totalSec = 0, phase = 'focus', running = false, betPlaced = 0;
  const show = () => { const el = $('#pomoTime'); if (!el) return;
    const focusMin = parseFloat($('#pFocus').value) || 25;
    el.textContent = left === null
      ? String(Math.floor(focusMin)).padStart(2,'0') + ':00'
      : String(Math.floor(left/60)).padStart(2,'0') + ':' + String(left%60).padStart(2,'0');
    $('#pomoPhase').textContent = left === null ? 'جلسة تركيز — جاهز؟'
      : phase === 'focus' ? 'جلسة تركيز · ' + ($('#pTask').value.trim() || 'مذاكرة عامة')
      : 'وقت الراحة';
    const frac = (left !== null && totalSec) ? Math.max(0, Math.min(1, left / totalSec)) : 1;
    const ring = $('#pomoRing');
    if (ring) { const C = 2 * Math.PI * 96;
      ring.style.strokeDasharray = C; ring.style.strokeDashoffset = C * (1 - frac); }
    const bar = $('#pomoBar');
    if (bar) bar.style.width = totalSec && left !== null ? Math.round((1 - left/totalSec) * 100) + '%' : '0%';
    const ti = $('#pToggleIcon');
    if (ti) ti.innerHTML = icon(running ? 'pause' : 'play');
    const subj = $('#pomoSubjectName');
    if (subj) subj.textContent = $('#pTask').value.trim() || 'مذاكرة عامة'; };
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
          { const pt = store.get('pomoToday', { day: new Date().toDateString(), sessions: 0, minutes: 0 });
            if (pt.day !== new Date().toDateString()) { pt.day = new Date().toDateString(); pt.sessions = 0; pt.minutes = 0; }
            pt.sessions++; pt.minutes += Math.round(mins('#pFocus'));
            store.set('pomoToday', pt); }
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
  const doReset = () => { clearInterval(pomoId); left = null; running = false;
    if (betPlaced) { $('#pomoErr').innerHTML = errBox('ألغيت الجلسة وخسرت رهان التركيز (' + betPlaced + ' نقطة).'); betPlaced = 0; }
    show(); };
  $('#pReset').onclick = doReset;
  const resetTop = $('#pResetTop'); if (resetTop) resetTop.onclick = doReset;
  const toggle = $('#pToggle');
  if (toggle) toggle.onclick = () => {
    if (left !== null && running) { running = false; show(); }
    else $('#pStart').click();
  };
  const restart = $('#pRestart');
  if (restart) restart.onclick = () => { doReset(); $('#pStart').click(); };
  main.querySelectorAll('[data-pomo-mode]').forEach(b => b.onclick = () => {
    const [f, r] = b.dataset.pomoMode.split(',').map(Number);
    $('#pFocus').value = f; $('#pRest').value = r; $('#pCustom').value = '';
    main.querySelectorAll('[data-pomo-mode]').forEach(x => x.classList.toggle('on', x === b));
    if (left === null) show();
  });
  const changeSubj = $('#pomoChangeSubject');
  if (changeSubj) changeSubj.onclick = () => {
    const t = $('#pTask'); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.focus(); }
  };
  { const statsPanel = $('#pomoStatsPanel'), mainPanel = main.querySelector('.pomo-main-panel');
    if (statsPanel && mainPanel) mainPanel.after(statsPanel); }
  const taskInput = $('#pTask');
  if (taskInput) taskInput.addEventListener('input', show);
  show();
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

VIEWS.quiz = viewQuiz2; VIEWS.duel = viewDuel2; VIEWS.pomodoro = viewPomodoro2;
VIEWS.countdown = viewCountdown; VIEWS.azkar = viewAzkar; VIEWS.quran = viewQuran;
VIEWS.addbot = function () {
  main.innerHTML = head('أضف البوت لجروبك', 'شغّل بوت QuizGiant في جروبك أو قناتك على تليجرام.') +
    '<div class="panel"><p class="sub">افتح البوت واختار إضافته لمجموعة أو قناة، وبعدها الطلاب يقدروا يفتحوا المنصة والكتب من نفس البوت.</p>' +
    '<a class="btn gold" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot" target="_blank" rel="noopener">فتح بوت QuizGiant</a></div></div>';
};
if (current === 'home') go('home');

/* ================= v20261212i: profile+photo, leaderboard, developer
   dashboard (stats/charts/feed/groups), richer activity logging ================= */

/* ---- shared helpers ---- */
function safePhoto(p) {
  p = String(p || '');
  return (/^data:image\/(webp|jpeg|jpg|png);base64,/.test(p) ||
    /^https:\/\/t\.me\//.test(p) ||
    /^\/api\/(avatar|cover|tg-avatar)\/p[\w-]+(\?v=\d+)?$/.test(p) ||
    /^\/(api\/ai-teacher\/avatar|icons3d\/teacher\.webp)(\?v=[\w-]+)?$/.test(p)) ? p : '';
}
/* durable on-device backup of the student's own uploaded photo/cover.
   Server runtime storage can reset on redeploy; if the server copy is
   gone on reload we re-upload from here automatically (self-heal),
   so the picture never just disappears. */
function profileImgBackup() {
  const b = store.get('profileImgBackup', null);
  return (b && typeof b === 'object') ? b : {};
}
function setProfileImgBackup(field, dataUrl) {
  const b = profileImgBackup();
  if (dataUrl) b[field] = dataUrl; else delete b[field];
  b.at = Date.now();
  store.set('profileImgBackup', b);
}
/* ht: profile photos are stable on-device. A URL that has painted once
   is remembered across entries/navigation and rendered already-loaded,
   so there is no letter -> photo flash. The versioned URL itself only
   changes when the owner actually changes the photo (server-side), and
   the bytes are warmed into Cache Storage + HTTP cache for re-entry. */
const HT_AVATAR_SEEN_KEY = 'avatarSeenV1';
const htAvatarSeen = (() => {
  const saved = store.get(HT_AVATAR_SEEN_KEY, []);
  return new Set(Array.isArray(saved) ? saved.filter(x => typeof x === 'string').slice(-300) : []);
})();
let htAvatarSeenTimer = 0;
function htRememberAvatar(url) {
  if (!url || url.startsWith('data:') || htAvatarSeen.has(url)) return;
  htAvatarSeen.add(url);
  while (htAvatarSeen.size > 300) htAvatarSeen.delete(htAvatarSeen.values().next().value);
  clearTimeout(htAvatarSeenTimer);
  htAvatarSeenTimer = setTimeout(() => store.set(HT_AVATAR_SEEN_KEY, [...htAvatarSeen]), 250);
}
const htAvatarWarmed = new Set();
function htWarmAvatar(url) {
  if (!url || url.startsWith('data:') || htAvatarWarmed.has(url)) return;
  htAvatarWarmed.add(url);
  try {
    const abs = new URL(url, location.href).href;
    if (window.caches && /^https?:$/.test(location.protocol)) {
      caches.open('quizgiant-avatars-ht').then(async cache => {
        if (!(await cache.match(abs))) await cache.add(abs);
      }).catch(() => {});
    }
  } catch {}
}
window.__avatarFallback = function (img) { if (img) img.remove(); };
window.__avatarLoaded = function (img) {
  if (!img || img.naturalWidth < 8 || img.naturalHeight < 8) { if (img) img.remove(); return; }
  img.classList.add('is-loaded');
  const url = img.getAttribute('src') || '';
  htRememberAvatar(url);
  htWarmAvatar(url);
};
document.addEventListener('load', e => {
  if (e.target && e.target.classList && e.target.classList.contains('avatar-photo')) window.__avatarLoaded(e.target);
}, true);
document.addEventListener('error', e => {
  if (e.target && e.target.classList && e.target.classList.contains('avatar-photo')) e.target.remove();
}, true);
window.__avatarScan = function (root) {
  (root || document).querySelectorAll && (root || document).querySelectorAll('img.avatar-photo').forEach(img => {
    if (img.complete) window.__avatarLoaded(img);
  });
};
new MutationObserver(records => {
  records.forEach(r => r.addedNodes.forEach(node => {
    if (node.nodeType === 1) window.__avatarScan(node);
  }));
}).observe(document.documentElement, { childList: true, subtree: true });
window.__coverFallback = function (img) {
  const b = profileImgBackup();
  if (b.cover && img.src.indexOf('data:') !== 0) { img.src = b.cover; return; }
  img.outerHTML = '<div class="profile-cover-empty"><b>QuizGiant</b><span>تالتة ثانوي 2027 — عام وأزهر</span></div>';
};
const QB_AVATAR_GRADS = [['#38bdf8','#6366f1'],['#f472b6','#a855f7'],['#34d399','#0ea5e9'],
  ['#fbbf24','#f97316'],['#818cf8','#ec4899'],['#2dd4bf','#22c55e'],['#60a5fa','#22d3ee'],['#fb7185','#f59e0b']];
function avatarHTML(photo, name, cls) {
  const p = safePhoto(photo);
  const clean = displayNameOrStudent(name);
  const initialChar = (Array.from(clean).find(ch => /[\p{L}\p{N}]/u.test(ch)) || 'ط').toLocaleUpperCase('ar-EG');
  const initial = esc(initialChar);
  let h = 0; for (const ch of clean) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  const g = QB_AVATAR_GRADS[h % QB_AVATAR_GRADS.length];
  const known = !!p && (p.startsWith('data:') || htAvatarSeen.has(p));
  const priority = /avatar-lg|hero-avatar/.test(cls || '') ? ' fetchpriority="high"' : '';
  return '<span class="avatar qb-avatar-default ' + (cls || '') + '" aria-hidden="true" style="background:linear-gradient(135deg,' +
    g[0] + ',' + g[1] + ')">' +
     '<span class="avatar-initial" aria-hidden="true">' + initial + '</span>' +
    (p ? '<img class="avatar-photo' + (known ? ' is-loaded avatar-known' : '') + '" alt="" loading="eager" decoding="async"' + priority + ' src="' + esc(p) + '" onload="window.__avatarLoaded(this)" onerror="window.__avatarFallback(this)">' : '') + '</span>';
}
function presenceText(person) {
  if (!person) return '';
  if (person.online) return 'متصل الآن';
  const t = +person.lastSeenAt || 0;
  if (!t) return 'مش متصل دلوقتي';
  const diff = Date.now() - t;
  if (diff < 60000) return 'آخر ظهور من لحظات';
  if (diff < 3600000) return 'آخر ظهور من ' + Math.max(1, Math.round(diff/60000)) + ' دقيقة';
  if (diff < 86400000) return 'آخر ظهور من ' + Math.max(1, Math.round(diff/3600000)) + ' ساعة';
  if (diff < 7*86400000) return 'آخر ظهور من ' + Math.max(1, Math.round(diff/86400000)) + ' يوم';
  return 'آخر ظهور ' + new Date(t).toLocaleDateString('ar-EG', { day:'numeric', month:'long' });
}
function presenceLineHTML(person) {
  return '<span class="online-line"><i class="' + (person && person.online ? 'online-dot' : 'offline-dot') +
    '"></i>' + esc(presenceText(person)) + '</span>';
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
/* hq: profile cache is device-local and must never carry privilege.
   Verification/founder title come from the server for THIS account only;
   a stale cache from another account (or an older build) must not paint
   Seif's badge/title onto a student. Server values, including null/'',
   always overwrite cached identity fields. */
const PROFILE_PRIVILEGE_FIELDS = ['verification','ownerIdentity','headline'];
const FOUNDER_TITLE_RE_CLIENT = /مؤسس\s*QuizGiant|founder[^\n]{0,24}quizgiant/i;
function stripProfilePrivilege(p) {
  if (!p || typeof p !== 'object') return p;
  const out = { ...p };
  for (const k of PROFILE_PRIVILEGE_FIELDS) delete out[k];
  if (FOUNDER_TITLE_RE_CLIENT.test(String(out.title || ''))) out.title = '';
  if (Array.isArray(out.titles))
    out.titles = out.titles.filter(t => !FOUNDER_TITLE_RE_CLIENT.test(String(t || '')));
  return out;
}
function mergeServerProfile(target, d) {
  if (!d || typeof d !== 'object') return target;
  for (const k of Object.keys(d)) target[k] = d[k];
  if (!(d.verification && d.verification.owner)) {
    if (!d.verification) target.verification = null;
    target.ownerIdentity = false;
    if (FOUNDER_TITLE_RE_CLIENT.test(String(target.title || ''))) target.title = '';
    if (FOUNDER_TITLE_RE_CLIENT.test(String(target.headline || ''))) target.headline = '';
    if (Array.isArray(target.titles))
      target.titles = target.titles.filter(t => !FOUNDER_TITLE_RE_CLIENT.test(String(t || '')));
  }
  return target;
}
let profileCache = (() => {
  const raw = store.get('profile', null);
  if (!raw || typeof raw !== 'object') return null;
  const accountId = String(raw.__accountId || '');
  if (accountId && me.id && accountId !== String(me.id)) {
    store.set('profile', null); return null;
  }
  if (!accountId && raw.name && me.name && raw.name !== me.name) {
    store.set('profile', null); return null;
  }
  const clean = stripProfilePrivilege(raw);
  store.set('profile', clean);
  return clean;
})();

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
VIEWS.home = async function () { await viewHomeOrig(); injectHeroAvatar();
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 700));
  idle(() => { if (store.get('sessionToken','')) {
    api('/api/social/posts?mode=all').catch(() => {});
    api('/api/chat').catch(() => {});
    api('/api/leaderboard').catch(() => {});
    api('/api/subjects').catch(() => {});
  } }, { timeout: 2500 });
};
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
/* ht: warm the student's own cached profile photo immediately on entry */
try { if (profileCache && safePhoto(profileCache.photo)) {
  const htOwn = new Image(); htOwn.fetchPriority = 'high';
  htOwn.src = safePhoto(profileCache.photo);
} } catch {}
/* pull saved profile once so the hero shows the photo on first load too */
(function loadProfileOnce() {
  injectHeroAvatar(); /* cached copy first, server copy refreshes it below */
  const id = myId();
  if (!id) return;
  (async () => {
    try {
      if (window.__sessionTick) await window.__sessionTick(true);
      let d = await api('/api/profile?id=' + encodeURIComponent(id));
      const b = profileImgBackup();
      const needPhoto = b.photo && d && !d.hasUploadedPhoto;
      const needCover = b.cover && d && !d.hasCover;
      if (needPhoto || needCover) {
        const saved = await post('/api/profile', { tg_id: me.id, anon_id: me.anon || '',
          name: (d && d.name) || me.name, username: me.username || '',
          photo: needPhoto ? b.photo : undefined,
          cover: needCover ? b.cover : undefined,
          initData: (tg && tg.initData) || '' });
        if (saved && saved.profile) d = Object.assign({}, d, saved.profile);
      }
      if (d && typeof d === 'object') {
        profileCache = mergeServerProfile(
          stripProfilePrivilege(Object.assign({}, profileCache || {})), d);
        profileCache.__accountId = String(me.id || '');
        store.set('profile', stripProfilePrivilege(profileCache));
        if (current === 'home') injectHeroAvatar();
      }
    } catch { injectHeroAvatar(); }
  })();
})();

/* ---- profile with photo upload (client-side resize/compress) ---- */
function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const LIMIT = 150 * 1024;
      const sizes = [512, 448, 384, 320, 256];
      const qualities = [0.8, 0.65, 0.5, 0.35];
      let best = '';
      for (const size of sizes) {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, size / Math.max(img.naturalWidth, img.naturalHeight));
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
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
      mergeServerProfile(prof, d);
    }
  } catch { /* offline / not saved yet: local copy below is used */ }
  if (!prof.name) prof.name = me.name;
  let photo = safePhoto(prof.photo);
  const points = (prof.points !== undefined && prof.points !== null) ? prof.points : s.points;
  const exams = (prof.exams !== undefined && prof.exams !== null) ? prof.exams : s.exams;
  const avg = (prof.avgScore !== undefined && prof.avgScore !== null) ? avgText(prof.avgScore) : fmt(localPct) + '٪';
  main.innerHTML = head('ملفي وإحصائياتي', 'صورتك وبياناتك بتظهر في لوحة الشرف والتحديات.') +
    '<div class="panel profile-head"><div id="pAvatarSlot">' + avatarHTML(photo, prof.name, 'avatar-lg') + '</div>' +
    '<div class="profile-head-info"><b>' + nameBadgeHTML(prof.name, prof, 'verified-lg') + '</b>' +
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
    '<textarea class="in" id="pBio" maxlength="160" rows="2" placeholder="اكتب نبذة عنك">' + esc(prof.bio || '') + '</textarea>' +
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
  const drawAvatar = () => { const slot = $('#pAvatarSlot'); if (slot) slot.innerHTML = avatarHTML(photo, prof.name, 'avatar-lg'); };
  const pPhotoIn = $('#pPhoto'); if (pPhotoIn) pPhotoIn.addEventListener('change', async e => {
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
  const pSaveBtn = $('#pSave'); if (pSaveBtn) pSaveBtn.onclick = async () => {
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
      if ((payload.photo && !(saved && saved.profile && saved.profile.hasUploadedPhoto)) ||
          (payload.cover && !(saved && saved.profile && saved.profile.hasCover)))
        throw new Error('السيرفر ما أكدش حفظ الصورة — الصورة محفوظة على جهازك وهتترفع تلقائياً أول ما تفتح المنصة تاني.');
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
  loading('بنحمّل الأبطال…');
  let top = [], lbData = {};
  try {
    const d = await api('/api/leaderboard');
    lbData = d || {}; top = (d && d.top) || [];
  } catch (e) {
    main.innerHTML = head('لوحة الشرف') + ownPanel + errBox(e) +
      '<button class="btn" data-go="quiz">زوّد نقاطك باختبار جديد</button></div>';
    return;
  }
  const correctList = (rows, label) => '<div class="panel lb-list"><h3 class="admin-h">' + label + '</h3>' +
    (rows && rows.length ? rows.map((u, i) =>
      '<div class="lb-row' + (i < 3 ? ' lb-top lb-' + (i + 1) : '') + '">' +
      '<span class="lb-rank">' + fmt(i + 1) + '</span>' +
      (u.isMe ? avatarHTML(u.photo, u.name, 'avatar-md') +
        '<span class="lb-name"><b>' + esc(u.name || 'طالب') + ' (أنت)</b></span>'
        : pubWrap(u.pubId, avatarHTML(u.photo, u.name, 'avatar-md') +
          '<span class="lb-name"><b>' + nameWithBadge(u) + '</b></span>', 'pub-row')) +
      '<span class="lb-pts"><b>' + fmt(label.includes('النهارده') ? u.correctToday : u.correctMonth) +
      '</b><span class="muted">إجابة صح</span></span></div>').join('')
      : '<p class="muted">لسه مفيش إجابات صح مسجلة في الفترة دي — حل اختبار وكن أول اسم.</p>') + '</div>';
  main.innerHTML = head('لوحة الشرف', 'ترتيب الطلاب بالنقاط، وأكتر واحد حل صح النهارده وفي الشهر.') + ownPanel +
    '<div id="honorsSlot"></div>' +
    correctList(lbData.correctToday, '🎯 أكتر إجابات صح النهارده') +
    correctList(lbData.correctMonth, '📅 أكتر إجابات صح في الشهر') +
    '<h3 class="admin-h" style="margin:14px 4px 8px">🏆 الترتيب العام بالنقاط</h3>' +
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
  let data = null, filter = 'all', sort = 'last', query = '', selectedId = null;
  let chFilter = 'all', maintDraft = null, bcTitle = '', bcBody = '', bcBot = true;
  let contentKind = 'questions', contentTitle = '', contentBody = '', contentBot = true, adminNotice = '';
  let grantQuery = '', grantUserId = '', grantDuration = '0', grantExpiry = '';
  let verifyQuery = '', verifyUserId = '', verifyType = 'facebook', verifyLabel = '', verifyDuration = '0';
  let autoTimer = null;
  let gateState = panelSessionActive() ? 'open'
    : panelGestureArmed ? 'checking' : 'locked';
  let gateError = '';
  main.innerHTML = head('لوحة المطور', 'لصاحب المنصة فقط.') +
    '<div id="aGate"></div><div id="aErr" style="margin:10px 0"></div>' +
    '<div id="aBody"></div></div>';
  const headers = () => adminFetchHeaders();
  const stopAuto = () => { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } };
  const actorCan = (perm) => !!(data && data.actor &&
    (data.actor.owner || (data.actor.permissions || []).includes(perm)));
  const actorOwner = () => !!(data && data.actor && data.actor.owner);

  function drawGate() {
    const gate = $('#aGate');
    if (!gate) return;
    if (gateState === 'open' && panelSessionActive()) {
      const left = Math.max(0, Math.ceil((panelSessionExpiresAt - Date.now()) / 1000));
      gate.innerHTML = '<div class="panel"><div class="row admin-tools">' +
        '<span class="muted">جلسة اللوحة شغالة — بتتقفل لوحدها بعد <b id="aSessionLeft">' +
        Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + '</b>' +
        ' أو بعد 5 دقايق من غير استخدام.</span>' +
        '<button class="btn ghost small" id="aLockNow" style="margin:0">اقفل اللوحة دلوقتي</button>' +
        (panelSessionActor && panelSessionActor.owner
          ? '<button class="btn ghost small" id="aRevokeAll" style="margin:0">إلغاء كل جلسات اللوحة</button>'
          : '') +
        '</div></div>';
      const lockBtn = $('#aLockNow');
      if (lockBtn) lockBtn.onclick = () => lockPanelSession('اتقفلت لوحة المطور');
      const revokeBtn = $('#aRevokeAll');
      if (revokeBtn) revokeBtn.onclick = async () => {
        if (!confirm('تلغي كل جلسات لوحة المطور على كل الأجهزة؟ هتحتاج تدخل من جديد.')) return;
        revokeBtn.disabled = true;
        try {
          await post('/api/admin/session/revoke-all', {}, headers());
          clearPanelSessionState();
          go('home');
          if (typeof toast === 'function') toast('اتلغت كل جلسات لوحة المطور');
        } catch (e) {
          revokeBtn.disabled = false;
          $('#aErr').innerHTML = errBox(e);
        }
      };
      return;
    }
    if (gateState === 'checking') {
      gate.innerHTML = '<div class="panel center"><span class="spin"></span> ' +
        '<span class="muted">بنفتح اللوحة…</span></div>';
      return;
    }
    if (gateState === 'pin') {
      gate.innerHTML = '<div class="panel">' +
        '<label class="f">كلمة مرور المطور</label>' +
        '<input class="in" id="aPin" type="password" autocomplete="off" ' +
        'autocapitalize="off" spellcheck="false" placeholder="كلمة المرور">' +
        '<button class="btn" id="aLoad">فتح اللوحة</button>' +
        (gateError ? '<div style="margin-top:10px">' + errBox(gateError) + '</div>' : '') +
        '<p class="muted" style="margin-top:10px">حتى لو كلمة المرور اتعرفت، اللوحة مش هتفتح غير من حسابك انت.</p></div>';
      const pinInput = $('#aPin');
      const submit = () => {
        const pin = pinInput.value;
        pinInput.value = '';
        unlock(pin);
      };
      $('#aLoad').onclick = submit;
      pinInput.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
      setTimeout(() => { try { pinInput.focus(); } catch {} }, 50);
      return;
    }
    gate.innerHTML = '<div class="panel center">' +
      '<img class="result-3d" alt="" src="/icons3d/shield.webp?v=' + ASSET_V + '">' +
      '<h3 class="admin-h" style="margin-top:12px">اللوحة مقفولة</h3>' +
      '<p class="sub">' + esc(gateError || 'الحساب ده مالوش صلاحية لوحة المطور.') + '</p>' +
      '<button class="btn ghost" data-go="home">رجوع للرئيسية</button></div>';
  }

  async function unlock(pin) {
    gateState = 'checking'; gateError = ''; drawGate();
    try {
      if (!store.get('sessionToken', '') && window.__sessionTick)
        await window.__sessionTick(false);
      const d = await post('/api/admin/session', { pin: pin || '' });
      panelSessionToken = d.token;
      panelSessionExpiresAt = +d.expiresAt || (Date.now() + 15 * 60000);
      panelSessionActor = d.actor || null;
      panelGestureArmed = false;
      clearTimeout(panelGestureTimer); panelGestureTimer = null;
      armPanelSessionTimers();
      gateState = 'open';
      drawGate();
      await load(false);
    } catch (e) {
      panelGestureArmed = false;
      if (e && e.data && e.data.pinRequired) {
        gateState = 'pin';
        gateError = pin ? (e.message || 'كلمة المرور غلط') : '';
      } else {
        gateState = 'locked';
        gateError = (e && e.message) || 'اللوحة مقفولة';
      }
      drawGate();
    }
  }

  async function load(silent) {
    if (!panelSessionActive()) {
      stopAuto();
      data = null;
      const body = $('#aBody'); if (body) body.innerHTML = '';
      if (panelGestureArmed) return unlock('');
      gateState = 'locked'; drawGate();
      return;
    }
    try {
      data = await api('/api/admin/overview?q=', { headers: headers() });
      if (data && data.panelSession && data.panelSession.expiresAt)
        panelSessionExpiresAt = +data.panelSession.expiresAt;
      if (data && data.actor) panelSessionActor = data.actor;
      gateState = 'open';
      $('#aErr').innerHTML = '';
      drawGate();
      draw();
    } catch (e) {
      if (e && e.data && e.data.panelSessionExpired) {
        stopAuto(); data = null;
        const body = $('#aBody'); if (body) body.innerHTML = '';
        gateState = 'locked';
        gateError = 'خلصت جلسة اللوحة واتقفلت.';
        drawGate();
        return;
      }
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
  function grantExpiryText(g) {
    if (!g) return 'مش مفتوح';
    if (g.expired) return 'منتهي ' + fmtDate(g.expiresAt);
    return g.expiresAt ? 'شغال لحد ' + fmtDate(g.expiresAt) : 'شغال بدون انتهاء';
  }
  function sectionGrantsHTML(d) {
    const all = d.users || [];
    const q = grantQuery.trim().toLowerCase();
    const matches = all.filter(u => !q || [u.name, u.username, u.id]
      .some(v => String(v || '').toLowerCase().includes(q))).slice(0, 40);
    if (!grantUserId || !all.some(u => String(u.id) === String(grantUserId)))
      grantUserId = matches[0] ? String(matches[0].id) : '';
    const target = all.find(u => String(u.id) === String(grantUserId)) || null;
    const grants = d.sectionGrants || [];
    return '<div class="panel"><h3 class="admin-h">فتح قسم لطالب معين 🔑</h3>' +
      '<p class="muted">الطالب اللي تفتحله قسم هيشوفه ويستخدمه حتى لو القسم مقفول على باقي الطلاب. الإلغاء بيشتغل فوراً من السيرفر.</p>' +
      '<label class="f">ابحث بالاسم أو اليوزر أو الـ ID</label>' +
      '<input class="in" id="aGrantSearch" placeholder="ابحث عن طالب…" value="' + esc(grantQuery) + '">' +
      '<label class="f">الطالب</label><select class="in" id="aGrantUser">' +
      (matches.length ? matches.map(u => '<option value="' + esc(u.id) + '"' +
        (String(u.id) === String(grantUserId) ? ' selected' : '') + '>' + esc(u.name || 'طالب') +
        (u.username ? ' (@' + esc(u.username) + ')' : '') + ' — ID: ' + esc(u.id) + '</option>').join('')
        : '<option value="">مفيش طالب مطابق</option>') + '</select>' +
      '<label class="f">مدة الصلاحية عند الفتح</label><select class="in" id="aGrantDuration">' +
      [['0','بدون انتهاء'],['1','يوم واحد'],['7','7 أيام'],['30','30 يوم'],['custom','تاريخ انتهاء مخصص']]
        .map(o => '<option value="' + o[0] + '"' + (grantDuration === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') +
      '</select>' +
      (grantDuration === 'custom'
        ? '<label class="f">ينتهي في</label><input class="in" id="aGrantExpiry" type="datetime-local" value="' + esc(grantExpiry) + '">'
        : '') +
      (target ? [['models','النماذج الاسترشادية'],['past','امتحانات السنوات السابقة'],['lamm','لمّ المتراكم'],['essay','المقالي'],['quranmem','تحفيظ القرآن'],['religion','أسئلة الدين']]
        .map(([k, label]) => {
          const g = target.sectionGrants && target.sectionGrants[k];
          const active = !!(g && g.active);
          return '<div class="switch-row"><span>' + (active ? '🔓 ' : '🔒 ') + label +
            ' — <span class="muted">' + esc(grantExpiryText(g)) + '</span></span>' +
            '<input type="checkbox" data-section-grant="' + k + '"' + (active ? ' checked' : '') + '></div>';
        }).join('')
        : '<p class="muted">اختار طالب موجود في المنصة الأول.</p>') +
      '<h4 class="admin-sub" style="margin-top:16px">الصلاحيات الحالية (' + fmt(grants.filter(g => g.active).length) + ' شغالة)</h4>' +
      (grants.length ? grants.map(g =>
        '<div class="kv" style="align-items:flex-start"><span><b>' + esc(g.name) + '</b>' +
        (g.username ? ' <span class="muted" style="direction:ltr">@' + esc(g.username) + '</span>' : '') +
        ' <span class="muted">ID: ' + esc(g.id) + '</span><br>' + esc(g.sectionName) +
        ' — <span class="muted">' + esc(grantExpiryText(g)) + '</span></span>' +
        (g.active ? '<button class="btn ghost small" data-grant-revoke="' + esc(g.id) + '|' + esc(g.section) + '">إلغاء فوري</button>' : '') +
        '</div>').join('')
        : '<p class="muted">مفيش صلاحيات خاصة لأي طالب دلوقتي.</p>') +
      '</div>';
  }
  function verificationHTML(d) {
    const badgeRow = (attr, cur) =>
      [['crown','التاج'],['facebook','Facebook'],['x','X أزرق'],['instagram','Instagram'],['threads','Threads'],['tiktok','TikTok'],['youtube','YouTube'],['telegram','Telegram'],['snapchat','Snapchat'],['whatsapp','WhatsApp'],['linkedin','LinkedIn'],['twitch','Twitch'],['black','سودا'],['gold','صفرا'],['none','من غير علامة']].map(([t,n]) =>
        '<button type="button" class="btn small ' + ((cur === t || (t === 'x' && cur === 'blue')) ? 'cyan' : 'ghost') + '" data-' + attr + '="' + t + '">' +
        (t === 'crown' ? ownerCrownHTML({verification:{badgeType:'crown',owner:true}},'',true) : t === 'none' ? '' : verifiedBadgeHTML(t)) + ' ' + n + '</button>').join('');
    return '<div class="panel" id="panel-verification"><h3 class="admin-h">توثيق الحسابات</h3>' +
      '<p class="muted">التوثيق لسيف وعبقرينو وإعلانات QuizGiant والحسابات الأساسية الرسمية بس. الطلاب ما بيتمنحوش توثيق، وأي علامة طالب قديمة اتشالت.</p>' +
      (actorOwner() ? '<div class="owner-badge-choice"><b>علامة التوثيق بتاعتك إنت</b><span class="muted">اختار من الـ15 أو من غير علامة، وتقدر تغيّرها كمان بدوسة على العلامة جنب اسمك.</span><div class="row">' +
        badgeRow('owner-badge', d.ownerBadgeType || 'crown') + '</div></div>' +
        '<div class="owner-badge-choice"><b>علامة توثيق عبقرينو</b><span class="muted">اختار له أي علامة من الـ15 أو شيلها، وتقدر تغيّرها كمان من بروفايله بدوسة على علامته. الافتراضي العلامة الزرقا.</span><div class="row">' +
        badgeRow('abqarino-badge', d.abqarinoBadgeType || 'x') + '</div></div>' +
        '<div class="owner-badge-choice"><b>علامة توثيق إعلانات QuizGiant</b><span class="muted">اختار لها أي علامة من الـ15 أو شيلها، وتقدر تغيّرها كمان بدوسة على علامتها في المحادثات. الافتراضي العلامة الزرقا.</span><div class="row">' +
        badgeRow('announcements-badge', d.announcementsBadgeType || 'x') + '</div></div>'
        : '<p class="muted">اختيار علامتك وعلامة عبقرينو وعلامة الإعلانات لصاحب المنصة بس.</p>') +
      '</div>';
  }
  function storyInsightsHTML(d) {
    const stories = Array.isArray(d.storyInsights) ? d.storyInsights : [];
    const identity = (person, action) => {
      if (!person) return '';
      return '<div class="story-insight-person">' + avatarHTML(person.photo, person.name, 'avatar-sm') +
        '<span><b>' + nameWithBadge(person) + '</b>' +
        (person.username ? ' <span class="muted" style="direction:ltr">@' + esc(person.username) + '</span>' : ' <span class="muted">من غير يوزر</span>') +
        (person.id ? ' <span class="muted">ID: ' + esc(person.id) + '</span>' : '') +
        (person.banned ? ' <span class="banned-tag">محظور</span>' : '') +
        '<br><span class="muted">' + action + (person.at ? ' • ' + fmtDate(person.at) : ' • الوقت مش متسجل في النسخة القديمة') + '</span></span></div>';
    };
    const peopleList = (people, action, empty) => people && people.length
      ? people.map(person => identity(person, action)).join('')
      : '<p class="muted">' + empty + '</p>';
    return '<div class="panel" id="panel-story-insights"><h3 class="admin-h">تفاصيل الاستوريهات — ليك بس</h3>' +
      '<p class="muted">مين شاف ومين عمل لايك، بالاسم واليوزر والـ ID والوقت. القسم ده بيظهر لصاحب المنصة بس، ومش بيظهر لصاحب الاستوري ولا للأدمنز.</p>' +
      (stories.length ? stories.map(st =>
        '<details class="story-insight"><summary><span><b>' + nameWithBadge(st.author || {}) + '</b>' +
        (st.author && st.author.username ? ' <span class="muted" style="direction:ltr">@' + esc(st.author.username) + '</span>' : '') +
        (st.author && st.author.id ? ' <span class="muted">ID: ' + esc(st.author.id) + '</span>' : '') +
        '<br><span class="muted">' + esc(st.text || (st.hasImage ? 'استوري صورة' : 'استوري')) +
        ' • ' + fmtDate(st.at) + (st.hidden ? ' • مخفية بالبلاغات' : '') + '</span></span>' +
         '<b>مشاهدات ' + fmt(st.viewsCount || 0) + ' · لايكات ' + fmt(st.likesCount || 0) + ' · رياكت ' + fmt(st.reactionsCount || 0) + '</b></summary>' +
        '<div class="story-insight-grid"><section><h4 class="admin-sub">اللي شافوا (' + fmt(st.viewsCount || 0) + ')</h4>' +
        peopleList(st.views, 'شاف الاستوري', 'لسه محدش شافها.') +
        '</section><section><h4 class="admin-sub">اللي عملوا لايك (' + fmt(st.likesCount || 0) + ')</h4>' +
        peopleList(st.likes, 'عمل لايك', 'لسه مفيش لايكات.') +
        '</section><section><h4 class="admin-sub">اللي عملوا رياكت (' + fmt(st.reactionsCount || 0) + ')</h4>' +
        ((st.reactions && st.reactions.length) ? st.reactions.map(person => identity(person, 'عمل رياكت ' + (person.emoji || ''))).join('') : '<p class="muted">لسه مفيش رياكت.</p>') +
        '</section></div></details>').join('')
        : '<p class="muted">مفيش استوريهات نشطة دلوقتي.</p>') + '</div>';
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
      (actorOwner() ? '<button class="btn ghost small" id="aCsv" style="margin:0">تصدير CSV</button>' : '') + '</div>' +
      '<p class="muted" style="margin-top:10px">' +
      (d.signatureChecked ? 'توقيع تليجرام موثق بمفتاح البوت.' :
        'تنبيه: توقيع تليجرام غير موثق بعد — ضع BOT_TOKEN في أسرار الخادم للتحقق الكامل.') +
      (d.allowlist ? ' اللوحة مربوطة بحساب المالك + كلمة المرور.' :
        ' تنبيه: حساب المالك مش مربوط على السيرفر.') + '</p></div>' +
      window.__botPanelMenuHTML(d) +
      window.__botPanelHTML(d) +
      ((actorOwner() || actorCan('broadcast')) ? '<div class="panel" id="panel-maintenance"><h3 class="admin-h">التحكم والإشعارات</h3>' +
      (adminNotice ? '<div class="okbox">' + esc(adminNotice) + '</div>' : '') +
      '<div class="admin-control-grid">' +
      (actorOwner() ? '<div><h4 class="admin-sub">وضع الصيانة</h4>' +
      '<div class="switch-row"><span>' + ((d.maintenance && d.maintenance.enabled)
        ? 'الصيانة شغالة — الطلاب شايفين شاشة الصيانة' : 'الصيانة مقفولة — المنصة شغالة للطلاب') +
      '</span><input type="checkbox" id="aMaintOn"' +
      (((maintDraft ? maintDraft.enabled : (d.maintenance && d.maintenance.enabled))) ? ' checked' : '') + '></div>' +
      '<label class="f">رسالة الصيانة للطلاب</label>' +
      '<textarea class="in" id="aMaintMsg" rows="3" maxlength="500">' +
      esc(maintDraft ? maintDraft.message : ((d.maintenance && d.maintenance.message) || '')) + '</textarea>' +
      '<button class="btn small" id="aMaintSave" style="margin-top:10px">حفظ وضع الصيانة</button>' +
      '<p class="muted" style="margin-top:8px">تقدر تدخل اللوحة حتى والصيانة شغالة.</p></div>' +
      '<div><h4 class="admin-sub">قفل الأقسام 🔒</h4>' +
      '<p class="muted">الأقسام المقفولة الطالب يشوف شاشة «القسم ده مقفول حالياً» وبياناتها مش بتطلع من السيرفر أصلاً. انت تقدر تعاينها من هنا طول ما جلسة اللوحة مفتوحة.</p>' +
      [['models','النماذج الاسترشادية'],['past','امتحانات السنوات السابقة'],['lamm','لمّ المتراكم'],['essay','المقالي'],['quranmem','تحفيظ القرآن'],['religion','أسئلة الدين']].map(([k, label]) => {
        const locked = d.sectionLocks && d.sectionLocks[k] ? d.sectionLocks[k].locked === true : ['models','past','lamm','essay'].includes(k);
        return '<div class="switch-row"><span>' + (locked ? '🔒 ' : '🔓 ') + label + ' — ' +
          (locked ? 'مقفول على الطلاب' : 'مفتوح للطلاب') + '</span>' +
          '<input type="checkbox" data-section-lock="' + k + '"' + (locked ? ' checked' : '') + '></div>' +
          '<button class="btn ghost small" data-section-preview="' + k + '" style="margin:2px 0 10px">معاينة القسم</button>';
      }).join('') +
      '<div class="switch-row"><span>ابعت إشعار للطلاب عند القفل/الفتح</span>' +
      '<input type="checkbox" id="aSectionBroadcast"></div></div>' : '') +
      (actorCan('broadcast') ? '<div><h4 class="admin-sub">بث إشعار لكل الطلاب</h4>' +
      '<label class="f">العنوان</label><input class="in" id="aBcTitle" maxlength="160" value="' + esc(bcTitle) + '" placeholder="مثال: مراجعة ليلة الامتحان نزلت">' +
      '<label class="f">نص الإشعار</label><textarea class="in" id="aBcBody" rows="3" maxlength="700" placeholder="اكتب اللي عايز توصله للطلاب…">' + esc(bcBody) + '</textarea>' +
      '<div class="switch-row"><span>إرسال على البوت كمان' + (d.botNotify ? '' : ' (BOT_TOKEN مش متعين — جوه المنصة بس)') +
      '</span><input type="checkbox" id="aBcBot"' + (bcBot ? ' checked' : '') + '></div>' +
      '<button class="btn cyan small" id="aBcSend" style="margin-top:10px">ابعت البث</button></div>' : '') + '</div>' +
      (actorCan('broadcast') ? '<h4 class="admin-sub" style="margin-top:16px">إعلان محتوى جديد</h4>' +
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
        : '') : '') +
      '</div>' : '') +

      (actorOwner() ? sectionGrantsHTML(d) : '') +
      ((actorOwner() || actorCan('verify')) ? verificationHTML(d) : '') +
      (actorOwner() ? storyInsightsHTML(d) : '') +
      ((actorOwner() || actorCan('chats') || actorCan('pub')) ? adminChannelHTML(d) : '') +
      ((actorOwner() || actorCan('users')) ? '<div class="panel"><h3 class="admin-h">بلاغات الرسائل (' +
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

      '<div class="panel"><h3 class="admin-h">بلاغات المنشورات والتعليقات (' +
      fmt((d.postReports || []).length) + ' مفتوح)</h3>' +
      ((d.postReports && d.postReports.length) ? d.postReports.slice(0, 30).map(r =>
        '<div class="kv" style="align-items:flex-start"><span>' +
        '<b>' + esc(r.author ? r.author.name : 'طالب') + '</b>' +
        (r.author && r.author.username ? ' <span class="muted" style="direction:ltr">@' + esc(r.author.username) + '</span>' : '') +
        (r.author ? ' <span class="muted">ID: ' + esc(r.author.id) + '</span>' : '') +
        '<br><span class="muted">بلّغ عنه: ' + esc(r.reporter ? r.reporter.name : 'طالب') +
        ' • ' + fmtDate(r.at) + (r.hidden ? ' • مخفي حالياً' : '') + '</span>' +
        '<br>' + (r.commentId ? 'التعليق' : 'المنشور') + ': «' + esc(r.text || '') + '»' +
        (r.reason ? '<br><span class="muted">السبب: ' + esc(r.reason) + '</span>' : '') +
        '</span><span class="friend-actions">' +
        '<button class="btn ghost small" data-post-mod="hide" data-report-id="' + esc(r.id) + '">إخفاء</button>' +
        '<button class="btn ghost small" data-post-mod="restore" data-report-id="' + esc(r.id) + '">إظهار</button>' +
        '<button class="btn ghost small" data-post-mod="delete" data-report-id="' + esc(r.id) + '">حذف</button>' +
        '<button class="btn ghost small" data-post-mod="dismiss" data-report-id="' + esc(r.id) + '">رفض البلاغ</button>' +
        '</span></div>').join('')
        : '<p class="muted">مفيش بلاغات منشورات مفتوحة.</p>') +
      ((d.pointTransactions && d.pointTransactions.length)
        ? '<h4 class="admin-sub" style="margin-top:16px">آخر إهداءات النقاط</h4>' +
          d.pointTransactions.slice(0, 10).map(t =>
            '<div class="kv"><span>' + esc(t.from ? t.from.name : 'طالب') + ' ← ' +
            esc(t.to ? t.to.name : 'طالب') + '</span><b>' + fmt(t.amount) + ' نقطة • ' +
            fmtDate(t.at) + '</b></div>').join('') : '') +
      '</div>' : '') +

      ((actorOwner() || actorCan('users')) ? '<div class="admin-stats">' +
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

      '<div class="panel" id="panel-users"><h3 class="admin-h">من دخل المنصة (' + fmt(users.length) + ')</h3>' +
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
        '<b>' + nameWithBadge(u) + '</b>' + '</span></td>' +
        '<td style="direction:ltr">' + (u.username ? '@' + esc(u.username) : '—') + '</td>' +
        '<td style="direction:ltr">' + esc(u.id) + '</td>' +
        '<td>' + fmtDate(u.firstSeen) + '</td><td>' + fmtDate(u.lastSeen) + '</td>' +
        '<td>' + fmt(u.logins) + '</td><td>' + fmt(u.exams) + '</td>' +
        '<td>' + avgText(u.avgScore) + '</td><td>' + fmt(pts(u)) + '</td>' +
        '<td>' + (u.online ? '<span class="online-dot" title="متصل الآن"></span> متصل' : '<span class="offline-dot"></span> غير متصل') +
        (u.banned ? ' <span class="banned-tag">محظور</span>' : '') + '</td></tr>').join('')
        : '<tr><td colspan="10" class="muted">لا يوجد طلاب مطابقون للبحث أو الفلتر.</td></tr>') +
      '</table></div>' : '') +

      ((actorOwner() || actorCan('chats') || actorCan('pub')) ? groupsHTML(groups) : '');

    countUp();
    window.__wireBotPanel(d, { headers, load });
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
      '<div class="profile-head-info"><b>' + nameWithBadge(u) + '</b>' +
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
    const vSearch = $('#aVerifySearch'), vUser = $('#aVerifyUser'),
      vType = $('#aVerifyType'), vLabel = $('#aVerifyLabel'), vDur = $('#aVerifyDuration');
    if (vSearch) vSearch.addEventListener('input', () => { verifyQuery = vSearch.value; draw();
      const inp = $('#aVerifySearch'); if (inp) { inp.focus();
        try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch {} } });
    if (vUser) vUser.onchange = () => { verifyUserId = vUser.value; selectedId = verifyUserId; draw(); };
    if (vType) vType.onchange = () => { verifyType = vType.value; };
    if (vLabel) vLabel.oninput = () => { verifyLabel = vLabel.value; };
    if (vDur) vDur.onchange = () => { verifyDuration = vDur.value; };
    const saveVerification = async (id, type) => post('/api/admin/verification',
      { id, type, label: verifyLabel.trim(), durationDays: +verifyDuration || 0 }, headers());
    const vSave = $('#aVerifySave');
    if (vSave) vSave.onclick = async () => {
      const target = (data.users || []).find(u => String(u.id) === String(verifyUserId));
      if (!target) return;
      const action = verifyType === 'none' ? 'تسحب التوثيق من ' :
        'توثق حساب ' + (verifyType === 'gold' ? 'ذهبي ' : 'أزرق ');
      if (!confirm(action + (target.name || 'الطالب') + '؟')) return;
      vSave.disabled = true;
      try { await saveVerification(target.id, verifyType);
        adminNotice = verifyType === 'none' ? 'اتسحب التوثيق فوراً.' : 'اتحفظ التوثيق وظهر جنب الاسم.';
        await load(false);
      } catch (e) { vSave.disabled = false; $('#aErr').innerHTML = errBox(e); }
    };
    main.querySelectorAll('[data-verify-revoke]').forEach(b => b.onclick = async () => {
      if (!confirm('تسحب التوثيق من الحساب ده فوراً؟')) return;
      b.disabled = true;
      try { await saveVerification(b.dataset.verifyRevoke, 'none');
        adminNotice = 'اتسحب التوثيق فوراً.'; await load(false);
      } catch (e) { b.disabled = false; $('#aErr').innerHTML = errBox(e); }
    });
    main.querySelectorAll('[data-owner-badge]').forEach(b => b.onclick = async () => {
      const type = b.dataset.ownerBadge;
      if ((data.ownerBadgeType || 'crown') === type) return;
      if (!confirm(type === 'none' ? 'تشيل العلامة خالص وتخلي اسمك الأبيض بس؟' :
        'تخلي علامتك ' + (type === 'crown' ? 'التاج' : type === 'gold' ? 'صفرا' : 'زرقا') + '؟')) return;
      b.disabled = true;
      try { await saveVerification(data.actor.id, type);
        adminNotice = type === 'none' ? 'اتشالت العلامة، اسمك الأبيض بس.' : 'بقت علامتك ' + (type === 'crown' ? 'التاج' : type === 'gold' ? 'صفرا' : 'زرقا') + '.';
        await load(false);
      } catch (e) { b.disabled = false; $('#aErr').innerHTML = errBox(e); }
    });
    main.querySelectorAll('[data-abqarino-badge]').forEach(b => b.onclick = async () => {
      const type = b.dataset.abqarinoBadge;
      if ((data.abqarinoBadgeType || 'x') === type) return;
      if (!confirm(type === 'none' ? 'تشيل علامة عبقرينو خالص؟' : 'تخلي علامة عبقرينو ' + type + '؟')) return;
      b.disabled = true;
      try { await post('/api/owner/abqarino-badge', { type }, headers());
        adminNotice = type === 'none' ? 'اتشالت علامة عبقرينو.' : 'اتحفظت علامة عبقرينو.';
        await load(false);
      } catch (e) { b.disabled = false; $('#aErr').innerHTML = errBox(e); }
    });
    main.querySelectorAll('[data-announcements-badge]').forEach(b => b.onclick = async () => {
      const type = b.dataset.announcementsBadge;
      if ((data.announcementsBadgeType || 'x') === type) return;
      if (!confirm(type === 'none' ? 'تشيل علامة الإعلانات خالص؟' : 'تخلي علامة الإعلانات ' + type + '؟')) return;
      b.disabled = true;
      try { await post('/api/owner/announcements-badge', { type }, headers());
        adminNotice = type === 'none' ? 'اتشالت علامة الإعلانات.' : 'اتحفظت علامة الإعلانات.';
        await load(false);
      } catch (e) { b.disabled = false; $('#aErr').innerHTML = errBox(e); }
    });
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
    const grantSearch = $('#aGrantSearch'), grantUser = $('#aGrantUser'),
      grantDur = $('#aGrantDuration'), grantExp = $('#aGrantExpiry');
    if (grantSearch) grantSearch.addEventListener('input', () => { grantQuery = grantSearch.value; draw();
      const inp = $('#aGrantSearch'); if (inp) { inp.focus();
        try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch {} } });
    if (grantUser) grantUser.onchange = () => { grantUserId = grantUser.value; selectedId = grantUserId; draw(); };
    if (grantDur) grantDur.onchange = () => { grantDuration = grantDur.value; draw(); };
    if (grantExp) grantExp.onchange = () => { grantExpiry = grantExp.value; };
    const sendGrant = async (id, section, granted) => {
      const body = { id, section, granted };
      if (granted && grantDuration === 'custom') {
        const t = grantExpiry ? new Date(grantExpiry).getTime() : 0;
        if (!t || t <= Date.now()) throw new Error('اختار تاريخ انتهاء في المستقبل الأول');
        body.expiresAt = t;
      } else if (granted && +grantDuration > 0) body.durationDays = +grantDuration;
      return post('/api/admin/section-grants', body, headers());
    };
    main.querySelectorAll('[data-section-grant]').forEach(el => el.onchange = async () => {
      const section = el.dataset.sectionGrant, granted = el.checked;
      const target = (data.users || []).find(u => String(u.id) === String(grantUserId));
      if (!target) { el.checked = !granted; return; }
      if (!confirm((granted ? 'تفتح قسم ' : 'تقفل قسم ') + SECTION_LOCK_NAMES[section] +
          ' على ' + (target.name || 'الطالب') + ' بس؟')) { el.checked = !granted; return; }
      el.disabled = true;
      try {
        await sendGrant(target.id, section, granted);
        healthCache = null; sectionAccessCache = null;
        adminNotice = (granted ? '🔓 اتفتح قسم ' : '🔒 اتقفل قسم ') + SECTION_LOCK_NAMES[section] +
          ' على ' + (target.name || 'الطالب') + ' بس.';
        await load(false);
      } catch (e) { el.disabled = false; el.checked = !granted; $('#aErr').innerHTML = errBox(e); }
    });
    main.querySelectorAll('[data-grant-revoke]').forEach(b => b.onclick = async () => {
      const [id, section] = b.dataset.grantRevoke.split('|');
      if (!confirm('تلغي صلاحية ' + SECTION_LOCK_NAMES[section] + ' فوراً؟')) return;
      b.disabled = true;
      try {
        await sendGrant(id, section, false);
        healthCache = null; sectionAccessCache = null;
        adminNotice = 'اتلغت صلاحية ' + SECTION_LOCK_NAMES[section] + ' فوراً.';
        await load(false);
      } catch (e) { b.disabled = false; $('#aErr').innerHTML = errBox(e); }
    });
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
    main.querySelectorAll('[data-post-mod]').forEach(b => b.onclick = async () => {
      if (b.dataset.postMod === 'delete' && !confirm('تحذف المحتوى المُبلّغ عنه نهائياً؟')) return;
      b.disabled = true;
      try { await post('/api/admin/social-moderation',
        { id: b.dataset.reportId, action: b.dataset.postMod }, headers()); await load(false); }
      catch (e) { b.disabled = false; $('#aErr').innerHTML = errBox(e); }
    });
    main.querySelectorAll('[data-chfilter]').forEach(b => b.onclick = () => { chFilter = b.dataset.chfilter; draw(); });
    const refresh = $('#aRefresh'); if (refresh) refresh.onclick = () => load(false);
    const auto = $('#aAuto');
    if (auto) auto.onclick = () => {
      if (autoTimer) { stopAuto(); draw(); return; }
      autoTimer = setInterval(() => {
        if (current !== 'admin' || !$('#aBody')) return stopAuto();
        if (document.activeElement && ['aSearch3','aMaintMsg','aBcTitle','aBcBody','aContentTitle','aContentBody','aChId','aChLink','aGrantSearch','aGrantExpiry'].includes(document.activeElement.id)) return;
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
  drawGate();
  if (panelSessionActive()) load(false);
  else if (panelGestureArmed) unlock('');
}
VIEWS.admin = viewAdmin3;

/* ================= v20261213d: complete models (100) + lesson/chapter
   model quizzes + custom timers everywhere + large books ================= */

/* ---- custom time picker: total minutes and/or per-question seconds.
   Preset chips fill the input; the input is the source of truth and can
   be cleared to empty/zero (= no timer for that dimension). ---- */
function timerPickerHTML(prefix, defaultMinutes) {
  const totalPresets = [[0, 'بدون وقت كلي'], [10, '10 دقائق'], [30, '30 دقيقة'], [60, 'ساعة'], [180, '3 ساعات']];
  const perPresets = [[0, 'بدون وقت للسؤال'], [15, '15 ثانية'], [30, '30 ثانية'], [45, '45 ثانية'], [60, 'دقيقة'], [90, 'دقيقة ونص'], [120, 'دقيقتان']];
  return '<div class="timer-picker" id="' + prefix + '">' +
    '<label class="f">الوقت الكلي (دقائق) — فاضي أو 0 = بدون</label>' +
    '<div class="chips">' + totalPresets.map(p =>
      '<button type="button" class="chip" data-tpreset="' + p[0] + '">' + p[1] + '</button>').join('') + '</div>' +
    '<input class="in" id="' + prefix + 'Total" type="number" inputmode="numeric" min="0" max="600" placeholder="وقت كلي مخصص بالدقائق" value="' +
      (defaultMinutes ? defaultMinutes : '') + '">' +
    '<label class="f">وقت كل سؤال (ثواني) — اختار جاهز أو اكتب أي وقت مخصص براحتك، فاضي أو 0 = بدون. لو فعّلته: أول ما تجاوب وتدوس «التالي» أو الوقت يخلص، السؤال بيتقفل ومفيش رجوع، ولو الوقت خلص بيتنقل للي بعده تلقائياً</label>' +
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
  main.innerHTML = head('الكتب', 'ابحث بالعنوان أو صفّي بالمادة والتصنيف والنظام، وحمّل الكتاب مباشرة من المنصة.') +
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
    const dl = (b.proxy_url || b.download_url)
      ? '<a class="dl" href="' + esc(b.proxy_url || b.download_url) + '" download="' + esc(b.file_name || '') + '"' +
        ' data-proxy-url="' + esc(b.proxy_url || '') + '" data-dl-url="' + esc(b.download_url || '') + '"' +
        ' data-dl-name="' + esc(b.file_name || '') + '" data-dl-size="' + esc(b.size_mb || '') + '">' +
        (b.large ? 'تحميل الكتاب كامل' + (size ? ' (' + esc(size) + ')' : '') : 'تحميل') + '</a>' : '';
    const note = b.large
      ? '<div class="book-note">كتاب كبير (' + esc(size) + ') — حمّله مباشرة من المنصة، ويفضّل واي فاي.</div>' : '';
    const badge = b.large ? ' <span class="badge-large">كبير</span>' : '';
    return '<div class="panel book" data-book-id="' + esc(b.i) + '"><b>' + esc(b.t) + badge + '</b>' +
      '<div class="meta">' + meta + '</div>' + note +
      '<div class="acts">' + dl + '</div><div class="dl-status" hidden></div></div>';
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
  const d = window.__sessionTick ? await Promise.race([window.__sessionTick(true),
    new Promise(r => setTimeout(() => r(null), 8000))]) : null;
  if (!store.get('sessionToken', ''))
    throw new Error('التحدي المباشر بيشتغل بهويتك من تيليجرام — افتح المنصة من بوت @QuestionBank_1bot عشان اسمك وصورتك يظهروا تلقائياً.');
  return d;
}
const chStatusText = (st) => st === 'playing' ? 'في مباراة دلوقتي'
  : st === 'waiting' ? 'منتظر تحدي' : 'متصل الآن';
function pubWrap(pubId, inner, cls) {
  if (!pubId) return inner;
  return '<span role="button" tabindex="0" class="pub-link ' + (cls || '') +
    '" data-pub-profile="' + esc(pubId) + '" aria-label="فتح الملف الشخصي">' + inner + '</span>';
}
function chPlayerRow(p, btn) {
  return '<div class="player-row">' + pubWrap(p.pubId,
      avatarHTML(p.photo, p.name, 'avatar-md') +
      '<span class="player-info"><b>' + nameWithBadge(p) + '</b>' +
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
    '<label class="f">الدروس بأسمائها الحقيقية (درس أو أكتر)</label><div id="chLessonSlot"></div>' +
    '<div class="row"><div><label class="f">عدد الأسئلة</label><select class="in" id="chCount">' +
    [5,10,15,20].map(n => '<option' + (n === (d.count || 10) ? ' selected' : '') + '>' + n + '</option>').join('') +
    '</select></div><div><label class="f">وقت كل سؤال</label><select class="in" id="chPerQ">' +
    [10,15,20,30,45,60].map(n => '<option value="' + n + '"' +
      (n === (d.perQuestionSec || 20) ? ' selected' : '') + '>' + n + ' ثانية</option>').join('') +
    '</select></div></div>' };
}
function wireChSettingsForm(data, defaults) {
  /* multi-lesson challenge, exactly like «اختبر نفسك»: pick one or
     more lessons, «كل الدروس» stays exclusive (empty selection). */
  let getPaths = () => [];
  const fill = () => {
    const code = $('#chSubject').value;
    $('#chLessonSlot').innerHTML = lessonPickerHTML(data.subjects[code], true);
    getPaths = wireLessonPicker($('#lessonBox'), true);
    const wanted = defaults && code === defaults.subject
      ? (Array.isArray(defaults.paths) && defaults.paths.length ? defaults.paths
        : (defaults.path ? [defaults.path] : [])) : [];
    wanted.forEach(p => {
      const b = main.querySelector('#lessonBox [data-path="' + p + '"]');
      if (b) b.click();
    });
  };
  $('#chSubject').addEventListener('change', fill); fill();
  return () => { const paths = getPaths();
    return { subject: $('#chSubject').value, paths, path: paths[0] || null,
      count: +$('#chCount').value, perQuestionSec: +$('#chPerQ').value }; };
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
const chJoinInFlight = {};
async function chJoin(code) {
  if (chJoinInFlight[code]) return chJoinInFlight[code];
  const run = (async () => {
  try { return await post('/api/challenge/' + code + '/join', {}); }
  catch (e) {
    if (e.status === 409 && e.data && e.data.canForce)
      return chConflictBanner(e.message, 'إلغاء التحدي الحالي وقبول',
        () => post('/api/challenge/' + code + '/join', { forceCancelExisting: true }));
    throw e;
  }
  })();
  chJoinInFlight[code] = run;
  try { return await run; } finally { delete chJoinInFlight[code]; }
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
        '<button class="btn gold" id="chSpectateBtn">👀 خش اتفرج على المباراة</button>' +
        '<button class="btn" id="chBack">روح للتحديات</button></div>';
      $('#chSpectateBtn').onclick = () => chSpectate(code);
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
    if (seq !== chSeq || current !== 'duel') return;
    main.innerHTML = head('تحدي 1 ضد 1 مباشر') + errBox(e) +
      '<a class="btn cyan" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot/Quiz" target="_blank" rel="noopener">افتح المنصة من البوت</a></div>';
    return;
  }
  if (seq !== chSeq || current !== 'duel') return;
  if (tab === 'create') return chCreateForm(null);
  if (tab === 'history') return chHistory();
  if (tab === 'live') return chLive();
  if (window.__pendingChallengeTarget) {
    const target = window.__pendingChallengeTarget; window.__pendingChallengeTarget = null;
    return chCreateForm(target);
  }
  return chOnline();
}

function lobbyChannelHTML() {
  if (store.get('channelLobbyDismissed', '') === '1') return '';
  return '<div class="lobby-channel" id="lobbyChannel">' +
    '<button type="button" class="lobby-channel-x" id="lobbyChannelX" aria-label="إلغاء">✕</button>' +
    '<span class="lobby-channel-logo">' + icon3d('duel') + '</span>' +
    '<span class="lobby-channel-copy"><b>قناة التحديات</b><small>المباريات المباشرة وتكريم اليوم</small></span>' +
    '<button type="button" class="btn small" data-join-channel="https://t.me/Vs_Ta1">انضم هنا</button></div>';
}
function wireLobbyChannel() {
  const x = document.getElementById('lobbyChannelX');
  if (x) x.onclick = () => { store.set('channelLobbyDismissed', '1');
    const el = document.getElementById('lobbyChannel'); if (el) el.remove(); };
}
function lobbyLiveCard(room) {
  const [a, b] = room.players;
  const side = (p) => p ? pubWrap(p.pubId, avatarHTML(p.photo, p.name, 'avatar-md') +
      '<b>' + nameWithBadge(p) + '</b>', 'lobby-live-player')
    : '<span class="lobby-live-player">' + avatarHTML('', '?', 'avatar-md') + '<b>مستني منافس</b></span>';
  return '<div class="lobby-live-card">' +
    '<span class="lobby-live-top"><span class="live-dot"></span>مباشر' +
    (room.qIndex !== null && room.qIndex !== undefined
      ? '<small>سؤال ' + fmt(room.qIndex + 1) + '/' + fmt(room.settings.count) + '</small>' : '') + '</span>' +
    '<span class="lobby-live-players">' + side(a) +
      '<strong>' + fmt(a.score || 0) + ' — ' + fmt(b ? b.score || 0 : 0) + '</strong>' + side(b) +
    '</span><button type="button" class="lobby-live-watch" data-spectate="' + esc(room.code) + '">' +
    esc(room.subjectName || room.settings.subject) + ' • شاهد</button></div>';
}
function chResumeText(ac) {
  if (!ac) return '';
  const opp = ac.opponent ? ac.opponent.name : 'منافسك';
  return ac.status === 'playing'
    ? 'عندك تحدي شغال ضد ' + opp + ' — سؤال ' + fmt((ac.qIndex || 0) + 1) +
      ' من ' + fmt(ac.count) + ' • النتيجة ' + fmt(ac.myScore) + ' — ' + fmt(ac.oppScore) +
      (ac.paused ? ' • متوقف مؤقتًا لحد ما ترجع' : '')
    : 'عندك غرفة تحدي ضد ' + opp + ' في ' + (ac.subjectName || '') + ' — ارجع كمّلها';
}
function chResumeCardHTML(ac) {
  return '<div class="panel center" style="border:2px solid var(--accent,#7c5cff)">' +
    '<p style="font-weight:900;font-size:17px;margin:4px 0">' + esc(chResumeText(ac)) + '</p>' +
    '<button type="button" class="btn" data-ch-resume="' + esc(ac.code) + '">كمل التحدي</button></div>';
}
function wireChResumeCard() {
  main.querySelectorAll('[data-ch-resume]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try {
      await ensureChallengeSession();
      const d = await chJoin(b.dataset.chResume);
      go('duel'); chRoom(b.dataset.chResume, d.room);
    } catch (e) { b.disabled = false; if (!e.cancelled) alert(e.message); }
  });
}
async function chOnline() {
  const seq = chSeq;
  const draw = async () => {
    const [d, liveD] = await Promise.all([
      api('/api/challenge/online'),
      api('/api/challenge/live').catch(() => ({ live: [] }))]);
    if (seq !== chSeq || current !== 'duel') return stopChallengePoll();
    const live = liveD.live || [];
    window.__chLobbyResume = d.activeChallenge ? d.activeChallenge.code : null;
    main.innerHTML = '<div class="lobby">' +
      (d.activeChallenge ? chResumeCardHTML(d.activeChallenge) : '') +
      '<div class="lobby-head"><h2>لوبي التحديات</h2>' +
      '<span class="lobby-live-count"><span class="live-dot"></span>' + fmt(live.length) + ' مباشر • ' + fmt(d.count) + ' متصل</span></div>' +
      '<div class="lobby-live-strip">' +
      (live.length ? live.map(lobbyLiveCard).join('')
        : '<div class="lobby-live-empty"><span class="live-dot"></span>مفيش مباريات شغالة دلوقتي — ابدأ إنت أول تحدي</div>') +
      '</div>' +
      '<div class="panel lobby-panel ch-ai-card">' +
      pubWrap('abqarino', avatarHTML(teacherProfile().avatarUrl, teacherProfile().name, 'avatar-md') +
        '<span class="player-info"><b>' + nameWithBadge(teacherProfile()) + '</b>' +
        '<span class="online-line"><i class="online-dot"></i>جاهز يتحداك في البنك دلوقتي</span></span>', 'pub-row') +
      '<button type="button" class="btn small" id="lobbyAiChallenge">اتحدى عبقرينو</button></div>' +
      '<div class="lobby-actions">' +
      '<button type="button" class="btn" data-chtab="create">تحدي جديد</button>' +
      '<button type="button" class="btn cyan" id="lobbyInviteLink">دعوة برابط</button>' +
      '<button type="button" class="btn ghost" data-chtab="friends">أصدقائي</button>' +
      '<button type="button" class="btn ghost" data-chtab="history">تاريخي</button></div>' +
      lobbyChannelHTML() +
      '<h3 class="chapter-head">متصلون الآن (' + fmt(d.count) + ')</h3>' +
      '<div class="panel lobby-panel">' +
      (d.me ? chPlayerRow(d.me, '<span class="chip on">أنت</span>') : '') +
      (d.online.length ? d.online.map(p => chPlayerRow(p,
        '<button class="btn small ch-challenge-btn" data-challenge="' + esc(p.pubId) +
        '" data-name="' + esc(p.name) + '"' + (p.status === 'playing' ? ' disabled' : '') + '>تحدى</button>')).join('')
        : '<p class="muted center">لسه مفيش حد غيرك متصل.</p>') +
      '</div>' +
      '<h3 class="chapter-head">تحديات مفتوحة (' + fmt((d.open||[]).length) + ')</h3>' +
      ((d.open||[]).length ? d.open.map(room => { const host=room.players[0]; const mine=host.isMe;
        return '<div class="panel live-card lobby-panel">' + chPlayerRow({pubId:host.pubId,name:host.name,photo:host.photo,status:'waiting',verification:host.verification},
        mine ? '<button class="btn small" data-myroom="'+esc(room.code)+'">غرفتي</button>'
             : '<button class="btn small ch-challenge-btn" data-joinopen="'+esc(room.code)+'">ادخل</button>') +
        '<p class="muted">' + chSettingsSummary(room) + '</p></div>'; }).join('')
        : '<div class="panel center lobby-panel"><p class="muted">مفيش تحديات مفتوحة دلوقتي.</p></div>') +
      '</div>';
    wireChTabs(); wireLobbyChannel(); wireChResumeCard();
    const inv = document.getElementById('lobbyInviteLink');
    if (inv) inv.onclick = () => chCreateForm(null, 'link');
    const aiBtn = document.getElementById('lobbyAiChallenge');
    if (aiBtn) aiBtn.onclick = () => chCreateForm(
      { pubId: 'abqarino', name: teacherProfile().name });
    main.querySelectorAll('[data-spectate]').forEach(b => b.onclick = () => chSpectate(b.dataset.spectate));
    main.querySelectorAll('[data-challenge]').forEach(b => b.onclick = () =>
      chCreateForm({ pubId: b.dataset.challenge, name: b.dataset.name }));
    main.querySelectorAll('[data-joinopen]').forEach(b => b.onclick = async () => {
      b.disabled = true;
      try { const r = await chJoin(b.dataset.joinopen); chRoom(b.dataset.joinopen, r.room); }
      catch (e) { alert(e.message); draw().catch(()=>{}); }
    });
    main.querySelectorAll('[data-myroom]').forEach(b => b.onclick = () => chRoom(b.dataset.myroom));
  };
  try { await draw(); } catch (e) { if (seq === chSeq && current === 'duel') main.innerHTML = head('لوبي التحديات') + errBox(e) + '</div>'; return; }
  chPoll = setInterval(() => { if (current !== 'duel' || seq !== chSeq) return stopChallengePoll(); draw().catch(() => {}); }, 5000);
}
const AI_LEVELS = [['easy','سهل'],['medium','متوسط'],['hard','صعب — بيحل صح']];
function chChatHTML(room) {
  const msgs = room.chat || [];
  const state = room.chatState || (room.chatLocked ? 'closed' : 'open');
  const opp = (room.players || []).find(p => !p.isMe);
  const oppName = opp ? opp.name : 'الطرف التاني';
  let headBtn = '', body = '';
  if (state === 'open') {
    headBtn = '<button type="button" class="btn ghost small" id="chChatClose">قفل الشات</button>';
    body = '<div class="row ch-chat-send"><input class="in" id="chChatInput" maxlength="300" placeholder="اكتب رسالة محترمة…">' +
      '<button type="button" class="btn small" id="chChatSend">ابعت</button></div>';
  } else if (state === 'pending' && room.chatRequestForMe) {
    body = '<div class="ch-chat-consent" role="alert"><p><b>' + esc(oppName) + '</b> عايز يفتح شات التحدي معاك. توافق؟</p>' +
      '<div class="row"><button type="button" class="btn small" id="chChatAccept">أوافق، افتح الشات</button>' +
      '<button type="button" class="btn ghost small" id="chChatDecline">لا، خليه مقفول</button></div></div>';
  } else if (state === 'pending' && room.chatRequestedByMe) {
    body = '<p class="muted center">بعتنا طلب فتح الشات لـ' + esc(oppName) + ' — مستنيين موافقته.</p>' +
      '<button type="button" class="btn ghost small" id="chChatClose">إلغاء الطلب</button>';
  } else if (state === 'declined' && room.chatDeclinedByMe) {
    body = '<p class="muted center">انت رفضت فتح الشات، فهيفضل مقفول. تقدر تطلب فتحه لو غيرت رأيك.</p>' +
      '<button type="button" class="btn small" id="chChatRequest">اطلب فتح الشات</button>';
  } else if (state === 'declined') {
    body = '<p class="muted center">' + esc(oppName) + ' فضّل الشات يفضل مقفول دلوقتي — عادي، ركزوا في التحدي.</p>';
  } else {
    body = '<p class="muted center">الشات مقفول. لو طلبت فتحه، ' + esc(oppName) + ' يقدر يقبل أو يرفض.</p>' +
      '<button type="button" class="btn small" id="chChatRequest">اطلب فتح الشات</button>';
  }
  return '<div class="panel ch-chat" id="chChatPanel"><div class="ch-chat-head"><b>شات التحدي</b>' + headBtn + '</div>' +
    (room.aiTaunt ? '<p class="ch-taunt">' + esc(room.aiTaunt) + '</p>' : '') +
    '<div class="ch-chat-msgs">' + (msgs.length ? msgs.map(m =>
      '<div class="ch-chat-msg' + (m.fromPub === 'abqarino' ? ' ai' : '') + '">' +
      pubWrap(m.fromPub, '<b>' + esc(m.name) + '</b>', 'ch-chat-author') +
      '<span>' + esc(m.text) + '</span></div>').join('')
      : '<p class="muted center">مفيش رسائل لسه</p>') + '</div>' + body + '</div>';
}
function wireChChat(code, redraw) {
  const act = async (action, btn) => {
    if (btn) btn.disabled = true;
    try { const d = await post('/api/challenge/' + code + '/chat', { action }); redraw(d.room); }
    catch (e) { if (btn) btn.disabled = false; alert(e.message); }
  };
  const req = $('#chChatRequest'); if (req) req.onclick = () => act('request', req);
  const acc = $('#chChatAccept'); if (acc) acc.onclick = () => act('accept', acc);
  const dec = $('#chChatDecline'); if (dec) dec.onclick = () => act('decline', dec);
  const close = $('#chChatClose'); if (close) close.onclick = () => act('close', close);
  const send = $('#chChatSend'), input = $('#chChatInput');
  const doSend = async () => {
    const text = input && input.value.trim(); if (!text) return;
    send.disabled = true;
    try { const d = await post('/api/challenge/' + code + '/chat', { text }); redraw(d.room); }
    catch (e) { send.disabled = false; alert(e.message); }
  };
  if (send) send.onclick = doSend;
  if (input) input.onkeydown = (e) => { if (e.key === 'Enter') doSend(); };
}
async function chCreateForm(target, presetKind) {
  stopChallengePoll(); ++chSeq;
  loading('بنجهّز التحدي…');
  let channelEnabled = false;
  try { channelEnabled = !!(await getHealth()).challengeChannel; } catch {}
  const form = await chSettingsFormHTML({});
  const targetAi = !!(target && target.pubId === 'abqarino');
  main.innerHTML = head(target ? 'تحدي ' + esc(target.name) : 'تحدي جديد',
    targetAi ? 'اختار المادة والدروس وعدد الأسئلة ومستوى عبقرينو، وهيبدأ معاك على طول من غير ما تستنى حد.'
    : target ? 'هيوصله بانر «' + esc(me.name) + ' بيتحداك» جوه المنصة، ولو إشعارات البوت مفعّلة هيوصله على البوت كمان. الدعوة سارية 15 دقيقة.'
           : 'اختار المادة والدروس وعدد الأسئلة — التحدي المفتوح هيظهر لكل الطلاب المتصلين وأي حد يدوس «ادخل التحدي» يلعب معاك على طول.') +
    (target ? '' : chTabs('create')) +
    '<div class="panel">' + form.html +
    '<div id="chAiLevelSlot" ' + (targetAi || presetKind === 'abqarino' ? '' : 'hidden') + '>' +
    '<label class="f">مستوى عبقرينو</label><div class="chips" id="chAiLevel">' +
    AI_LEVELS.map(([k,n]) => '<button type="button" class="chip' + (k === 'hard' ? ' on' : '') +
      '" data-ai-level="' + k + '">' + n + '</button>').join('') + '</div></div>' +
    (target ? '' :
      '<label class="f">نوع التحدي</label><div class="chips" id="chKind">' +
      '<button type="button" class="chip' + (presetKind === 'abqarino' ? ' on' : '') + '" data-kind="abqarino">اتحدى عبقرينو</button>' +
      '<button type="button" class="chip' + (presetKind === 'link' ? ' on' : '') + '" data-kind="link">دعوة برابط لصاحبي</button>' +
      '<button type="button" class="chip' + (presetKind === 'link' || presetKind === 'abqarino' ? '' : ' on') + '" data-kind="open">تحدي مفتوح للكل 🌍</button></div>' +
      (channelEnabled
        ? '<label class="ch-check"><input type="checkbox" id="chAnnounce" checked> انشر التحدي المفتوح في قناة التحديات</label>'
        : '<p class="muted" style="margin-top:8px">نشر القناة لسه مش جاهز (لازم البوت يكون أدمن في قناة التحديات وBOT_TOKEN متعين) — التحدي هيظهر جوه المنصة عادي.</p>')) +
    '<div id="chErr"></div><button class="btn" id="chCreate">' + (targetAi ? 'ابدأ تحدي عبقرينو' : 'إنشاء غرفة التحدي') + '</button></div></div>';
  if (!target) wireChTabs();
  const read = wireChSettingsForm(form.data, {});
  let kind = presetKind === 'link' ? 'link' : presetKind === 'abqarino' ? 'abqarino' : 'open';
  let aiLevel = 'hard';
  const levelBox = $('#chAiLevel');
  if (levelBox) levelBox.addEventListener('click', e => {
    const b = e.target.closest('[data-ai-level]'); if (!b) return;
    aiLevel = b.dataset.aiLevel;
    levelBox.querySelectorAll('[data-ai-level]').forEach(x => x.classList.toggle('on', x === b));
  });
  const kindBox = $('#chKind');
  if (kindBox) kindBox.addEventListener('click', e => {
    const b = e.target.closest('[data-kind]'); if (!b) return;
    kind = b.dataset.kind;
    kindBox.querySelectorAll('[data-kind]').forEach(x => x.classList.toggle('on', x === b));
    const slot = $('#chAiLevelSlot'); if (slot) slot.hidden = kind !== 'abqarino';
  });
  $('#chCreate').onclick = async () => {
    const btn = $('#chCreate'); btn.disabled = true;
    try {
      const body = Object.assign(read(), targetAi || kind === 'abqarino'
        ? { vsAbqarino: true, aiLevel }
        : target ? { targetPubId: target.pubId }
        : { isPublic: kind === 'open', announce: !!($('#chAnnounce') && $('#chAnnounce').checked) });
      const d = await chCreateOrRematch('/api/challenge/create', body);
      if (target && !targetAi && d.notify) window.__chNotifyMsg = d.notify.sent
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
        ? avatarHTML(p.photo, p.name, 'avatar-lg') + '<b>' + nameWithBadge(p, ' (أنت)') + '</b>'
        : pubWrap(p.pubId, avatarHTML(p.photo, p.name, 'avatar-lg') +
            '<b>' + nameWithBadge(p) + '</b>', 'pub-vs')) +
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
  window.__chActiveCode = code; window.__chLobbyResume = null;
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
    if (!guardToken) guardToken = setActiveTest('challenge-live', async () => {
      stopChallengePoll(); ++chSeq;
      try { await post('/api/challenge/' + code + '/leave', {}); } catch {}
    });
    const invite = room.inviteLink;
    const share = 'https://t.me/share/url?url=' + encodeURIComponent(invite) +
      '&text=' + encodeURIComponent('تعالى اتحداني في QuizGiant — ' + chSettingsSummary(room));
    main.innerHTML = head('غرفة التحدي', chSettingsSummary(room)) + chVsHead(room) +
      (window.__chNotifyMsg ? '<div class="panel"><div class="okbox">' +
        esc(window.__chNotifyMsg) + '</div></div>' : '') +
      '<div class="panel">' +
      '<div class="kv"><span>حالة الغرفة</span><b>' +
        (room.vsAbqarino ? 'عبقرينو جاهز — دوس «ابدأ التحدي»'
          : room.status === 'ready' ? 'الطرفين موجودين — دوسوا «أنا جاهز»' : 'مستنيين المنافس') + '</b></div>' +
      (room.vsAbqarino ? '' :
      '<div class="kv"><span>الدعوة تنتهي خلال</span><b id="chExpiry">' + fmt(room.expiresInSec) + ' ثانية</b></div>' +
      '<label class="f">رابط الدعوة (من البوت)</label>' +
      '<input class="in" id="chInvite" readonly value="' + esc(invite) + '" style="direction:ltr;text-align:left">' +
      '<div class="row ch-actions">' +
      '<button class="btn cyan small" id="chCopy">نسخ الرابط</button>' +
      '<a class="btn small" style="text-decoration:none;text-align:center" href="' + esc(share) +
        '" target="_blank" rel="noopener">مشاركة عبر تيليجرام</a>' +
      '<button class="btn ghost small" id="chCopyCode">نسخ الكود: ' + esc(code) + '</button></div>') +
      '<div id="chErr"></div>' +
      (room.players.length >= 2
        ? '<button class="btn" id="chReady">' + (meP && meP.ready ? 'إلغاء الجاهزية' : room.vsAbqarino ? 'ابدأ التحدي' : 'أنا جاهز — ابدأ') + '</button>' : '') +
      (isHost ? '<button class="btn cyan" id="chEdit">' + (editing ? 'إخفاء تعديل الإعدادات' : 'تعديل الإعدادات') + '</button>' : '') +
      '<div id="chEditSlot"></div>' +
      '<button class="btn ghost" id="chCancel">' + (isHost ? 'إلغاء التحدي' : 'خروج من الغرفة') + '</button>' +
      '</div>' + chChatHTML(room) + '</div>';
    wireChChat(code, (newRoom) => { room = newRoom; draw(); });
    const copy = (txt, btn, label) => {
      const done = () => { btn.textContent = 'اتنسخ ✓'; setTimeout(() => { btn.textContent = label; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done).catch(() => {});
    };
    if ($('#chCopy')) $('#chCopy').onclick = (e) => copy(invite, e.target, 'نسخ الرابط');
    if ($('#chCopyCode')) $('#chCopyCode').onclick = (e) => copy(code, e.target, 'نسخ الكود: ' + code);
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
        d.room.settings, d.room.expiresInSec > 0, (d.room.chat || []).length, d.room.chatLocked, d.room.chatState, d.room.chatRequestForMe, d.room.chatRequestedByMe, d.room.aiTaunt]) !==
        JSON.stringify([room.status, room.players.map(p => [p.name, p.ready]),
        room.settings, room.expiresInSec > 0, (room.chat || []).length, room.chatLocked, room.chatState, room.chatRequestForMe, room.chatRequestedByMe, room.aiTaunt]);
      room = d.room;
      if (changed || room.status !== 'open' && room.status !== 'ready') draw();
    } catch {}
  }, 2500);
}
async function chPlay(code) {
  stopChallengePoll();
  const seq = ++chSeq;
  let room = null, selected = null, selectedQ = -1, lastKey = '', offset = 0;
  let sending = false, queuedChoice = null, pollBusy = false, pollFails = 0;
  let lastTimerText = '';
  window.__chActiveCode = code; window.__chLobbyResume = null;
  const guardToken = setActiveTest('challenge-live', async () => {
    stopChallengePoll(); ++chSeq;
    try { await post('/api/challenge/' + code + '/leave', {}); } catch {}
  });
  const draw = () => {
    if (!room || seq !== chSeq || current !== 'duel') return;
    if (room.status === 'finished') { clearActiveTest(guardToken); return chResult(code, room); }
    if (room.status !== 'playing') { clearActiveTest(guardToken); return chRoom(code, room); }
    const meP = room.players.find(p => p.isMe) || room.players[0];
    const opp = room.players.find(p => !p.isMe) || room.players[1];
    const key = [room.qIndex, room.revealing, room.paused, opp && opp.away, meP.answeredCurrent, opp && opp.answeredCurrent,
      meP.currentChoice, meP.selectedCurrent, opp && opp.selectedCurrent,
      meP.score, opp && opp.score, (room.chat || []).length, room.chatLocked, room.chatState, room.chatRequestForMe, room.chatRequestedByMe, room.aiTaunt].join('|');
    if (key === lastKey) return;
    lastKey = key;
    if (room.qIndex !== selectedQ) { selectedQ = room.qIndex; selected = meP.currentChoice; }
    else if (!sending && meP.currentChoice !== null && meP.currentChoice !== undefined)
      selected = meP.currentChoice;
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
      '<span>' + avatarHTML(meP.photo, meP.name, 'avatar-sm') + ' <b>' + nameWithBadge(meP) + '</b> ' + fmt(meP.score || 0) + '</span>' +
      '<b class="ch-vs">VS</b>' +
      '<span>' + fmt(opp ? opp.score || 0 : 0) + ' ' +
        pubWrap(opp && opp.pubId, '<b>' + (opp ? nameWithBadge(opp) : '') + '</b> ' +
          avatarHTML(opp && opp.photo, opp && opp.name, 'avatar-sm')) + '</span></div>' +
      '<div class="panel"><div class="qhead"><span>السؤال ' + fmt(room.qIndex + 1) + '</span>' +
      '<span class="timer ch-timer" id="chQTimer">' +
      (room.paused ? '<span id="chQTimerLabel">متوقف مؤقتًا ⏸</span>'
        : room.revealing ? '<span id="chQTimerLabel">كشف الإجابة</span>'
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
        } else if (oi === selected) { cls += ' sel'; tag = '<span class="opt-tag">اختيارك الحالي</span>'; }
        return '<button type="button" class="' + cls + '" data-choice="' + oi + '"' +
          (reveal || room.paused || meP.answeredCurrent ? ' disabled' : '') + '>' + optLetter(oi) + ') ' + esc(o) + tag + '</button>';
      }).join('') +
      '<p class="muted center" id="chPlayMsg">' +
        (room.paused ? 'التحدي متوقف مؤقتًا عند نفس السؤال وبنفس الوقت اللي فاضل — مستنيين ' +
            esc(opp && opp.away ? opp.name : 'الطرف التاني') +
            ' يرجع يكمل. تقدر تخرج وترجع، هتلاقي «كمل التحدي».'
          : reveal ? (myChoice === reveal.correctIndex ? 'صح ✓' : myChoice === null || myChoice === undefined ? 'انتهى الوقت — بدون إجابة' : 'غلط ✗') +
            ' — السؤال اللي جاي بعد ثواني…'
          : meP.answeredCurrent ? 'اتقفلت إجابتك ✓ — مستنيين ' + esc(opp ? opp.name : 'المنافس') + ' يقفل إجابته أو الوقت يخلص…'
          : selected !== null && selected !== undefined
            ? 'ده اختيارك الحالي — تقدر تغيّره براحتك، وآخر اختيار قبل التأكيد أو انتهاء الوقت هو اللي بيتحسب'
            : 'اختار إجابتك — تقدر تغيّرها لحد ما تدوس تأكيد، وآخر اختيار هو اللي بيتحسب') + '</p>' +
      (!reveal && !room.paused
        ? '<button class="btn" id="chConfirm"' +
          (meP.answeredCurrent || selected === null || selected === undefined ? ' disabled' : '') + '>' +
          (meP.answeredCurrent ? 'إجابتك اتقفلت ✓' : 'تأكيد الإجابة — التالي') + '</button>'
        : '') +
      (reveal && reveal.explanation ? explHTML(reveal.explanation) : '') +
      '<div id="chErr"></div>' +
      '<button class="btn ghost small" id="chForfeit">انسحاب</button></div>' +
      chChatHTML(room) + '</div>';
    wireChChat(code, (newRoom) => { room = newRoom; offset = room.serverNow - Date.now(); lastKey = ''; draw(); });
    const sendSelection = async (qIndex, choice) => {
      if (sending) { queuedChoice = choice; return; }
      sending = true;
      try {
        const d = await post('/api/challenge/' + code + '/answer', { qIndex, choice });
        room = d.room; offset = room.serverNow - Date.now();
      } catch (e) {
        if (e && e.data && e.data.room) { room = e.data.room; offset = room.serverNow - Date.now(); }
        /* keep the local pick; confirm re-sends it before locking */
      } finally {
        sending = false;
        if (queuedChoice !== null && seq === chSeq && current === 'duel') {
          const nextChoice = queuedChoice; queuedChoice = null;
          if (room && room.qIndex === qIndex && nextChoice !== choice)
            sendSelection(qIndex, nextChoice);
        }
      }
    };
    main.querySelectorAll('[data-choice]').forEach(b => b.onclick = () => {
      const meNow = room.players.find(p => p.isMe);
      if (room.revealing || room.paused || (meNow && meNow.answeredCurrent)) return;
      selected = +b.dataset.choice; selectedQ = room.qIndex;
      main.querySelectorAll('[data-choice]').forEach(x => {
        const on = +x.dataset.choice === selected;
        x.classList.toggle('sel', on);
        const old = x.querySelector('.opt-tag'); if (old) old.remove();
        if (on) x.insertAdjacentHTML('beforeend', '<span class="opt-tag">اختيارك الحالي</span>');
      });
      const btn = $('#chConfirm'); if (btn) btn.disabled = false;
      const msg = $('#chPlayMsg');
      if (msg) msg.textContent = 'ده اختيارك الحالي — تقدر تغيّره براحتك، وآخر اختيار قبل التأكيد أو انتهاء الوقت هو اللي بيتحسب';
      sendSelection(room.qIndex, selected);
    });
    const confirmBtn = $('#chConfirm');
    if (confirmBtn) confirmBtn.onclick = async () => {
      if (selected === null || selected === undefined) return;
      const qIndex = room.qIndex, choice = selected;
      confirmBtn.disabled = true;
      main.querySelectorAll('[data-choice]').forEach(x => { x.disabled = true; });
      const msg = $('#chPlayMsg'); if (msg) msg.textContent = 'بنقفل آخر اختيار…';
      let lastErr = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          await post('/api/challenge/' + code + '/answer', { qIndex, choice });
          const d = await post('/api/challenge/' + code + '/confirm', { qIndex });
          room = d.room; offset = room.serverNow - Date.now();
          lastKey = ''; draw(); return;
        } catch (e) {
          lastErr = e;
          if (e && e.data && e.data.room) { room = e.data.room; offset = room.serverNow - Date.now(); }
          const me = room && room.players.find(p => p.isMe);
          if (room && (room.status !== 'playing' || room.qIndex !== qIndex || room.revealing ||
              (me && me.answeredCurrent))) { lastKey = ''; draw(); return; }
          if (window.__sessionTick) { try { await window.__sessionTick(true); } catch {} }
        }
        if (attempt < 2) await new Promise(r => setTimeout(r, 300 * (attempt + 1)));
        if (seq !== chSeq || current !== 'duel') return;
      }
      lastKey = ''; draw();
      const el = $('#chErr');
      if (el) el.innerHTML = errBox(new Error(
        'التأكيد ما وصلش — اختيارك لسه موجود، دوس تأكيد تاني' +
        (lastErr && lastErr.message ? ' (' + lastErr.message + ')' : '')));
      poll();
    };
    $('#chForfeit').onclick = async () => {
      if (!confirm('تنسحب؟ الطرف التاني هيكسب المباراة.')) return;
      clearActiveTest(guardToken);
      try { room = (await post('/api/challenge/' + code + '/cancel', {})).room; } catch {}
      if (room) chResult(code, room); else viewChallengeTab('history');
    };
  };
  const poll = async () => {
    if (pollBusy) return;
    pollBusy = true;
    try {
      room = (await api('/api/challenge/' + code + '/state')).room;
      offset = room.serverNow - Date.now();
      pollFails = 0;
      draw();
    } catch (e) {
      pollFails++;
      if (e && e.status === 401 && window.__sessionTick) {
        try { await window.__sessionTick(true); } catch {}
      }
      const msg = $('#chPlayMsg');
      if (msg && pollFails >= 2 && !sending)
        msg.textContent = 'بنعيد الاتصال بالسيرفر… استنى ثواني';
    } finally { pollBusy = false; }
  };
  await poll();
  chPoll = setInterval(() => {
    if (current !== 'duel' || seq !== chSeq) return stopChallengePoll();
    poll();
  }, 700);
  /* Stable countdown: rAF-aligned, writes only the fixed-width number
     node and only when the second actually changes. The question DOM
     is never re-rendered by the timer, and the pill has a fixed
     min-width with tabular digits, so nothing jitters or reflows. */
  const paintTimer = () => {
    if (seq !== chSeq || current !== 'duel') return;
    const num = $('#chQTimerNum');
    if (room && num && !room.revealing && !room.paused && room.questionDeadline) {
      const left = Math.max(0, Math.ceil((room.questionDeadline - (Date.now() + offset)) / 1000));
      if (String(left) !== lastTimerText) {
        lastTimerText = String(left);
        num.textContent = String(left).padStart(2, '0');
        if (left <= 0) poll();
      }
    }
    chTimerRaf = requestAnimationFrame(paintTimer);
  };
  chTimerRaf = requestAnimationFrame(paintTimer);
}
function chResult(code, room) {
  stopChallengePoll();
  clearActiveTest();
  if (window.__chActiveCode === code) window.__chActiveCode = null;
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
async function chLive() { return chOnline(); }
async function chSpectate(code) {
  stopChallengePoll();
  const seq = ++chSeq;
  let lastKey = '';
  const draw = async () => {
    const room = (await api('/api/challenge/' + code + '/spectate')).room;
    if (seq !== chSeq || current !== 'duel') return stopChallengePoll();
    const key = JSON.stringify([room.status, room.qIndex, room.revealing,
      room.players.map(p => [p.score, p.answeredCurrent]), room.liveChoices,
      (room.revealedQuestions || []).length]);
    if (key === lastKey) return;
    lastKey = key;
    const [a, b] = room.players;
    const liveQ = room.status === 'playing' && room.question ? room.question : null;
    const pickOf = (pl) => ((room.liveChoices || []).find(c => c.pubId === pl.pubId) || {});
    const liveHTML = liveQ ? '<div class="panel live-question"><div class="qhead"><span><span class="live-dot"></span> السؤال الحالي لايف — سؤال ' +
      fmt((room.qIndex || 0) + 1) + ' من ' + fmt(room.settings.count) + '</span></div>' +
      '<div class="qtext">' + esc(liveQ.q) + '</div>' +
      (liveQ.figure ? '<img class="qfig" src="' + liveQ.figure + '" alt="رسمة السؤال" loading="lazy">' : '') +
      (liveQ.o || []).map((o, oi) => {
        const pa = pickOf(a), pb = b ? pickOf(b) : {};
        const revealed = room.liveCorrectIndex !== null && room.liveCorrectIndex !== undefined;
        const isRight = revealed && oi === room.liveCorrectIndex;
        const pickTag = (pl, pick) => pick.choice === oi
          ? '<span class="opt-tag' + (revealed ? (isRight ? ' good' : ' bad') : '') + '">' + esc(pl.name) +
            (revealed ? (isRight ? ' ✓ صح' : ' ✗ غلط')
              : pick.confirmed ? ' — قفل اختياره ✓' : ' — اختياره الحالي، لسه يقدر يغيّر') + '</span>' : '';
        const tags = pickTag(a, pa) + (b ? pickTag(b, pb) : '') +
          (isRight ? '<span class="opt-tag good">الإجابة الصحيحة ✓</span>' : '');
        return '<div class="opt' + (isRight ? ' right'
          : revealed && (pa.choice === oi || pb.choice === oi) ? ' wrong'
          : (pa.choice === oi || pb.choice === oi) ? ' sel' : '') + '">' +
          optLetter(oi) + ') ' + esc(o) + tags + '</div>';
      }).join('') +
      '<p class="muted center">' + esc(a.name) + (a.answeredCurrent ? ' قفل إجابته ✓' : a.selectedCurrent ? ' اختار ولسه يقدر يغيّر' : ' لسه بيجاوب…') +
      ' • ' + esc(b ? b.name : '') + (b && b.answeredCurrent ? ' قفل إجابته ✓' : b && b.selectedCurrent ? ' اختار ولسه يقدر يغيّر' : ' لسه بيجاوب…') + '</p></div>' : '';
    main.innerHTML = head('مشاهدة مباشرة لايف', chSettingsSummary(room)) + chVsHead(room) +
      '<div class="panel center"><div class="big-score">' + fmt(a.score || 0) + ' — ' +
      fmt(b ? b.score || 0 : 0) + '</div>' +
      '<p class="muted">' + (room.status === 'finished' ? 'المباراة خلصت.'
        : room.status === 'playing' ? 'بتتفرج لايف حرفيًا — اختيار كل واحد الحالي بيظهر وبيتحدث لو غيّره، والصح بيظهر بعد ما الإجابات تتقفل.'
          : 'المباراة لسه مبدأتش.') + '</p></div>' + liveHTML +
      ((room.revealedQuestions || []).length
        ? '<h3 style="margin:14px 0 10px">الأسئلة اللي خلصت</h3>' +
          room.revealedQuestions.map(q => {
            const ca = (q.choices.find(c => c.pubId === a.pubId) || {}).choice;
            const cb = b ? (q.choices.find(c => c.pubId === b.pubId) || {}).choice : null;
            return reviewCard(q, ca, { label: 'سؤال ' + (q.qIndex + 1),
              opponent: b ? { name: b.name, answer: cb } : null });
          }).join('')
        : '') +
      '<button class="btn ghost" id="chBack">رجوع للوبي</button></div>';
    $('#chBack').onclick = () => viewChallengeTab('live');
  };
  try { await draw(); } catch (e) {
    main.innerHTML = head('مشاهدة مباشرة') + errBox(e) +
      '<button class="btn" id="chBack">رجوع</button></div>';
    $('#chBack').onclick = () => viewChallengeTab('live');
    return;
  }
  chPoll = setInterval(() => { if (current !== 'duel' || seq !== chSeq) return stopChallengePoll(); draw().catch(() => {}); }, 1000);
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
          '<span class="player-info"><b>' + nameWithBadge(h.opponent) + '</b>' +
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
const handledInvites = new Set();
window.__onPendingInvite = function (invite) {
  let banner = document.getElementById('inviteBanner');
  if (!invite) { if (banner) banner.remove(); return; }
  if (handledInvites.has(invite.code)) { if (banner) banner.remove(); return; }
  if (banner && banner.dataset.code === invite.code) return;
  if (banner) banner.remove();
  banner = document.createElement('div');
  banner.id = 'inviteBanner';
  banner.className = 'invite-banner';
  banner.dataset.code = invite.code;
  banner.innerHTML = pubWrap(invite.host.pubId, avatarHTML(invite.host.photo, invite.host.name, 'avatar-sm') +
    '<b>' + nameWithBadge(invite.host) + '</b>', 'pub-row') +
    '<span>بيتحداك في ' + esc(invite.subjectName) +
    (invite.lessonName ? ' — ' + esc(invite.lessonName) : '') + ' (' + fmt(invite.settings.count) +
    ' أسئلة)</span>' +
    '<button class="btn small" id="inviteAccept">قبول</button>' +
    '<button class="btn ghost small" id="inviteDecline">رفض</button>';
  document.body.appendChild(banner);
  banner.querySelector('#inviteAccept').onclick = async () => {
    handledInvites.add(invite.code); banner.remove();
    try {
      await ensureChallengeSession();
      const d = await chJoin(invite.code);
      go('duel'); chRoom(invite.code, d.room);
    } catch (e) { if (!e.cancelled) alert(e.message); }
  };
  banner.querySelector('#inviteDecline').onclick = async () => {
    handledInvites.add(invite.code); banner.remove();
    try { await post('/api/challenge/' + invite.code + '/decline', {}); } catch {}
  };
};
/* «كمل التحدي» banner: shown on re-entering the platform (and anywhere
   outside the room) while the student's challenge is unfinished/paused */
window.__onActiveChallenge = function (ac) {
  let banner = document.getElementById('chResumeBanner');
  const inRoom = ac && current === 'duel' && window.__chActiveCode === ac.code &&
    activeTest && activeTest.kind === 'challenge-live';
  const inLobby = ac && current === 'duel' && window.__chLobbyResume === ac.code;
  if (!ac || inRoom || inLobby) { if (banner) banner.remove(); return; }
  if (banner && banner.dataset.key === ac.code + '|' + ac.status + '|' + ac.qIndex + '|' + ac.paused) return;
  if (banner) banner.remove();
  banner = document.createElement('div');
  banner.id = 'chResumeBanner';
  banner.className = 'invite-banner';
  banner.dataset.key = ac.code + '|' + ac.status + '|' + ac.qIndex + '|' + ac.paused;
  banner.innerHTML = (ac.opponent ? pubWrap(ac.opponent.pubId,
      avatarHTML(ac.opponent.photo, ac.opponent.name, 'avatar-sm') + '<b>' + nameWithBadge(ac.opponent) + '</b>', 'pub-row') : '') +
    '<span><b>' + esc(chResumeText(ac)) + '</b></span>' +
    '<button class="btn small" id="chResumeBtn">كمل التحدي</button>' +
    '<button class="btn ghost small" id="chResumeForfeit">انسحاب</button>';
  document.body.appendChild(banner);
  banner.querySelector('#chResumeBtn').onclick = async (e) => {
    e.target.disabled = true;
    try {
      await ensureChallengeSession();
      const d = await chJoin(ac.code);
      banner.remove();
      go('duel'); chRoom(ac.code, d.room);
    } catch (err) { e.target.disabled = false; if (!err.cancelled) alert(err.message); }
  };
  banner.querySelector('#chResumeForfeit').onclick = async () => {
    if (!confirm('تنسحب من التحدي؟ الطرف التاني هيكسب المباراة.')) return;
    try { await ensureChallengeSession(); await post('/api/challenge/' + ac.code + '/cancel', {}); } catch {}
    banner.remove();
    if (window.__sessionTick) window.__sessionTick(true);
  };
};
/* closing/backgrounding the platform pauses the match at once (the
   server also detects a silent disconnect within seconds) */
function chLeaveBeacon() {
  const code = window.__chActiveCode;
  if (!code || !activeTest || activeTest.kind !== 'challenge-live') return;
  try {
    fetch('/api/challenge/' + code + '/leave', { method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json',
        'x-qbank-session': store.get('sessionToken', '') || '',
        'x-qbank-device': deviceId || '' },
      body: '{}' }).catch(() => {});
  } catch {}
}
window.addEventListener('pagehide', chLeaveBeacon);
document.addEventListener('visibilitychange', () => { if (document.hidden) chLeaveBeacon(); });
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
    if (!store.get('sessionToken', '')) await window.__sessionTick(true); else window.__sessionTick(false).catch(() => {});
    const [d, cd] = await Promise.all([api('/api/profile?id=' + encodeURIComponent(myId())),
      api('/api/certificates/mine').catch(() => ({certificates: []}))]);
    prof.certificates = cd.certificates || [];
    if (d && typeof d === 'object')
      mergeServerProfile(prof, d);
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
    '<div class="profile-head-info"><b>' + nameBadgeHTML(prof.name, prof, 'verified-lg') + '</b>' +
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
    missionsHTML(prof.missions) + achievementsHTML(prof.achievements) +
    profileTabsHTML('replies', [['replies','الردود'],['achievements','الإنجازات'],['certificates','الشهادات'],['challenges','التحديات'],['results','النتائج'],['settings','الإعدادات']]) +
    '<section data-profile-tab="results" hidden><div class="panel stat-grid">' +
    '<div class="statcell"><b>' + fmt(points) + '</b><span>نقطي</span></div>' +
    '<div class="statcell"><b>' + fmt((prof.level && prof.level.level) || 1) + '</b><span>مستواي</span></div>' +
    '<div class="statcell"><b>' + fmt(exams) + '</b><span>اختبارات</span></div>' +
    '<div class="statcell"><b>' + avg + '</b><span>متوسط الدرجات</span></div>' +
    '<div class="statcell"><b>' + fmt(prof.streak || store.get('streak', 0)) + '</b><span>ستريك</span></div>' +
    '<div class="statcell"><b>' + fmt(cs.wins) + ' / ' + fmt(cs.losses) + '</b><span>فوز / خسارة تحديات</span></div>' +
    '<div class="statcell"><b>' + fmt(s.answered) + '</b><span>أسئلة مجابة</span></div></div>' +
    '<div class="panel"><label class="f">اسم العرض</label>' +
    '<input class="in" id="pName" maxlength="60" value="' + esc(prof.name) + '">' +
    '<label class="f">نبذة عنك (حتى 160 حرف)</label>' +
    '<textarea class="in" id="pBio" maxlength="160" rows="2" placeholder="اكتب نبذة عنك">' + esc(prof.bio || '') + '</textarea>' +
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
  const drawAvatar = () => {
    const html = avatarHTML(photo, $('#pName').value || prof.name, 'avatar-lg');
    const slot = $('#pAvatarSlot'); if (slot) slot.innerHTML = html;
    const slot2 = $('#pAvatarSlotAnalytics'); if (slot2) slot2.innerHTML = html;
  };
  const pPhotoIn = $('#pPhoto'); if (pPhotoIn) pPhotoIn.addEventListener('change', async e => {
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
  const pSaveBtn = $('#pSave'); if (pSaveBtn) pSaveBtn.onclick = async () => {
    const name = $('#pName').value.trim() || me.name;
    const payload = { tg_id: me.id, anon_id: me.anon || '', name,
      username: me.username || '',
      bio: $('#pBio').value.trim() === String(prof.bio || '').trim() ? undefined : $('#pBio').value.trim().slice(0, 160),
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
    ['C','clear'],['⌫','back'],['(', '('],[')',')'],['÷','÷'],
    ['sin','sin('],['cos','cos('],['tan','tan('],['π','π'],['×','×'],
    ['sin⁻¹','asin('],['cos⁻¹','acos('],['tan⁻¹','atan('],['e','e'],['−','−'],
    ['√','sqrt('],['∛','cbrt('],['x²','^2'],['xʸ','^'],['+','+'],
    ['log','log('],['ln','ln('],['10ˣ','10^('],['eˣ','exp('],['%','/100'],
    ['7','7'],['8','8'],['9','9'],['1/x','inv'],['!','!'],
    ['4','4'],['5','5'],['6','6'],['|x|','abs('],['mod','%'],
    ['1','1'],['2','2'],['3','3'],['ANS','ans'],['=','='],
    ['0','0'],['.','.'],['floor','floor('],['ceil','ceil('],['round','round('],
  ];
  el.innerHTML =
    '<div class="calc-sheet">' +
    '<div class="calc-head"><b>' + icon('calc') + ' آلة حاسبة علمية</b>' +
    '<button type="button" class="chip" id="calcDegBtn">DEG</button>' +
    '<button type="button" class="chip" id="calcClose">✕ إغلاق</button></div>' +
    '<div class="calc-display" id="calcOverlayDisp">0</div>' +
    '<div class="calc-grid calc-grid-overlay" data-keep-emoji>' + keys.map(([label, k]) =>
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
      calcExpr = calcExpr.replace(/(sinh\(|cosh\(|tanh\(|asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|sec\(|csc\(|cot\(|sqrt\(|cbrt\(|log2\(|log\(|ln\(|exp\(|abs\(|floor\(|ceil\(|round\()$/, '')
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

/* ---------- لمّ المتراكم v2: full plan system, choices only (no AI) ----------
   Pick subject -> tick accumulated lessons (real names from
   /api/subjects chapters = data/lessons.json) -> pick days + daily
   minutes -> daily plan (summary + bank questions). >80% = lesson done,
   otherwise redo starts with the student's own mistakes, then fresh
   same-lesson questions. Done lessons return as 5-question spaced
   reviews after 1/3/7 days (max 2/day, the rest roll over); a failed
   review sends the lesson back to needs-stabilization. Lesson states:
   new -> done -> stabilizing -> stable; subject readiness is computed
   from those states. Daily minutes cap the load; when missed days make
   the load unrealistic the plan suggests extending instead of
   compressing forever. localStorage + server profile. Old v1 plans
   migrate in place without losing progress. */
const LAMM_REVIEW_GAPS = [1, 2, 4]; /* +1d, then +2d (=3), then +4d (=7) */
const LAMM_STATE_AR = { 'new': 'جديد', 'done': 'خلص', 'stabilizing': 'بيتثبّت', 'stable': 'ثابت' };
const LAMM_STATE_WEIGHT = { 'new': 0, 'done': 0.6, 'stabilizing': 0.85, 'stable': 1 };
function lammDailyMinutes(plan) {
  const m = +(plan && plan.dailyMinutes) || 60;
  return [30, 60, 90].includes(m) ? m : 60;
}
function lammCapacity(planOrMinutes) {
  const m = typeof planOrMinutes === 'number' ? planOrMinutes : lammDailyMinutes(planOrMinutes);
  return m <= 30 ? 1 : m <= 60 ? 2 : 3; /* new lessons per day that fit the time */
}
function lammQuestionBudget(plan) {
  const m = lammDailyMinutes(plan);
  return m <= 30 ? 12 : m <= 60 ? 25 : 40; /* questions/day across new lessons */
}
function lammLessonState(lesson) {
  if (lesson.state && LAMM_STATE_AR[lesson.state]) return lesson.state;
  if (lesson.status === 'done') return 'done';
  return 'new';
}
function lammNormalizeLesson(lesson, plan) {
  lesson.attempts = +lesson.attempts || 0;
  lesson.extra = +lesson.extra || 0;
  lesson.best = (lesson.best === undefined ? null : lesson.best);
  lesson.lastScore = (lesson.lastScore === undefined ? null : lesson.lastScore);
  lesson.doneDay = lesson.doneDay || null;
  lesson.reviewStage = Math.min(3, Math.max(0, +lesson.reviewStage || 0));
  lesson.reviewDueDay = lesson.reviewDueDay || null;
  lesson.lastReviewDay = lesson.lastReviewDay || null;
  lesson.reviewScores = Array.isArray(lesson.reviewScores) ? lesson.reviewScores : [];
  lesson.needsStabilization = !!lesson.needsStabilization;
  lesson.everPassed = !!lesson.everPassed || lesson.status === 'done' || lesson.reviewStage > 0;
  if (!Array.isArray(lesson.mistakes)) lesson.mistakes = [];
  if (!lesson.mistakesMigrated) {
    /* seed redo mistakes from the existing mistakes notebook (same
       subject + exact lesson name) so v1 students keep their errors */
    const tag = (plan.subjectName || '') + ' — ' + lesson.name;
    const seen = new Set(lesson.mistakes.map(m => m.q));
    for (const m of store.get('mistakes', [])) {
      if (m.subject === tag && m.q && !seen.has(m.q) && lesson.mistakes.length < 15) {
        lesson.mistakes.push({ q: m.q, o: m.o, c: m.c, e: m.e || '', figure: m.figure || null, at: m.at || 0 });
        seen.add(m.q);
      }
    }
    lesson.mistakesMigrated = true;
  }
  if (lesson.status === 'done') {
    if (lesson.reviewStage >= 3) lesson.state = 'stable';
    else if (!lesson.state || lesson.state === 'new')
      lesson.state = lesson.reviewStage > 0 ? 'stabilizing' : 'done';
    if (lesson.reviewStage < 3 && !lesson.reviewDueDay) {
      const anchor = lesson.doneDay || todayKey();
      lesson.reviewDueDay = addDaysKey(anchor, [1, 3, 7][lesson.reviewStage]);
    }
  } else if (lesson.needsStabilization) {
    lesson.state = 'stabilizing';
  } else if (!lesson.state || lesson.state === 'done' || lesson.state === 'stable') {
    lesson.state = 'new';
  }
  return lesson;
}
function lammNormalizePlan(plan) {
  if (!plan || !Array.isArray(plan.lessons)) return plan;
  plan.dailyMinutes = lammDailyMinutes(plan);
  plan.days = Math.max(1, +plan.days || 7);
  plan.startDay = plan.startDay || todayKey();
  plan.history = Array.isArray(plan.history) ? plan.history : [];
  plan.lessons.forEach((l, i) => { l.order = (l.order === undefined ? i : l.order); lammNormalizeLesson(l, plan); });
  plan.version = 2;
  return plan;
}
function lammNormalizeState(st) {
  if (!st || !st.plans) return { plans: {}, active: '' };
  Object.values(st.plans).forEach(lammNormalizePlan);
  return st;
}
function lammState() {
  return lammNormalizeState(store.get('lammState', null));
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
      const migrated = lammNormalizeState(d.lamm);
      store.set('lammState', migrated);
      return migrated;
    }
    return local;
  } catch { return lammState(); }
}
function lammReadiness(plan) {
  if (!plan.lessons.length) return 0;
  const sum = plan.lessons.reduce((a, l) => {
    let w = LAMM_STATE_WEIGHT[lammLessonState(l)] || 0;
    if (l.needsStabilization) w = Math.min(w, 0.5);
    return a + w;
  }, 0);
  return Math.round(sum / plan.lessons.length * 100);
}
function lammDueReviews(plan) {
  const today = todayKey();
  return plan.lessons
    .filter(l => l.status === 'done' && l.reviewStage < 3 &&
      l.reviewDueDay && l.reviewDueDay <= today)
    .sort((a, b) => String(a.reviewDueDay).localeCompare(String(b.reviewDueDay)) || a.order - b.order);
}
function lammReviewsDoneToday(plan) {
  const today = todayKey();
  return plan.lessons.filter(l => l.lastReviewDay === today).length;
}
function lammTodayReviews(plan) {
  const slots = Math.max(0, 2 - lammReviewsDoneToday(plan));
  return lammDueReviews(plan).slice(0, slots);
}
function lammNextReviewDay(plan) {
  const days = plan.lessons
    .filter(l => l.status === 'done' && l.reviewStage < 3 && l.reviewDueDay)
    .map(l => l.reviewDueDay).sort();
  return days[0] || null;
}
function lammPlanStats(plan) {
  const total = plan.lessons.length;
  const done = plan.lessons.filter(l => l.status === 'done').length;
  const stable = plan.lessons.filter(l => lammLessonState(l) === 'stable').length;
  const extra = plan.lessons.filter(l => l.status === 'extra').length;
  const elapsed = Math.max(0, dayDiff(plan.startDay, todayKey()));
  const daysLeft = Math.max(1, plan.days - elapsed);
  const remaining = total - done;
  const capacity = lammCapacity(plan);
  const rawPerDay = remaining ? Math.ceil(remaining / daysLeft) : 0;
  const perDay = Math.min(rawPerDay, capacity);
  const overdue = elapsed >= plan.days && remaining > 0;
  const missed = elapsed > 0 && remaining > 0 &&
    done < Math.floor(total * Math.min(1, elapsed / plan.days));
  const unrealistic = remaining > 0 && rawPerDay > capacity;
  const suggestedDaysLeft = remaining ? Math.ceil(remaining / capacity) : 0;
  const pct = total ? Math.round(done / total * 100) : 0;
  const readiness = lammReadiness(plan);
  const finishDay = addDaysKey(todayKey(), Math.max(0, (unrealistic ? suggestedDaysLeft : daysLeft) - 1));
  const dueReviews = lammDueReviews(plan).length;
  const todayReviews = lammTodayReviews(plan).length;
  return { total, done, stable, extra, elapsed, daysLeft, remaining, capacity,
    rawPerDay, perDay, overdue, missed, unrealistic, suggestedDaysLeft,
    pct, readiness, finishDay, dueReviews, todayReviews,
    rolloverReviews: Math.max(0, dueReviews - todayReviews),
    nextReviewDay: lammNextReviewDay(plan) };
}
function lammTodayLessons(plan) {
  const st = lammPlanStats(plan);
  if (!st.remaining) return [];
  const queue = plan.lessons.filter(l => l.status !== 'done')
    .sort((a, b) => (a.status === 'extra' ? 0 : 1) - (b.status === 'extra' ? 0 : 1) ||
      a.order - b.order);
  return queue.slice(0, st.perDay);
}
function lammQuestionCount(plan, lesson, todayCount, reviewCount) {
  const budget = Math.max(8, lammQuestionBudget(plan) - (reviewCount || 0) * 5);
  let base = Math.floor(budget / Math.max(1, todayCount || lammPlanStats(plan).perDay || 1));
  base = Math.max(8, Math.min(25, base));
  if (lesson && lesson.status === 'extra') base += 5; /* redo: mistakes + fresh */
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
  let dailyMinutes = existing ? lammDailyMinutes(existing) : 60;
  const selected = new Set(existing ? existing.lessons.map(l => l.path) : []);
  main.innerHTML = head('لمّ المتراكم',
    'اختار المادة، وعلّم على الدروس اللي متراكمة عليك، واختار الأيام ووقتك اليومي — وهنقسمها عليك خطة يومية بملخص وأسئلة ومراجعات تثبيت.') +
    '<div class="panel lamm-hero"><b>إزاي بتشتغل؟</b>' +
    '<p class="muted">كل يوم هتلاقي دروس النهاردة على قد وقتك: افتح ملخص الدرس وبعدين حل أسئلته من البنك. ' +
    'لو جبت فوق ٨٠٪ الدرس بيخلص ويرجعلك في مراجعة قصيرة ٥ أسئلة بعد يوم و٣ و٧ أيام لحد ما يبقى «ثابت». ' +
    'ولو أقل، الإعادة هتبدأ بغلطاتك انت وبعدها أسئلة جديدة من نفس الدرس.</p></div>' +
    '<div class="panel"><label class="f">١) المجموعة</label><div class="chips" id="lammGroups">' +
    data.groups.map(g => '<button class="chip' + (g === group ? ' on' : '') +
      '" data-lgroup="' + esc(g) + '">' + esc(g) + '</button>').join('') + '</div>' +
    '<label class="f">المادة</label><div class="chips" id="lammSubjects"></div>' +
    '<label class="f">٢) علّم على الدروس المتراكمة <span id="lammSelCount" class="lamm-count"></span></label>' +
    '<div class="row" style="margin-bottom:10px">' +
    '<button class="btn ghost small" id="lammAll">علّم على الكل</button>' +
    '<button class="btn ghost small" id="lammNone">امسح التحديد</button></div>' +
    '<div id="lammLessons"></div>' +
    '<label class="f">٣) وقتك كل يوم قد إيه؟</label><div class="chips" id="lammMinutes">' +
    [30, 60, 90].map(m => '<button class="chip' + (m === dailyMinutes ? ' on' : '') +
      '" data-lminutes="' + m + '">' + fmt(m) + ' دقيقة</button>').join('') + '</div>' +
    '<label class="f">٤) هتخلّصها في كام يوم؟</label><div class="chips" id="lammDays">' +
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
    const capacity = lammCapacity(dailyMinutes);
    const perDay = n ? Math.ceil(n / days) : 0;
    const shownPerDay = Math.min(perDay, capacity);
    const fakePlan = { dailyMinutes, lessons: [] };
    const q = lammQuestionCount(fakePlan, null, Math.max(1, shownPerDay), 0);
    const minDays = n ? Math.ceil(n / capacity) : 0;
    $('#lammSelCount').textContent = n ? '— اخترت ' + fmt(n) + ' درس' : '';
    $('#lammPreview').innerHTML = n
      ? '<b>خطتك:</b> ' + fmt(n) + ' درس في ' + fmt(days) + ' أيام، ' + fmt(dailyMinutes) +
        ' دقيقة في اليوم = حوالي ' + fmt(shownPerDay) + ' درس جديد في اليوم، وكل درس حوالي ' +
        fmt(q) + ' سؤال، غير مراجعات التثبيت القصيرة. هتخلّص الدروس الجديدة يوم ' +
        esc(fmtDayAr(addDaysKey(todayKey(), days - 1))) + '.' +
        (perDay > capacity
          ? '<br><span class="lamm-warn">ده أكتر من اللي وقتك يستحمله (' + fmt(capacity) +
            ' درس في اليوم). الأحسن تخليها ' + fmt(minDays) + ' أيام على الأقل.</span>' +
            ' <button type="button" class="chip" id="lammSuggestDays">خليها ' + fmt(minDays) + ' أيام</button>'
          : '')
      : 'علّم على درس واحد على الأقل عشان نعملك الخطة.';
    const suggest = $('#lammSuggestDays');
    if (suggest) suggest.onclick = () => {
      days = minDays;
      $('#lammDaysCustom').value = days;
      main.querySelectorAll('[data-ldays]').forEach(x =>
        x.classList.toggle('on', +x.dataset.ldays === days));
      preview();
    };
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
  $('#lammMinutes').addEventListener('click', e => {
    const b = e.target.closest('[data-lminutes]'); if (!b) return;
    dailyMinutes = +b.dataset.lminutes;
    main.querySelectorAll('[data-lminutes]').forEach(x => x.classList.toggle('on', x === b));
    preview();
  });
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
        const lesson = old ? Object.assign({}, old) : { status: 'pending', attempts: 0,
          best: null, lastScore: null, extra: 0, doneDay: null };
        lesson.path = l.path; lesson.name = l.name; lesson.chapter = l.chapter;
        lesson.count = l.count; lesson.order = i;
        return lesson;
      });
    const plan = { subject: code, subjectName: data.subjects[code].name,
      days, dailyMinutes, version: 2,
      startDay: prev ? prev.startDay : todayKey(),
      createdAt: prev ? prev.createdAt : Date.now(),
      lessons, history: prev ? prev.history : [] };
    lammNormalizePlan(plan);
    st.plans[code] = plan;
    st.active = code;
    saveLamm(st);
    logActivity('lamm:start', null, { subject: code, total: lessons.length });
    lammDashboard(data, st, plan);
  };
  drawSubjects(); drawLessons();
}
function lammStateBadge(lesson) {
  if (lesson.needsStabilization)
    return '<span class="verdict bad">محتاج تثبيت</span>';
  const state = lammLessonState(lesson);
  if (state === 'stable') return '<span class="verdict ok">ثابت ✓</span>';
  if (state === 'stabilizing') return '<span class="badge-large">بيتثبّت</span>';
  if (state === 'done') return '<span class="badge-large">خلص — مستني مراجعة</span>';
  if (lesson.status === 'extra') return '<span class="verdict bad">إعادة — غلطاتك الأول</span>';
  return '<span class="badge-large">جديد</span>';
}
function lammRecordMistakes(lesson, questions, answers) {
  const byQ = new Map((lesson.mistakes || []).map(m => [m.q, m]));
  questions.forEach((q, qi) => {
    if (answers[qi] === q.c) byQ.delete(q.q); /* fixed it: leave the redo list */
    else byQ.set(q.q, { q: q.q, o: q.o, c: q.c, e: q.e || '',
      figure: q.figure || null, at: Date.now() });
  });
  lesson.mistakes = [...byQ.values()].slice(-20);
}
function lammApplyResult(plan, lesson, pct, mode) {
  const today = todayKey();
  if (mode === 'review') {
    lesson.lastReviewDay = today;
    lesson.reviewScores.push({ day: today, pct, stage: lesson.reviewStage });
    if (pct > 80) {
      lesson.reviewStage = Math.min(3, lesson.reviewStage + 1);
      lesson.needsStabilization = false;
      if (lesson.reviewStage >= 3) {
        lesson.state = 'stable';
        lesson.reviewDueDay = null;
      } else {
        lesson.state = 'stabilizing';
        lesson.reviewDueDay = addDaysKey(today, LAMM_REVIEW_GAPS[lesson.reviewStage]);
      }
    } else {
      lesson.status = 'extra';
      lesson.state = 'stabilizing';
      lesson.needsStabilization = true;
      lesson.reviewStage = 0;
      lesson.reviewDueDay = null;
      lesson.extra++;
    }
    return;
  }
  lesson.attempts++;
  lesson.lastScore = pct;
  lesson.best = Math.max(lesson.best || 0, pct);
  if (pct > 80) {
    const wasStabilizing = lesson.needsStabilization || lesson.everPassed;
    lesson.status = 'done';
    lesson.doneDay = today;
    lesson.everPassed = true;
    lesson.needsStabilization = false;
    lesson.reviewStage = 0;
    lesson.reviewDueDay = addDaysKey(today, LAMM_REVIEW_GAPS[0]);
    lesson.state = wasStabilizing ? 'stabilizing' : 'done';
  } else {
    lesson.status = 'extra';
    lesson.extra++;
    if (lesson.everPassed) {
      lesson.state = 'stabilizing';
      lesson.needsStabilization = true;
    } else {
      lesson.state = 'new';
    }
  }
}
async function lammFetchQuestions(plan, lesson, count, difficulty) {
  const fetchQs = async (diff, n) => {
    const qs = new URLSearchParams({ subject: plan.subject, count: n, path: lesson.path });
    if (diff) qs.set('difficulty', diff);
    return (await api('/api/questions?' + qs)).questions || [];
  };
  let questions = await fetchQs(difficulty, count);
  if (questions.length < Math.min(5, count)) questions = await fetchQs('', count);
  return questions;
}
function lammDashboard(data, st, plan) {
  lammNormalizePlan(plan);
  const s = lammPlanStats(plan);
  const today = lammTodayLessons(plan);
  const reviews = lammTodayReviews(plan);
  const diff = lammDifficulty(plan);
  const otherPlans = Object.values(st.plans).filter(p => p.subject !== plan.subject);
  const stateCounts = { 'new': 0, 'done': 0, 'stabilizing': 0, 'stable': 0 };
  plan.lessons.forEach(l => { stateCounts[lammLessonState(l)]++; });
  main.innerHTML = head('لمّ المتراكم — ' + esc(plan.subjectName),
    'خطتك شغالة من ' + esc(fmtDayAr(plan.startDay)) + ' على ' + fmt(plan.days) +
    ' أيام، ' + fmt(lammDailyMinutes(plan)) + ' دقيقة في اليوم.') +
    '<div class="panel lamm-hero">' +
    '<div class="lamm-progress-head"><b>جاهزية المادة: ' + fmt(s.readiness) + '٪</b>' +
    '<span class="muted">خلّصت ' + fmt(s.done) + ' من ' + fmt(s.total) + ' درس • ثابت ' +
    fmt(s.stable) + '</span></div>' +
    '<div class="progress"><i style="width:' + s.readiness + '%"></i></div>' +
    '<div class="stat-grid">' +
    '<div class="statcell"><b>' + fmt(s.remaining) + '</b><span>درس جديد فاضل</span></div>' +
    '<div class="statcell"><b>' + fmt(s.daysLeft) + '</b><span>يوم فاضل</span></div>' +
    '<div class="statcell"><b>' + fmt(s.perDay) + '</b><span>درس جديد في اليوم</span></div>' +
    '<div class="statcell"><b>' + fmt(reviews.length) + '</b><span>مراجعة تثبيت النهاردة</span></div>' +
    '</div>' +
    '<p class="muted">حالة الدروس: جديد ' + fmt(stateCounts['new']) + ' • خلص ' +
    fmt(stateCounts.done) + ' • بيتثبّت ' + fmt(stateCounts.stabilizing) +
    ' • ثابت ' + fmt(stateCounts.stable) + ' • صعوبة أسئلة النهاردة: ' + DIFF_AR[diff] + '</p>' +
    (s.remaining
      ? '<p class="muted">هتخلّص الدروس الجديدة على الخطة دي يوم ' + esc(fmtDayAr(s.finishDay)) +
        '، وبعدها مراجعات التثبيت تكمل لحد ما كل درس يبقى ثابت.</p>'
      : (s.stable === s.total
        ? '<p class="muted"><b>كل الدروس بقت ثابتة يا بطل!</b> اعمل خطة لمادة تانية.</p>'
        : '<p class="muted"><b>خلّصت الدروس الجديدة كلها!</b> فاضل مراجعات التثبيت بس لحد ما الدروس تبقى ثابتة.</p>')) +
    (s.unrealistic
      ? '<div class="err">فاتتك أيام وبقى الحمل أكبر من وقتك اليومي (' + fmt(s.rawPerDay) +
        ' درس في اليوم). بدل ما نضغط كل حاجة، الأحسن تمد الخطة لـ ' +
        fmt(s.suggestedDaysLeft) + ' أيام من النهاردة.' +
        ' <button class="btn cyan small" id="lammExtend" style="margin-top:8px">مدّد الخطة لـ ' +
        fmt(s.suggestedDaysLeft) + ' أيام من النهاردة</button></div>'
      : s.missed
        ? '<div class="q-note">فاتك جزء من الخطة، فوزّعنا اللي فاضل على الأيام اللي جاية على قد وقتك — بقى ' +
          fmt(s.perDay) + ' درس جديد في اليوم.</div>' : '') +
    (s.extra ? '<p class="muted">عندك ' + fmt(s.extra) +
      ' درس محتاج إعادة — الإعادة هتبدأ بغلطاتك وبعدها أسئلة جديدة من نفس الدرس.</p>' : '') +
    (s.rolloverReviews ? '<p class="muted">وفيه ' + fmt(s.rolloverReviews) +
      ' مراجعة تثبيت زيادة هتترحّل لبكرة عشان حد النهاردة مراجعتين بس.</p>' : '') +
    (!reviews.length && s.nextReviewDay && s.nextReviewDay > todayKey()
      ? '<p class="muted">أقرب مراجعة تثبيت جاية: ' + esc(fmtDayAr(s.nextReviewDay)) + '.</p>' : '') +
    '</div>' +
    (reviews.length
      ? '<h3 class="chapter-head">مراجعات التثبيت النهاردة (' + esc(fmtDayAr(todayKey())) + ')</h3>' +
        reviews.map(l =>
          '<div class="panel lamm-task lamm-review">' +
          '<div class="lamm-task-head"><b>' + esc(l.name) + '</b>' + lammStateBadge(l) + '</div>' +
          '<p class="muted">' + esc(l.chapter || '') + ' • مراجعة قصيرة: ٥ أسئلة من نفس الدرس' +
          ' • دي المراجعة رقم ' + fmt(l.reviewStage + 1) + ' من ٣، ومش بتتحسب درس جديد</p>' +
          '<div class="row"><button class="btn cyan small" data-lamm-review="' + esc(l.path) +
          '">ابدأ المراجعة</button></div>' +
          '<div id="lammMsg-' + esc(l.path.replace(/\./g, '-')) + '"></div></div>').join('')
      : '') +
    (today.length
      ? '<h3 class="chapter-head">دروس النهاردة (' + esc(fmtDayAr(todayKey())) + ')</h3>' +
        today.map(l => {
          const qn = lammQuestionCount(plan, l, today.length, reviews.length);
          return '<div class="panel lamm-task">' +
            '<div class="lamm-task-head"><b>' + esc(l.name) + '</b>' + lammStateBadge(l) + '</div>' +
            '<p class="muted">' + esc(l.chapter || '') +
            (l.attempts ? ' • حاولت ' + fmt(l.attempts) + ' مرة، أحسن نتيجة ' + fmt(l.best) + '٪' : '') +
            ' • النهاردة: ملخص + ' + fmt(qn) + ' سؤال (' + DIFF_AR[diff] + ')' +
            (l.status === 'extra' && (l.mistakes || []).length
              ? '، تبدأ بـ ' + fmt(Math.min(l.mistakes.length, Math.max(1, qn - 5))) + ' من غلطاتك' : '') +
            '</p>' +
            '<div class="row">' +
            '<button class="btn ghost small" data-lamm-summary="' + esc(l.path) + '">افتح ملخص الدرس</button>' +
            '<button class="btn small" data-lamm-quiz="' + esc(l.path) + '">حل أسئلة الدرس</button>' +
            '</div><div id="lammMsg-' + esc(l.path.replace(/\./g, '-')) + '"></div></div>';
        }).join('')
      : '') +
    '<div class="panel"><h3 style="margin-bottom:8px">كل دروس الخطة</h3>' +
    plan.lessons.map(l =>
      '<div class="kv"><span>' +
      (lammLessonState(l) === 'stable' ? '✓✓ ' : l.status === 'done' ? '✓ '
        : l.status === 'extra' ? '↻ ' : '• ') +
      esc(l.name) + '</span><b>' +
      (l.needsStabilization ? 'محتاج تثبيت'
        : LAMM_STATE_AR[lammLessonState(l)] +
          (l.status === 'done' && l.reviewStage < 3 && l.reviewDueDay
            ? ' — مراجعة ' + esc(fmtDayAr(l.reviewDueDay)) : '') +
          (l.best !== null && l.best !== undefined ? ' (' + fmt(l.best) + '٪)' : '')) +
      '</b></div>').join('') + '</div>' +
    (otherPlans.length
      ? '<div class="panel"><h3 style="margin-bottom:8px">خطط مواد تانية</h3>' +
        otherPlans.map(p => {
          lammNormalizePlan(p);
          const ps = lammPlanStats(p);
          return '<button class="list-item" data-lamm-switch="' + esc(p.subject) + '"><b>' +
            esc(p.subjectName) + '</b><span>جاهزية ' + fmt(ps.readiness) + '٪ — ' +
            fmt(ps.done) + '/' + fmt(ps.total) + ' درس' +
            (ps.todayReviews ? ' • ' + fmt(ps.todayReviews) + ' مراجعة النهاردة' : '') +
            ' ←</span></button>';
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
  const extend = $('#lammExtend');
  if (extend) extend.onclick = () => {
    plan.days = s.elapsed + s.suggestedDaysLeft;
    saveLamm(st);
    lammDashboard(data, st, plan);
  };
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
  const startQuiz = async (lesson, mode, btn) => {
    const slot = document.getElementById('lammMsg-' + lesson.path.replace(/\./g, '-'));
    btn.disabled = true;
    if (slot) slot.innerHTML = '<p class="muted"><span class="spin"></span> بنجيب أسئلة الدرس…</p>';
    try {
      let questions = [];
      if (mode === 'review') {
        const fresh = await lammFetchQuestions(plan, lesson, 20, diff);
        const seen = new Set();
        questions = fresh.filter(q => !seen.has(q.q) && seen.add(q.q)).slice(0, 5);
        if (questions.length < 5) {
          for (const m of (lesson.mistakes || [])) {
            if (questions.length >= 5) break;
            if (!seen.has(m.q)) { questions.push(m); seen.add(m.q); }
          }
        }
      } else {
        const count = lammQuestionCount(plan, lesson, today.length, reviews.length);
        const fresh = await lammFetchQuestions(plan, lesson, Math.min(50, count + 15), diff);
        if (lesson.status === 'extra' && (lesson.mistakes || []).length) {
          const mistakePart = lesson.mistakes.slice(0, Math.max(1, count - 5));
          const seen = new Set(mistakePart.map(m => m.q));
          const freshPart = fresh.filter(q => !seen.has(q.q)).slice(0, count - mistakePart.length);
          questions = mistakePart.concat(freshPart);
          if (questions.length < count) {
            for (const m of lesson.mistakes.slice(mistakePart.length)) {
              if (questions.length >= count) break;
              if (!questions.some(q => q.q === m.q)) questions.push(m);
            }
          }
        } else {
          const seen = new Set();
          questions = fresh.filter(q => !seen.has(q.q) && seen.add(q.q)).slice(0, count);
        }
      }
      if (!questions.length) throw new Error('مفيش أسئلة متاحة للدرس ده في البنك دلوقتي.');
      runExam({
        title: (mode === 'review' ? 'مراجعة تثبيت — ' : 'لمّ المتراكم — ') + lesson.name,
        questions,
        note: mode === 'review'
          ? 'مراجعة قصيرة من نفس الدرس. لو جبت فوق ٨٠٪ الدرس بيقرب يبقى ثابت، ولو أقل هيرجع محتاج تثبيت وإعادة.'
          : 'لو جبت فوق ٨٠٪ الدرس هيتعلّم إنه خلص ويرجعلك في مراجعات تثبيت، ولو أقل هيرجع بإعادة تبدأ بغلطاتك.',
        backView: 'lamm', backLabel: 'رجوع لخطة لمّ المتراكم',
        onFinish: (score, answers) => {
          const pct = Math.round(score / questions.length * 100);
          lammRecordMistakes(lesson, questions, answers);
          lammApplyResult(plan, lesson, pct, mode);
          plan.history.push({ day: todayKey(), path: lesson.path, score,
            total: questions.length, pct, type: mode });
          st.plans[plan.subject] = plan;
          st.active = plan.subject;
          saveLamm(st);
          saveMistakes(plan.subjectName + ' — ' + lesson.name, questions, answers);
          bumpStats(score, questions.length);
          logActivity(mode === 'review' ? 'lamm:review' : 'lamm:' + plan.subject, score,
            { subject: plan.subject, total: questions.length });
        },
      });
    } catch (e) {
      if (slot) slot.innerHTML = errBox(e);
      btn.disabled = false;
    }
  };
  main.querySelectorAll('[data-lamm-quiz]').forEach(b => b.onclick = () => {
    const lesson = plan.lessons.find(l => l.path === b.dataset.lammQuiz);
    startQuiz(lesson, 'lesson', b);
  });
  main.querySelectorAll('[data-lamm-review]').forEach(b => b.onclick = () => {
    const lesson = plan.lessons.find(l => l.path === b.dataset.lammReview);
    startQuiz(lesson, 'review', b);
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
      const LIMIT = 330 * 1024;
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
function profileLevelHTML(level, points) {
  const lv = level && typeof level === 'object' ? level : { level: 1, progress: 0, nextAt: 100 };
  return '<div class="profile-level"><span><b>المستوى ' + fmt(lv.level || 1) + '</b>' +
    '<span class="muted"> • ' + fmt(points || 0) + ' نقطة</span></span>' +
    '<span class="profile-level-bar"><i style="width:' + Math.max(0, Math.min(100, lv.progress || 0)) + '%"></i></span>' +
    '<span class="muted">المستوى اللي بعده عند ' + fmt(lv.nextAt || 0) + ' نقطة</span></div>';
}
function challengeOutcomeText(outcome) {
  return outcome === 'win' ? 'فوز ✓' : outcome === 'loss' ? 'خسارة' :
    outcome === 'draw' ? 'تعادل' : 'انتهت';
}
function recentChallengesHTML(list, emptyText, meInfo) {
  if (!list || !list.length)
    return '<div class="qx-empty"><p>' + esc(emptyText || 'لسه مفيش تحديات منتهية.') + '</p></div>';
  const meName = (meInfo && meInfo.name) || me.name || 'أنت';
  const mePhoto = meInfo && meInfo.photo;
  return '<div class="qx-vs-list">' + list.map(e => {
    const opp = e.opponent || {};
    const cls = e.outcome === 'win' ? 'win' : e.outcome === 'loss' ? 'lose' : 'draw';
    return '<article class="qx-vs-card">' +
      '<div class="qx-vs-side">' + avatarHTML(mePhoto, meName, 'avatar-md') +
        '<b>' + esc(meName) + '</b></div>' +
      '<div class="qx-vs-mid"><span class="qx-vs-badge">VS</span>' +
        '<strong><span class="' + (cls === 'win' ? 'qx-win' : '') + '">' + fmt(e.myScore || 0) +
        '</span> - <span class="' + (cls === 'lose' ? 'qx-lose' : '') + '">' + fmt(opp.score || 0) + '</span></strong>' +
        '<small class="qx-' + cls + '">' + esc(challengeOutcomeText(e.outcome)) + '</small>' +
        '<small>' + esc(e.subjectName || 'تحدي') + ' · ' + esc(notifTime(e.at)) + '</small></div>' +
      '<div class="qx-vs-side">' +
        (opp.pubId ? pubWrap(opp.pubId, avatarHTML(opp.photo, opp.name, 'avatar-md') +
            '<b>' + nameWithBadge(opp) + '</b>', 'qx-vs-avatar')
          : avatarHTML(opp.photo, opp.name || 'طالب', 'avatar-md') + '<b>' + esc(opp.name || 'طالب') + '</b>') +
        '</div></article>';
  }).join('') + '</div>';
}
function challengeSectionHTML(list, filter, emptyText, meInfo) {
  const all = list || [];
  const shown = filter && filter !== 'all' ? all.filter(e => e.outcome === filter) : all;
  return '<div class="chips challenge-filters">' +
    [['all','الكل'],['win','فوز'],['loss','خسارة'],['draw','تعادل']].map(f =>
      '<button type="button" class="chip' + ((filter || 'all') === f[0] ? ' on' : '') +
      '" data-challenge-filter="' + f[0] + '">' + f[1] + ' ' +
      fmt(f[0] === 'all' ? all.length : all.filter(e => e.outcome === f[0]).length) + '</button>').join('') +
    '</div><div data-challenge-list>' +
    recentChallengesHTML(shown, filter && filter !== 'all'
      ? 'مفيش تحديات في الفلتر ده لسه.' : emptyText, meInfo) + '</div>';
}
function wireChallengeFilters(root, list, emptyText, meInfo) {
  if (!root) return;
  root.querySelectorAll('[data-challenge-filter]').forEach(btn => btn.onclick = () => {
    const section = btn.closest('[data-profile-tab]') || root;
    const holder = section.querySelector('[data-challenge-list]');
    section.querySelectorAll('[data-challenge-filter]').forEach(b =>
      b.classList.toggle('on', b === btn));
    if (holder) {
      const filter = btn.dataset.challengeFilter;
      const shown = filter === 'all' ? (list || []) : (list || []).filter(e => e.outcome === filter);
      holder.innerHTML = recentChallengesHTML(shown,
        filter === 'all' ? emptyText : 'مفيش تحديات في الفلتر ده لسه.', meInfo);
    }
  });
}

/* ===== hm: video-matched profile stats + VS (real data only) ===== */
function hmProfileStatsHTML(prof, st, meInfo, includeVs) {
  st = st || {};
  const wins = st.wins || 0, losses = st.losses || 0, draws = st.draws || 0;
  const total = st.challengeTotal !== undefined && st.challengeTotal !== null
    ? st.challengeTotal : wins + losses + draws;
  const winPct = total ? Math.round(wins / total * 100) : 0;
  const posts = (prof.posts || []).length;
  const rating = prof.rating && prof.rating.score !== null && prof.rating.score !== undefined
    ? fmt(prof.rating.score) : '—';
  const cell = (label, val, sub, cls) =>
    '<div class="hm-stat"><span class="hm-stat-label">' + label + '</span>' +
    '<b class="' + cls + '">' + val + '</b><small>' + sub + '</small></div>';
  return '<section class="hm-profile-stats" aria-label="إحصائيات التحديات">' +
    '<div class="hm-stats-row">' +
      cell('التحديات', fmt(total), 'مباراة', 'hm-white') +
      cell('الفوز', fmt(wins), 'فوز', 'hm-green') +
      cell('الخسارة', fmt(losses), 'خسارة', 'hm-pink') +
      cell('التعادل', fmt(draws), 'تعادل', 'hm-grey') +
    '</div>' +
    '<div class="hm-winbar"><div class="hm-winbar-head"><span>نسبة الفوز</span>' +
      '<b>' + fmt(winPct) + '٪</b></div>' +
      '<div class="hm-winbar-track"><i style="width:' + winPct + '%"></i></div></div>' +
    '<div class="hm-stats-sub">' +
      '<span>المنشورات <b>' + fmt(posts) + '</b></span>' +
      '<span>النتائج <b>' + fmt(st.quizzes || 0) + ' اختبار</b></span>' +
      '<span>التقييم <b>' + rating + ' من ٥</b></span>' +
      '<span>النقاط <b>' + fmt(st.points || 0) + '</b></span></div>' +
    (includeVs === false ? '' : hmProfileVsHTML(prof, meInfo)) + '</section>';
}

function hmProfileVsHTML(prof, meInfo) {
  return '<section class="hm-vs-section" aria-label="تحديات VS"><div class="hm-vs-wrap">' +
    challengeSectionHTML(prof.recentChallenges, 'all',
      'لسه مفيش تحديات منتهية — أول تحدي هيظهر هنا بكارت VS.', meInfo || prof) +
    '</div></section>';
}
function profileTabsHTML(active, tabs) {
  const list = tabs || [['challenges','التحديات'],['results','النتائج'],['rating','التقييم']];
  return '<div class="profile-tabs x-profile-tabs" role="tablist">' +
    list.map(t => '<button type="button" role="tab" data-profile-tab-btn="' + t[0] + '"' +
        (active === t[0] ? ' class="on" aria-selected="true"' : ' aria-selected="false"') + '>' +
        t[1] + '</button>').join('') + '</div>';
}

function profileOldSectionsHTML(items) {
  return '<nav class="profile-old-sections" aria-label="أقسام البروفايل القديمة">' +
    '<div class="profile-old-head"><b>أقسام QuizGiant</b><span>التحديات والإنجازات والتحليلات</span></div>' +
    '<div class="profile-old-grid">' + items.map(item =>
      '<button type="button" class="profile-old-card" data-profile-jump="' + item[0] + '">' +
      '<img alt="" src="/icons3d/' + item[2] + '.webp?v=' + ASSET_V + '">' +
      '<span><b>' + item[1] + '</b><small>' + item[3] + '</small></span></button>').join('') +
    '</div></nav>';
}
function followersHTML(followers, followingCount) {
  const f = followers || { count: 0, people: [] };
  return '<div class="followers-row"><span><b>' + fmt(f.count || 0) + '</b> متابع</span>' +
    '<span><b>' + fmt(followingCount || 0) + '</b> بيتابع</span>' +
    '<span class="follower-avatars">' + (f.people || []).slice(0, 8).map(person =>
      pubWrap(person.pubId, avatarHTML(person.photo, person.name, 'avatar-sm'), 'follower-avatar')).join('') +
    '</span></div>';
}
function achievementsHTML(list) {
  const items = list || [];
  const earned = items.filter(a => a.earned);
  return '<div class="panel"><h3 class="admin-h">🏅 الإنجازات — ' + fmt(earned.length) + ' / ' + fmt(items.length) + '</h3>' +
    '<div class="achievements-grid">' + items.map(a =>
      '<div class="achievement' + (a.earned ? ' earned' : '') + '" title="' + esc(a.desc) + '">' +
      '<span class="achievement-icon">' + '<img class="ic-inline3d" alt="" src="/icons3d/trophy.webp?v=20261215-ai-teacher-1">' + '</span><b>' + esc(a.name) + '</b>' +
      '<span class="muted">' + (a.earned ? 'اتحقق ✓' : fmt(a.value) + ' / ' + fmt(a.target)) + '</span></div>').join('') +
    '</div></div>';
}
function missionsHTML(data) {
  if (!data) return '';
  return '<div class="panel missions-panel"><h3 class="admin-h">🎯 مهام النهارده — ستريك ' +
    fmt(data.streak || 0) + ' يوم 🔥</h3>' +
    (data.missions || []).map(m =>
      '<div class="mission-row"><span><b>' + esc(m.name) + '</b><span class="muted">' + esc(m.desc) +
      ' • +' + fmt(m.reward) + ' نقطة</span></span>' +
      (m.claimed ? '<span class="badge-large">استلمتها ✓</span>'
        : m.complete ? '<button class="btn cyan small" type="button" data-mission-claim="' + esc(m.id) + '">استلم +' + fmt(m.reward) + '</button>'
        : '<span class="badge-large">' + fmt(m.progress) + ' / ' + fmt(m.target) + '</span>') +
      '</div>').join('') +
    '<p class="muted">كل مهمة مرة واحدة في اليوم، والمكافأة بتتحقق من نشاطك الحقيقي على السيرفر.</p></div>';
}
function ratingHTML(rating) {
  const r = rating || {};
  return '<div class="panel rating-panel"><div class="rating-score"><b>' +
    (r.score === null || r.score === undefined ? '—' : fmt(r.score)) + '</b><span>من ٥ ⭐</span></div>' +
    '<div class="rating-breakdown">' +
    '<div class="kv"><span>نسبة فوز التحديات</span><b>' + fmt(r.winRate || 0) + '٪ (' + fmt(r.challengeTotal || 0) + ' تحدي)</b></div>' +
    '<div class="kv"><span>متوسط الدرجات</span><b>' + avgText(r.avgScore || 0) + '</b></div>' +
    '<div class="kv"><span>الاستمرارية</span><b>' + fmt(r.consistency || 0) + '٪</b></div>' +
    '<p class="muted">طريقة الحساب: ' + esc(r.formula || '') + '. مفيش تقييم وهمي من الطلاب.</p></div></div>';
}
const X_ACT = {
  comment:'<path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8Z"/>',
  repost:'<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
  save:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
  views:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  pdf:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>'
};
const xActIcon = (n) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + X_ACT[n] + '</svg>';
function postAttachmentHTML(post) {
  if (post.attachment && post.attachment.url)
    return '<div class="x-pdf-card"><span class="x-pdf-ic">' + xActIcon('pdf') + '</span>' +
      '<span class="x-pdf-meta"><b>' + esc(post.attachment.name || 'ملف PDF') + '</b>' +
      '<small>' + esc(post.attachment.size || 'PDF') + '</small></span>' +
      '<a class="x-pdf-dl" href="' + esc(post.attachment.url) + '" target="_blank" rel="noopener">تحميل PDF</a></div>';
  if (post.poll && post.poll.options && post.poll.options.length) {
    const voted = post.poll.myVote !== null && post.poll.myVote !== undefined;
    return '<div class="x-poll">' + post.poll.options.map((o, i) => {
      const pct = (post.poll.pcts || [])[i] || 0;
      const cls = 'x-poll-opt' + (voted || post.mine ? ' done' : '') +
        (post.poll.correct === i ? ' correct' : '') + (post.poll.myVote === i ? ' mine' : '');
      return '<button type="button" class="' + cls + '" data-post-vote="' + esc(post.id) +
        '" data-vote-idx="' + i + '"><i style="width:' + pct + '%"></i><span>' + esc(o) +
        '</span>' + (voted || post.mine ? '<b>' + fmt(pct) + '٪</b>' : '') + '</button>';
    }).join('') + '<small class="x-poll-total">' + fmt(post.poll.total || 0) + ' صوت' +
      (post.poll.correct !== null && post.poll.correct !== undefined ? ' · الصح بالأخضر' : '') + '</small></div>';
  }
  return '';
}

/* ===== ho: many reactions + reply quote + image editor ===== */
const HO_REACTS = ['❤️','👍','😂','🤣','😮','😢','😭','😡','😍','🥰','😘','😗','😚','🤩','😎','🥳','🤔','😊','😁','😄','😃','😀','🙂','😉','😌','😋','😜','😝','🤪','😏','🙄','😴','🤤','😷','🤒','🥵','🥶','😱','😳','🥺','😤','🤗','🫡','👏','🙏','💪','🔥','⭐','💯','🎉','🎊','👌','✌️','🤞','🫶'];
const HO_LEGACY_REACT = {like:'👍',love:'❤️',fire:'🔥',clap:'👏','👀':'😮','🤯':'😮','👎':'😢','💔':'😢','✅':'👍','🫡':'👏','🌹':'❤️','⚡':'🔥','🏆':'⭐','📚':'⭐','✨':'⭐','🫶':'❤️','😴':'😊'};
const hoEmoji = t => HO_REACTS.includes(t) ? t : (HO_LEGACY_REACT[t] || '');
function hoReactSummary(reactions, reactors) {
  const merged = {}; for (const [t,n] of Object.entries(reactions || {})) { const e = hoEmoji(t); if (e && n > 0) merged[e] = (merged[e] || 0) + n; }
  const entries = Object.entries(merged);
  if (!entries.length) return '';
  return '<div class="ho-react-summary" data-keep-emoji>' +
    entries.map(([t,n]) => '<span class="ho-react-chip">' + esc(t) + ' ' + fmt(n) + '</span>').join('') +
    ((reactors || []).length ? '<span class="ho-reactors">' + reactors.slice(0,5).map(r =>
      pubWrap(r.pubId, avatarHTML(r.photo, r.name, 'avatar-sm'), 'post-reactor')).join('') + '</span>' : '') +
    '</div>';
}
function hoReactBar(kind, postId, commentId, myReaction) {
  const attr = kind === 'post'
    ? 'data-post-react="' + esc(postId) + '"'
    : 'data-comment-react="' + esc(postId) + '|' + esc(commentId) + '"';
  return '<div class="ho-react-bar" data-keep-emoji>' + HO_REACTS.slice(0,7).map(e =>
    '<button type="button" class="ho-react-btn' + (myReaction === e ? ' on' : '') + '" ' + attr +
    ' data-reaction="' + e + '" aria-label="رياكت">' + e + '</button>').join('') +
    '<button type="button" class="ho-react-btn ho-react-plus" data-react-all="' + kind + '|' +
    esc(postId) + '|' + esc(commentId || '') + '" aria-label="كل الرياكتات">+</button></div>';
}
function hoQuoteHTML(replyTo, postId) {
  if (!replyTo) return '';
  const a = replyTo.author || {};
  return '<button type="button" class="ho-quote" data-quote-jump="' + esc(postId || '') + '|' +
    esc(replyTo.id || '') + '">' +
    (a.pubId ? avatarHTML(a.photo, a.name, 'avatar-sm') : '') +
    '<span><b>' + esc(a.name || 'طالب') + '</b><small>' + esc(replyTo.text || 'صورة') +
    '</small></span></button>';
}
function hoOpenAllReacts(kind, postId, commentId, onPick) {
  openBottomSheet('كل الرياكتات',
    '<div class="ho-react-grid" data-keep-emoji>' + HO_REACTS.map(e =>
      '<button type="button" data-ho-pick="' + e + '">' + e + '</button>').join('') + '</div>',
    el => el.querySelectorAll('[data-ho-pick]').forEach(b => b.onclick = () => {
      closeBottomSheet(); onPick(b.dataset.hoPick); }));
}

/* ===== hs: photo viewer + long-press reactions ===== */
function hsOpenPhotoViewer(src, name) {
  if (!src) return;
  const ov = document.createElement('div');
  ov.className = 'hs-photo-viewer'; ov.id = 'hsPhotoViewer';
  ov.innerHTML = '<button type="button" class="hs-photo-close" aria-label="إغلاق">✕</button>' +
    '<img alt="' + esc(name || 'صورة البروفايل') + '" src="' + esc(src) + '">' +
    (name ? '<b>' + esc(name) + '</b>' : '');
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.addEventListener('click', close);
  ov.querySelector('.hs-photo-close').addEventListener('click', e => { e.stopPropagation(); close(); });
}
document.addEventListener('click', e => {
  const slot = e.target.closest && e.target.closest(
    '.x-profile .profile-avatar-overlap, .x-profile .exact-avatar-inner, #pAvatarSlot');
  if (!slot || e.target.closest('#pPhotoCam,.p-photo-cam')) return;
  const img = slot.querySelector('img.avatar-photo, img');
  if (img && img.src) { e.preventDefault(); e.stopPropagation();
    hsOpenPhotoViewer(img.src, (document.querySelector('.x-identity h1') || {}).textContent || ''); }
}, true);
/* long-press on a post or comment opens familiar reactions */
(function hsLongPressReacts() {
  let timer = 0, fired = false, firedAt = 0;
  document.addEventListener('pointerdown', e => {
    if (e.target.closest('button,input,textarea,a,.ho-react-bar,.ho-comment-tools')) return;
    const comment = e.target.closest('.post-comment[data-comment-card]');
    const postCard = e.target.closest('.x-post[data-post-card]');
    const target = comment || postCard;
    if (!target) return;
    fired = false;
    timer = setTimeout(() => {
      fired = true; firedAt = Date.now();
      const postId = (postCard && postCard.dataset.postCard) || '';
      const commentId = comment ? comment.dataset.commentCard : '';
      hoOpenAllReacts(comment ? 'comment' : 'post', postId, commentId, async type => {
        try {
          const d = comment
            ? await post('/api/social/posts/' + encodeURIComponent(postId) +
                '/comments/' + encodeURIComponent(commentId) + '/react', { type })
            : await post('/api/social/posts/' + encodeURIComponent(postId) + '/react', { type });
          if (d && d.post) {
            const card = document.querySelector('[data-post-card="' + CSS.escape(postId) + '"]');
            if (card) { const tmp = document.createElement('div');
              tmp.innerHTML = postHTML(d.post); card.replaceWith(tmp.firstElementChild); }
          }
        } catch (err) { alert(err.message || 'معرفناش نعمل الرياكت'); }
      });
    }, 500);
  }, true);
  ['pointerup','pointercancel','pointermove'].forEach(ev =>
    document.addEventListener(ev, () => clearTimeout(timer), true));
  document.addEventListener('click', e => {
    if (fired && Date.now() - firedAt < 120) { e.preventDefault(); e.stopPropagation(); }
    fired = false;
  }, true);
  document.addEventListener('contextmenu', e => {
    if (e.target.closest('.x-post,.post-comment,.chat-msg')) e.preventDefault();
  }, true);
})();
/* image editor: pen colors/sizes, undo, clear; drawing baked into image */
function hoOpenImageEditor(file, onDone) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 900 / Math.max(img.width, img.height));
    const W = Math.max(1, Math.round(img.width * scale));
    const H = Math.max(1, Math.round(img.height * scale));
    const ov = document.createElement('div');
    ov.className = 'ho-editor';
    ov.innerHTML = '<div class="ho-editor-box"><b>علّم على الصورة بالقلم</b>' +
      '<canvas width="' + W + '" height="' + H + '"></canvas>' +
      '<div class="ho-editor-colors">' +
      ['#ff2d55','#ff9500','#ffd60a','#34c759','#0a84ff','#bf5af2','#ffffff','#000000'].map((c,i) =>
        '<button type="button" data-pen-color="' + c + '" class="' + (i===0?'on':'') +
        '" style="background:' + c + '" aria-label="لون القلم"></button>').join('') + '</div>' +
      '<div class="ho-editor-tools">' +
      [3,6,12].map((w,i) => '<button type="button" data-pen-size="' + w + '" class="' +
        (i===1?'on':'') + '">قلم ' + w + '</button>').join('') +
      '<button type="button" data-pen-undo="1">تراجع</button>' +
      '<button type="button" data-pen-clear="1">مسح الرسم</button></div>' +
      '<div class="row"><button type="button" class="btn cyan" data-editor-send="1">استخدم الصورة</button>' +
      '<button type="button" class="btn ghost" data-editor-cancel="1">إلغاء</button></div></div>';
    document.body.appendChild(ov);
    const canvas = ov.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const base = document.createElement('canvas'); base.width = W; base.height = H;
    base.getContext('2d').drawImage(img, 0, 0, W, H);
    ctx.drawImage(base, 0, 0);
    let color = '#ff2d55', size = 6, drawing = false, last = null;
    const history = [];
    const snapshot = () => { history.push(canvas.toDataURL('image/png'));
      if (history.length > 20) history.shift(); };
    const pos = e => { const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    canvas.addEventListener('pointerdown', e => { e.preventDefault();
      snapshot(); drawing = true; last = pos(e);
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (!drawing) return;
      const p = pos(e); ctx.strokeStyle = color; ctx.lineWidth = size;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      last = p; });
    ['pointerup','pointercancel'].forEach(ev =>
      canvas.addEventListener(ev, () => { drawing = false; }));
    ov.querySelectorAll('[data-pen-color]').forEach(b => b.onclick = () => {
      color = b.dataset.penColor;
      ov.querySelectorAll('[data-pen-color]').forEach(x => x.classList.toggle('on', x === b)); });
    ov.querySelectorAll('[data-pen-size]').forEach(b => b.onclick = () => {
      size = Number(b.dataset.penSize);
      ov.querySelectorAll('[data-pen-size]').forEach(x => x.classList.toggle('on', x === b)); });
    ov.querySelector('[data-pen-undo]').onclick = () => {
      const prev = history.pop(); if (!prev) return;
      const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0); im.src = prev; };
    ov.querySelector('[data-pen-clear]').onclick = () => { snapshot(); ctx.drawImage(base, 0, 0); };
    ov.querySelector('[data-editor-cancel]').onclick = () => { ov.remove(); URL.revokeObjectURL(url); };
    ov.querySelector('[data-editor-send]').onclick = () => {
      const data = canvas.toDataURL('image/jpeg', 0.85);
      ov.remove(); URL.revokeObjectURL(url); onDone(data); };
  };
  img.src = url;
}

function postHTML(post) {
  const reactions = post.reactions || {};
  const likeCount = Number(post.likes || 0);
  const liked = !!post.myLiked;
  const reactionBtn = (type, label) => '<button type="button" class="chip' +
    (post.myReaction === type ? ' on' : '') + '" data-post-react="' + esc(post.id) +
    '" data-reaction="' + type + '">' + label + ' ' + fmt(reactions[type] || 0) + '</button>';
  return '<article class="panel post-card x-post" data-post-card="' + esc(post.id) + '">' +
    '<div class="post-head"><span class="post-avatar-wrap">' +
      pubWrap(post.author.pubId, avatarHTML(post.author.photo, post.author.name, 'avatar-md'), 'post-avatar-link') +
      (post.mine ? '' : '<button type="button" class="post-follow-plus" data-follow-plus="' +
        esc(post.author.pubId) + '" aria-label="متابعة">+</button>') + '</span>' +
      pubWrap(post.author.pubId,
       '<span class="player-info"><b>' + nameWithBadge(post.author) + '</b>' +
      '<span class="muted">' + esc(notifTime(post.at)) + (post.hidden ? ' • مخفي بالإشراف' : '') + '</span></span>', 'pub-row') +
    (post.mine ? '<button type="button" class="post-dots" data-post-delete="' + esc(post.id) + '" aria-label="حذف المنشور">…</button>'
      : '<button type="button" class="post-dots" data-post-report="' + esc(post.id) + '" aria-label="إبلاغ عن المنشور">…</button>') +
    '</div><p class="post-text">' + esc(post.text) + '</p>' + postAttachmentHTML(post) +
    '<div class="x-post-actions">' +
      '<button type="button" class="x-act comment" data-post-focus-comment="' + esc(post.id) + '" aria-label="تعليق">' + xActIcon('comment') + '<span>' + fmt((post.comments || []).length) + '</span></button>' +
      '<button type="button" class="x-act repost' + (post.myReposted ? ' on' : '') + '" data-post-repost="' + esc(post.id) + '" aria-label="إعادة نشر">' + xActIcon('repost') + '<span>' + fmt(post.reposts || 0) + '</span></button>' +
      '<button type="button" class="x-act like' + (liked ? ' on' : '') + '" data-post-like="' + esc(post.id) + '" aria-label="إعجاب">' + xActIcon('heart') + '<span>' + fmt(likeCount) + '</span></button>' +
      '<button type="button" class="x-act save' + (post.mySaved ? ' on' : '') + '" data-post-save="' + esc(post.id) + '" aria-label="حفظ">' + xActIcon('save') + '<span>' + fmt(post.saves || 0) + '</span></button>' +
      '<span class="x-act views" aria-label="مشاهدات">' + xActIcon('views') + '<span>' + fmt(post.views || 0) + '</span></span>' +
    '</div>' +
    hoReactSummary(post.reactions, post.reactors) +
    '<div class="ho-post-tools"><button type="button" class="ho-tool-btn" data-reply-to="' +
      esc(post.id) + '|' + esc(post.id) + '|' + esc(post.author.name) + '">رد على المنشور</button></div>' +
    '<div class="post-comments">' + (post.comments || []).map(c =>
      '<div class="post-comment" data-comment-card="' + esc(c.id) + '">' + pubWrap(c.author.pubId,
        avatarHTML(c.author.photo, c.author.name, 'avatar-sm'), 'conversation-avatar') +
       '<span class="ho-comment-main">' + pubWrap(c.author.pubId, '<b>' + nameWithBadge(c.author) + '</b>', 'comment-author') +
       ' <span class="muted">' + esc(notifTime(c.at)) + '</span>' +
      hoQuoteHTML(c.replyTo, post.id) +
      (c.text ? '<p>' + esc(c.text) + '</p>' : '') +
      (c.image ? '<img class="ho-comment-img" alt="صورة الرد" src="' + esc(c.image) + '">' : '') +
      hoReactSummary(c.reactions, c.reactors) +
      '<span class="ho-comment-tools">' +
      '<button type="button" class="ho-tool-btn" data-reply-to="' + esc(post.id) + '|' +
        esc(c.id) + '|' + esc(c.author.name) + '">رد</button>' +
      '</span>' +
      '</span></div>').join('') + '</div>' +
    '<div class="ho-reply-chip" data-reply-chip="' + esc(post.id) + '" hidden></div>' +
    '<div class="ho-img-preview" data-img-preview="' + esc(post.id) + '" hidden></div>' +
    '<div class="post-comment-form">' +
    '<button type="button" class="ho-tool-btn" data-comment-image="' + esc(post.id) + '" aria-label="رد بصورة">صورة</button>' +
    '<input type="file" accept="image/*" hidden data-comment-file="' + esc(post.id) + '">' +
    '<input class="in" maxlength="280" placeholder="اكتب تعليق محترم…" data-comment-input="' + esc(post.id) + '">' +
    '<button type="button" class="btn cyan small" data-comment-send="' + esc(post.id) + '">علّق</button></div>' +
    '</article>';
}
function postsHTML(posts, own) {
  return (own ? '<div class="panel post-composer"><div class="composer-head">' +
      avatarHTML(me.photo || '', me.name || 'طالب', 'avatar-md') +
      '<label class="f visually-hidden" for="postText">شارك تقدمك أو نصيحة مذاكرة</label>' +
      '<textarea class="in" id="postText" maxlength="500" rows="1" placeholder="ما الجديد؟"></textarea></div>' +
      '<div class="x-composer-tools"><div class="x-kind-field"><span>نوع المنشور</span>' +
      '<input type="hidden" id="postKind" value="text">' +
      '<button type="button" class="x-kind-trigger" id="postKindTrigger" aria-haspopup="dialog">' +
      '<b id="postKindLabel">منشور نصي</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></div>' +
      '<div id="postQuestionFields" hidden>' +
      [1,2,3,4].map(i => '<input class="in" maxlength="80" placeholder="اختيار ' + i + '" data-poll-opt="' + (i-1) + '">').join('') +
      '<label>رقم الاختيار الصح (اختياري) <input class="in" id="postPollCorrect" type="number" min="1" max="4" placeholder="١-٤"></label></div>' +
      '<div id="postFileFields" hidden><input class="in" id="postFileName" maxlength="120" placeholder="اسم الملف، مثال: ملخص قوانين الكهربية.pdf">' +
      '<input class="in" id="postFileUrl" maxlength="500" placeholder="رابط PDF آمن https://…pdf" dir="ltr">' +
      '<input class="in" id="postFileSize" maxlength="30" placeholder="الحجم اختياري، مثال: ٢٫٤ ميجا"></div></div>' +
      '<div class="row"><button class="btn cyan small" id="postCreate" type="button">انشر</button>' +
      '<span class="muted">٣ منشورات في اليوم كحد أقصى، وبين كل منشور ١٠ دقائق.</span></div><div id="postErr"></div></div>' : '') +
    '<div id="postsList">' + ((posts && posts.length)
      ? posts.map(postHTML).join('')
      : '<div class="panel center"><p class="muted">لسه مفيش منشورات — ' +
        (own ? 'شارك أول تقدم أو نصيحة مذاكرة.' : 'الطالب ده لسه منشرش حاجة.') + '</p></div>') + '</div>';
}
function wirePosts(root, state, redraw) {
  if (!root) return;
  const err = (e) => { const el = root.querySelector('#postErr') || root.querySelector('#ppErr');
    if (el) el.innerHTML = errBox(e); else alert(e.message || e); };
  const replacePost = (post) => {
    const i = state.posts.findIndex(p => p.id === post.id);
    if (i >= 0) state.posts[i] = post;
    if (redraw) redraw();
  };
  const create = root.querySelector('#postCreate');
  if (create) create.onclick = async () => {
    const input = root.querySelector('#postText');
    const text = input.value.trim();
    if (!text) return;
    create.disabled = true;
    try {
      const kindEl = root.querySelector('#postKind');
      const payload = { text };
      if (kindEl && kindEl.value === 'question') {
        const options = [...root.querySelectorAll('[data-poll-opt]')].map(i => i.value.trim()).filter(Boolean);
        const corr = root.querySelector('#postPollCorrect');
        const correct = corr && corr.value ? Number(corr.value) - 1 : null;
        payload.poll = { options, correct };
      } else if (kindEl && kindEl.value === 'file') {
        payload.attachment = { name: (root.querySelector('#postFileName') || {}).value || '',
          url: (root.querySelector('#postFileUrl') || {}).value || '',
          size: (root.querySelector('#postFileSize') || {}).value || '' };
      }
      const d = await post('/api/social/posts', payload);
      state.posts.unshift(d.post);
      if (redraw) redraw();
    } catch (e) { create.disabled = false; err(e); }
  };
  const kindSel = root.querySelector('#postKind');
  const kindTrigger = root.querySelector('#postKindTrigger');
  const postKinds = [
    ['text','منشور نصي','شارك تقدمك أو نصيحة مذاكرة'],
    ['question','سؤال باختيارات','سؤال منك واختيارات للطلاب'],
    ['file','ملف PDF / ملخص','شارك ملخص أو ملف مفيد']
  ];
  const applyPostKind = (value) => {
    if (!kindSel) return;
    kindSel.value = value;
    const label = root.querySelector('#postKindLabel');
    const found = postKinds.find(k => k[0] === value);
    if (label && found) label.textContent = found[1];
    const q = root.querySelector('#postQuestionFields'), f = root.querySelector('#postFileFields');
    if (q) q.hidden = value !== 'question';
    if (f) f.hidden = value !== 'file';
  };
  if (kindTrigger) kindTrigger.onclick = () => {
    const currentKind = kindSel ? kindSel.value : 'text';
    openBottomSheet('نوع المنشور',
      '<div class="x-kind-sheet" role="listbox" aria-label="نوع المنشور">' +
      postKinds.map(k => '<button type="button" role="option" aria-selected="' + (k[0] === currentKind) +
        '" class="x-kind-option' + (k[0] === currentKind ? ' on' : '') + '" data-post-kind="' + k[0] + '">' +
        '<span><b>' + k[1] + '</b><small>' + k[2] + '</small></span>' +
         '<i aria-hidden="true">' + (k[0] === currentKind ? '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.2 4.2L19 7"/></svg>' : '') + '</i></button>').join('') +
      '<button type="button" class="x-kind-close" data-sheet-close>إغلاق</button></div>',
      el => {
        el.querySelectorAll('[data-post-kind]').forEach(btn => btn.onclick = () => {
          applyPostKind(btn.dataset.postKind); closeBottomSheet();
        });
      });
  };
  root.querySelectorAll('[data-post-vote]').forEach(b => b.onclick = async () => {
    try { const d = await post('/api/social/posts/' + encodeURIComponent(b.dataset.postVote) + '/vote',
      { index: Number(b.dataset.voteIdx) }); replacePost(d.post); } catch (e) { err(e); }
  });
  root.querySelectorAll('[data-post-save],[data-post-repost]').forEach(b => b.onclick = async () => {
    const id = b.dataset.postSave || b.dataset.postRepost;
    const act = b.dataset.postSave ? 'save' : 'repost';
    try { const d = await post('/api/social/posts/' + encodeURIComponent(id) + '/' + act, {});
      replacePost(d.post); } catch (e) { err(e); }
  });
  root.querySelectorAll('[data-post-focus-comment]').forEach(b => b.onclick = () => {
    const input = root.querySelector('[data-comment-input="' + CSS.escape(b.dataset.postFocusComment) + '"]');
    if (input) { input.scrollIntoView({ behavior: 'smooth', block: 'center' }); input.focus(); }
  });
  root.querySelectorAll('[data-post-like]').forEach(b => b.onclick = async () => {
    try { const d = await post('/api/social/posts/' + encodeURIComponent(b.dataset.postLike) + '/like', {});
      replacePost(d.post); } catch (e) { err(e); }
  });
  root.querySelectorAll('[data-post-react]').forEach(b => b.onclick = async () => {
    try { const d = await post('/api/social/posts/' + encodeURIComponent(b.dataset.postReact) + '/react',
      { type: b.dataset.reaction }); replacePost(d.post); } catch (e) { err(e); }
  });
  const hoState = root.__hoState || (root.__hoState = {});
  root.querySelectorAll('[data-reply-to]').forEach(b => b.onclick = () => {
    const [postId, targetId, name] = b.dataset.replyTo.split('|');
    hoState[postId] = Object.assign({}, hoState[postId], { replyToId: targetId });
    const chip = root.querySelector('[data-reply-chip="' + CSS.escape(postId) + '"]');
    if (chip) { chip.hidden = false;
      chip.innerHTML = '<span>بترد على ' + esc(name || 'طالب') + '</span>' +
        '<button type="button" data-reply-cancel="' + esc(postId) + '">إلغاء</button>';
      chip.querySelector('[data-reply-cancel]').onclick = () => {
        delete hoState[postId].replyToId; chip.hidden = true; chip.innerHTML = ''; }; }
    const input = root.querySelector('[data-comment-input="' + CSS.escape(postId) + '"]');
    if (input) { input.scrollIntoView({ behavior:'smooth', block:'center' }); input.focus(); }
  });
  root.querySelectorAll('[data-comment-image]').forEach(b => b.onclick = () => {
    const f = root.querySelector('[data-comment-file="' + CSS.escape(b.dataset.commentImage) + '"]');
    if (f) f.click();
  });
  root.querySelectorAll('[data-comment-file]').forEach(f => f.onchange = () => {
    const file = f.files && f.files[0]; const postId = f.dataset.commentFile;
    f.value = ''; if (!file) return;
    hoOpenImageEditor(file, data => {
      hoState[postId] = Object.assign({}, hoState[postId], { image: data });
      const prev = root.querySelector('[data-img-preview="' + CSS.escape(postId) + '"]');
      if (prev) { prev.hidden = false;
        prev.innerHTML = '<img alt="الصورة المرسوم عليها" src="' + data + '">' +
          '<button type="button" data-img-remove="' + esc(postId) + '">شيل الصورة</button>';
        prev.querySelector('[data-img-remove]').onclick = () => {
          delete hoState[postId].image; prev.hidden = true; prev.innerHTML = ''; }; }
    });
  });
  root.querySelectorAll('[data-comment-react]').forEach(b => b.onclick = async () => {
    const [postId, commentId] = b.dataset.commentReact.split('|');
    try { const d = await post('/api/social/posts/' + encodeURIComponent(postId) +
      '/comments/' + encodeURIComponent(commentId) + '/react',
      { type: b.dataset.reaction }); replacePost(d.post); } catch (e) { err(e); }
  });
  root.querySelectorAll('[data-react-all]').forEach(b => b.onclick = () => {
    const [kind, postId, commentId] = b.dataset.reactAll.split('|');
    hoOpenAllReacts(kind, postId, commentId, async type => {
      try { const d = kind === 'post'
        ? await post('/api/social/posts/' + encodeURIComponent(postId) + '/react', { type })
        : await post('/api/social/posts/' + encodeURIComponent(postId) + '/comments/' +
            encodeURIComponent(commentId) + '/react', { type });
        replacePost(d.post); } catch (e) { err(e); }
    });
  });
  root.querySelectorAll('[data-quote-jump]').forEach(b => b.onclick = () => {
    const [postId, targetId] = b.dataset.quoteJump.split('|');
    const target = targetId === postId
      ? root.querySelector('[data-post-card="' + CSS.escape(postId) + '"]')
      : root.querySelector('[data-comment-card="' + CSS.escape(targetId) + '"]');
    if (target) { target.scrollIntoView({ behavior:'smooth', block:'center' });
      target.classList.remove('ho-flash'); void target.offsetWidth;
      target.classList.add('ho-flash'); }
  });
  root.querySelectorAll('[data-comment-send]').forEach(b => b.onclick = async () => {
    const postId = b.dataset.commentSend;
    const input = root.querySelector('[data-comment-input="' + CSS.escape(postId) + '"]');
    const text = input && input.value.trim();
    const st = hoState[postId] || {};
    if (!text && !st.image) return;
    b.disabled = true;
    try { const d = await post('/api/social/posts/' + encodeURIComponent(postId) + '/comments',
      { text, image: st.image || undefined, replyToId: st.replyToId || undefined });
      delete hoState[postId]; replacePost(d.post); } catch (e) { b.disabled = false; err(e); }
  });
  root.querySelectorAll('[data-post-delete]').forEach(b => b.onclick = async () => {
    if (!confirm('تحذف المنشور ده؟')) return;
    try { await post('/api/social/posts/' + encodeURIComponent(b.dataset.postDelete) + '/delete', {});
      state.posts = state.posts.filter(p => p.id !== b.dataset.postDelete);
      if (redraw) redraw(); } catch (e) { err(e); }
  });
  root.querySelectorAll('[data-comment-delete]').forEach(b => b.onclick = async () => {
    const [postId, commentId] = b.dataset.commentDelete.split('|');
    if (!confirm('تحذف التعليق ده؟')) return;
    try { const d = await post('/api/social/posts/' + encodeURIComponent(postId) +
      '/comments/' + encodeURIComponent(commentId) + '/delete', {}); replacePost(d.post); }
    catch (e) { err(e); }
  });
  const report = async (postId, commentId) => {
    const reason = prompt('سبب البلاغ (اختياري):', '');
    if (reason === null) return;
    try { await post('/api/social/posts/' + encodeURIComponent(postId) + '/report',
      { commentId: commentId || '', reason }); alert('اتسجل البلاغ ✓ الإدارة هتراجعه.'); }
    catch (e) { err(e); }
  };
  root.querySelectorAll('[data-post-report]').forEach(b => b.onclick = () => report(b.dataset.postReport, ''));
  root.querySelectorAll('[data-comment-report]').forEach(b => b.onclick = () => {
    const [postId, commentId] = b.dataset.commentReport.split('|'); report(postId, commentId);
  });
}
function profileSpecSectionsHTML(prof, own) {
  const posts = prof.posts || [];
  const files = posts.filter(p => p.attachment);
  const questions = posts.filter(p => p.poll);
  const empty = (t) => '<div class="panel center"><p class="muted">' + t + '</p></div>';
  const engagement = (post) => Object.values(post.reactions || {}).reduce((a,b)=>a+(+b||0),0) +
    (post.comments || []).length + (+post.reposts || 0);
  const highlights = posts.slice().sort((a,b)=>engagement(b)-engagement(a)).slice(0,20);
  const media = posts.filter(post => post.attachment && post.attachment.url);
  return '<section data-profile-tab="highlights" hidden>' +
    (highlights.length ? highlights.map(post =>
      '<div class="x-highlight-row">' +
      pubWrap(post.author && post.author.pubId, avatarHTML(post.author && post.author.photo, post.author && post.author.name, 'avatar-md') +
      '<span class="x-highlight-copy"><b>' + nameWithBadge(post.author || {}) + '</b></span>', 'pub-row') +
      '<button type="button" class="x-highlight-open" data-profile-jump="posts"><span>' + esc(post.text || 'منشور مميز') + '</span>' +
      '<small>' + fmt(engagement(post)) + ' تفاعل · ' + esc(notifTime(post.at)) + '</small></button></div>').join('')
      : empty('لسه مفيش منشورات مميزة — أعلى منشوراتك تفاعلًا هتظهر هنا.')) + '</section>' +
    '<section data-profile-tab="media" hidden>' +
    (media.length ? '<div class="x-media-list">' + media.map(post =>
      '<article class="x-media-card"><span class="x-media-ic">' + xActIcon('pdf') + '</span>' +
      '<span class="x-media-copy"><b>' + esc(post.attachment.name || 'ملف PDF') + '</b>' +
      '<small>' + esc(post.text || post.attachment.size || 'وسائط منشورة') + '</small></span>' +
      '<a href="' + esc(post.attachment.url) + '" target="_blank" rel="noopener">فتح</a></article>').join('') + '</div>'
      : empty('لسه مفيش وسائط أو ملفات منشورة هنا.')) + '</section>' +
    '<section data-profile-tab="files" hidden>' +
    (files.length ? files.map(postHTML).join('') : empty('لسه مفيش ملخصات أو ملفات منشورة هنا.')) +
    '<div class="panel x-files-links"><b>من مكتبة QuizGiant</b><div class="row">' +
    '<button type="button" class="btn cyan small" data-go="summaries">الملخصات</button>' +
    '<button type="button" class="btn ghost small" data-go="books">الكتب والمذكرات</button></div></div></section>' +
    '<section data-profile-tab="questions" hidden>' +
    (questions.length ? questions.map(postHTML).join('') : empty('لسه مفيش أسئلة منشورة هنا — انشر سؤال باختيارات من تبويب المنشورات.')) + '</section>' +
    '<section data-profile-tab="likes" hidden>' +
    ((prof.likedPosts && prof.likedPosts.length) ? prof.likedPosts.map(postHTML).join('')
      : empty('لسه مفيش إعجابات — دوس قلب على أي منشور وهيظهر هنا.')) + '</section>';
}
function wireProfileTabs(root) {
  if (!root) return;
  root.querySelectorAll('[data-profile-jump]').forEach(el => el.onclick = () => {
    const btn = root.querySelector('[data-profile-tab-btn="' + el.dataset.profileJump + '"]');
    if (!btn) return;
    btn.click();
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    const tabs = root.querySelector('.x-profile-tabs');
    if (tabs) tabs.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  root.querySelectorAll('[data-profile-tab-btn]').forEach(btn => btn.onclick = () => {
    const tab = btn.dataset.profileTabBtn;
    root.querySelectorAll('[data-profile-tab-btn]').forEach(b => {
      const on = b.dataset.profileTabBtn === tab;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    root.querySelectorAll('[data-profile-tab]').forEach(panel => {
      panel.hidden = panel.dataset.profileTab !== tab;
    });
  });
}


/* ===== Exact mockup 45/47 shell (profile + analytics + quiz) ===== */
const numW = (n) => Number(n || 0).toLocaleString('en-US');
const exactIcon = (name) => '<img alt="" src="/icons3d/' + name + '.webp?v=' + ASSET_V + '">';
function exactTop(title, sub) {
  return '<div class="exact-top"><button type="button" class="exact-mark" data-go="home" aria-label="الرئيسية">Q</button>' +
    '<div class="exact-top-title"><b class="' + sectionFontClass(title).trim() + '">' + esc(title) + '</b><small>' + esc(sub || '') + '</small></div>' +
    '<div class="exact-spacer"></div>' +
    '<button type="button" class="exact-round" data-go="chat" aria-label="المحادثات">' + exactIcon('chat') + '</button>' +
    '<button type="button" class="exact-round" data-go="notifications" aria-label="الإشعارات">' + exactIcon('bell') + '<i class="exact-dot"></i></button></div>';
}
function exactDock(active) {
  const svg = {
    home:'<path d="M4 11l8-7 8 7v9H4v-9Z"/>',
    quiz:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    posts:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    pomodoro:'<path d="M10 2h4M12 14l3-3M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/>',
    leaderboard:'<path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 5H4a4 4 0 0 0 4 4M16 5h4a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4l1 4H9l1-4Z"/>',
    profile:'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0"/>'
  };
  return '<nav class="exact-dock" aria-label="التنقل الرئيسي">' +
    [['home','الرئيسية'],['posts','المنشورات'],['quiz','اختبر'],['leaderboard','الأبطال'],['profile','ملفي']]
    .map(([k,label]) => '<button type="button" data-go="' + k + '"' + (active === k ? ' class="on"' : '') + '>' +
      (k === 'quiz' ? '<img class="exact-dock-3d" alt="" src="/icons3d/quiz3d.webp?v=' + ASSET_V + '">'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svg[k] + '</svg>') +
      '<span>' + label + '</span></button>').join('') + '</nav>';
}
function exactSubjectIcon(text) {
  const t = String(text || '');
  if (/أحياء|بيولوج/.test(t)) return 'dna';
  if (/كيمياء/.test(t)) return 'tubes';
  if (/فيزياء/.test(t)) return 'bolt';
  if (/رياض|جبر|هندس|تفاضل|تكامل|استاتيكا|ديناميكا/.test(t)) return 'geometry';
  if (/عربي|نحو|بلاغة|أدب/.test(t)) return 'quill';
  if (/إنجليزي|انجليزي|English/i.test(t)) return 'speech';
  if (/تاريخ|جغراف/.test(t)) return 'bookshelf';
  if (/دين|قرآن|فقه|حديث|توحيد|تفسير/.test(t)) return 'rehal';
  return 'clipboard';
}
function exactWeekHTML(weekly, todayCorrect, compact) {
  const days = ['سبت','حد','اتنين','تلات','أربع','خميس','النهاردة'];
  const vals = Array.isArray(weekly) && weekly.length === 7 ? weekly.map(x => Math.max(0, +x || 0)) : [0,0,0,0,0,0,0];
  const max = Math.max(1, ...vals);
  const heights = compact ? [15,23,18,31,22,36,28] : [26,38,30,48,36,54,44];
  const colors = ['rgba(34,211,238,.55)','rgba(124,58,237,.65)','rgba(124,58,237,.5)',
    'linear-gradient(180deg,#EC4899,#7C3AED)','rgba(236,72,153,.55)',
    'linear-gradient(180deg,#FACC15,#EC4899)','linear-gradient(180deg,#22D3EE,#7C3AED)'];
  return '<div class="exact-glass exact-week' + (compact ? ' compact' : '') + '">' +
    '<div class="exact-week-head"><span>نشاط الأسبوع</span><span class="exact-week-today">+' +
    numW((todayCorrect || 0) * 10) + ' نقطة النهاردة</span></div>' +
    '<div class="exact-week-bars">' + vals.map((val, i) => {
      const hgt = val ? Math.max(8, Math.round(heights[i] * (0.35 + 0.65 * val / max))) : 6;
      return '<div class="exact-week-day"><div class="exact-week-bar" style="height:' + hgt +
        'px;background:' + colors[i] + (i === 6 && !compact ? ';box-shadow:0 0 14px rgba(34,211,238,.45)' : '') +
        '" title="' + numW(val) + ' إجابة صح"></div><small' + (i === 6 ? ' class="today"' : '') + '>' + days[i] + '</small></div>';
    }).join('') + '</div></div>';
}

/* Profile analytics (mockup 47): real device/server stats only, no invented data */
function profileAnalyticsHTML(prof, s, localPct, extra) {
  extra = extra || {};
  const answered = s.answered || 0, correct = s.correct || 0;
  const wrong = Math.max(0, answered - correct);
  const mistakes = store.get('mistakes', []);
  const lv = prof.level && typeof prof.level === 'object' ? prof.level : { level: 1, progress: 0, nextAt: 100 };
  const points = prof.points !== undefined && prof.points !== null ? prof.points : s.points;
  const photo = safePhoto(prof.photo) || safePhoto(me.photo);
  const trackLine = [prof.title || 'نجم QuizGiant', prof.track || prof.branch || 'تالتة ثانوي 2027',
    prof.rank ? 'ترتيبك #' + numW(prof.rank) : ''].filter(Boolean).join(' · ');
  const subjects = [
    ['الأحياء','dna','#4ADE80'],['الكيمياء','tubes','#38BDF8'],['الفيزياء','bolt','#FACC15'],
    ['الرياضيات','geometry','#A78BFA'],['العربي','quill','#F472B6']];
  const bySubject = store.get('subjectStats', {});
  const subjectPct = (name) => {
    const hit = Object.entries(bySubject).find(([k]) =>
      k.includes(name.replace('ال','')) || name.includes(k.replace('ال','')));
    if (!hit || !hit[1].answered) return 0;
    return Math.round((hit[1].correct || 0) / hit[1].answered * 100);
  };
  const earned = (prof.achievements || []).filter(a => a.earned);
  const shownAch = (earned.length ? earned : (prof.achievements || [])).slice(0, 3);
  const achIcons = ['trophy','bolt','target'];
  const weakMap = {};
  mistakes.forEach(m => { const k = m.subject || 'أسئلة للمراجعة'; weakMap[k] = (weakMap[k] || 0) + 1; });
  const weak = Object.entries(weakMap).sort((a,b) => b[1] - a[1]).slice(0, 3);
  const certs = extra.certificates || [];
  const achList = (prof.achievements || []).slice()
    .sort((a, b) => (b.earned - a.earned) ||
      ((b.value || 0) / Math.max(1, b.target || 1)) - ((a.value || 0) / Math.max(1, a.target || 1)))
    .slice(0, 4);
  return '<section class="exact-analytics" id="exactAnalytics" aria-label="تحليلاتي ومستواي">' +
    '<div class="exact-analytics-grid">' +
      '<div class="exact-glass exact-subjects"><b class="exact-card-title">تقدم المواد</b>' +
        '<small class="exact-card-sub">نسبة إجاباتك الصح في كل مادة</small>' +
        subjects.map(([name, ic, color]) => { const pct = subjectPct(name);
          return '<div class="exact-subject-row"><span class="exact-subject-ic">' + exactIcon(ic) + '</span>' +
            '<span class="exact-subject-name">' + name + '</span>' +
            '<div class="exact-bar small"><i style="width:' + pct + '%;background:' + color + '"></i></div>' +
            '<b style="color:' + color + '">' + numW(pct) + '%</b></div>'; }).join('') + '</div>' +
      '<div class="exact-glass exact-accuracy"><b class="exact-card-title">دقة الحل</b>' +
        '<small class="exact-card-sub">حلّيت ' + numW(answered) + ' سؤال</small>' +
        '<div class="exact-accuracy-ring" style="--p:' + Math.max(0, Math.min(100, localPct)) + '">' +
          '<div><b>' + numW(localPct) + '%</b><small>صح من الكل</small></div></div>' +
        '<small class="exact-muted">' + numW(wrong || mistakes.length) + ' غلطة للمراجعة</small></div></div>' +
    '<div class="exact-two-cards analytics-cards">' +
      '<div class="exact-glass exact-achievements"><b class="exact-card-title">إنجازاتي</b>' +
        '<small class="exact-card-sub">' + numW(earned.length) + ' من ' +
          numW((prof.achievements || []).length) + ' إنجاز اتحقق</small>' +
        '<div class="exact-ach-list">' +
        (achList.length ? achList.map((a, i) => {
            const pct = a.earned ? 100 : Math.min(100, Math.round((a.value || 0) / Math.max(1, a.target || 1) * 100));
            return '<div class="exact-ach-item' + (a.earned ? ' earned' : '') + '">' +
              exactIcon(achIcons[i % achIcons.length]) +
              '<span><b>' + esc(a.name) + '</b><small>' + esc(a.desc || '') + '</small>' +
              '<span class="exact-bar small"><i style="width:' + pct + '%"></i></span></span>' +
              '<em>' + (a.earned ? 'اتحقق' : numW(a.value || 0) + ' / ' + numW(a.target || 0)) + '</em></div>';
          }).join('')
          : '<p class="exact-muted">حل أسئلة واكسب تحديات، وإنجازاتك هتظهر هنا بتقدمها.</p>') +
        '</div></div>' +
      '<button type="button" class="exact-glass exact-certs" data-go="certificates">' + exactIcon('trophy') +
        '<span><b>شهاداتي</b><small>' + numW(certs.length) + ' شهادات تكريم</small>' +
        (certs[0] ? '<small class="gold">آخرها ' + esc(certs[0].title || 'شهادة تكريم') + '</small>' : '<small class="gold">لسه مفيش شهادات</small>') +
        '</span></button></div>' +
    '<div class="exact-glass exact-weak"><div class="exact-weak-head"><b>نقاط ضعفي</b>' +
      '<button type="button" data-go="mistakes">راجعها دلوقتي ›</button></div>' +
      '<div class="exact-weak-chips">' + (weak.length
        ? weak.map(([name, n]) => '<span>' + esc(name) + ' · ' + numW(n) + ' غلطة</span>').join('')
        : '<span>لسه مفيش أخطاء مسجلة</span>') + '</div></div></section>';
}
async function viewProfile4() {
  document.body.classList.add('exact45');
  stopChallengePoll();
  const s = store.get('stats', { exams: 0, answered: 0, correct: 0, points: 0 });
  const localPct = s.answered ? Math.round(s.correct / s.answered * 100) : 0;
  loading('بنحمّل ملفك…');
  let prof = Object.assign({ name: me.name, bio: '', branch: '', track: '',
    photo: me.photo || '', cover: '' }, profileCache || {});
  delete prof.username;
  if (!safePhoto(prof.photo)) prof.photo = me.photo || '';
  if (!safePhoto(prof.cover)) prof.cover = '';
  try {
    await window.__sessionTick(true);
    const [d, cd] = await Promise.all([api('/api/profile?id=' + encodeURIComponent(myId())),
      api('/api/certificates/mine').catch(() => ({certificates: []}))]);
    prof.certificates = cd.certificates || [];
    if (d && typeof d === 'object')
      mergeServerProfile(prof, d);
  } catch {}
  if (!prof.name) prof.name = me.name;
  /* self-heal: server lost the uploaded image (runtime reset) but the
     device backup still has it -> re-upload now, display either way */
  {
    const b = profileImgBackup();
    const needPhoto = b.photo && !prof.hasUploadedPhoto && prof.photoSource === 'manual';
    const needCover = b.cover && !prof.hasCover;
    if (needPhoto || needCover) {
      try {
        const saved = await post('/api/profile', { tg_id: me.id, anon_id: me.anon || '',
          name: prof.name, username: me.username || '',
          photo: needPhoto ? b.photo : undefined,
          cover: needCover ? b.cover : undefined,
          initData: (tg && tg.initData) || '' });
        if (saved && saved.profile) {
          if (saved.profile.photo) prof.photo = saved.profile.photo;
          if (saved.profile.cover) prof.cover = saved.profile.cover;
          prof.hasUploadedPhoto = saved.profile.hasUploadedPhoto;
          prof.hasCover = saved.profile.hasCover;
        }
      } catch {
        if (needPhoto) { prof.photo = b.photo; prof.hasUploadedPhoto = true; }
        if (needCover) { prof.cover = b.cover; prof.hasCover = true; }
      }
    }
  }
  let photo = safePhoto(prof.photo) || safePhoto(me.photo);
  let uploadedPhoto = prof.hasUploadedPhoto ? photo : '';
  let cover = safePhoto(prof.cover);
  let uploadedCover = prof.hasCover ? cover : '';
  let photoChanged = false, coverChanged = false, photoClear = false, coverClear = false;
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
    ? '<img class="profile-cover-img" alt="صورة الغلاف" src="' + esc(cover) + '" onerror="window.__coverFallback(this)">'
    : '<div class="profile-cover-empty"><b>QuizGiant</b><span>تالتة ثانوي 2027 — عام وأزهر</span></div>';
  let myCertificates = prof.certificates || [];
  const lv = prof.level && typeof prof.level === 'object' ? prof.level : { level: 1, progress: 0, nextAt: 100 };
  const winTotal = (cs.wins || 0) + (cs.losses || 0) + (cs.draws || 0);
  const winPct = winTotal ? Math.round((cs.wins || 0) / winTotal * 100) : 0;
  const ownerProf = isOwnerProfile(prof);
  const trackChip = ownerProf ? 'مؤسس QuizGiant' : [prof.track || prof.branch || 'علمي علوم', '2027'].filter(Boolean).join(' · ');
  const xIconBtn = (attrs, label, path) => '<button type="button" class="x-icon-circle" ' + attrs +
    ' aria-label="' + label + '" title="' + label + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg></button>';
  const bellPath = '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>';
  const mailPath = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>';
  main.innerHTML = '<div class="exact-screen exact-profile-screen x-profile x-profile-exact">' +
    '<div class="x-prof-head' + (ownerProf ? ' qb-owner-profile' : '') + '">' +
      '<div class="exact-cover x-cover' + (ownerProf ? ' qb-founder-cover' : '') + '" id="pCoverSlot">' + (ownerProf && !cover ? '<div class="qb-blueprint"><b>QuizGiant</b><span>مؤسس QuizGiant</span></div>' : coverHTML()) +
        '<div class="x-cover-tools"><button type="button" class="x-cover-btn" data-back-step="1" aria-label="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' +
        '<button type="button" class="x-cover-btn" data-go="settings" aria-label="خيارات البروفايل"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button></div>' +
        '<input type="file" id="pCover" accept="image/*" class="visually-hidden"></div>' +
      '<div class="x-avatar-row">' +
        '<div class="exact-avatar-ring" style="--p:' + Math.max(0, Math.min(100, lv.progress || 0)) + '">' +
          '<div class="exact-avatar-inner" id="pAvatarSlot">' + avatarHTML(photo, prof.name, 'avatar-lg') + '</div>' +
          '<button type="button" class="p-photo-cam" id="pPhotoCam" aria-label="صورة البروفايل" title="صورة البروفايل">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button></div>' +
        '<div class="x-head-actions">' + xIconBtn('data-go="notifications"', 'الإشعارات', bellPath) +
          xIconBtn('data-go="chat"', 'الرسائل', mailPath) +
          '<button type="button" class="x-edit-btn" id="pEditProfile">تعديل الملف</button></div></div>' +
      '<div id="pPhotoMsg" aria-live="polite"></div>' +
      '<div class="x-identity">' +
        '<h1 id="pHeadName">' + nameBadgeHTML(prof.name, prof, 'verified-lg') + '</h1>' +
        xProfileMetaHTML(prof, { own: true }) +
      '</div></div>' +
    hmProfileStatsHTML(prof, { wins: cs.wins, losses: cs.losses, draws: cs.draws,
      challengeTotal: winTotal, points, quizzes: exams }, prof, false) +
    profileOldSectionsHTML([
      ['challenges','التحديات','swords', fmt(winTotal) + ' تحدي · ' + fmt(cs.wins) + ' فوز'],
      ['achievements','الإنجازات','trophy', fmt((prof.achievements || []).filter(a => a.earned).length) + ' / ' + fmt((prof.achievements || []).length) + ' إنجاز'],
      ['analytics','تحليلاتي وشهاداتي','target', fmt(points) + ' نقطة · دقة ' + fmt(localPct) + '٪'],
      ['certificates','الشهادات','profilebadge', fmt(myCertificates.length) + ' شهادة'],
      ['results','النتائج','exam', fmt(exams) + ' اختبار · متوسط ' + avg],
      ['rating','التقييم','shield', (prof.rating && prof.rating.score !== null && prof.rating.score !== undefined ? fmt(prof.rating.score) + ' من ٥' : 'من نتائجك الحقيقية')]
    ]) + hmProfileVsHTML(prof, prof) +
    profileTabsHTML('posts', [['posts','المنشورات'],['replies','الردود'],['highlights','المميزة'],['media','الوسائط'],['likes','الإعجابات'],['challenges','التحديات'],['results','النتائج'],['rating','التقييم'],['analytics','تحليلاتي وشهاداتي'],['achievements','الإنجازات'],['certificates','الشهادات'],['files','الملخصات والملفات'],['questions','الأسئلة']]) +
    '<section data-profile-tab="posts">' + postsHTML(prof.posts || [], true) + '</section>' +
    '<section data-profile-tab="analytics" hidden>' +
    (ownerProf ? ownerFounderHTML(prof, {wins:cs.wins, points}, true) : '') +
    '<div class="exact-profile-progress">' +
      '<div class="exact-level-line"><span>المستوى ' + numW(lv.level || 1) + ' · تقدمك للمستوى ' + numW((lv.level || 1) + 1) + '</span>' +
        '<span class="exact-points-line">' + numW(points) + ' / ' + numW(lv.nextAt || 0) + ' نقطة</span></div>' +
      '<div class="exact-bar"><i style="width:' + Math.max(0, Math.min(100, lv.progress || 0)) + '%"></i></div>' +
      '<div class="exact-profile-actions">' +
        '<button type="button" class="exact-btn grad" id="pShareProfile">شارك ملفي</button>' +
        '<button type="button" class="exact-btn glass" id="pOpenSettings">إعدادات</button></div>' +
      '<input type="file" id="pPhoto" accept="image/*" class="visually-hidden"></div>' +
    '<div class="exact-stats">' +
      '<div class="exact-glass"><b class="gold">' + numW(points) + '</b><small>نقطة</small></div>' +
      '<div class="exact-glass"><b class="cyan">' + numW(localPct) + '%</b><small>الدقة</small></div>' +
      '<div class="exact-glass"><b>' + numW(s.correct || 0) + '</b><small>إجابة صح</small></div>' +
      '<div class="exact-glass"><b class="orange">' + numW(prof.streak || store.get('streak', 0)) + '</b><small>يوم متتالي</small></div></div>' +
    '<div class="story-add-row"><button type="button" class="btn cyan small" id="pStoryAdd">+ استوري جديدة</button>' +
    '<span class="muted">صورة أو كلام · ٢٤ ساعة</span></div>' +
    storyRailHTML(prof, true) +
      profileSignatureHTML(prof, { level: lv.level, accuracy: localPct,
        streak: prof.streak || store.get('streak', 0), wins: cs.wins, points }) +
      exactWeekHTML(prof.weeklyCorrect, prof.todayCorrect, false) +
      profileAnalyticsHTML(prof, s, localPct, { certificates: myCertificates }) +
      '<div class="panel"><h3 class="admin-h">شهاداتي — ' + numW(myCertificates.length) + '</h3>' +
      (myCertificates.length
        ? myCertificates.map(c => '<div class="kv"><span>' + esc(c.title || 'شهادة تكريم') +
            '</span><b>' + esc(c.date || '') + '</b></div>').join('')
        : '<p class="muted">لسه مفيش شهادات — اكسب تحدي أو ادخل تكريم اليوم وهتظهر هنا.</p>') +
      '<button type="button" class="btn cyan small" id="pCertTab">اعمل شهادتي</button> ' +
      '<button type="button" class="btn ghost small" data-go="certificates">افتح شهاداتي</button>' +
      '<div id="pCertMsg" style="margin-top:8px"></div></div></section>' +
    profileSpecSectionsHTML(prof, true) +
    '<section data-profile-tab="challenges" hidden>' +
    '<div class="panel stat-grid">' +
    '<div class="statcell"><b>' + fmt((cs.wins || 0) + (cs.losses || 0) + (cs.draws || 0)) + '</b><span>كل التحديات</span></div>' +
    '<div class="statcell"><b>' + fmt(cs.wins) + '</b><span>فوز</span></div>' +
    '<div class="statcell"><b>' + fmt(cs.losses) + '</b><span>خسارة</span></div>' +
    '<div class="statcell"><b>' + fmt(cs.draws) + '</b><span>تعادل</span></div>' +
    '<div class="statcell"><b>' + fmt(((cs.wins || 0) + (cs.losses || 0) + (cs.draws || 0))
      ? Math.round((cs.wins || 0) / ((cs.wins || 0) + (cs.losses || 0) + (cs.draws || 0)) * 100) : 0) +
    '٪</b><span>نسبة الفوز</span></div></div>' +
    challengeSectionHTML(prof.recentChallenges, 'all', 'لسه مفيش تحديات منتهية — العب أول تحدي وهيظهر هنا.', prof) +
    '<button class="btn cyan" data-go="duel">روح للتحديات</button></section>' +
    '<section data-profile-tab="replies" hidden>' + xRepliesHTML(prof) + '</section>' +
    '<section data-profile-tab="achievements" hidden>' + achievementsHTML(prof.achievements) + ratingHTML(prof.rating) + '</section>' +
    '<section data-profile-tab="certificates" hidden>' + (myCertificates.length ? '<div class="panel">' + myCertificates.map(c => '<div class="kv"><span>' + esc(c.title || 'شهادة تكريم') + '</span><b>' + esc(c.date || '') + '</b></div>').join('') + '<button class="btn cyan small" data-go="certificates">افتح شهاداتي</button></div>' : '<div class="panel center"><p class="muted">لسه مفيش شهادات — اكسب تحدي أو ادخل تكريم اليوم وهتظهر هنا.</p></div>') + '</section>' +
    '<section data-profile-tab="rating" hidden>' + ratingHTML(prof.rating) + achievementsHTML(prof.achievements) + '</section>' +
    '<section data-profile-tab="results" hidden><div class="panel stat-grid">' +
    '<div class="statcell"><b>' + fmt(points) + '</b><span>النقاط</span></div>' +
    '<div class="statcell"><b>' + fmt((prof.level && prof.level.level) || 1) + '</b><span>المستوى</span></div>' +
    '<div class="statcell"><b>' + fmt(exams) + '</b><span>اختبارات منتهية</span></div>' +
    '<div class="statcell"><b>' + avg + '</b><span>متوسط الدرجات</span></div>' +
    '<div class="statcell"><b>' + fmt(s.answered) + '</b><span>أسئلة مجابة على جهازك</span></div>' +
    '<div class="statcell"><b>' + fmt(localPct) + '٪</b><span>نسبة الصح على جهازك</span></div>' +
    '<div class="statcell"><b>' + fmt(prof.studyMinutes || 0) + '</b><span>دقائق تركيز</span></div>' +
    '<div class="statcell"><b>' + fmt(prof.cycles || 0) + '</b><span>جلسات بومودورو</span></div></div>' +
    ((prof.titles && prof.titles.length)
      ? '<div class="panel"><h3 class="admin-h">ألقابي</h3><div class="chips">' +
        prof.titles.map(t => '<span class="chip">' + esc(t) + '</span>').join('') + '</div></div>' : '') +
    ((prof.giftTransactions && prof.giftTransactions.length)
      ? '<div class="panel"><h3 class="admin-h">سجل إهداء النقاط</h3>' +
        prof.giftTransactions.map(t => '<div class="kv"><span>' +
          (t.sent ? 'أهديت ' : 'وصلك من ') + esc(t.other ? t.other.name : 'طالب') +
          ' • ' + esc(notifTime(t.at)) + '</span><b>' + (t.sent ? '-' : '+') + fmt(t.amount) + '</b></div>').join('') +
        '</div>' : '') +
    '</section>' +
    '</div>' + exactDock('profile');
  wireProfileTabs(main); wireOwnerFounder(); wireStories(prof, true, () => viewProfile4());
  const storyAddBtn = $('#pStoryAdd');
  if (storyAddBtn) storyAddBtn.onclick = () => openStoryComposer(() => viewProfile4());
  const editBtn = $('#pEditProfile'); if (editBtn) editBtn.onclick = () => go('settings');
  const settingsBtn = $('#pOpenSettings'); if (settingsBtn) settingsBtn.onclick = () => go('settings');
  const shareBtn = $('#pShareProfile');
  if (shareBtn) shareBtn.onclick = async () => {
    const link = prof.friendLink || 'https://t.me/QuestionBank_1bot/Quiz';
    const text = 'ضيفني صديق في QuizGiant واتحداني — ' + prof.name;
    try {
      if (navigator.share) await navigator.share({ title: 'QuizGiant', text, url: link });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(link); shareBtn.textContent = 'اتنسخ الرابط'; }
    } catch {}
  };
  wireChallengeFilters(main, prof.recentChallenges || [], 'لسه مفيش تحديات منتهية — العب أول تحدي وهيظهر هنا.', prof);
  { const sec = main.querySelector('[data-profile-tab="posts"]');
    const redrawPosts = () => { if (!sec) return; sec.innerHTML = postsHTML(prof.posts || [], true); wirePosts(sec, prof, redrawPosts); };
    if (sec) wirePosts(sec, prof, redrawPosts); }
  main.querySelectorAll('[data-mission-claim]').forEach(btn => btn.onclick = async () => {
    btn.disabled = true;
    try {
      const d = await post('/api/social/missions/claim', { id: btn.dataset.missionClaim });
      prof.missions = d.missions; prof.achievements = d.achievements;
      msg('<div class="okbox">استلمت +' + fmt(d.reward) + ' نقطة 🎉 رصيدك بقى ' + fmt(d.points) + '.</div>');
      btn.outerHTML = '<span class="badge-large">استلمتها ✓</span>';
      updatePointsPill();
    } catch (e) { btn.disabled = false; msg(errBox(e)); }
  });
  wireAccountPanel();
  const onboardingBtn = $('#pOnboardingReplay');
  if (onboardingBtn) onboardingBtn.onclick = () => {
    if (window.__openOnboarding) window.__openOnboarding(true);
  };
  window.wireSkinPicker(main);
  const themeBtn = $('#pTheme');
  if (themeBtn) themeBtn.onclick = () => {
    const topTheme = document.getElementById('themeBtn');
    if (topTheme) topTheme.click();
  };
  const msg = (html) => { const el = $('#pMsg'); if (el) el.innerHTML = html; };
  const certTabBtn = $('#pCertTab');
  if (certTabBtn) certTabBtn.onclick = async () => {
    certTabBtn.disabled = true;
    try { await makeMyCertificate(); }
    catch (e) { const m = $('#pCertMsg'); if (m) m.innerHTML = errBox(e); }
    certTabBtn.disabled = false;
  };
  const drawAvatar = () => { const slot = $('#pAvatarSlot');
    if (slot) slot.innerHTML = avatarHTML(photo, prof.name, 'avatar-lg'); };
  const drawCover = () => { const slot = $('#pCoverSlot');
    if (!slot) return;
    const img = slot.querySelector('.profile-cover-img, .profile-cover-empty');
    if (img) img.outerHTML = coverHTML(); };
  const photoMsg = (html) => { const el = $('#pPhotoMsg'); if (el) el.innerHTML = html; msg(html); };
  const savePhotoNow = async (payload, okText) => {
    photoMsg('<p class="muted"><span class="spin"></span> بنحفظ الصورة…</p>');
    try {
      const saved = await post('/api/profile', Object.assign({ tg_id: me.id,
        anon_id: me.anon || '', initData: (tg && tg.initData) || '' }, payload));
      if (saved && saved.profile) {
        photo = safePhoto(saved.profile.photo) || photo;
        uploadedPhoto = saved.profile.hasUploadedPhoto ? photo : '';
        profileCache = Object.assign({}, profileCache || {}, { photo,
          hasUploadedPhoto: saved.profile.hasUploadedPhoto });
        store.set('profile', profileCache); drawAvatar();
        if (window.__refreshOwnAvatar) window.__refreshOwnAvatar();
      }
      photoChanged = false; photoClear = false;
      photoMsg('<div class="okbox">' + okText + '</div>');
      logActivity('profile:update', null, { detail: 'photo-instant' });
    } catch (err) {
      photoMsg(errBox('الصورة باينة عندك بس الحفظ على السيرفر فشل: ' + err.message +
        ' — جرّب تاني من «تغيير الصورة».'));
    }
  };
  const pickPhoto = async (source) => {
    /* ht: a profile photo is saved whole (full aspect, no square crop),
       so the large profile view and viewer can show all of it. */
    const cropped = typeof source === 'string' ? source : await compressPhoto(source);
    if (!cropped) return;
    photo = cropped; uploadedPhoto = cropped; photoChanged = true; photoClear = false; setProfileImgBackup('photo', cropped); drawAvatar();
    await savePhotoNow({ photo: cropped, photoManual: true }, 'اتغيرت صورة البروفايل واتحفظت على طول ✓');
  };
  const pPhotoIn = $('#pPhoto'); if (pPhotoIn) pPhotoIn.addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (file) pickPhoto(file);
  });
  const adjPhoto = $('#pPhotoAdjust');
  if (adjPhoto) adjPhoto.onclick = () => { if (uploadedPhoto) pickPhoto(uploadedPhoto); };
  const pickCover = async (source) => {
    const cropped = await openCropEditor(source, 'cover');
    if (!cropped) return;
    cover = cropped; uploadedCover = cropped; coverChanged = true; coverClear = false; setProfileImgBackup('cover', cropped); drawCover();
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
  if (rm) rm.onclick = async () => { photo = safePhoto(me.photo); uploadedPhoto = '';
    photoChanged = false; photoClear = true; setProfileImgBackup('photo', ''); drawAvatar();
    await savePhotoNow({ photoClear: true }, 'اتشالت الصورة المرفوعة واتحفظت على طول ✓'); };
  const openPhotoSheet = () => {
    const body =
      sheetRow('id="pPhotoChangeSheet"', icon('pencil'), 'تغيير الصورة', 'اختار صورة جديدة وهتظهر كاملة') +
      (uploadedPhoto ? sheetRow('id="pPhotoAdjustSheet"', icon('search'), 'ضبط الصورة الحالية', '') : '') +
      (uploadedPhoto ? sheetRow('id="pPhotoRemoveSheet"', icon('trash'), 'حذف الصورة', 'ترجع لصورة تيليجرام', true) : '') +
      '<div class="qb-sheet-group">الغلاف</div>' +
      sheetRow('id="pCoverChangeSheet"', icon('pencil'), 'تغيير الغلاف', '') +
      (uploadedCover ? sheetRow('id="pCoverAdjustSheet"', icon('search'), 'ضبط الغلاف الحالي', '') : '') +
      (uploadedCover ? sheetRow('id="pCoverRemoveSheet"', icon('trash'), 'حذف الغلاف', '', true) : '');
    openBottomSheet('صورة البروفايل', body, el => {
      const q = id => el.querySelector(id);
      if (q('#pPhotoChangeSheet')) q('#pPhotoChangeSheet').onclick = () => { closeBottomSheet(); $('#pPhoto').click(); };
      if (q('#pPhotoAdjustSheet')) q('#pPhotoAdjustSheet').onclick = () => { closeBottomSheet(); if (uploadedPhoto) pickPhoto(uploadedPhoto); };
      if (q('#pPhotoRemoveSheet')) q('#pPhotoRemoveSheet').onclick = async () => {
        closeBottomSheet();
        photo = safePhoto(me.photo); uploadedPhoto = '';
        photoChanged = false; photoClear = true; setProfileImgBackup('photo', ''); drawAvatar();
        await savePhotoNow({ photoClear: true }, 'اتشالت الصورة المرفوعة واتحفظت على طول ✓');
      };
      if (q('#pCoverChangeSheet')) q('#pCoverChangeSheet').onclick = () => { closeBottomSheet(); $('#pCover').click(); };
      if (q('#pCoverAdjustSheet')) q('#pCoverAdjustSheet').onclick = () => { closeBottomSheet(); if (uploadedCover) pickCover(uploadedCover); };
      if (q('#pCoverRemoveSheet')) q('#pCoverRemoveSheet').onclick = () => {
        closeBottomSheet();
        cover = ''; uploadedCover = '';
        coverChanged = false; coverClear = true; setProfileImgBackup('cover', ''); drawCover();
        msg('<p class="muted">اتشال الغلاف من المعاينة — دوس حفظ للتثبيت.</p>');
      };
    });
  };
  const camBtn = $('#pPhotoCam');
  if (camBtn) camBtn.onclick = () => go('settings');
  const avatarSlotEl = $('#pAvatarSlot');
  if (avatarSlotEl) { avatarSlotEl.style.cursor = 'pointer'; avatarSlotEl.onclick = () => go('settings'); }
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
  if (rmCover) rmCover.onclick = () => { cover = ''; uploadedCover = '';
    coverChanged = false; coverClear = true; setProfileImgBackup('cover', ''); drawCover();
    msg('<p class="muted">اتشال الغلاف من المعاينة — دوس حفظ للتثبيت.</p>'); };
  const pSaveBtn = $('#pSave'); if (pSaveBtn) pSaveBtn.onclick = async () => {
    const name = realDisplayName($('#pName').value);
    const payload = { tg_id: me.id, anon_id: me.anon || '', name, displayName: name,
      username: me.username || '', bio: $('#pBio').value.trim().slice(0, 160),
      branch: $('#pBranch') ? $('#pBranch').value : '', track: $('#pTrack') ? $('#pTrack').value.trim() : '',
      /* only send image data when it actually changed; empty never wipes */
      photo: photoChanged ? uploadedPhoto : undefined, photoClear,
      cover: coverChanged ? uploadedCover : undefined, coverClear,
      acceptMessages: !!($('#pAcceptMsg') && $('#pAcceptMsg').checked),
      showOnline: true,
      initData: (tg && tg.initData) || '' };
    profileCache = { name: name || prof.name, bio: payload.bio, branch: payload.branch,
      track: payload.track, photo: uploadedPhoto || photo, cover: uploadedCover || cover,
      friendCode: prof.friendCode || store.get('friendCode', '') };
    store.set('profile', profileCache);
    if (name) { me.name = name; store.set('name', name); }
    const btn = $('#pSave'); btn.disabled = true;
    try {
      const saved = await post('/api/profile', payload);
      if (saved && saved.profile) {
        profileCache = Object.assign({}, profileCache, {
          photo: saved.profile.photo || photo, cover: saved.profile.cover || cover,
          hasUploadedPhoto: saved.profile.hasUploadedPhoto, hasCover: saved.profile.hasCover });
        store.set('profile', profileCache);
        photo = safePhoto(profileCache.photo) || photo; cover = safePhoto(profileCache.cover);
        uploadedPhoto = saved.profile.hasUploadedPhoto ? photo : '';
        uploadedCover = saved.profile.hasCover ? cover : '';
        photoChanged = coverChanged = photoClear = coverClear = false;
        drawAvatar(); drawCover();
      }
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
      '&text=' + encodeURIComponent('ضيفني صديق في QuizGiant واتحداني — ' + meF.name);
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
          '<span class="player-info"><b>' + nameWithBadge(p) + '</b>' +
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
    const LIMIT = isCover ? 330 * 1024 : 150 * 1024;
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
      try { try { stage.setPointerCapture(e.pointerId); } catch {} } catch {}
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
      const widths = isCover ? [1600, 1400, 1200, 1000] : [512, 448, 384, 320];
      const qualities = [0.92, 0.86, 0.78, 0.68];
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
      if (best && best.length * 0.75 <= LIMIT) return cleanup(best);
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
function updateChatBadge(n) {
  const badge = document.getElementById('chatBadge');
  if (!badge) return;
  const count = Math.max(0, +n || 0);
  badge.hidden = count === 0;
  badge.textContent = count > 99 ? '99+' : fmt(count);
}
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
  main.innerHTML = '<div class="panel maintenance-box"><img class="result-3d" alt="" src="/icons3d/shield.webp?v=20261215-ai-teacher-1">' +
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
  if (typeof d.chatUnread === 'number') updateChatBadge(d.chatUnread);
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
    const now = Date.now(), day = 86400000;
    const groups = [['اليوم', n => now - n.at < day],
      ['هذا الأسبوع', n => now - n.at >= day && now - n.at < 7 * day],
      ['أقدم', n => now - n.at >= 7 * day]];
    const rowHTML = n =>
      '<div class="ig-notif-row' + (n.read ? '' : ' unread') + '">' +
      (n.actor && n.actor.pubId ? pubWrap(n.actor.pubId, avatarHTML(n.actor.photo, n.actor.name, 'avatar-md'), 'conversation-avatar')
        : n.actor ? avatarHTML(n.actor.photo, n.actor.name, 'avatar-md')
        : announcementsAvatarHTML('avatar-md ig-notif-sys')) +
      '<button type="button" class="ig-notif-main" data-notif="' + esc(n.id) + '">' +
      '<span class="ig-notif-text"><b>' + esc(n.title) + '</b>' +
      (n.body ? ' ' + esc(n.body) : '') +
      ' <span class="ig-notif-time">' + esc(notifTime(n.at)) + '</span></span></button>' +
      (n.read ? '' : '<span class="ig-notif-dot" aria-label="غير مقروء"></span>') + '</div>';
    main.innerHTML = '<div class="ig-notifs">' +
      '<div class="announcements-head">' + announcementsAvatarHTML('avatar-lg') +
      '<span><b>' + nameWithBadge({name:'إعلانات QuizGiant', isAnnouncements:true, verification: data.announcementsVerification === undefined ? {type:'x',badgeType:'x',label:'حساب QuizGiant الرسمي',official:true,announcements:true} : data.announcementsVerification}) + '</b><small>إعلانات QuizGiant الرسمية وإشعاراتك</small></span></div>' +
      '<div class="ig-notifs-head"><h2>الإشعارات</h2>' +
      '<button type="button" class="ig-notifs-readall" id="notifReadAll">علّم الكل كمقروء</button></div>' +
      '<div class="ig-notifs-prefs"><label class="ig-notifs-pref"><span>إشعارات البوت على تيليجرام' +
      (data.botNotify ? '' : ' <small>(مش مفعّلة من الإدارة دلوقتي)</small>') + '</span>' +
      '<input type="checkbox" id="notifBotPref"' + (data.notifyBot ? ' checked' : '') + '></label>' +
      '<button type="button" class="ig-notifs-enable" id="notifEnable">فعّل إشعارات الجهاز</button>' +
      '<div id="notifErr"></div></div>' +
      (data.notifications.length
        ? groups.map(([label, test]) => {
            const items = data.notifications.filter(test);
            return items.length ? '<h3 class="ig-notifs-group">' + label + '</h3>' +
              items.map(rowHTML).join('') : '';
          }).join('')
        : '<p class="ig-notifs-empty">مفيش إشعارات لسه — لما حد يتحداك أو ينزل محتوى جديد هتلاقيه هنا.</p>') +
      '</div>';
    const pref = $('#notifBotPref');
    if (pref) pref.onchange = async () => {
      try {
        const d = await post('/api/notifications/prefs', { notifyBot: pref.checked });
        data.notifyBot = d.notifyBot;
      } catch (e) { pref.checked = !pref.checked; $('#notifErr').innerHTML = errBox(e); }
    };
    const enableBtn = $('#notifEnable');
    if (enableBtn) enableBtn.onclick = async () => {
      try {
        if (window.QuizGiantAndroid && QuizGiantAndroid.requestNotifications) QuizGiantAndroid.requestNotifications();
        else if ('Notification' in window) await Notification.requestPermission();
        enableBtn.textContent = ('Notification' in window && Notification.permission === 'granted') ? 'إشعارات الجهاز مفعّلة ✓' : 'فعّل إشعارات الجهاز';
        showDeviceNotification('QuizGiant', 'الإشعارات شغالة يا بطل 💪');
      } catch {}
    };
    const readAll = $('#notifReadAll');
    if (readAll) readAll.onclick = async () => {
      try {
        const d = await post('/api/notifications/read', { all: true });
        data.notifications.forEach(n => { n.read = true; });
        data.unread = d.unread; updateNotifBadge(d.unread); draw();
      } catch (e) { $('#notifErr').innerHTML = errBox(e); }
    };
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
      else if (link.view === 'customexams') go('customexams', link.examId || '');
      else if (link.view && VIEWS[link.view]) go(link.view);
      else draw();
    });
  };
  draw();
}
VIEWS.notifications = viewNotifications;
/* Device notifications: poll in-platform notifications and surface new
   ones via Android bridge (APK) or Notification API (browser). Exam
   reminders (1h/10m/start) are created server-side and arrive here;
   bot push remains the closed-app channel. */
function showDeviceNotification(title, body, id) {
  try {
    if (window.QuizGiantAndroid && QuizGiantAndroid.notify) { QuizGiantAndroid.notify(String(title||'QuizGiant'), String(body||'')); return true; }
    if ('Notification' in window && Notification.permission === 'granted') {
      const n = new Notification(String(title||'QuizGiant'), { body: String(body||''),
        tag: 'qbank-' + (id || Date.now()), renotify: true, vibrate: [120, 60, 120] });
      n.onclick = () => { window.focus(); go('notifications'); n.close(); };
      return true;
    }
  } catch {}
  return false;
}
(function pollDeviceNotifications() {
  let seen = null;
  try { seen = new Set(JSON.parse(localStorage.getItem('qbankNotifSeen') || 'null') || []); } catch { seen = new Set(); }
  let first = !localStorage.getItem('qbankNotifSeen');
  async function tick() {
    try {
      if (!store.get('sessionToken','')) return;
      const d = await api('/api/notifications?limit=10');
      updateNotifBadge(d.unread);
      if (typeof d.chatUnread === 'number') updateChatBadge(d.chatUnread);
      const fresh = (d.notifications||[]).filter(n => !n.read && !seen.has(n.id));
      (d.notifications||[]).forEach(n => seen.add(n.id));
      try { localStorage.setItem('qbankNotifSeen', JSON.stringify([...seen].slice(-200))); } catch {}
      if (!first) fresh.slice(0,3).forEach(n => showDeviceNotification(n.title, n.body, n.id));
      first = false;
    } catch {}
  }
  setTimeout(tick, 2000);
  setInterval(() => { if (!document.hidden) tick(); }, 45000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
  window.addEventListener('focus', tick);
})();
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
let __pubTapAt = 0;
function __openPubProfile(e) {
  const t = e.target;
  if (!t || !t.closest) return;
  if (t.closest('[data-follow-plus],[data-owner-crown],[data-owner-badge-open]')) return;
  const b = t.closest('[data-pub-profile]');
  if (!b || !b.dataset.pubProfile) return;
  const now = Date.now();
  if (now - __pubTapAt < 450) { e.preventDefault(); e.stopPropagation(); return; }
  __pubTapAt = now;
  e.preventDefault(); e.stopPropagation();
  const viewer = b.closest('.story-viewer'); if (viewer) viewer.remove();
  if (typeof closeBottomSheet === 'function') { try { closeBottomSheet(); } catch {} }
  const banner = b.closest('#inviteBanner,#chResumeBanner'); if (banner) banner.remove();
  go('pubprofile', b.dataset.pubProfile);
}
document.addEventListener('click', __openPubProfile, true);
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches &&
      e.target.matches('[data-pub-profile]')) __openPubProfile(e);
}, true);
/* follow-plus on post avatar: follows, never opens profile */
document.addEventListener('click', async e => {
  const b = e.target.closest && e.target.closest('[data-follow-plus]');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (b.disabled) return;
  b.disabled = true;
  try {
    const d = await post('/api/social/follow', { pubId: b.dataset.followPlus, following: true });
    b.textContent = d && d.isFollowing ? '✓' : '+';
    b.classList.toggle('on', !!(d && d.isFollowing));
  } catch { b.disabled = false; }
}, true);
async function ensureSocialSession() {
  if (!store.get('sessionToken', '') && window.__sessionTick) await window.__sessionTick(true);
  else if (window.__sessionTick) window.__sessionTick(false).catch(() => {});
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
    $('#ppBack').onclick = () => { if (window.__qbankBack) window.__qbankBack(); else go(pubProfileFrom === 'pubprofile' ? 'home' : pubProfileFrom); };
    return;
  }
  if (seq !== chatSeq || current !== 'pubprofile') return;
  if (prof.isMe) return go('profile');
  const draw = () => {
    const ownerProf = isOwnerProfile(prof);
    const st = prof.stats || {};
    const cover = safePhoto(prof.cover);
    const xIconBtn = (id, label, path, disabled) => '<button type="button" class="x-icon-circle" id="' + id +
      '" aria-label="' + label + '" title="' + label + '"' + (disabled ? ' disabled' : '') +
      '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg></button>';
    main.innerHTML =
      '<div class="x-profile x-profile-exact">' +
      '<div class="x-prof-head' + (ownerProf ? ' qb-owner-profile' : '') + '">' +
      '<div class="profile-cover x-cover' + (ownerProf ? ' qb-founder-cover' : '') + (prof.isAbqarino ? ' abqarino-cover' : '') + '">' + (ownerProf && !cover ? '<div class="qb-blueprint"><b>QuizGiant</b><span>مؤسس QuizGiant</span></div>' : cover
        ? '<img class="profile-cover-img" alt="صورة الغلاف" src="' + esc(cover) + '" onerror="window.__coverFallback(this)">'
        : prof.isAbqarino ? '<div class="profile-cover-empty abqarino-cover-empty"><b>عبقرينو</b><span>مساعد QuizGiant الذكي — اتحداني لو قدّي</span></div>'
        : '<div class="profile-cover-empty"><b>QuizGiant</b><span>تالتة ثانوي 2027 — عام وأزهر</span></div>' ) +
      '<div class="x-cover-tools"><button type="button" class="x-cover-btn" id="ppBack" aria-label="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' +
      '<button type="button" class="x-cover-btn" id="ppMore" aria-label="خيارات البروفايل"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button></div></div>' +
      '<div class="x-avatar-row"><div class="profile-avatar-overlap">' + avatarHTML(prof.photo, prof.name, 'avatar-lg') + '</div>' +
      '<div class="x-head-actions">' +
        xIconBtn('ppBellIcon', 'تنبيهات المتابعة', '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>', !prof.isFollowing) +
        xIconBtn('ppChatIcon', 'رسالة', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', !prof.canChat) +
        '<button class="x-follow-btn' + (prof.isFollowing ? ' following' : '') + '" id="ppFollow" type="button">' + (prof.isFollowing ? 'بيتابع' : 'متابعة') + '</button></div></div>' +
      '<div class="x-identity"><h1>' + nameBadgeHTML(prof.name, prof, 'verified-lg') + '</h1>' +
      xProfileMetaHTML(prof, { own: false }) +
      presenceLineHTML(prof) +
      '<div class="row profile-main-actions">' +
      '<button class="qx-cta-btn" id="ppChallengeTop" type="button">اتحداني</button>' +
      '<button class="qx-cta-btn" id="ppGift" type="button">' + (prof.isAbqarino ? 'كلمني' : 'إهداء نقاط') + '</button>' +
      (prof.isAbqarino && window.__qbOwnerSelf ? '<button class="qx-cta-btn" id="ppAbqBadge" type="button">علامة عبقرينو</button>' : '') + '</div>' +
      '<div id="ppTopErr"></div>' +
      '</div></div>' +
      storyRailHTML(prof, false) +
      hmProfileStatsHTML(prof, st, prof, false) +
      profileOldSectionsHTML([
        ['challenges','التحديات','swords', fmt(st.challengeTotal || 0) + ' تحدي · ' + fmt(st.wins) + ' فوز'],
        ['achievements','الإنجازات','trophy', fmt((prof.achievements || []).filter(a => a.earned).length) + ' / ' + fmt((prof.achievements || []).length) + ' إنجاز'],
        ['results','النتائج','exam', fmt(st.points) + ' نقطة · ' + fmt(st.quizzes) + ' اختبار'],
        ['rating','التقييم','shield', (prof.rating && prof.rating.score !== null && prof.rating.score !== undefined ? fmt(prof.rating.score) + ' من ٥' : 'من نتائجه الحقيقية')],
        ['files','الملخصات والملفات','summaries', 'منشورات وملفات الطالب'],
        ['questions','الأسئلة','quiz3d', 'أسئلة منشورة باختيارات']
      ]) + hmProfileVsHTML(prof, prof) +
      profileTabsHTML('posts', [['posts','المنشورات'],['replies','الردود'],['highlights','المميزة'],['media','الوسائط'],['likes','الإعجابات'],['challenges','التحديات'],['results','النتائج'],['rating','التقييم'],['achievements','الإنجازات'],['files','الملخصات والملفات'],['questions','الأسئلة']]) +
      '<section data-profile-tab="posts">' + postsHTML(prof.posts || [], false) + '</section>' +
      profileSpecSectionsHTML(prof, false) +
      '<section data-profile-tab="results" hidden>' + profileLevelHTML(st.level, st.points) +
      '<div class="panel"><span class="profile-badges">' +
      (ownerProf ? '<span class="badge-large qb-founder-badge">مؤسس QuizGiant</span>' : (prof.branch ? '<span class="badge-large">' + esc(prof.branch) + '</span>' : '') +
      (!ownerProf && prof.track ? '<span class="badge-large">' + esc(prof.track) + '</span>' : '')) +
      (prof.isFriend ? '<span class="badge-large">صديقك ✓</span>' : '') + '</span></div>' +
      '<div class="panel stat-grid">' +
      '<div class="statcell"><b>' + fmt(st.points) + '</b><span>نقطة</span></div>' +
      '<div class="statcell"><b>' + fmt(st.quizzes) + '</b><span>اختبارات</span></div>' +
      '<div class="statcell"><b>' + avgText(st.avgScore) + '</b><span>متوسط الدرجات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.wins) + '</b><span>فوز تحديات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.losses) + '</b><span>خسارة تحديات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.draws) + '</b><span>تعادل</span></div>' +
      '<div class="statcell"><b>' + fmt(st.challengeTotal || 0) + '</b><span>كل التحديات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.winRate || 0) + '٪</b><span>نسبة الفوز</span></div>' +
      '<div class="statcell"><b>' + fmt((st.level && st.level.level) || 1) + '</b><span>المستوى</span></div></div>' +
      ((prof.titles && prof.titles.length)
        ? '<div class="panel"><h3 class="admin-h">الألقاب</h3><div class="chips">' +
          prof.titles.map(t => '<span class="chip">' + esc(t) + '</span>').join('') + '</div></div>' : '') +
      '</section>' +
      '<section data-profile-tab="challenges" hidden>' +
      (ownerProf ? ownerFounderHTML(prof, {wins:st.wins, points:st.points}, false) : '') +
      '<div class="panel stat-grid qx-stat-strip">' +
      '<div class="statcell"><b>' + fmt(st.challengeTotal || 0) + '</b><span>كل التحديات</span></div>' +
      '<div class="statcell"><b>' + fmt(st.wins) + '</b><span>فوز</span></div>' +
      '<div class="statcell"><b>' + fmt(st.losses) + '</b><span>خسارة</span></div>' +
      '<div class="statcell"><b>' + fmt(st.draws) + '</b><span>تعادل</span></div>' +
      '<div class="statcell"><b>' + fmt(st.winRate || 0) + '٪</b><span>نسبة الفوز</span></div></div>' +
      challengeSectionHTML(prof.recentChallenges, 'all', 'لسه مفيش تحديات منتهية عند الطالب ده.', prof) +
      '</section>' +
        '<section data-profile-tab="replies" hidden>' + xRepliesHTML(prof) + '</section>' +
      '<section data-profile-tab="achievements" hidden>' + achievementsHTML(prof.achievements) + '</section>' +
      '<section data-profile-tab="rating" hidden>' + ratingHTML(prof.rating) + '</section>' +
      '<div class="panel"><div id="ppErr"></div><div class="row pub-actions">' +
      (prof.isAbqarino ? '<button class="btn cyan small" id="ppChat">كلمني</button>'
      : prof.isFriend
        ? '<button class="btn ghost small" id="ppFriend">صديقك ✓ — إزالة</button>'
        : '<button class="btn cyan small" id="ppFriend">إضافة صديق</button>') +
      '<button class="btn small" id="ppChallenge">اتحداني ⚔️</button>' +
      (prof.canChat
        ? '<button class="btn cyan small" id="ppChat">رسالة</button>'
        : '<button class="btn ghost small" disabled>الرسائل مقفولة</button>') +
      '</div>' +
      (prof.canChat ? ''
        : '<p class="muted" style="margin-top:8px">' + (prof.blockedByMe
            ? 'انت حاظر الطالب ده — فك الحظر عشان تقدر تبعتله.'
            : 'الرسائل بين الأصدقاء بس، أو لو الطالب مفعّل «استقبال الرسائل» من ملفه. ضيفه صديق عشان تكلمه.') + '</p>') +
      (prof.isAbqarino ? '' :
      '<div class="row" style="margin-top:10px">' +
      '<button class="btn ghost small" id="ppBlock">' + (prof.blockedByMe ? 'فك الحظر' : 'حظر') + '</button>' +
      '<button class="btn ghost small" id="ppReport">إبلاغ عن الطالب</button></div>') +
      '<p class="muted" style="margin-top:10px">اللي بيظهر هنا الاسم والصورة والإحصائيات بس — اليوزرنيم والـ ID مش بيظهروا لحد.</p>' +
      '</div></div>';
    wireProfileTabs(main); wireOwnerFounder();
    wireChallengeFilters(main, prof.recentChallenges || [], 'لسه مفيش تحديات منتهية عند الطالب ده.', prof);
    { const sec = main.querySelector('[data-profile-tab="posts"]');
      const redrawPosts = () => { if (!sec) return; sec.innerHTML = postsHTML(prof.posts || [], false); wirePosts(sec, prof, redrawPosts); };
      if (sec) wirePosts(sec, prof, redrawPosts); }
    $('#ppBack').onclick = () => { if (window.__qbankBack) window.__qbankBack(); else go(pubProfileFrom === 'pubprofile' ? 'home' : pubProfileFrom); };
    const err = (e) => { const el = $('#ppErr') || $('#ppTopErr'); if (el) el.innerHTML = errBox(e); };
    const followBtn = $('#ppFollow');
    if (followBtn) followBtn.onclick = async () => {
      followBtn.disabled = true;
      try {
        await ensureSocialSession();
        const d = await post('/api/social/follow',
          { pubId: prof.pubId, following: !prof.isFollowing });
        prof.isFollowing = d.isFollowing; prof.followers = d.followers; if (d.following) prof.following = d.following;
        draw();
      } catch (e) { followBtn.disabled = false; err(e); }
    };
    const abqBadgeBtn = $('#ppAbqBadge');
    if (abqBadgeBtn) abqBadgeBtn.onclick = () => openOwnerBadgeChooser(
      (prof.verification && (prof.verification.badgeType || prof.verification.type)) || 'none', 'abqarino');
    const giftBtn = $('#ppGift');
    if (giftBtn && prof.isAbqarino) giftBtn.onclick = () => go('teacher');
    else if (giftBtn) giftBtn.onclick = async () => {
      const raw = prompt('تهدي كام نقطة؟ من ١ ل١٠٠، وهتتخصم من رصيدك.', '10');
      if (raw === null) return;
      const amount = Number(raw);
      if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
        err('الإهداء لازم يكون رقم صحيح من ١ ل١٠٠ نقطة.'); return;
      }
      if (!confirm('تأكيد إهداء ' + fmt(amount) + ' نقطة لـ' + prof.name + '؟ هتتخصم من رصيدك.')) return;
      giftBtn.disabled = true;
      try {
        await ensureSocialSession();
        const d = await post('/api/social/gift', { pubId: prof.pubId, amount });
        prof.stats.points = d.recipientPoints;
        alert('تم إهداء ' + fmt(amount) + ' نقطة 🎁 رصيدك بقى ' + fmt(d.points) + '.');
        draw();
      } catch (e) { giftBtn.disabled = false; err(e); }
    };
    const challengeTop = $('#ppChallengeTop');
    if (challengeTop) challengeTop.onclick = () =>
      openFriendChallenge({ pubId: prof.pubId, name: prof.name });
    if ($('#ppFriend')) $('#ppFriend').onclick = async (ev) => {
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
    if (chatBtn) chatBtn.onclick = () => prof.isAbqarino ? go('teacher') : go('chat', prof.pubId);
    if ($('#ppBlock')) $('#ppBlock').onclick = async (ev) => {
      if (!prof.blockedByMe && !confirm('تحظر ' + prof.name + '؟ مش هيقدر يبعتلك رسائل.')) return;
      ev.target.disabled = true;
      try {
        const d = await post('/api/chat/' + encodeURIComponent(prof.pubId) + '/block',
          { blocked: !prof.blockedByMe });
        prof.blockedByMe = d.blockedByMe; prof.canChat = d.canChat;
        draw();
      } catch (e) { err(e); ev.target.disabled = false; }
    };
    if ($('#ppReport')) $('#ppReport').onclick = async (ev) => {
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

function xMsgTime(at) {
  const d = new Date(+at || 0); if (isNaN(d)) return '';
  const now = new Date(); const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.round((start - day) / 86400000);
  if (diff === 1) return 'أمس';
  if (diff !== 0) return d.toLocaleDateString('ar-EG', { day:'numeric', month:'short' });
  return d.toLocaleTimeString('ar-EG', { hour:'numeric', minute:'2-digit' });
}
function xClock(at) {
  const d = new Date(+at || 0); if (isNaN(d)) return '';
  return d.toLocaleTimeString('ar-EG', { hour:'numeric', minute:'2-digit' });
}
const xPinHTML = '<span class="xm-pin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5C7 3.12 8.12 2 9.5 2h5C15.88 2 17 3.12 17 4.5V11l3 3v2H13v6.5l-1 1.5-1-1.5V16H4v-2l3-3z"/></svg>مثبتة</span>';
async function viewChat(peerPub) {
  stopChallengePoll(); stopChatPoll();
  const seq = ++chatSeq;
  loading('بنجهّز محادثاتك…');
  try { await ensureSocialSession(); }
  catch (e) {
    main.innerHTML = head('المحادثات') + errBox(e) +
      '<a class="btn cyan" style="text-decoration:none;text-align:center" href="https://t.me/QuestionBank_1bot/Quiz" target="_blank" rel="noopener">افتح المنصة من البوت</a></div>';
    return;
  }
  if (seq !== chatSeq || current !== 'chat') return;
  if (peerPub) return chatThread(String(peerPub), seq);
  let data;
  try { data = await api('/api/chat'); }
  catch (e) { main.innerHTML = head('المحادثات') + errBox(e) + '</div>'; return; }
  if (seq !== chatSeq || current !== 'chat') return;
  data.conversations = data.conversations || [];
  data.friends = data.friends || [];
  data.suggested = data.suggested || [];
  updateChatBadge(data.unreadTotal);
  let query = '';
  const norm = (v) => String(v || '').toLowerCase().trim();
  const matches = (...values) => !query || values.some(v => norm(v).includes(query));
  const personRow = (person, sub, opts) => {
    opts = opts || {};
    return '<div class="conversation-row xm-row ic-chat-row' + (opts.unread ? ' xm-unread' : '') + '" role="button" tabindex="0" data-chat-open="' + esc(person.pubId) + '" aria-label="فتح المحادثة">' +
      '<span class="conversation-avatar">' + avatarHTML(person.photo, person.name, 'avatar-md') + '</span>' +
      '<span class="conversation-main">' +
      (opts.pinned ? xPinHTML : '') +
      '<span class="conversation-title"><b>' + nameWithBadge(person) + '</b></span>' +
      '<span class="muted conversation-sub">' + esc(sub || '') + '</span></span>' +
      (opts.time ? '<span class="xm-time">' + esc(xMsgTime(opts.time)) + '</span>' : '') +
      (opts.unread ? '<span class="xm-dot" aria-label="' + fmt(opts.unread) + ' غير مقروءة"></span>' : '') +
      (opts.addFriend ? '<button class="btn ghost small conversation-action" type="button" data-chat-add="' +
        esc(person.pubId) + '">إضافة</button>' : '') +
      '</div>';
  };
  const renderLists = () => {
    const box = $('#conversationLists');
    if (!box) return;
    const ann = data.announcements || {};
    const latest = ann.latest || null;
    const showAnnouncements = matches('إعلانات QuizGiant', latest && latest.title, latest && latest.body);
    const conversations = data.conversations.filter(c =>
      matches(c.peer.name, c.lastMessage && c.lastMessage.text));
    const friends = data.friends.filter(f => matches(f.name, f.title));
    const suggested = data.suggested.filter(f => matches(f.name, f.title, f.branch, f.track));
    const tp = teacherProfile();
    const showTeacher = matches(tp.name, 'عبقرينو', 'مساعد ذكي');
    box.innerHTML =
      '<section class="conversation-section qb-conv-pinned xm-pinned"><div class="conversation-panel">' +
      (showTeacher
        ? '<div class="conversation-row qb-conv-row xm-row xm-unread ic-chat-row" role="button" tabindex="0" data-go="teacher" aria-label="فتح محادثة عبقرينو">' +
          '<span class="conversation-avatar">' + '<span class="avatar avatar-md qb-conv-teacher"><img alt="" decoding="async" src="' + esc(tp.avatarUrl) + '"></span></span>' +
          '<span class="conversation-main">' +
          xPinHTML +
          '<span class="conversation-title"><b>' + nameWithBadge({ name: tp.name, verification: tp.verification }) + '</b></span>' +
          '<span class="muted conversation-sub">مساعدك الذكي — اسألني في أي مادة أو فضفض معايا</span></span><span class="xm-dot" aria-hidden="true"></span></div>'
        : '') +
      (showAnnouncements
        ? '<div class="conversation-row xm-row ic-chat-row' + (ann.unread ? ' xm-unread' : '') + '" role="button" tabindex="0" data-go="notifications" aria-label="فتح إعلانات QuizGiant">' + announcementsAvatarHTML('avatar-md conversation-official') +
          '<span class="conversation-main">' +
           xPinHTML +
           '<span class="conversation-title"><b>' + nameWithBadge({name:'إعلانات QuizGiant', isAnnouncements:true, verification: ann.verification === undefined ? {type:'x',badgeType:'x',label:'حساب QuizGiant الرسمي',official:true,announcements:true} : ann.verification}) + '</b></span>' +
          '<span class="muted conversation-sub">' + esc(latest
            ? latest.title + (latest.body ? ' — ' + latest.body : '')
            : 'لسه مفيش إعلانات رسمية — أي بث أو محتوى جديد هيظهر هنا.') + '</span></span>' +
          (latest ? '<span class="xm-time">' + esc(xMsgTime(latest.at)) + '</span>' : '') +
          (ann.unread ? '<span class="xm-dot" aria-label="غير مقروء"></span>' : '') + '</div>'
        : '') +
      '</div></section>' +
      '<section class="conversation-section xm-main-list">' +
      (conversations.length
        ? '<div class="conversation-panel">' + conversations.map(c =>
            personRow(c.peer, (c.lastMessage.mine ? 'انت: ' : '') + c.lastMessage.text,
              { time: c.updatedAt, unread: c.unread })).join('') + '</div>'
        : '<div class="conversation-empty center"><p class="muted">' + (query
            ? 'مفيش محادثة مطابقة لبحثك.'
            : 'لسه مفيش محادثات مع أصدقائك — ابدأ من أصدقائك تحت، أو فعّل استقبال الرسائل.') +
          '</p><button class="btn cyan" data-go="friends">روح لأصدقائي</button></div>') +
      '</section>' +
      (friends.length
        ? '<section class="conversation-section xm-extra"><h3>أصدقائي — ابدأ محادثة</h3>' +
          '<div class="conversation-panel">' + friends.map(f =>
            personRow(f, presenceText(f) + ' — دوس عشان تكلمه')).join('') +
          '</div></section>' : '') +
      '<section class="conversation-section xm-extra"><h3>مقترح</h3>' +
      (suggested.length
        ? '<div class="conversation-panel">' + suggested.map(f =>
            personRow(f, f.isAbqarino ? 'مساعد QuizGiant الذكي — كلمني أو اتحداني'
              : [presenceText(f), f.branch, f.track].filter(Boolean).join(' • '),
              { addFriend: !f.isAbqarino })).join('') +
          '</div><p class="muted conversation-privacy">المقترحين دول مفعّلين «استقبال الرسائل» بنفسهم. اللي بيظهر الاسم والصورة بس.</p>'
        : '<div class="conversation-empty center"><p class="muted">' + (query
            ? 'مفيش طالب مقترح مطابق لبحثك.'
            : 'مفيش طلاب مقترحين دلوقتي — بنقترح بس اللي مفعّلين استقبال الرسائل بنفسهم.') +
          '</p></div>') +
      '</section>';
    box.querySelectorAll('[data-chat-open]').forEach(b => {
      const open = () => b.dataset.chatOpen === 'abqarino' ? go('teacher') : go('chat', b.dataset.chatOpen);
      b.onclick = e => { if (e.target.closest('[data-chat-add]')) return; open(); };
      b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
    box.querySelectorAll('[data-chat-add]').forEach(b => b.onclick = async e => {
      e.stopPropagation();
      b.disabled = true;
      try {
        await post('/api/friends/add', { pubId: b.dataset.chatAdd });
        const person = data.suggested.find(x => x.pubId === b.dataset.chatAdd);
        data.suggested = data.suggested.filter(x => x.pubId !== b.dataset.chatAdd);
        if (person) data.friends.unshift(Object.assign({}, person, { isFriend: true }));
        renderLists();
      } catch (e) {
        b.disabled = false;
        const err = $('#chatErr'); if (err) err.innerHTML = errBox(e);
      }
    });
  };
  const draw = () => {
    const ic = (path) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
    const storiesHTML = '<section class="xm-stories">' +
      '<div class="ig-notes xm-notes" aria-label="الاستوريهات">' +
      '<button type="button" class="ig-note" id="convStoryAdd"><span class="ig-ring ig-ring-add">' +
        avatarHTML(data.me && data.me.photo, (data.me && data.me.name) || me.name, 'avatar-md') +
        '<i class="ig-story-plus">+</i></span><b>استوريك</b><small>ضيف استوري</small></button>' +
      (data.storyGroups || []).filter(g => !g.mine).slice(0, 20).map((g, gi) =>
        '<button type="button" class="ig-note" data-story-group="' + gi + '"><span class="ig-ring' + (g.unseen ? '' : ' seen') + '">' +
        avatarHTML(g.author.photo, g.author.name, 'avatar-md') + '</span><b>' + esc(g.author.name) + '</b><small>' +
        esc(presenceText(g.author)) + '</small></button>').join('') +
      '<button type="button" class="ig-note" data-pub-profile="abqarino"><span class="ig-ring"><img alt="" src="' + esc(teacherProfile().avatarUrl) + '"></span><b>' + esc(teacherProfile().name) + '</b><small>اسألني</small></button>' +
      (data.friends || []).slice(0, 12).map(f =>
        '<button type="button" class="ig-note" data-pub-profile="' + esc(f.pubId) + '"><span class="ig-ring' + (f.online ? '' : ' seen') + '">' +
        avatarHTML(f.photo, f.name, 'avatar-md') + '</span><b>' + esc(f.name) + '</b><small>' + esc(presenceText(f)) + '</small></button>').join('') +
      '</div>' +
      '</section>';
    main.innerHTML = '<div class="qb-convs xm-list">' +
      '<div class="xm-head">' +
      '<button type="button" class="xm-me" data-go="profile" aria-label="ملفي">' +
        avatarHTML(data.me && data.me.photo, (data.me && data.me.name) || me.name, 'avatar-md') + '</button>' +
      '<h1>المحادثات</h1>' +
      '<button type="button" class="xm-gear" data-go="settings" aria-label="الإعدادات">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.59 13.19l-2.24-1.12a7.3 7.3 0 0 0 0-1.14l2.24-1.12a.5.5 0 0 0 .24-.65l-1.5-3.08a.5.5 0 0 0-.6-.25l-2.4.83a7.6 7.6 0 0 0-1.13-.66l-.37-2.5a.5.5 0 0 0-.5-.42h-3.42a.5.5 0 0 0-.5.42l-.37 2.5a7.6 7.6 0 0 0-1.13.66l-2.4-.83a.5.5 0 0 0-.6.25l-1.5 3.08a.5.5 0 0 0 .24.65l2.24 1.12a7.3 7.3 0 0 0 0 1.14l-2.24 1.12a.5.5 0 0 0-.24.65l1.5 3.08c.1.21.35.32.6.25l2.4-.83c.35.26.73.48 1.13.66l.37 2.5c.04.24.25.42.5.42h3.42c.25 0 .46-.18.5-.42l.37-2.5c.4-.18.78-.4 1.13-.66l2.4.83c.25.07.5-.04.6-.25l1.5-3.08a.5.5 0 0 0-.24-.65zM12 15.5A3.5 3.5 0 1 1 15.5 12 3.5 3.5 0 0 1 12 15.5z"/></svg></button></div>' +
      '<div id="chatErr"></div>' + storiesHTML +
      '<label class="xm-search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.09 3.098c3.83 0 6.92 3.098 6.92 6.92 0 1.575-.525 3.023-1.4 4.185l4.732 4.731-1.414 1.414-4.732-4.732c-1.161.875-2.61 1.4-4.185 1.4-3.83 0-6.92-3.09-6.92-6.92s3.09-6.92 6.92-6.92zm0 2c-2.72 0-4.92 2.2-4.92 4.92s2.2 4.92 4.92 4.92 4.92-2.2 4.92-4.92-2.2-4.92-4.92-4.92z"/></svg>' +
      '<input id="chatSearch" type="search" placeholder="ابحث في الرسائل" value="' + esc(query) + '"></label>'  + '<div id="conversationLists"></div>' +
      '<div class="switch-row qb-convs-accept"><span><b>استقبال الرسائل</b><br>' +
      '<span class="muted">' + (data.acceptMessages
        ? 'مفعّلة — أي طالب يقدر يبعتلك رسالة، واسمك ممكن يظهر في المقترحين.'
        : 'مقفولة — أصدقائك بس يقدروا يبعتولك، ومش هتظهر في المقترحين.') + '</span></span>' +
      '<input type="checkbox" id="chatAccept"' + (data.acceptMessages ? ' checked' : '') + '></div>' +
      '<button type="button" class="qb-convs-fab" id="convNewFab" aria-label="محادثة جديدة">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8Z"/><path d="M12 8v6M9 11h6"/></svg><span class="fab-label">دردشة</span>' +
      '</button></div>';
    const search = $('#chatSearch');
    search.addEventListener('input', () => {
      query = norm(search.value);
      renderLists();
    });
    const menuBtn = $('#convMenu');
    if (menuBtn) menuBtn.onclick = () => {
      const d = document.getElementById('qbDrawerBtn'); if (d) d.click(); };
    const searchBtn = $('#convSearchBtn');
    if (searchBtn) searchBtn.onclick = () => {
      const w = $('#convSearchWrap'); w.hidden = !w.hidden;
      if (!w.hidden) search.focus(); };
    const openNew = () => {
      const people = [...data.friends, ...data.suggested];
      openBottomSheet('محادثة جديدة',
        people.length
          ? people.map(f => '<div class="qb-sheet-row new-chat-row">' +
              pubWrap(f.pubId, avatarHTML(f.photo, f.name, 'avatar-md') +
                '<span class="qb-sheet-copy"><b>' + nameWithBadge(f) + '</b><small>' +
                (f.online ? 'متصل الآن' : 'ابدأ محادثة') + '</small></span>', 'pub-row') +
              '<button type="button" class="btn cyan small" data-new-chat="' + esc(f.pubId) + '">محادثة</button></div>').join('')
          : '<p class="muted">مفيش أصدقاء أو مقترحين دلوقتي — فعّل استقبال الرسائل أو ضيف صديق من أصدقائي.</p>',
        el => el.querySelectorAll('[data-new-chat]').forEach(b => b.onclick = () => {
          closeBottomSheet(); go('chat', b.dataset.newChat); }));
    };
    main.querySelectorAll('[data-note-open]').forEach(b => b.onclick = () => go('chat', b.dataset.noteOpen));
    const storyAdd = $('#convStoryAdd');
    if (storyAdd) storyAdd.onclick = () => {
      const mine = (data.storyGroups || []).find(g => g.mine);
      if (mine && mine.stories && mine.stories.length)
        openBottomSheet('استوريك',
          sheetRow('id="convStoryView"', icon('search'), 'شوف استوريهاتك', mine.stories.length + ' استوري نشطة') +
          sheetRow('id="convStoryNew"', icon('pencil'), 'ضيف استوري جديدة', 'صورة أو كلام · ٢٤ ساعة'),
          el => {
            el.querySelector('#convStoryView').onclick = () => { closeBottomSheet(); openStoryGroup(mine, () => go('chat')); };
            el.querySelector('#convStoryNew').onclick = () => { closeBottomSheet(); openStoryComposer(() => go('chat')); };
          });
      else openStoryComposer(() => go('chat'));
    };
    main.querySelectorAll('[data-story-group]').forEach(b => b.onclick = () => {
      const groups = (data.storyGroups || []).filter(g => !g.mine);
      openStoryGroup(groups[Number(b.dataset.storyGroup || 0)], () => go('chat'));
    });
    const dashed = $('#convNewDashed'); if (dashed) dashed.onclick = openNew;
    const fab = $('#convNewFab'); if (fab) fab.onclick = openNew;
    const acc = $('#chatAccept');
    acc.onchange = async () => {
      try {
        const d = await post('/api/chat/prefs', { acceptMessages: acc.checked });
        data.acceptMessages = d.acceptMessages; draw();
      } catch (e) { acc.checked = !acc.checked; $('#chatErr').innerHTML = errBox(e); }
    };
    renderLists();
  };
  draw();
}

const CHAT_REACT_EMOJI = { like:'👍', love:'❤️', fire:'🔥', clap:'👏' };
const CHAT_REACTS = ['❤️','👍','😂','🤣','😮','😢','😭','😡','😍','🥰','😘','😗','😚','🤩','😎','🥳','🤔','😊','😁','😄','😃','😀','🙂','😉','😌','😋','😜','😝','🤪','😏','🙄','😴','🤤','😷','🤒','🥵','🥶','😱','😳','🥺','😤','🤗','🫡','👏','🙏','💪','🔥','⭐','💯','🎉','🎊','👌','✌️','🤞','🫶'];
async function chatThread(peerPub, seq) {
  let data;
  try { data = await api('/api/chat/' + encodeURIComponent(peerPub)); }
  catch (e) {
    main.innerHTML = head('المحادثة') + errBox(e) +
      '<button class="btn ghost" data-go="chat">رجوع للمحادثات</button></div>';
    return;
  }
  if (seq !== chatSeq || current !== 'chat') return;
  let lastKey = '';
  const draw = (force) => {
    const key = JSON.stringify([data.messages.length,
      data.messages.length && data.messages[data.messages.length - 1].id,
      data.canChat, data.blockedByMe, data.isFriend, JSON.stringify(data.messages.map(m=>[m.id,m.myReaction,m.reactions]))]);
    if (!force && key === lastKey) return;
    lastKey = key;
    const peer = data.peer;
    const oldInput = $('#chatInput');
    const draft = (oldInput && oldInput.value) || '';
    /* Keyboard stability: a redraw (new message arriving, send, read
       receipt) must never steal focus, or the phone keyboard drops and
       pops back up on its own. Remember focus + caret and restore them
       on the fresh input below. */
    const wasFocused = !!oldInput && document.activeElement === oldInput;
    const caretStart = wasFocused ? oldInput.selectionStart : null;
    const caretEnd = wasFocused ? oldInput.selectionEnd : null;
    /* X DM look exactly as Seif's screenshots (2026-12-16, kept in
       workspace/user/media_library/image/IMG-ba7c37ae.png +
       IMG-ecab56bd.png): pure black, centred round avatar, name pill
       under it, back circle, three-dots pill, blue bubble, pill composer with mic and a
       + circle opening الصور/الكاميرا/GIF/الملفات/اجتماع. */
    const attachHTML = m => {
      if (!m.attachment) return '';
      const at = m.attachment;
      if (String(at.type || '').startsWith('image/'))
        return '<img class="xchat-img" src="' + esc(at.data) + '" alt="' + esc(at.name || 'صورة') + '">';
      if (String(at.type || '').startsWith('audio/'))
        return '<span class="hs-voice"><audio controls preload="metadata" src="' + esc(at.data) + '"></audio>' +
          (at.duration ? '<small>' + Math.floor(at.duration/60) + ':' + String(at.duration%60).padStart(2,'0') + '</small>' : '') + '</span>';
      if (String(at.type || '').startsWith('video/')) {
        const dur = Math.max(0, Math.round(+at.duration || 0));
        const durTxt = dur ? Math.floor(dur/60) + ':' + String(dur%60).padStart(2,'0') : '';
        return '<span class="ib-video" data-ib-video>' +
          (at.poster ? '<img class="ib-video-poster" src="' + esc(at.poster) + '" alt="معاينة الفيديو">'
            : '<span class="ib-video-poster ib-video-empty" aria-hidden="true"></span>') +
          '<video class="hs-video" controls playsinline preload="metadata"' +
            (at.poster ? ' poster="' + esc(at.poster) + '"' : '') +
            ' src="' + esc(at.data) + '"></video>' +
          '<button type="button" class="ib-video-play" data-ib-video-play aria-label="شغّل الفيديو">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>' +
          (durTxt ? '<small class="ib-video-dur">' + durTxt + '</small>' : '') +
          '<span class="ib-video-fallback" hidden>الفيديو ده مش بيشتغل هنا — ' +
            '<a href="' + esc(at.data) + '" download="' + esc(at.name || 'فيديو.mp4') + '">نزّله وشغّله</a></span>' +
        '</span>';
      }
      return '<a class="xchat-file" href="' + esc(at.data) + '" download="' +
        esc(at.name || 'ملف') + '">' + esc(at.name || 'ملف') + '</a>';
    };
    const chatBg = store.get('chatWallpaper', '');
    main.innerHTML =
      '<div class="xchat xm-chat' + (chatBg ? ' has-wallpaper' : '') + '"' +
      (chatBg ? ' style="--chat-bg:url(' + chatBg + ')"' : '') + '>' +
      '<div class="xchat-head">' +
        '<button type="button" class="xchat-back" id="chatBack" aria-label="رجوع"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2z"/></svg></button>' +
        '<div class="xchat-id">' +
          '<button type="button" class="xchat-avatar" id="chatAvatarBtn" aria-label="ملف ' + esc(peer.name) + '">' +
            avatarHTML(peer.photo, peer.name, 'avatar-md') + '</button>' +
          '<span class="xm-peer-text">' + pubWrap(peer.pubId, '<span class="xchat-name-pill">' + nameWithBadge(peer) + '</span>', 'xchat-name-link') +
          '<small class="xchat-presence">' + esc(presenceText(peer)) + '</small></span>' +
        '</div>' +
        '<button type="button" class="xchat-dots" id="chatDots" aria-label="خيارات المحادثة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/></svg></button>' +
      '</div>' +
      '<div class="chat-thread xchat-thread" id="chatThread">' +
      data.messages.map((m, mi) => {
        const _rm = {}; for (const [t,n] of Object.entries(m.reactions || {})) { const e = hoEmoji(t); if (e && n > 0) _rm[e] = (_rm[e] || 0) + n; }
        const reacts = Object.entries(_rm);
        const badge = reacts.length
          ? '<button type="button" class="ig-react-badge" data-keep-emoji data-react-badge="' + esc(m.id) +
            '" aria-label="التفاعلات">' + reacts.map(([t,n]) =>
              '<span>' + esc(t) + (n > 1 ? '<i>' + n + '</i>' : '') + '</span>').join('') + '</button>'
          : '';
        const prev = data.messages[mi - 1], next = data.messages[mi + 1];
        const dayKey = new Date(+m.at || 0).toDateString();
        const showDay = !prev || new Date(+prev.at || 0).toDateString() !== dayKey;
        const showMeta = !next || !!next.mine !== !!m.mine ||
          new Date(+next.at || 0).toDateString() !== dayKey;
        const dayLabel = xMsgTime(m.at) === 'أمس' ? 'أمس' :
          (new Date(+m.at || 0).toDateString() === new Date().toDateString() ? 'اليوم' : xMsgTime(m.at));
        return (showDay ? '<div class="xm-day">' + esc(dayLabel) + ' · ' + esc(xClock(m.at)) + '</div>' : '') +
        '<div class="ig-msg-row ' + (m.mine ? 'mine' : 'theirs') + '">' +
        '<div class="chat-msg ' + (m.mine ? 'mine' : 'theirs') + '" data-msg-id="' + esc(m.id) + '">' +
        (m.replyTo ? '<button type="button" class="ho-quote ho-quote-chat" data-msg-jump="' +
          esc(m.replyTo.id) + '">' +
          (m.replyTo.author ? avatarHTML(m.replyTo.author.photo, m.replyTo.author.name, 'avatar-sm') : '') +
          '<span><b>' + esc((m.replyTo.author && m.replyTo.author.name) || 'طالب') + '</b><small>' +
          esc(m.replyTo.text || 'مرفق') + '</small></span></button>' : '') +
        attachHTML(m) +
        (m.text ? '<p>' + esc(m.text) + '</p>' : '') +
        badge + '</div>' +
        '<button type="button" class="ig-react-btn ho-msg-reply" data-msg-reply="' + esc(m.id) +
        '" aria-label="رد على الرسالة">↩</button></div>' +
        (showMeta ? '<div class="xm-meta ' + (m.mine ? 'out' : 'in') + '">' + esc(xClock(m.at)) +
          (m.mine ? (m.read ? ' · تمت المشاهدة' : ' · تم الإرسال') : '') + '</div>' : '');
      }).join('') +
      '</div><div id="chatErr"></div>' +
      (data.canChat
        ? '<div class="xchat-compose-wrap xm-compose-wrap">' +
          '<div class="xchat-plus-menu xm-plus-menu" id="chatPlusMenu" hidden>' +
            '<div class="xm-emoji-grid" data-keep-emoji>' + CHAT_REACTS.map(e =>
              '<button type="button" data-emoji="' + e + '" aria-label="إيموجي">' + e + '</button>').join('') + '</div>' +
            '<button type="button" id="chatMic"><span>إملاء صوتي</span><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/></svg></i></button>' +
            '<button type="button" data-attach="camera"><span>الكاميرا</span><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></i></button>' +
            '<button type="button" data-attach="file"><span>الملفات</span><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/></svg></i></button>' +
            '<button type="button" data-attach="meeting"><span>اجتماع / تحدي</span><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></i></button>' +
          '</div>' +
          '<button type="button" class="xm-comp-ic" data-attach="photo" aria-label="صورة"><svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 13l-3-3.72L5 15V5h14v10l-4.5-6L10 15zM8.5 11A1.5 1.5 0 1 1 10 9.5 1.5 1.5 0 0 1 8.5 11z"/></svg></button>' +
          '<button type="button" class="xm-comp-ic" data-attach="gif" aria-label="GIF"><svg viewBox="0 0 24 24"><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-9.5 11H7v-2h2.5v-1H7.2a2.8 2.8 0 1 1 .6-5.5c1.2 0 2.3.7 2.7 1.8l-1.7.7a1.1 1.1 0 1 0 .2 2.2V9h3v6h-2.5zm7.5 0h-2V9h2zm-4 0h-2V9h2z"/></svg></button>' +
          '<button type="button" class="xm-comp-ic" id="chatEmojiBtn" aria-label="إيموجي"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3.5-9A1.5 1.5 0 1 1 10 9.5 1.5 1.5 0 0 1 8.5 11zm7 0A1.5 1.5 0 1 1 17 9.5 1.5 1.5 0 0 1 15.5 11zM12 18c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z"/></svg></button>' +
          '<div class="chat-compose xchat-compose xm-compose">' +
          '<textarea class="in" id="chatInput" rows="1" maxlength="1000" placeholder="ابدأ رسالة جديدة">' + esc(draft) + '</textarea></div>' +
          '<button type="button" class="xm-comp-ic hs-voice-btn" id="chatVoiceBtn" aria-label="سجّل فويس" title="سجّل فويس"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/></svg></button>' +
          '<button type="button" class="xm-comp-ic" data-attach="video" aria-label="ابعت فيديو" title="ابعت فيديو"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="6" width="13" height="12" rx="2"/><path d="m15 10 7-3v10l-7-3"/></svg></button>' +
          '<button type="button" class="xm-send" id="chatSendBtn" aria-label="إرسال"><svg viewBox="0 0 24 24"><path d="M3 20v-6l8-2-8-2V4l19 8-19 8z"/></svg></button>' +
          '<input type="file" id="chatFile" class="visually-hidden">' +
          '</div>'
        : '<div class="panel center"><p class="muted">' + (data.blockedByMe
            ? 'انت حاظر الطالب ده — فك الحظر عشان تبعتله.'
            : 'الرسائل مقفولة — لازم تبقوا أصدقاء، أو الطالب يفعّل «استقبال الرسائل» من ملفه.') +
          '</p>' + (!data.isFriend && !data.blockedByMe
            ? '<button class="btn cyan" id="chatAddFriend">إضافة صديق</button>' : '') + '</div>') +
      '</div>';
    const thread = $('#chatThread');
    if (thread) thread.scrollTop = thread.scrollHeight;
    $('#chatBack').onclick = () => { if (window.__qbankBack) window.__qbankBack(); else go('chat'); };
    const err = (e) => { const el = $('#chatErr'); if (el) el.innerHTML = errBox(e); };
    const info = (msg) => { const el = $('#chatErr');
      if (el) el.innerHTML = msg ? '<div class="ib-chat-info">' + esc(msg) + '</div>' : ''; };
    main.querySelectorAll('[data-ib-video]').forEach(wrap => {
      const vid = wrap.querySelector('video'), play = wrap.querySelector('[data-ib-video-play]');
      const poster = wrap.querySelector('.ib-video-poster'), dur = wrap.querySelector('.ib-video-dur');
      const fallback = wrap.querySelector('.ib-video-fallback');
      const showFallback = () => { wrap.classList.add('broken');
        if (play) play.hidden = true; if (fallback) fallback.hidden = false; };
      if (vid) vid.addEventListener('error', showFallback);
      if (play && vid) play.onclick = async ev => {
        ev.preventDefault(); ev.stopPropagation();
        wrap.classList.add('playing');
        if (poster) poster.hidden = true;
        play.hidden = true; if (dur) dur.hidden = true;
        try { await vid.play(); }
        catch {
          wrap.classList.remove('playing');
          if (poster) poster.hidden = false;
          play.hidden = false; if (dur) dur.hidden = false;
        }
      };
    });
    const goProfile = () => go('pubprofile', peer.pubId);
    $('#chatAvatarBtn').onclick = goProfile;
    const doBlock = async (btn) => {
      if (!data.blockedByMe && !confirm('تحظر ' + peer.name + '؟ مش هيقدر يبعتلك رسائل.')) return;
      if (btn) btn.disabled = true;
      try {
        const d = await post('/api/chat/' + encodeURIComponent(peerPub) + '/block',
          { blocked: !data.blockedByMe });
        data.blockedByMe = d.blockedByMe; data.canChat = d.canChat;
        draw(true);
      } catch (e) { err(e); if (btn) btn.disabled = false; }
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
    $('#chatDots').onclick = () => {
      openBottomSheet(peer.name,
        sheetRow('id="chatSheetChallenge"', icon3d('duel'), 'تحدي', 'اتحداه في بنك الأسئلة') +
        sheetRow('id="chatSheetProfile"', icon3d('profilebadge'), 'الملف الشخصي', '') +
        sheetRow('id="chatSheetWallpaper"', icon('search'), 'خلفية الشات', 'حط صورة خلفية للمحادثة') +
        (store.get('chatWallpaper', '') ? sheetRow('id="chatSheetWallpaperClear"', icon('trash'), 'شيل خلفية الشات', '') : '') +
        sheetRow('id="chatSheetBlock"', icon('ban'),
          data.blockedByMe ? 'فك الحظر' : 'حظر', '', !data.blockedByMe) +
        sheetRow('id="chatSheetReport"', icon('alert'), 'إبلاغ', '', true),
        el => {
          el.querySelector('#chatSheetChallenge').onclick = () => {
            closeBottomSheet();
            openFriendChallenge({ pubId: peer.pubId, name: peer.name }); };
          el.querySelector('#chatSheetProfile').onclick = () => {
            closeBottomSheet(); goProfile(); };
          el.querySelector('#chatSheetWallpaper').onclick = () => {
            closeBottomSheet();
            const inp = document.createElement('input');
            inp.type = 'file'; inp.accept = 'image/*'; inp.className = 'visually-hidden';
            document.body.appendChild(inp);
            inp.onchange = async () => {
              const f = inp.files && inp.files[0]; inp.remove();
              if (!f) return;
              try {
                const bg = await shrinkImageDataUrl(f, 1080, 700000);
                store.set('chatWallpaper', bg);
                draw(true);
              } catch (e) { err(e); }
            };
            inp.click();
          };
          const wpClear = el.querySelector('#chatSheetWallpaperClear');
          if (wpClear) wpClear.onclick = () => {
            closeBottomSheet(); store.set('chatWallpaper', ''); draw(true); };
          el.querySelector('#chatSheetBlock').onclick = ev => {
            closeBottomSheet(); doBlock(ev.currentTarget); };
          el.querySelector('#chatSheetReport').onclick = () => {
            closeBottomSheet(); report(''); };
        });
    };
    main.querySelectorAll('[data-report-msg]').forEach(b => b.onclick = () =>
      report(b.dataset.reportMsg));
    const doReact = async (messageId, type) => {
      try {
        const d = await post('/api/chat/' + encodeURIComponent(peerPub) + '/react',
          { messageId, type });
        const ix = data.messages.findIndex(m => m.id === d.message.id);
        if (ix >= 0) data.messages[ix] = d.message;
        draw(true);
      } catch (e) { err(e); }
    };
    const closeReactBar = () => { const b = $('#igReactBar'); if (b) b.remove(); };
    const openReactBar = (messageId, anchor) => {
      closeReactBar();
      const msg = data.messages.find(m => m.id === messageId);
      const bar = document.createElement('div');
      bar.id = 'igReactBar'; bar.className = 'ig-react-bar'; bar.setAttribute('data-keep-emoji','');
      bar.innerHTML = CHAT_REACTS.map(e =>
        '<button type="button" data-react-pick="' + e + '" class="' +
        (msg && msg.myReaction === e ? 'on' : '') + '">' + e + '</button>').join('') +
'';
      document.body.appendChild(bar);
      const r = anchor.getBoundingClientRect();
      bar.style.top = Math.max(8, Math.min(r.top - 64, innerHeight - bar.offsetHeight - 8)) + 'px';
      bar.style.left = Math.max(8, Math.min(innerWidth - bar.offsetWidth - 8,
        r.left + r.width / 2 - bar.offsetWidth / 2)) + 'px';
      bar.querySelectorAll('[data-react-pick]').forEach(b => b.onclick = () => {
        closeReactBar(); doReact(messageId, b.dataset.reactPick); });
      const iaMore = bar.querySelector('[data-react-more]'); if (iaMore) iaMore.onclick = () => {
        bar.classList.add('full');
        bar.innerHTML = CHAT_REACTS.map(e =>
          '<button type="button" data-react-pick="' + e + '" class="' +
          (msg && msg.myReaction === e ? 'on' : '') + '">' + e + '</button>').join('');
        bar.style.left = Math.max(8, Math.min(innerWidth - bar.offsetWidth - 8,
          r.left + r.width / 2 - bar.offsetWidth / 2)) + 'px';
        bar.querySelectorAll('[data-react-pick]').forEach(b => b.onclick = () => {
          closeReactBar(); doReact(messageId, b.dataset.reactPick); });
      };
      setTimeout(() => document.addEventListener('pointerdown', function off(ev) {
        if (!bar.contains(ev.target)) { closeReactBar();
          document.removeEventListener('pointerdown', off); }
      }), 0);
    };
    main.querySelectorAll('[data-react-open]').forEach(b => b.onclick = () =>
      openReactBar(b.dataset.reactOpen, b.closest('.ig-msg-row').querySelector('.chat-msg')));
    main.querySelectorAll('[data-react-badge]').forEach(b => b.onclick = (ev) => {
      ev.stopPropagation();
      openReactBar(b.dataset.reactBadge, b.closest('.chat-msg')); });
    main.querySelectorAll('.xchat-thread .chat-msg').forEach(el => {
      let pressTimer = 0, lastTap = 0;
      el.addEventListener('pointerdown', () => {
        pressTimer = setTimeout(() => openReactBar(el.dataset.msgId, el), 450); });
      ['pointerup','pointerleave','pointercancel'].forEach(ev =>
        el.addEventListener(ev, () => clearTimeout(pressTimer)));
      el.addEventListener('click', () => {
        const now = Date.now();
        if (now - lastTap < 320) {
          const msg = data.messages.find(m => m.id === el.dataset.msgId);
          doReact(el.dataset.msgId, msg && msg.myReaction === '❤️' ? '' : '❤️');
          el.classList.remove('ig-heart-pop'); void el.offsetWidth;
          el.classList.add('ig-heart-pop');
        }
        lastTap = now;
      });
    });
    const addF = $('#chatAddFriend');
    if (addF) addF.onclick = async () => {
      addF.disabled = true;
      try {
        await post('/api/friends/add', { pubId: peerPub });
        data.isFriend = true; data.canChat = !data.blockedByMe;
        draw(true);
      } catch (e) { err(e); addF.disabled = false; }
    };
    const input = $('#chatInput');
    if (input) { const sendBtn = $('#chatSendBtn');
      const micBtn = $('#chatMic');
      const plusBtnEl = $('#chatSendBtn');
      const syncCompose = () => {
        const has = !!input.value.trim();
        if (plusBtnEl) plusBtnEl.classList.toggle('is-send', has);
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 110) + 'px';
      };
      input.addEventListener('input', syncCompose); syncCompose();
      if (wasFocused) {
        input.focus({ preventScroll: true });
        try { input.setSelectionRange(caretStart, caretEnd); } catch {}
      }
      /* Tapping send must not blur the field first (that drops the
         keyboard, then refocus pops it back). Keep focus on the input
         through the tap; the click still fires and sends. */
      if (sendBtn) sendBtn.addEventListener('pointerdown', e => {
        if (input.value.trim()) e.preventDefault();
      });
      const send = async (attachment) => {
        const text = input.value.trim();
        if (!text && !attachment) return;
        sendBtn.disabled = true;
        try {
          const d = await post('/api/chat/' + encodeURIComponent(peerPub) + '/send',
            { text, attachment: attachment || undefined,
              replyToId: (window.__hoChatReply && window.__hoChatReply()) || undefined });
          data.messages.push(d.message);
          data.canChat = d.canChat;
          input.value = '';
          /* draw() restores focus+caret itself when the field had focus,
             so the keyboard stays up after sending until Seif closes it. */
          draw(true);
        } catch (e) { err(e); sendBtn.disabled = false; }
      };
      let hoReplyTo = null;
      main.querySelectorAll('[data-msg-reply]').forEach(b => b.onclick = () => {
        hoReplyTo = b.dataset.msgReply;
        let chip = $('#hoChatReplyChip');
        if (!chip) { chip = document.createElement('div'); chip.id = 'hoChatReplyChip';
          chip.className = 'ho-reply-chip';
          const wrap = input.closest('.xchat-compose-wrap') || input.parentElement;
          wrap.insertBefore(chip, wrap.firstChild); }
        const orig = data.messages.find(m => m.id === hoReplyTo);
        chip.hidden = false;
        chip.innerHTML = '<span>بترد على: ' + esc((orig && orig.text) || 'رسالة') + '</span>' +
          '<button type="button" id="hoChatReplyCancel">إلغاء</button>';
        chip.querySelector('#hoChatReplyCancel').onclick = () => {
          hoReplyTo = null; chip.hidden = true; chip.innerHTML = ''; };
        input.focus();
      });
      main.querySelectorAll('[data-msg-jump]').forEach(b => b.onclick = ev => {
        ev.stopPropagation();
        const target = main.querySelector('[data-msg-id="' + CSS.escape(b.dataset.msgJump) + '"]');
        if (target) { target.scrollIntoView({ behavior:'smooth', block:'center' });
          target.classList.remove('ho-flash'); void target.offsetWidth;
          target.classList.add('ho-flash'); }
      });
      window.__hoChatReply = () => hoReplyTo;
      sendBtn.onclick = () => send(null);
      const voiceBtn = $('#chatVoiceBtn');
      if (voiceBtn) {
        let recorder = null, chunks = [], startedAt = 0, recTimer = 0, asking = false;
        const askVoicePermission = () => new Promise(resolve => {
          if (store.get('voicePermissionOk', false)) return resolve(true);
          openBottomSheet('تفعيل الفويس',
            '<p class="ib-voice-ask">هل تسمح بتفعيل الفويس؟</p>' +
            '<p class="muted center">هنطلب إذن الميكروفون عشان تسجّل فويس وتبعته لصاحبك في الشات.</p>' +
            '<div class="ib-voice-actions">' +
              '<button type="button" class="btn cyan" id="ibVoiceAllow">أيوه، فعّل الفويس</button>' +
              '<button type="button" class="btn ghost" id="ibVoiceDeny">لأ، مش دلوقتي</button>' +
            '</div>',
            el => {
              el.querySelector('#ibVoiceAllow').onclick = () => { closeBottomSheet(); resolve(true); };
              el.querySelector('#ibVoiceDeny').onclick = () => { closeBottomSheet(); resolve(false); };
            });
        });
        const startRecording = async () => {
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
            err(new Error('تسجيل الفويس مش مدعوم هنا — جرّب من المتصفح أو التطبيق.')); return; }
          let stream;
          try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
          catch {
            store.set('voicePermissionOk', false);
            err(new Error('إذن الميكروفون مرفوض — اسمح بالميكروفون من إعدادات المتصفح وجرّب تاني.'));
            return;
          }
          store.set('voicePermissionOk', true);
          const mime = ['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus','audio/ogg']
            .find(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } }) || '';
          chunks = []; startedAt = Date.now();
          try { recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); }
          catch { stream.getTracks().forEach(t => t.stop());
            err(new Error('تسجيل الفويس مش مدعوم هنا — جرّب من المتصفح أو التطبيق.')); return; }
          recorder.ondataavailable = ev => { if (ev.data && ev.data.size) chunks.push(ev.data); };
          recorder.onerror = () => { try { recorder.stop(); } catch {} };
          recorder.onstop = () => {
            clearInterval(recTimer);
            stream.getTracks().forEach(t => t.stop());
            voiceBtn.classList.remove('recording');
            voiceBtn.setAttribute('aria-label', 'سجّل فويس'); voiceBtn.title = 'سجّل فويس';
            const type = (recorder.mimeType || mime || 'audio/webm').split(';')[0];
            const ext = type === 'audio/mp4' ? 'm4a' : type === 'audio/ogg' ? 'ogg' : 'webm';
            const blob = new Blob(chunks, { type });
            recorder = null;
            if (!blob.size) { info(''); return; }
            if (blob.size > 3000000) { err(new Error('الفويس طويل — سجّل فويس أقصر.')); return; }
            info('بيتبعت الفويس…');
            const fr = new FileReader();
            fr.onload = async () => { await send({ name: 'فويس.' + ext, type,
              data: fr.result, duration: Math.max(1, Math.round((Date.now()-startedAt)/1000)) }); info(''); };
            fr.onerror = () => err(new Error('معرفناش نقرا الفويس — جرّب تاني.'));
            fr.readAsDataURL(blob);
          };
          recorder.start(250);
          voiceBtn.classList.add('recording');
          voiceBtn.setAttribute('aria-label', 'وقّف التسجيل وابعت الفويس');
          voiceBtn.title = 'وقّف التسجيل وابعت الفويس';
          info('بيسجّل الفويس… دوس الميكروفون تاني عشان تبعته.');
          recTimer = setInterval(() => {
            if (Date.now() - startedAt >= 120000 && recorder && recorder.state === 'recording')
              recorder.stop();
          }, 1000);
        };
        voiceBtn.onclick = async () => {
          if (recorder && recorder.state === 'recording') { recorder.stop(); return; }
          if (asking) return;
          asking = true;
          try {
            let granted = store.get('voicePermissionOk', false);
            if (!granted && navigator.permissions && navigator.permissions.query) {
              try { granted = (await navigator.permissions.query({ name: 'microphone' })).state === 'granted'; }
              catch {}
            }
            if (!granted) {
              const ok = await askVoicePermission();
              if (!ok) { info('تمام، الفويس ما اتفعّلش. دوس الميكروفون وقت ما تحب تفعّله.'); return; }
            }
            info('');
            await startRecording();
          } finally { asking = false; }
        };
      }
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(null); }
      });
      let activeRec = null;
      if (micBtn) micBtn.onclick = () => {
        if (activeRec) { try { activeRec.stop(); } catch {} return; }
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { err(new Error('الإملاء الصوتي مش مدعوم في المتصفح ده — اكتب رسالتك.')); return; }
        const rec = new SR();
        rec.lang = 'ar-EG'; rec.interimResults = true; rec.continuous = true;
        const before = input.value;
        const compose = input.closest('.xm-compose');
        const oldPh = input.placeholder;
        const stopFx = () => {
          activeRec = null;
          micBtn.classList.remove('listening');
          if (compose) compose.classList.remove('recording');
          input.placeholder = oldPh;
        };
        activeRec = rec;
        micBtn.classList.add('listening');
        if (compose) compose.classList.add('recording');
        input.placeholder = 'بيسمعك… اتكلم';
        rec.onresult = ev => {
          let txt = '';
          for (const r of ev.results) txt += r[0].transcript;
          input.value = (before ? before + ' ' : '') + txt;
          syncCompose();
        };
        rec.onend = stopFx;
        rec.onerror = stopFx;
        try { rec.start(); } catch { stopFx(); }
      };
      const plusMenu = $('#chatPlusMenu'), fileInput = $('#chatFile');
      const emojiBtn = $('#chatEmojiBtn');
      if (emojiBtn && plusMenu) emojiBtn.onclick = () => { plusMenu.hidden = !plusMenu.hidden; };
      if (plusMenu) plusMenu.querySelectorAll('[data-emoji]').forEach(b => b.onclick = () => {
        input.value += b.dataset.emoji; syncCompose(); input.focus(); });
      if (plusMenu && fileInput) {
        const probeVideo = file => new Promise((resolve, reject) => {
          const url = URL.createObjectURL(file);
          const vid = document.createElement('video');
          let done = false;
          const finish = (fn, val) => { if (done) return; done = true;
            clearTimeout(timer); URL.revokeObjectURL(url); fn(val); };
          const timer = setTimeout(() => finish(reject,
            new Error('الفيديو ده مش بيشتغل هنا — ابعت فيديو MP4 أو WebM تاني.')), 10000);
          vid.preload = 'metadata'; vid.muted = true; vid.playsInline = true;
          vid.onerror = () => finish(reject,
            new Error('صيغة الفيديو دي مش مدعومة هنا — ابعت فيديو MP4 أو WebM.'));
          vid.onloadedmetadata = () => {
            const duration = vid.duration, width = vid.videoWidth, height = vid.videoHeight;
            if (!isFinite(duration) || duration <= 0 || !width || !height)
              return finish(reject, new Error('الفيديو ده مش بيشتغل هنا — ابعت فيديو MP4 أو WebM تاني.'));
            const capture = () => {
              let poster = '';
              try {
                const scale = Math.min(1, 480 / width);
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(width * scale));
                canvas.height = Math.max(1, Math.round(height * scale));
                canvas.getContext('2d').drawImage(vid, 0, 0, canvas.width, canvas.height);
                poster = canvas.toDataURL('image/jpeg', 0.72);
                if (poster.length > 340000) poster = canvas.toDataURL('image/jpeg', 0.5);
                if (poster.length > 340000) poster = '';
              } catch {}
              finish(resolve, { duration: Math.max(1, Math.round(duration)), width, height, poster });
            };
            vid.onseeked = capture;
            try { vid.currentTime = Math.min(0.1, duration / 2); }
            catch { capture(); }
            setTimeout(() => { if (!done) capture(); }, 2500);
          };
          vid.src = url;
        });
        const readFile = async file => {
          if (!file) throw new Error('مفيش ملف');
          const ext = (file.name.split('.').pop() || '').toLowerCase();
          const inferred = file.type || ({ mp4:'video/mp4', webm:'video/webm', ogv:'video/ogg',
            mov:'video/quicktime', m4v:'video/mp4' }[ext] || '');
          const isVideo = inferred.startsWith('video/');
          if (isVideo && !['video/mp4','video/webm','video/ogg'].includes(inferred))
            throw new Error('صيغة الفيديو دي مش مدعومة هنا — ابعت فيديو MP4 أو WebM.');
          const lim = isVideo ? 10000000
            : inferred.startsWith('audio/') ? 3000000 : 650000;
          if (file.size > lim)
            throw new Error(isVideo
              ? 'الفيديو كبير — ابعت فيديو أصغر من ١٠ ميجا.'
              : 'الملف كبير — ابعت صورة أو ملف أصغر.');
          const meta = isVideo ? await probeVideo(file) : {};
          const data = await new Promise((resolve, reject) => {
            const fr = new FileReader();
            fr.onload = () => resolve(fr.result);
            fr.onerror = () => reject(new Error('معرفناش نقرا الملف'));
            fr.readAsDataURL(file);
          });
          return { name: file.name, type: inferred, data, ...meta };
        };
        fileInput.addEventListener('change', async () => {
          const file = fileInput.files && fileInput.files[0];
          fileInput.value = '';
          if (!file) return;
          const isVid = (file.type || '').startsWith('video/') ||
            /\.(mp4|webm|ogv|mov|m4v)$/i.test(file.name);
          if (isVid) info('بيتجهّز الفيديو وبيتبعت…');
          try { await send(await readFile(file)); info(''); }
          catch (e) { err(e); }
        });
        main.querySelectorAll('[data-attach]').forEach(b => b.onclick = () => {
          plusMenu.hidden = true;
          const kind = b.dataset.attach;
          if (kind === 'meeting') {
            openFriendChallenge({ pubId: peer.pubId, name: peer.name });
            return;
          }
          fileInput.accept = kind === 'photo' ? 'image/*'
            : kind === 'camera' ? 'image/*'
            : kind === 'video' ? 'video/mp4,video/webm,video/ogg,.mp4,.webm,.ogv'
            : kind === 'gif' ? 'image/gif' : '*/*';
          if (kind === 'camera') fileInput.setAttribute('capture', 'environment');
          else fileInput.removeAttribute('capture');
          fileInput.click();
        });
      }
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
    '<button class="btn cyan small" data-go="certificates" type="button">شهاداتي 🏅</button>' +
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
     bottom-right, double gold frame + corner dots, QuizGiant header,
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
  ctx.fillText('QuizGiant', W / 2, 122);
  ctx.direction = 'rtl';
  ctx.font = '600 34px ' + AR; ctx.fillStyle = '#35c4e8';
  ctx.fillText('تالتة ثانوي 2027 - عام وأزهر', W / 2, 184);
  const heading = certCleanText(cert.heading, 60) ||
    (variant ? 'شهادة تكريم اليوم' : 'شهادة تقدير وتفوق');
  fit(heading, '700', AM, 92, W * 0.72);
  const headG = ctx.createLinearGradient(W * 0.25, 0, W * 0.75, 0);
  headG.addColorStop(0, '#e8a51f'); headG.addColorStop(0.5, '#ffe9a8');
  headG.addColorStop(1, '#e8a51f');
  ctx.fillStyle = headG;
  ctx.shadowColor = 'rgba(240,178,62,.45)'; ctx.shadowBlur = 18;
  ctx.fillText(heading, W / 2, 272);
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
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
      : 'تحديات QuizGiant المباشرة');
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
  /* premium coordinated ornaments: gold laurel branches flanking the
     name, a QuizGiant wax-seal medallion
     bottom-centre — same navy/gold/cyan identity throughout */
  const laurel = (cx, cy, dir) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(dir, 1);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 118, Math.PI * 0.62, Math.PI * 1.38); ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.66 + i * 0.115);
      const x = Math.cos(a) * 118, y = Math.sin(a) * 118;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2.6);
      const lg = ctx.createLinearGradient(0, 0, 0, -34);
      lg.addColorStop(0, '#c98a1d'); lg.addColorStop(1, GOLD_L);
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(13, -16, 0, -38);
      ctx.quadraticCurveTo(-13, -16, 0, 0); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  };
  laurel(196, 560, 1); laurel(W - 196, 560, -1);
  /* seal medallion */
  ctx.save(); ctx.translate(W / 2, 968);
  const sealG = ctx.createRadialGradient(-16, -18, 8, 0, 0, 62);
  sealG.addColorStop(0, '#ffe9a8'); sealG.addColorStop(0.55, '#f0b23e');
  sealG.addColorStop(1, '#b97c14');
  ctx.fillStyle = sealG;
  ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(122,82,10,.85)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, 47, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.arc(0, 0, 53, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#2a1e04'; ctx.direction = 'ltr';
  ctx.font = '800 27px ' + AR;
  ctx.fillText('QuizGiant', 0, -8);
  ctx.direction = 'rtl';
  ctx.font = '700 21px ' + AR;
  ctx.fillText('تكريم', 0, 24);
  ctx.restore();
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
async function showCertificateModal(cert, opts) {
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
    a.href = url; a.download = 'quizgiant-certificate.jpg';
    document.body.appendChild(a); a.click(); a.remove();
  };
  overlay.querySelector('#certDownload').onclick = download;
  if (opts && opts.autoDownload) {
    download();
    const m = overlay.querySelector('#certMsg');
    if (m) m.textContent = 'نزّلنا شهادتك على جهازك تلقائياً 🏅 تقدر تنزلها تاني أو تشاركها من هنا.';
  }
  overlay.querySelector('#certShare').onclick = async () => {
    const msg = overlay.querySelector('#certMsg');
    const file = new File([blob], 'quizgiant-certificate.jpg', { type: 'image/jpeg' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file],
          title: 'شهادة تكريم QuizGiant',
          text: '🏅 ' + (cert.title || 'شهادة تكريم') + ' — ' + (cert.name || '') + ' في منصة QuizGiant' });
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
          (cert.name || '') + ' في منصة QuizGiant ⚔️');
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
  let cert = { name, title: 'طالب متفوق في QuizGiant', subject: 'تحديات QuizGiant المباشرة',
    statsText: 'من أبطال QuizGiant — تالتة ثانوي 2027، عام وأزهر',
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
      ? '🏆 ' + nameWithBadge(h.champion) + ' (' + fmt(h.champion.wins) + ' فوز) • 🎓 ' +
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

/* ================= first-entry onboarding (versioned) =================
   Five quick cards on a student's first authenticated entry. Seen
   state is persisted on the student account server-side
   (onboardingSeenVersion) with an account-scoped local fallback.
   Future major features: bump ONBOARDING_VERSION on server + here and
   add ONE card with introducedIn = the new version; returning students
   then see only that new card. Replay from profile/settings shows all.
   Never blocks developer preview, maintenance, a banned screen, an
   active quiz/challenge, or a challenge deep link: it defers until
   the student is safely out of the session/room. */
(function onboarding() {
  const ONBOARDING_VERSION = 1;
  const CARDS = [
    { introducedIn: 1, icon: 'quiz', title: 'اختبر نفسك',
      body: 'اختار المادة والدرس باسمه الحقيقي والمستوى وعدد الأسئلة والوقت. التصحيح والتفسير بيظهروا بعد ما تخلّص خالص، وغلطاتك بتتجمع في «بنك أخطائي».' },
    { introducedIn: 1, icon: 'books', title: 'الملخصات والكتب',
      body: 'ملخصات مركزة لكل درس ومكتبة كتب ومذكرات كبيرة بالبحث والتحميل على موبايلك. ابدأ بالملخص، وبعدين حل أسئلة الدرس على طول.' },
    { introducedIn: 1, icon: 'duel', title: 'التحديات والأصدقاء',
      body: 'اتحدى صاحبك أو طالب متصل دلوقتي، أو ادخل تحدي مفتوح للكل وتفرج على المباريات. ملف أي طالب بيظهر بالاسم والصورة بس، من غير يوزر أو ID.' },
    { introducedIn: 1, icon: 'chat', title: 'المحادثات والأصدقاء',
      body: 'من «المحادثات» هتلاقي إعلانات QuizGiant الرسمية وأصدقائك. استقبال الرسائل اختياري ومقفول افتراضياً، واللي بيظهر للطلاب الاسم والصورة بس.' },
    { introducedIn: 1, icon: 'profile', title: 'ملفي والإشعارات',
      body: 'من «ملفي» تابع نقاطك ومستواك ومتابعينك وإنجازاتك، ومن الجرس توصلك دعوات التحدي والنتايج والمحتوى الجديد. جاهز تبدأ أول اختبار؟' },
  ];
  let pendingCards = null;      /* cards waiting for a safe moment */
  let pendingTimer = null;
  let openEl = null;
  let developerPreviewSeen = false;

  const accountKey = () => 'onboardingSeen_' + String(me.id || me.anon || 'guest').slice(0, 64);
  const localSeen = () => Math.max(0, parseInt(store.get(accountKey(), 0), 10) || 0);
  const setLocalSeen = (v) => store.set(accountKey(), Math.max(localSeen(), v));
  const startParam = () => {
    try {
      return String((tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) ||
        new URLSearchParams(location.search).get('startapp') || '').trim();
    } catch { return ''; }
  };
  const challengeDeepLink = () => {
    const p = startParam();
    return /^[cs]_[A-Za-z0-9]{6,10}$/i.test(p) || /^[A-Za-z0-9]{4,10}$/.test(p);
  };
  function safeMoment() {
    if (openEl || activeTest || examGuard) return false;
    if (panelSessionActive()) { developerPreviewSeen = true; return false; }
    if (developerPreviewSeen) return false;
    if (current === 'admin' || current === 'maintenance' || current === 'duel' || current === 'applogin') return false;
    if (typeof maintenanceOn !== 'undefined' && maintenanceOn) return false;
    if (document.getElementById('channelBanner') || document.getElementById('inviteBanner') ||
        document.getElementById('chConflictBanner')) return false;
    return true;
  }
  function schedulePending() {
    if (!pendingCards || pendingTimer) return;
    pendingTimer = setInterval(() => {
      if (!pendingCards) { clearInterval(pendingTimer); pendingTimer = null; return; }
      if (panelSessionActive()) developerPreviewSeen = true;
      if (developerPreviewSeen) {
        pendingCards = null;
        clearInterval(pendingTimer); pendingTimer = null;
        return;
      }
      if (safeMoment()) {
        const cards = pendingCards;
        pendingCards = null;
        clearInterval(pendingTimer); pendingTimer = null;
        open(cards, false);
      }
    }, 1000);
  }
  async function markSeen(version) {
    setLocalSeen(version);
    try {
      const d = await post('/api/onboarding/seen', { version });
      if (d && d.onboarding) setLocalSeen(d.onboarding.seenVersion || version);
    } catch { /* local fallback already saved; next session re-syncs */ }
  }
  function open(cards, replay) {
    if (openEl || !cards || !cards.length) return;
    if (!replay && !safeMoment()) { pendingCards = cards; schedulePending(); return; }
    let index = 0;
    const el = document.createElement('div');
    el.className = 'onboarding-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'شرح المنصة');
    document.body.appendChild(el);
    openEl = el;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (goQuiz) => {
      if (!openEl) return;
      openEl = null;
      el.remove();
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey, true);
      markSeen(ONBOARDING_VERSION);
      if (goQuiz && !activeTest) go('quiz');
    };
    const draw = () => {
      const card = cards[index];
      const last = index === cards.length - 1;
      el.innerHTML =
        '<div class="onboarding-sheet">' +
          '<div class="onboarding-top"><span class="onboarding-brand">QuizGiant</span>' +
          '<button type="button" class="onboarding-skip">تخطي</button></div>' +
          '<div class="onboarding-progress" aria-hidden="true"><i style="width:' +
            Math.round((index + 1) / cards.length * 100) + '%"></i></div>' +
          '<div class="onboarding-icon">' + icon(card.icon) + '</div>' +
          '<h2 class="onboarding-title">' + esc(card.title) + '</h2>' +
          '<p class="onboarding-body">' + esc(card.body) + '</p>' +
          '<div class="onboarding-dots" aria-label="بطاقة ' + fmt(index + 1) + ' من ' + fmt(cards.length) + '">' +
            cards.map((_, i) => '<i class="' + (i === index ? 'on' : '') + '"></i>').join('') +
          '</div>' +
          '<div class="onboarding-actions">' +
            (index > 0 ? '<button type="button" class="btn ghost onboarding-back">رجوع</button>' : '') +
            (last
              ? '<button type="button" class="btn gold onboarding-start">ابدأ أول اختبار</button>' +
                '<button type="button" class="btn ghost onboarding-done">خلاص، فهمت</button>'
              : '<button type="button" class="btn gold onboarding-next">التالي</button>') +
          '</div>' +
          '<p class="onboarding-count">' + fmt(index + 1) + ' / ' + fmt(cards.length) + '</p>' +
        '</div>';
      el.querySelector('.onboarding-skip').onclick = () => close(false);
      const back = el.querySelector('.onboarding-back');
      if (back) back.onclick = () => { index--; draw(); };
      const next = el.querySelector('.onboarding-next');
      if (next) next.onclick = () => { index++; draw(); };
      const done = el.querySelector('.onboarding-done');
      if (done) done.onclick = () => close(false);
      const start = el.querySelector('.onboarding-start');
      if (start) start.onclick = () => close(true);
      try { el.querySelector('.onboarding-next, .onboarding-start').focus({ preventScroll: true }); } catch {}
    };
    const onKey = (e) => {
      if (!openEl) return;
      if (e.key === 'Escape') { e.preventDefault(); close(false); }
      else if (e.key === 'ArrowLeft' && index < cards.length - 1) { index++; draw(); }
      else if (e.key === 'ArrowRight' && index > 0) { index--; draw(); }
      else if (e.key === 'Tab') {
        const btns = [...el.querySelectorAll('button:not([disabled])')];
        if (!btns.length) return;
        const first = btns[0], lastBtn = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastBtn.focus(); }
        else if (!e.shiftKey && document.activeElement === lastBtn) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey, true);
    draw();
  }
  window.__openOnboarding = (replay) => open(CARDS.slice(), !!replay);

  const previousOnSessionData = window.__onSessionData;
  window.__onSessionData = function (d) {
    if (previousOnSessionData) previousOnSessionData(d);
    if (!d || d.banned || !d.session) return; /* authenticated students only */
    if (panelSessionActive()) { developerPreviewSeen = true; return; }
    const server = d.onboarding || {};
    const serverSeen = Math.max(0, parseInt(server.seenVersion, 10) || 0);
    const seen = Math.max(serverSeen, localSeen());
    if (seen > serverSeen) markSeen(Math.min(seen, ONBOARDING_VERSION)); /* re-sync local fallback */
    if (seen >= ONBOARDING_VERSION) return;
    const cards = CARDS.filter(c => c.introducedIn > seen);
    if (!cards.length) return;
    /* A challenge deep link / active session / developer panel defers
       the tour instead of interrupting it. */
    if (challengeDeepLink() || !safeMoment()) {
      pendingCards = cards;
      schedulePending();
      return;
    }
    /* Let the first screen paint first; re-check safety before opening. */
    setTimeout(() => {
      if (seen >= ONBOARDING_VERSION || openEl) return;
      if (safeMoment()) open(cards, false);
      else { pendingCards = cards; schedulePending(); }
    }, 650);
  };
})();

/* ---------- developer-panel public config (buttons/style/gates) ---------- */
(function panelConfig() {
  let cfg = null, fsubChecked = false, applying = false;
  const MAIN_KEYS = { quiz: 'main|quiz', duel: 'main|duel', models: 'main|models',
    past: 'main|past', lamm: 'main|lamm', summaries: 'main|summaries',
    books: 'main|books', pomodoro: 'main|pomodoro', chat: 'main|chat',
    friends: 'main|friends', leaderboard: 'main|leader', mistakes: 'main|mistakes',
    profile: 'main|profile', calc: 'main|calc', schedule: 'main|schedule', guide: 'main|guide',
    quranmem: 'main|quranmem', religion: 'main|religion' };
  function apply() {
    if (!cfg || applying) return;
    applying = true;
    try {
      document.body.dataset.qstyle = cfg.quizStyle || 'card_classic';
      window.__protectionEnabled = !cfg.protection || cfg.protection.enabled !== false;
      const labels = (cfg.buttons && cfg.buttons.labels) || {};
      const hidden = (cfg.buttons && cfg.buttons.hidden) || {};
      main.querySelectorAll('.tile[data-go]').forEach(tile => {
        const key = MAIN_KEYS[tile.dataset.go];
        if (!key) return;
        let hide = !!hidden[key];
        if (tile.dataset.go === 'books' && cfg.library && cfg.library.enabled === false) hide = true;
        if (tile.dataset.go === 'summaries' && cfg.summaries && cfg.summaries.enabled === false) hide = true;
        if (tile.dataset.go === 'pomodoro' && cfg.pomodoro && cfg.pomodoro.enabled === false) hide = true;
        tile.style.display = hide ? 'none' : '';
        const b = tile.querySelector('b');
        if (b && labels[key]) b.textContent = labels[key];
      });
      if (cfg.aiTeacher) {
        setTeacherProfile(cfg.aiTeacher);
        const tp = teacherProfile();
        const tile = main.querySelector('.tile[data-go="teacher"]');
        if (tile) {
          const b = tile.querySelector('b');
          if (b && b.textContent !== tp.name) b.textContent = tp.name;
          const img = tile.querySelector('.tile-ic img');
          if (img && !img.src.endsWith(tp.avatarUrl)) {
            img.src = tp.avatarUrl;
            img.classList.add('teacher-tile-avatar');
          }
        }
      }
      main.querySelectorAll('[data-subject], [data-subj]').forEach(btn => {
        const code = btn.dataset.subject || btn.dataset.subj;
        const key = 'curr|' + code + '|';
        btn.style.display = hidden[key] ? 'none' : '';
        const b = btn.querySelector('b') || btn;
        if (labels[key] && b) b.textContent = labels[key];
      });
      const old = document.getElementById('panelCustomButtons');
      if (old) old.remove();
      const custom = (cfg.buttons && cfg.buttons.custom) || [];
      if (custom.length && current === 'home') {
        const box = document.createElement('section');
        box.id = 'panelCustomButtons'; box.className = 'panel custom-buttons';
        box.innerHTML = custom.map(b => b.type === 'url'
          ? '<a class="btn cyan" href="' + esc(b.payload) + '" target="_blank" rel="noopener">' + esc(b.label) + '</a>'
          : '<button type="button" class="btn cyan" data-custom-msg="' + esc(b.payload) + '">' + esc(b.label) + '</button>').join('');
        box.querySelectorAll('[data-custom-msg]').forEach(btn =>
          btn.onclick = () => alert(btn.dataset.customMsg));
        const firstGroup = main.querySelector('.group');
        if (firstGroup) main.insertBefore(box, firstGroup); else main.appendChild(box);
      }
    } finally { applying = false; }
  }
  async function load() {
    try {
      const d = await api('/api/panel-config');
      cfg = d.config || null;
      window.__panelConfig = cfg;
      apply();
      maybeFsub();
    } catch {}
  }
  async function maybeFsub() {
    if (!cfg || !cfg.fsub || !cfg.fsub.enabled || fsubChecked) return;
    if (panelSessionActive() || activeTest || current === 'admin' || current === 'duel') {
      setTimeout(maybeFsub, 3000); return;
    }
    fsubChecked = true;
    try {
      if (window.__sessionTick) await window.__sessionTick(true);
      const d = await post('/api/fsub/check', {});
      if (d.passed) return;
      showFsub(d);
    } catch (e) {
      if (e && e.data && e.data.fsub) showFsub(e.data);
    }
  }
  function showFsub(d) {
    if (document.getElementById('fsubOverlay')) return;
    const f = d.fsub || cfg.fsub;
    const missing = d.missing && d.missing.length ? d.missing : f.chats;
    const el = document.createElement('div');
    el.id = 'fsubOverlay'; el.className = 'onboarding-overlay';
    el.innerHTML = '<div class="onboarding-sheet"><h2 class="onboarding-title">🔒 الاشتراك الإجباري</h2>' +
      '<p class="onboarding-body">' + esc(f.message || '') + '</p>' +
      '<div class="fsub-links">' + missing.map(c =>
        '<a class="btn cyan" href="' + esc(c.link || '#') + '" target="_blank" rel="noopener">' +
        esc(c.buttonLabel || c.title) + '</a>').join('') + '</div>' +
      '<button type="button" class="btn gold" id="fsubVerify">' + esc(f.verifyLabel || '✅ اشتركت، تحقق دلوقتي') + '</button>' +
      '<p class="muted" id="fsubMsg"></p></div>';
    document.body.appendChild(el);
    el.querySelector('#fsubVerify').onclick = async (e) => {
      e.target.disabled = true;
      try {
        const r = await post('/api/fsub/check', {});
        if (r.passed) { el.remove(); return; }
        el.querySelector('#fsubMsg').textContent =
          'لسه ناقص اشتراكات — اشترك في اللي فوق ودوس تحقق تاني.';
      } catch (err) {
        el.querySelector('#fsubMsg').textContent = err.message || 'تعذر التحقق دلوقتي';
      }
      e.target.disabled = false;
    };
  }
  const observer = new MutationObserver(() => { if (cfg) requestAnimationFrame(apply); });
  observer.observe(main, { childList: true, subtree: false });
  load();
  setInterval(load, 60000);
})();


/* ---------- developer panel: bot-panel parity UI ----------
   Menu order/labels mirror the bot's get_admin_panel_markup.
   AI extraction/generation replaced by manual import (assistant
   cancelled); legacy sync pull/push intentionally absent. */
(function botPanel() {
  const SUBJECT_OPTS = [['arabic','لغة عربية'],['eng','لغة إنجليزية'],['french','لغة فرنسية'],
    ['german','لغة ألمانية'],['phys','فيزياء'],['chem','كيمياء'],['bio','أحياء'],
['math_gen','رياضيات'],['hist','تاريخ'],['geo','جغرافيا'],
    ['stat_lit','إحصاء'],['az_quran','قرآن كريم'],['az_tafseer','تفسير'],['az_hadith','حديث'],
    ['az_tawheed','توحيد'],['az_fiqh_hanafi','فقه حنفي'],['az_fiqh_shafii','فقه شافعي'],
    ['az_fiqh_maliki','فقه مالكي'],['az_mawareeth','مواريث'],['az_logic','منطق'],
    ['az_nahw','نحو'],['az_sarf','صرف'],['az_balagha','بلاغة'],['az_adab','أدب ونصوص'],
    ['az_glimpse','القصة Glimpse']];
  const subjOptions = (all) => (all ? '<option value="ALL">🎲 كل المواد</option>' : '') +
    SUBJECT_OPTS.map(([c, n]) => '<option value="' + c + '">' + n + ' (' + c + ')</option>').join('');
  const can = (d, perm) => d.actor && (d.actor.owner || (d.actor.permissions || []).includes(perm));
  const owner = (d) => !!(d.actor && d.actor.owner);
  const menuBtn = (target, label, cls) =>
    '<button type="button" class="bot-panel-btn ' + (cls || 'primary') +
    '" data-panel-go="' + target + '">' + label + '</button>';
  const note = (t) => '<div class="panel-note">' + t + '</div>';
  const botNote = (d) => d.panel.botConnected ? ''
    : note('⚠️ <b>يحتاج ربط البوت:</b> BOT_TOKEN مش متعين على سيرفر المنصة، فإجراءات الجروبات/القنوات والنشر عليها مش هتتنفذ لحد ما يتربط. إجراءات المنصة نفسها شغالة عادي.');

  window.__botPanelMenuHTML = function (d) {
    const st = d.panelStats || d.stats || {}, p = d.panel || {};
    let h = '<div class="panel"><h3 class="admin-h">⚙️ لوحة تحكم المطور — QuizGiant</h3>' +
      '<div class="kv"><span>📚 إجمالي الأسئلة (السلة: ' + fmt(st.trash) + ')</span><b>' + fmt(st.questions) + '</b></div>' +
      '<div class="kv"><span>👥 إجمالي الطلاب</span><b>' + fmt(st.students) + '</b></div>' +
      '<div class="kv"><span>💬 الجروبات المربوطة | 📢 القنوات المربوطة</span><b>' +
        fmt(st.groups) + ' | ' + fmt(st.channels) + '</b></div>' +
      '<div class="kv"><span>🛠️ وضع الصيانة</span><b>' + (st.maintenance ? 'مفعل 🔴' : 'متوقف 🟢') + '</b></div>' +
      '<div class="kv"><span>دخولك</span><b>' + esc(d.actor ? d.actor.name : '') +
        (owner(d) ? ' — كل الصلاحيات' : ' — صلاحيات محددة') + '</b></div>' +
      botNote(d) + '<div class="bot-panel-menu" style="margin-top:12px">';
    if (can(d, 'add') || can(d, 'del') || owner(d)) h += menuBtn('panel-quran-religion', '🕌 تحفيظ القرآن وأسئلة الدين (استيراد / قفل / إحصائيات)', 'success');
    if (can(d, 'exams')) h += menuBtn('panel-custom-exams', '📝 امتحاناتي الخاصة (إنشاء / جدولة / نتائج)', 'success');
    if (can(d, 'add')) h += menuBtn('panel-import', '📥 استيراد أسئلة يدوي (نص / JSON)', 'success');
    if (can(d, 'add')) h += menuBtn('panel-add', '➕ إضافة سؤال يدوي لبنك الأسئلة');
    if (can(d, 'del')) h += menuBtn('panel-delete', '🗑️ حذف سؤال أو مسح قسم كامل والسلة', 'danger');
    if (can(d, 'pub')) h += menuBtn('panel-publish', '📣 نظام النشر والتوزيع التلقائي والمجدول');
    if (can(d, 'broadcast')) h += menuBtn('panel-broadcast', '📢 الإذاعة والبث الشامل للطلاب والجروبات والقنوات');
    if (can(d, 'chats')) h += menuBtn('panel-chats', '📡 إدارة الجروبات والقنوات (طرد / رفع أدمن / تنزيل أدمن / إخراج البوت)');
    if (can(d, 'users')) h += menuBtn('panel-users', '👥 إدارة أعضاء البوت والحظر والباقات');
    if (can(d, 'admins')) h += menuBtn('panel-admins', '🛡️ إدارة أدمنز البوت وصلاحياتهم التفصيلية');
    if (can(d, 'buttons')) h += menuBtn('panel-buttons', '🎛️ إدارة أزرار البوت وإخفاؤها وتعديلها');
    if (owner(d)) {
      h += menuBtn('panel-qstyles', '🎨 شكل أسئلة الاختبار (12 شكل)', 'success');
      h += menuBtn('panel-fsub', '🔒 إدارة الاشتراك الإجباري بالكامل');
      h += '<div class="bot-panel-row">' +
        menuBtn('panel-library', '📚 لوحة تحكم المكتبة', 'danger') +
        menuBtn('panel-pomo', '⏱ لوحة تحكم البومودورو') + '</div>';
      h += menuBtn('panel-summaries', '📑 لوحة تحكم الملخصات (يدوي)', 'success');
      h += menuBtn('panel-ai-teacher', '🤖 شكل عبقرينو (الاسم والصورة)', 'success');
      h += menuBtn('panel-ai-limits', '🚦 حدود عبقرينو (عام + لكل طالب)', 'success');
      h += menuBtn('panel-maintenance', st.maintenance ? '🟢 إيقاف وضع الصيانة' : '🛠️ تفعيل وضع الصيانة', '');
      h += menuBtn('panel-protection', (p.protection && p.protection.enabled !== false)
        ? '🔒 حماية المحتوى (منع التحويل/الاسكرين): 🟢 مفعلة'
        : '🔓 حماية المحتوى (منع التحويل/الاسكرين): 🔴 متوقفة', '');
      h += menuBtn('panel-link', '🌐 ربط/تحديث رابط المنصة التفاعلية وحالة المزامنة', '');
      h += menuBtn('panel-cleanup', '🧹 تنظيف الأسئلة المكررة من قاعدة البيانات', '');
      h += menuBtn('panel-backup', '💾 تصدير نسخة احتياطية كاملة (qbank-backup.json)', '');
    }
    h += '<button type="button" class="bot-panel-btn" data-go="home">🏠 العودة للقائمة الرئيسية للطلاب</button>';
    return h + '</div></div>';
  };

  window.__botPanelHTML = function (d) {
    const p = d.panel || {};
    let h = '';
    if (can(d, 'add') || can(d, 'del') || owner(d)) {
      h += '<div class="panel panel-sub" id="panel-quran-religion"><h3 class="admin-h">🕌 تحفيظ القرآن وأسئلة الدين</h3>' +
        '<div id="bpQrBody"><p class="muted"><span class="spin"></span> بنحمّل…</p></div></div>';
    }
    if (can(d, 'exams')) {
      h += '<div class="panel panel-sub" id="panel-custom-exams"><h3 class="admin-h">📝 امتحاناتي الخاصة</h3>' +
        '<div id="bpCeBody"><p class="muted"><span class="spin"></span> بنحمّل…</p></div></div>';
    }
    if (can(d, 'add')) {
      h += '<div class="panel panel-sub" id="panel-import"><h3 class="admin-h">📥 استيراد أسئلة يدوي</h3>' +
        note('الاستيراد اليدوي هنا بيضيف الأسئلة لبنك المنصة على طول بعد التحقق ومنع المكرر.') +
        '<label class="f">الصق الأسئلة — سطر لكل سؤال بالصيغة دي، أو JSON Array</label>' +
        '<textarea class="in" id="bpImportText" rows="6" placeholder="phys | 1.1 | easy | نص السؤال | اختيار1 | اختيار2 | اختيار3 | اختيار4 | 2 | الشرح"></textarea>' +
        '<button class="btn cyan small" id="bpImport" type="button">استيراد الأسئلة</button>' +
        '<div id="bpImportMsg"></div></div>';
      h += '<div class="panel panel-sub" id="panel-add"><h3 class="admin-h">➕ إضافة سؤال يدوي لبنك الأسئلة</h3>' +
        '<div class="row"><div><label class="f">المادة</label><select class="in" id="bpAddSubject">' + subjOptions(false) + '</select></div>' +
        '<div><label class="f">مسار الدرس</label><input class="in" id="bpAddPath" placeholder="1.1"></div>' +
        '<div><label class="f">الصعوبة</label><select class="in" id="bpAddDiff">' +
        '<option value="easy">سهل</option><option value="med">متوسط</option><option value="hard">صعب</option></select></div></div>' +
        '<label class="f">نص السؤال</label><textarea class="in" id="bpAddQ" rows="3"></textarea>' +
        [1, 2, 3, 4].map(i => '<label class="f">اختيار ' + i + '</label><input class="in" id="bpAddO' + i + '">').join('') +
        '<label class="f">رقم الإجابة الصحيحة (1-4)</label><input class="in" id="bpAddCorrect" type="number" min="1" max="4" value="1">' +
        '<label class="f">الشرح</label><textarea class="in" id="bpAddExpl" rows="3"></textarea>' +
        '<button class="btn cyan small" id="bpAdd" type="button">إضافة السؤال</button><div id="bpAddMsg"></div></div>';
    }
    if (can(d, 'del')) {
      h += '<div class="panel panel-sub" id="panel-delete"><h3 class="admin-h">🗑️ حذف سؤال أو مسح قسم كامل والسلة</h3>' +
        note('الحذف بيروح سلة المحذوفات الأول مع نسخة احتياطية تلقائية قبل أي حذف، وتقدر تسترجع. الحذف النهائي من السلة بس.') +
        '<div class="row"><div><label class="f">المادة</label><select class="in" id="bpDelSubject">' + subjOptions(false) + '</select></div>' +
        '<div><label class="f">مسار الدرس (اختياري)</label><input class="in" id="bpDelPath" placeholder="1.1"></div>' +
        '<div><label class="f">بحث بالنص أو ID</label><input class="in" id="bpDelSearch"></div></div>' +
        '<div class="row"><button class="btn cyan small" id="bpDelBrowse" type="button">عرض الأسئلة</button>' +
        '<button class="btn ghost small" id="bpTrashBrowse" type="button">🗑️ سلة المحذوفات (' + fmt(p.bank.trashCount) + ')</button>' +
        '<button class="btn ghost small" id="bpDelSection" type="button">مسح القسم المحدد للسلة</button></div>' +
        '<div id="bpDelList" class="panel-list"></div><div id="bpDelMsg"></div>' +
        (owner(d) ? '<h4 class="admin-sub" style="margin-top:16px">🔥 مسح كل الأسئلة</h4>' +
          '<p class="muted">بيخفي كل أسئلة البنك عن الطلاب مع نسخة احتياطية وإمكانية استرجاع الكل من السلة. اكتب «مسح الكل» للتأكيد.</p>' +
          '<input class="in" id="bpWipeText" placeholder="مسح الكل">' +
          '<div class="row"><button class="btn ghost small" id="bpWipeAll" type="button">🔥 مسح كل أسئلة المنصة</button>' +
          (p.bank.hiddenAll ? '<button class="btn cyan small" id="bpRestoreAll" type="button">♻️ استرجاع كل الأسئلة</button>' : '') +
          '</div>' : '') + '</div>';
    }
    if (can(d, 'pub')) {
      const pub = p.publish, auto = pub.auto, reply = pub.explanationReply, vote = pub.vote;
      h += '<div class="panel panel-sub" id="panel-publish"><h3 class="admin-h">📣 نظام النشر والتوزيع التلقائي والمجدول</h3>' +
        botNote(d) +
        '<h4 class="admin-sub">🚀 نشر Poll فوري (سؤال واحد الآن)</h4>' +
        '<div class="row"><div><label class="f">المادة</label><select class="in" id="bpPubSubject">' + subjOptions(true) + '</select></div>' +
        '<div><label class="f">مسار الدرس (اختياري)</label><input class="in" id="bpPubPath"></div>' +
        '<div><label class="f">الصعوبة</label><select class="in" id="bpPubDiff">' +
        '<option value="mix">🔀 مكس صعوبة</option><option value="easy">🟢 سهل</option>' +
        '<option value="med">🟠 متوسط</option><option value="hard">🔴 صعب</option></select></div>' +
        '<div><label class="f">عدد الأسئلة</label><input class="in" id="bpPubCount" type="number" min="1" max="20" value="1"></div>' +
        '<div><label class="f">الوجهات</label><select class="in" id="bpPubMode">' +
        '<option value="all">🌍 الكل</option><option value="groups">💬 الجروبات فقط</option>' +
        '<option value="channels">📢 القنوات فقط</option></select></div></div>' +
        '<button class="btn cyan small" id="bpPubNow" type="button">🚀 نشر الآن</button>' +
        '<h4 class="admin-sub" style="margin-top:16px">🔁 نشر تلقائي متعدد للـ Polls بفاصل زمني مخصص</h4>' +
        '<div class="switch-row"><span>' + (auto.enabled ? '▶️ النشر التلقائي شغال' : '⏹️ النشر التلقائي متوقف') +
        '</span><input type="checkbox" id="bpAutoOn"' + (auto.enabled ? ' checked' : '') + '></div>' +
        '<div class="row"><div><label class="f">الفاصل (دقيقة)</label><input class="in" id="bpAutoInterval" type="number" min="5" value="' + esc(auto.intervalMin) + '"></div>' +
        '<div><label class="f">عدد الأسئلة كل مرة</label><input class="in" id="bpAutoCount" type="number" min="1" max="20" value="' + esc(auto.count) + '"></div>' +
        '<div><label class="f">المادة</label><select class="in" id="bpAutoSubject">' + subjOptions(true) + '</select></div>' +
        '<div><label class="f">الوجهات</label><select class="in" id="bpAutoTarget">' +
        [['all','🌍 الكل'],['groups','💬 الجروبات'],['channels','📢 القنوات']]
          .map(o => '<option value="' + o[0] + '"' + (auto.target === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') +
        '</select></div></div>' +
        '<h4 class="admin-sub" style="margin-top:16px">💬 ريبلاي التفسير بعد النشر</h4>' +
        '<div class="switch-row"><span>' + (reply.enabled ? 'مفعل' : 'متوقف') +
        '</span><input type="checkbox" id="bpReplyOn"' + (reply.enabled ? ' checked' : '') + '></div>' +
        '<label class="f">التأخير (ثانية)</label><input class="in" id="bpReplyDelay" type="number" min="5" value="' + esc(reply.delaySec) + '">' +
        '<h4 class="admin-sub" style="margin-top:16px">🗳️ تصويت الجروبات (مادة ← عدد ← تنزيل)</h4>' +
        '<div class="row"><div><label class="f">مدة المواد (دقيقة)</label><input class="in" id="bpVoteM1" type="number" min="1" value="' + esc(vote.subjectMinutes) + '"></div>' +
        '<div><label class="f">مدة الأسئلة (دقيقة)</label><input class="in" id="bpVoteM2" type="number" min="1" value="' + esc(vote.questionMinutes) + '"></div></div>' +
        '<div class="row"><button class="btn cyan small" id="bpPubSettings" type="button">حفظ إعدادات النشر</button>' +
        '<button class="btn ghost small" id="bpVoteStart" type="button">🗳️ بدء التصويت الآن</button>' +
        '<button class="btn ghost small" id="bpPubResetHist" type="button">🔄 تصفير سجل الأسئلة المنشورة</button></div>' +
        '<h4 class="admin-sub" style="margin-top:16px">🗓️ جدولة نشر بموعد محدد</h4>' +
        '<div class="row"><div><label class="f">الميعاد</label><input class="in" id="bpSchedAt" type="datetime-local"></div>' +
        '<div><label class="f">المادة</label><select class="in" id="bpSchedSubject">' + subjOptions(true) + '</select></div>' +
        '<div><label class="f">عدد الأسئلة</label><input class="in" id="bpSchedCount" type="number" min="1" max="20" value="1"></div></div>' +
        '<button class="btn cyan small" id="bpSchedAdd" type="button">🗓️ إضافة جدولة</button>' +
        '<div class="panel-list">' + (pub.scheduled.length ? pub.scheduled.slice().reverse().map(sp =>
          '<div class="panel-item"><b>جدولة #' + esc(sp.id) + '</b> — ' + esc(sp.subject) +
          ' × ' + fmt(sp.count) + ' — ' + fmtDate(sp.runAt) + ' — الحالة: ' + esc(sp.status) +
          (sp.status === 'pending' ? '<div class="row"><button class="btn ghost small" data-sched-cancel="' +
            esc(sp.id) + '" type="button">❌ إلغاء الجدولة</button></div>' : '') + '</div>').join('')
          : '<p class="muted">مفيش جدولة نشر لسه.</p>') + '</div>' +
        '<div id="bpPubMsg"></div></div>';
    }
    if (can(d, 'broadcast')) {
      h += '<div class="panel panel-sub" id="panel-broadcast"><h3 class="admin-h">📢 الإذاعة والبث الشامل للطلاب والجروبات والقنوات</h3>' +
        botNote(d) +
        '<label class="f">الوجهة</label><select class="in" id="bpBcMode">' +
        '<option value="users">👤 إذاعة لطلاب البوت في الخاص فقط</option>' +
        '<option value="groups">💬 إذاعة لجميع الجروبات المربوطة فقط</option>' +
        '<option value="channels">📢 إذاعة لجميع القنوات المربوطة فقط</option>' +
        '<option value="all">🌍 إذاعة شاملة للجميع (خاص + جروبات + قنوات)</option>' +
        '<option value="single">🎯 إذاعة لجروب أو قناة محددة</option></select>' +
        '<label class="f">الجروب/القناة المحددة</label><select class="in" id="bpBcTarget">' +
        (p.chats.length ? p.chats.map(c => '<option value="' + esc(c.id) + '">' +
          (c.type === 'channel' ? '📢 ' : '💬 ') + esc(c.title) + '</option>').join('')
          : '<option value="">مفيش وجهات مربوطة</option>') + '</select>' +
        '<label class="f">العنوان</label><input class="in" id="bpBcTitle" maxlength="160">' +
        '<label class="f">النص</label><textarea class="in" id="bpBcBody" rows="3" maxlength="700"></textarea>' +
        '<div class="switch-row"><span>إرسال على البوت للطلاب كمان</span><input type="checkbox" id="bpBcBot" checked></div>' +
        '<button class="btn cyan small" id="bpBcSend" type="button">ابعت الإذاعة</button>' +
        '<h4 class="admin-sub" style="margin-top:16px">🗑️ حذف بث سابق من كل الوجهات</h4>' +
        '<div class="panel-list">' + ((d.broadcasts || []).length ? d.broadcasts.slice(0, 10).map(b =>
          '<div class="panel-item"><b>' + esc(b.title) + '</b> — ' + fmtDate(b.at) +
          '<div class="row"><button class="btn ghost small" data-bcast-del="' + esc(b.id) +
          '" type="button">🗑️ حذف البث</button></div></div>').join('')
          : '<p class="muted">مفيش بث مسجل.</p>') + '</div><div id="bpBcMsg"></div></div>';
    }
    if (can(d, 'chats')) {
      h += '<div class="panel panel-sub" id="panel-chats"><h3 class="admin-h">📡 إدارة الجروبات والقنوات</h3>' +
        botNote(d) +
        note('اربط الجروب/القناة بآيديها أو يوزرها. الطرد ورفع/تنزيل الأدمن وإخراج البوت بيتنفذوا من تيليجرام نفسه لما البوت يكون مربوط وأدمن هناك.') +
        '<div class="row"><div><label class="f">الاسم</label><input class="in" id="bpChatTitle"></div>' +
        '<div><label class="f">الآيدي أو @اليوزر</label><input class="in" id="bpChatId" dir="ltr" placeholder="-100… أو @username"></div>' +
        '<div><label class="f">النوع</label><select class="in" id="bpChatType">' +
        '<option value="group">💬 جروب</option><option value="channel">📢 قناة</option></select></div>' +
        '<div><label class="f">رابط الدعوة (اختياري)</label><input class="in" id="bpChatLink" dir="ltr"></div></div>' +
        '<button class="btn cyan small" id="bpChatAdd" type="button">➕ ربط قناة أو جروب جديد</button>' +
        '<div class="panel-list">' + (p.chats.length ? p.chats.map(c =>
          '<div class="panel-item"><b>' + (c.type === 'channel' ? '📢 ' : '💬 ') + esc(c.title) +
          '</b> <span class="muted" dir="ltr">' + esc(c.id) + '</span>' +
          '<label class="f">آيدي العضو للإجراء</label><input class="in" data-chat-user="' + esc(c.id) + '" inputmode="numeric">' +
          '<div class="row">' +
          '<button class="btn ghost small" data-chat-op="kick" data-chat-id="' + esc(c.id) + '" type="button">🚫 طرد / حظر عضو</button>' +
          '<button class="btn ghost small" data-chat-op="promote" data-chat-id="' + esc(c.id) + '" type="button">⬆️ رفع عضو إلى أدمن</button>' +
          '<button class="btn ghost small" data-chat-op="demote" data-chat-id="' + esc(c.id) + '" type="button">⬇️ تنزيل أدمن</button>' +
          '<button class="btn ghost small" data-chat-test="' + esc(c.id) + '" type="button">اختبار الربط</button>' +
          '<button class="btn ghost small" data-chat-remove="' + esc(c.id) + '" type="button">إلغاء الربط</button>' +
          '<button class="btn ghost small" data-chat-op="leave" data-chat-id="' + esc(c.id) + '" type="button">🚪 إخراج البوت نهائياً</button>' +
          '</div></div>').join('') : '<p class="muted">مفيش جروبات أو قنوات مربوطة لسه.</p>') +
        '</div><div id="bpChatMsg"></div></div>';
    }
    if (can(d, 'users')) {
      h += '<div class="panel panel-sub"><h3 class="admin-h">👥 إدارة الأعضاء والحظر والباقات</h3>' +
        '<p class="muted">قائمة الأعضاء والبحث والحظر تحت في «من دخل المنصة». من هنا تقدر تدي باقة أو تعدّل نقاط طالب بالآيدي.</p>' +
        '<div class="row"><div><label class="f">آيدي الطالب</label><input class="in" id="bpPkgUser" dir="ltr"></div>' +
        '<div><label class="f">اسم الباقة (فاضي = إلغاء)</label><input class="in" id="bpPkgName" placeholder="مميز"></div>' +
        '<div><label class="f">المدة بالأيام (0 = بدون انتهاء)</label><input class="in" id="bpPkgDays" type="number" min="0" value="30"></div>' +
        '<div><label class="f">تعديل نقاط (+/-)</label><input class="in" id="bpPkgPoints" type="number" value="0"></div></div>' +
        '<button class="btn cyan small" id="bpPkgSave" type="button">حفظ الباقة / النقاط</button>' +
        '<div id="bpPkgMsg"></div></div>';
    }
    if (can(d, 'admins')) {
      const catalog = d.permissionsCatalog || {};
      h += '<div class="panel panel-sub" id="panel-admins"><h3 class="admin-h">🛡️ إدارة أدمنز البوت وصلاحياتهم التفصيلية</h3>' +
        note('الأدمن بيدخل اللوحة بحسابه على المنصة من غير PIN، والسيرفر بيمنع أي إجراء بره صلاحياته. المالك بس هو اللي له أقسام الشكل والاشتراك الإجباري والمكتبة والبومودورو والملخصات والصيانة والحماية والرابط والتنظيف والنسخ.') +
        '<div class="row"><div><label class="f">آيدي الأدمن</label><input class="in" id="bpAdminId" dir="ltr"></div>' +
        '<div><label class="f">الاسم</label><input class="in" id="bpAdminName"></div>' +
        '<div><label class="f">اليوزر</label><input class="in" id="bpAdminUser" dir="ltr"></div></div>' +
        Object.entries(catalog).map(([k, label]) =>
          '<div class="switch-row"><span>' + label + '</span>' +
          '<input type="checkbox" data-admin-perm="' + k + '"></div>').join('') +
        '<div class="row"><button class="btn cyan small" id="bpAdminSave" type="button">⬆️ رفع / حفظ الأدمن وصلاحياته</button>' +
        '<button class="btn ghost small" id="bpAdminAll" type="button">✅ منح جميع الصلاحيات دفعة واحدة</button></div>' +
        '<div class="panel-list">' + (p.admins.length ? p.admins.map(a =>
          '<div class="panel-item"><b>' + esc(a.name) + '</b>' +
          (a.username ? ' <span class="muted" dir="ltr">@' + esc(a.username) + '</span>' : '') +
          ' <span class="muted" dir="ltr">ID: ' + esc(a.id) + '</span><br>' +
          '<span class="muted">' + (a.permissions.map(k => catalog[k] || k).join('، ') || 'لا توجد صلاحيات') + '</span>' +
          '<div class="row"><button class="btn ghost small" data-admin-edit="' + esc(a.id) +
          '" type="button">🔧 تعديل الصلاحيات</button>' +
          '<button class="btn ghost small" data-admin-remove="' + esc(a.id) +
          '" type="button">⬇️ تنزيل الأدمن نهائياً</button></div></div>').join('')
          : '<p class="muted">مفيش أدمنز مفوضين لسه.</p>') +
        '</div><div id="bpAdminMsg"></div></div>';
    }
    if (can(d, 'buttons')) {
      const labels = p.buttons.labels || {}, hidden = p.buttons.hidden || {};
      h += '<div class="panel panel-sub" id="panel-buttons"><h3 class="admin-h">🎛️ إدارة أزرار البوت وإخفاؤها وتعديلها</h3>' +
        '<h4 class="admin-sub">🏠 التحكم في أزرار القائمة الرئيسية (تعديل الاسم / إظهار / إخفاء)</h4>' +
        (p.mainButtons || []).map(([key, , label]) =>
          '<div class="row" style="align-items:end"><div style="flex:2"><label class="f">' + esc(label) +
          '</label><input class="in" data-btn-label="' + esc(key) + '" value="' + esc(labels[key] || '') +
          '" placeholder="' + esc(label) + '"></div>' +
          '<div class="switch-row" style="flex:1"><span>' + (hidden[key] ? '🙈 مخفي' : '👁️ ظاهر') +
          '</span><input type="checkbox" data-btn-hidden="' + esc(key) + '"' + (hidden[key] ? ' checked' : '') +
          '></div></div>').join('') +
        '<h4 class="admin-sub" style="margin-top:16px">📚 التحكم في أزرار المواد الدراسية (تعديل الاسم / إظهار / إخفاء)</h4>' +
        SUBJECT_OPTS.map(([code, name]) => {
          const key = 'curr|' + code + '|';
          return '<div class="row" style="align-items:end"><div style="flex:2"><label class="f">' + esc(name) +
            '</label><input class="in" data-btn-label="' + key + '" value="' + esc(labels[key] || '') +
            '" placeholder="' + esc(name) + '"></div>' +
            '<div class="switch-row" style="flex:1"><span>' + (hidden[key] ? '🙈 مخفي' : '👁️ ظاهر') +
            '</span><input type="checkbox" data-btn-hidden="' + key + '"' + (hidden[key] ? ' checked' : '') +
            '></div></div>';
        }).join('') +
        '<button class="btn cyan small" id="bpButtonsSave" type="button">حفظ الأزرار</button>' +
        '<h4 class="admin-sub" style="margin-top:16px">➕ إضافة زر جديد مخصص (رابط URL أو رسالة فرعية)</h4>' +
        '<div class="row"><div><label class="f">اسم الزر</label><input class="in" id="bpCustomLabel"></div>' +
        '<div><label class="f">النوع</label><select class="in" id="bpCustomType">' +
        '<option value="url">رابط URL</option><option value="message">رسالة فرعية</option></select></div>' +
        '<div><label class="f">الرابط / الرسالة</label><input class="in" id="bpCustomPayload"></div></div>' +
        '<button class="btn cyan small" id="bpCustomAdd" type="button">➕ إضافة الزر المخصص</button>' +
        '<div class="panel-list">' + (p.buttons.custom.length ? p.buttons.custom.map(b =>
          '<div class="panel-item"><b>' + esc(b.label) + '</b> — ' + esc(b.type) +
          '<div class="row"><button class="btn ghost small" data-custom-del="' + esc(b.key) +
          '" type="button">🗑️ حذف: ' + esc(b.label) + '</button></div></div>').join('')
          : '<p class="muted">مفيش أزرار مخصصة.</p>') +
        '</div><div id="bpButtonsMsg"></div></div>';
    }
    if (owner(d)) {
      h += '<div class="panel panel-sub" id="panel-qstyles"><h3 class="admin-h">🎨 شكل أسئلة الاختبار (12 شكل)</h3>' +
        '<div class="chips">' + Object.entries(p.quizStyles || {}).map(([k, label]) =>
          '<button type="button" class="chip' + (p.quizStyle === k ? ' on' : '') +
          '" data-qstyle="' + k + '">' + (p.quizStyle === k ? '✅ ' : '') + label + '</button>').join('') +
        '</div><div id="bpStyleMsg"></div></div>';
      const f = p.fsub;
      h += '<div class="panel panel-sub" id="panel-fsub"><h3 class="admin-h">🔒 إدارة الاشتراك الإجباري بالكامل</h3>' +
        botNote(d) +
        '<div class="switch-row"><span>' + (f.enabled ? 'الاشتراك الإجباري مفعل' : 'الاشتراك الإجباري متوقف') +
        '</span><input type="checkbox" id="bpFsubOn"' + (f.enabled ? ' checked' : '') + '></div>' +
        '<label class="f">🔢 العدد المطلوب (0 = الكل)</label><input class="in" id="bpFsubCount" type="number" min="0" value="' + esc(f.requiredCount) + '">' +
        '<label class="f">📝 رسالة الاشتراك</label><textarea class="in" id="bpFsubMsg" rows="3">' + esc(f.message) + '</textarea>' +
        '<label class="f">🔘 نص زر التحقق</label><input class="in" id="bpFsubVerify" value="' + esc(f.verifyLabel) + '">' +
        '<h4 class="admin-sub" style="margin-top:14px">القنوات والجروبات</h4>' +
        '<div id="bpFsubChats">' + f.chats.map((c, i) =>
          '<div class="panel-item" data-fsub-row><div class="row">' +
          '<div><label class="f">الاسم</label><input class="in" data-fsub-title value="' + esc(c.title) + '"></div>' +
          '<div><label class="f">🆔 Chat ID / @يوزر</label><input class="in" data-fsub-id dir="ltr" value="' + esc(c.id) + '"></div>' +
          '<div><label class="f">🔗 الرابط</label><input class="in" data-fsub-link dir="ltr" value="' + esc(c.link) + '"></div>' +
          '<div><label class="f">✏️ اسم الزر</label><input class="in" data-fsub-btn value="' + esc(c.buttonLabel || '') + '"></div></div>' +
          '<div class="row"><button class="btn ghost small" data-fsub-del="' + i + '" type="button">🗑️ حذف القناة/الجروب</button></div></div>').join('') +
          '</div>' +
        '<div class="row"><button class="btn ghost small" id="bpFsubAdd" type="button">➕ إضافة قناة أو جروب جديد</button>' +
        '<button class="btn cyan small" id="bpFsubSave" type="button">حفظ الاشتراك الإجباري</button></div>' +
        '<div id="bpFsubMsgBox"></div></div>';
      h += '<div class="panel panel-sub" id="panel-library"><h3 class="admin-h">📚 لوحة تحكم المكتبة</h3>' +
        '<div class="switch-row"><span>المكتبة مفتوحة للطلاب</span><input type="checkbox" id="bpLibOn"' +
        (p.library.enabled !== false ? ' checked' : '') + '></div>' +
        '<button class="btn cyan small" id="bpLibSave" type="button">حفظ المكتبة</button><div id="bpLibMsg"></div></div>';
      h += '<div class="panel panel-sub" id="panel-pomo"><h3 class="admin-h">⏱ لوحة تحكم البومودورو</h3>' +
        '<div class="switch-row"><span>البومودورو مفتوح للطلاب</span><input type="checkbox" id="bpPomoOn"' +
        (p.pomodoro.enabled !== false ? ' checked' : '') + '></div>' +
        '<div class="switch-row"><span>مجموعات البومودورو مفعلة</span><input type="checkbox" id="bpPomoGroups"' +
        (p.pomodoro.groupsEnabled !== false ? ' checked' : '') + '></div>' +
        '<div class="row"><div><label class="f">دقائق التركيز الافتراضية</label><input class="in" id="bpPomoFocus" type="number" min="1" value="' + esc(p.pomodoro.focusMinutes) + '"></div>' +
        '<div><label class="f">دقائق الراحة الافتراضية</label><input class="in" id="bpPomoBreak" type="number" min="0" value="' + esc(p.pomodoro.breakMinutes) + '"></div></div>' +
        '<button class="btn cyan small" id="bpPomoSave" type="button">حفظ البومودورو</button><div id="bpPomoMsg"></div></div>';
      h += '<div class="panel panel-sub" id="panel-summaries"><h3 class="admin-h">📑 لوحة تحكم الملخصات (يدوي)</h3>' +
        note('الملخصات يدوية بس. تقدر تقفل القسم أو تخفي مواد معينة.') +
        '<div class="switch-row"><span>الملخصات مفتوحة للطلاب</span><input type="checkbox" id="bpSumOn"' +
        (p.summaries.enabled !== false ? ' checked' : '') + '></div>' +
        '<label class="f">مواد مخفية (أكواد مفصولة بفاصلة)</label>' +
        '<input class="in" id="bpSumHidden" dir="ltr" value="' + esc((p.summaries.hiddenSubjects || []).join(',')) + '" placeholder="phys,chem">' +
        '<button class="btn cyan small" id="bpSumSave" type="button">حفظ الملخصات</button><div id="bpSumMsg"></div></div>';
      { /* Abqarino shape + limits (owner) */
      const tp = p.aiTeacher || {};
      h += '<div class="panel panel-sub" id="panel-ai-teacher"><h3 class="admin-h">🤖 شكل عبقرينو</h3>' +
        '<div class="teacher-custom-preview"><img id="bpTeacherPreview" alt="" src="' +
        esc(tp.avatarUrl || '/icons3d/teacher.webp') + '">' +
        '<div><b id="bpTeacherPreviewName">' + esc(tp.name || 'عبقرينو') + '</b>' +
        '<small>ده الاسم والصورة اللي الطلاب هيشوفوهم في الرئيسية وشاشة المدرس.</small></div></div>' +
        '<label class="f">اسم المدرس</label>' +
        '<input class="in" id="bpTeacherName" maxlength="60" value="' + esc(tp.customName || '') +
        '" placeholder="عبقرينو">' +
        '<label class="f">صورة المدرس</label>' +
        '<input class="in" id="bpTeacherAvatar" type="file" accept="image/png,image/jpeg,image/webp">' +
        '<div class="row"><button class="btn cyan small" id="bpTeacherSave" type="button">حفظ الاسم والصورة</button>' +
        '<button class="btn ghost small" id="bpTeacherClearAvatar" type="button">شيل الصورة</button>' +
        '<button class="btn ghost small" id="bpTeacherReset" type="button">رجّع الافتراضي</button></div>' +
        '<div id="bpTeacherMsg"></div></div>';
      const al = p.aiLimits || { mode: 'limited', textLimit: 20, imageLimit: 10, overrides: [] };
      const aiModeLabel = { limited: 'محدود', unlimited: 'مفتوح للكل', off: 'مقفول للكل' };
      const aiTypeLabel = { custom: 'حد مخصص', unlimited: 'مفتوح للطالب ده', blocked: 'محظور عنه المدرس' };
      const trialOn = !p.aiTrial || p.aiTrial.enabled !== false;
      h += '<div class="panel panel-sub" id="panel-ai-limits"><h3 class="admin-h">🚦 حدود عبقرينو</h3>' +
        '<div class="kv"><span>اتصال عبقرينو</span><b>' +
        (trialOn ? 'شغال للتجربة' : 'مقفول — رجعنا للقديم') + '</b></div>' +
        '<button class="btn ' + (trialOn ? 'ghost' : 'cyan') + ' small" id="bpAiTrialToggle" type="button">' +
        (trialOn ? 'رجّع الاتصال القديم' : 'شغّل الاتصال التجريبي') + '</button>' +
        '<div id="bpAiTrialMsg"></div>' +
        note('<b>إزاي بتتحسب؟</b> الإعداد الخاص للطالب بيكسب الحد العام، والحد المخصص بيفضل شغال حتى لو العام مفتوح للكل، والمحظور ممنوع حتى لو العام مفتوح. ' +
          'القفل العام بيقفل المدرس عن الكل (حل وفضفضة) وبيكسب أي إعداد خاص، وانت مستثنى دايمًا عشان تجرّب وتفتح تاني. ' +
          'الفضفضة مش بتستهلك عداد الكتابة/الصور، وتغيير الحدود مش بيصفّر استخدام النهارده.') +
        '<div class="ai-limits-current">' +
        '<div class="kv"><span>الوضع العام الحالي</span><b>' + esc(aiModeLabel[al.mode] || al.mode) + '</b></div>' +
        '<div class="kv"><span>حد الكتابة اليومي العام</span><b>' + fmt(al.textLimit) + ' سؤال</b></div>' +
        '<div class="kv"><span>حد الصور اليومي العام</span><b>' + fmt(al.imageLimit) + ' صورة</b></div>' +
        '<div class="kv"><span>إعدادات خاصة لطلاب</span><b>' + fmt((al.overrides || []).length) + '</b></div></div>' +
        '<h4 class="admin-sub" style="margin-top:16px">الوضع والحدود العامة</h4>' +
        '<label class="f">وضع المدرس لكل الطلاب</label><select class="in" id="bpAiMode">' +
        ['limited', 'unlimited', 'off'].map(m => '<option value="' + m + '"' +
          (al.mode === m ? ' selected' : '') + '>' + aiModeLabel[m] + '</option>').join('') + '</select>' +
        '<div class="row"><div><label class="f">حد أسئلة الكتابة في اليوم (0–10000)</label>' +
        '<input class="in" id="bpAiTextLimit" type="number" min="0" max="10000" step="1" value="' + esc(al.textLimit) + '"></div>' +
        '<div><label class="f">حد أسئلة الصور في اليوم (0–10000)</label>' +
        '<input class="in" id="bpAiImageLimit" type="number" min="0" max="10000" step="1" value="' + esc(al.imageLimit) + '"></div></div>' +
        '<button class="btn cyan small" id="bpAiGlobalSave" type="button">حفظ الوضع والحدود العامة</button>' +
        '<div id="bpAiGlobalMsg"></div>' +
        '<h4 class="admin-sub" style="margin-top:18px">إعداد خاص لطالب</h4>' +
        '<label class="f">يوزر تيليجرام أو ID الطالب</label>' +
        '<input class="in" id="bpAiTarget" dir="ltr" placeholder="@username أو 123456789">' +
        '<label class="f">نوع الإعداد الخاص</label><select class="in" id="bpAiType">' +
        ['custom', 'unlimited', 'blocked'].map(t => '<option value="' + t + '">' +
          aiTypeLabel[t] + '</option>').join('') + '</select>' +
        '<div class="row"><div><label class="f">حد الكتابة الخاص (للمخصص بس)</label>' +
        '<input class="in" id="bpAiUserText" type="number" min="0" max="10000" step="1" value="20"></div>' +
        '<div><label class="f">حد الصور الخاص (للمخصص بس)</label>' +
        '<input class="in" id="bpAiUserImage" type="number" min="0" max="10000" step="1" value="10"></div></div>' +
        '<p class="muted">لو الطالب لسه ما دخلش المنصة، اكتب اليوزر وهيتطبق الإعداد أول ما يدخل بيه. صفر يعني ممنوع من النوع ده النهارده.</p>' +
        '<div class="row"><button class="btn cyan small" id="bpAiUserSave" type="button">حفظ الإعداد الخاص</button>' +
        '<button class="btn ghost small" id="bpAiUserRemove" type="button">شيل الإعداد الخاص</button></div>' +
        '<div id="bpAiUserMsg"></div>' +
        '<h4 class="admin-sub" style="margin-top:18px">الإعدادات الخاصة الحالية</h4>' +
        '<div class="panel-list">' + ((al.overrides || []).length
          ? al.overrides.map(o => '<div class="panel-item"><b>' +
            esc(o.name || 'طالب') + '</b>' +
            (o.username ? ' <span dir="ltr">@' + esc(o.username) + '</span>' : '') +
            (o.id ? ' — ID: <span dir="ltr">' + esc(o.id) + '</span>' : '') +
            '<br><span class="ai-limit-badge">' + esc(aiTypeLabel[o.type] || o.type) + '</span>' +
            (o.type === 'custom' ? ' كتابة ' + fmt(o.textLimit) + ' / صور ' + fmt(o.imageLimit) + ' في اليوم' : '') +
            (!o.id ? '<br><span class="muted">لسه ما دخلش المنصة — هيتطبق أول ما يدخل باليوزر ده.</span>' : '') +
            '<div class="row"><button class="btn ghost small" data-ai-limit-remove="' + esc(o.key) +
            '" type="button">شيل الإعداد عن ' + esc(o.username ? '@' + o.username : (o.id || 'الطالب')) +
            '</button></div></div>').join('')
          : '<p class="muted">مفيش إعدادات خاصة لسه — كل الطلاب على الحد العام.</p>') +
        '</div></div>';
      }
      h += '<div class="panel panel-sub" id="panel-protection"><h3 class="admin-h">🔒 حماية المحتوى (منع التحويل/الاسكرين)</h3>' +
        '<div class="switch-row"><span>' + (p.protection.enabled !== false ? '🟢 مفعلة' : '🔴 متوقفة') +
        '</span><input type="checkbox" id="bpProtOn"' + (p.protection.enabled !== false ? ' checked' : '') + '></div>' +
        '<p class="muted">الحماية بتمنع النسخ والتحديد والكليك اليمين وبتظهر درع عند فقدان التركيز. منع الاسكرين شوت بالكامل مش ممكن في صفحة ويب.</p>' +
        '<button class="btn cyan small" id="bpProtSave" type="button">حفظ الحماية</button><div id="bpProtMsg"></div></div>';
      const sync = p.sync || {};
      h += '<div class="panel panel-sub" id="panel-link"><h3 class="admin-h">🌐 ربط/تحديث رابط المنصة التفاعلية وحالة المزامنة</h3>' +
        '<label class="f">رابط المنصة</label><input class="in" id="bpPlatformLink" dir="ltr" value="' + esc(p.platformLink.url) + '">' +
        '<button class="btn cyan small" id="bpLinkSave" type="button">حفظ الرابط</button>' +
        note('🔄 <b>المزامنة القديمة (سحب/رفع) مقفولة نهائياً</b> عشان كانت ممكن تصفّر بنك الأسئلة. البديل الآمن: النسخة الاحتياطية والاستيراد اليدوي من اللوحة دي.') +
        '<div class="kv"><span>📡 اتصال البوت</span><b>' + (sync.botConnected ? 'مربوط ✓' : 'يحتاج ربط البوت (BOT_TOKEN)') + '</b></div>' +
        '<div class="kv"><span>🏦 أسئلة المنصة</span><b>' + fmt(sync.bankTotal) + '</b></div>' +
        '<div class="kv"><span>➕ مضافة من اللوحة / 🗑️ في السلة</span><b>' + fmt(sync.added) + ' / ' + fmt(sync.trash) + '</b></div>' +
        '<div class="kv"><span>💾 آخر نسخة احتياطية</span><b>' + (sync.lastBackupAt ? fmtDate(sync.lastBackupAt) : 'لسه مفيش') + '</b></div>' +
        '<div id="bpLinkMsg"></div></div>';
      h += '<div class="panel panel-sub" id="panel-cleanup"><h3 class="admin-h">🧹 تنظيف الأسئلة المكررة من قاعدة البيانات</h3>' +
        '<p class="muted">بيفحص التكرار الحرفي داخل نفس المادة والدرس، وينقل الزيادة للسلة مع نسخة احتياطية قبل التنفيذ — مش حذف نهائي.</p>' +
        '<div class="row"><button class="btn ghost small" id="bpCleanupPreview" type="button">فحص المكرر</button>' +
        '<button class="btn cyan small" id="bpCleanupRun" type="button">تنظيف المكرر للسلة</button></div>' +
        '<div id="bpCleanupMsg"></div></div>';
      h += '<div class="panel panel-sub" id="panel-backup"><h3 class="admin-h">💾 تصدير نسخة احتياطية كاملة</h3>' +
        '<div class="row"><button class="btn cyan small" id="bpBackupDownload" type="button">💾 تنزيل qbank-backup.json</button>' +
        '<button class="btn ghost small" id="bpBackupCreate" type="button">إنشاء نقطة استرجاع داخلية</button></div>' +
        '<div class="panel-list">' + (p.backups.length ? p.backups.slice().reverse().map(b =>
          '<div class="panel-item"><b>' + esc(b.id) + '</b> — ' + fmtDate(b.at) + ' — ' + esc(b.reason) +
          ' — بنك: ' + fmt(b.bankTotal) +
          '<div class="row"><button class="btn ghost small" data-backup-restore="' + esc(b.id) +
          '" type="button">♻️ استرجاع النسخة دي</button></div></div>').join('')
          : '<p class="muted">مفيش نقاط استرجاع داخلية لسه — بتتعمل تلقائياً قبل الحذف والتنظيف.</p>') +
        '</div><div id="bpBackupMsg"></div></div>';
      h += '<div class="panel panel-sub" id="panel-audit"><h3 class="admin-h">🧾 سجل تدقيق اللوحة</h3>' +
        '<div class="panel-list">' + (p.audit.length ? p.audit.slice(0, 30).map(a =>
          '<div class="panel-item"><b>' + esc(a.action) + '</b> — ' + esc(a.actorName) +
          ' — ' + fmtDate(a.at) + (a.detail ? '<br><span class="muted">' + esc(a.detail) + '</span>' : '') +
          '</div>').join('') : '<p class="muted">مفيش إجراءات مسجلة لسه.</p>') + '</div></div>';
    }
    return h;
  };

  window.__wireBotPanel = function (d, ctx) {
    const msg = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    const okMsg = (t) => '<div class="okbox">' + esc(t) + '</div>';
    const act = async (body, msgId, successText) => {
      try {
        const r = await post('/api/admin/panel', body, ctx.headers());
        if (msgId) msg(msgId, okMsg(successText || 'اتنفذ ✓'));
        await ctx.load(true);
        return r;
      } catch (e) {
        if (msgId) msg(msgId, errBox(e));
        return null;
      }
    };
    main.querySelectorAll('[data-panel-go]').forEach(b => b.onclick = () => {
      const el = document.getElementById(b.dataset.panelGo);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
    const val = (id) => { const el = document.getElementById(id); return el ? el.value : ''; };
    const checked = (id) => { const el = document.getElementById(id); return !!(el && el.checked); };
    /* ---- smart teacher identity (owner only) ---- */
    (() => {
      const nameEl = document.getElementById('bpTeacherName');
      if (!nameEl) return;
      let pendingAvatar = '', clearAvatar = false;
      const preview = document.getElementById('bpTeacherPreview');
      const previewName = document.getElementById('bpTeacherPreviewName');
      nameEl.oninput = () => { if (previewName)
        previewName.textContent = nameEl.value.trim() || 'عبقرينو'; };
      const fileEl = document.getElementById('bpTeacherAvatar');
      if (fileEl) fileEl.onchange = async () => {
        const f = fileEl.files && fileEl.files[0];
        if (!f) return;
        try {
          if (!['image/png','image/jpeg','image/webp'].includes(f.type))
            throw new Error('اختار صورة PNG أو JPG أو WebP');
          pendingAvatar = await compressPhoto(f); clearAvatar = false;
          if (preview) preview.src = pendingAvatar;
        } catch (e) { msg('bpTeacherMsg', errBox(e)); }
        fileEl.value = '';
      };
      on('bpTeacherClearAvatar', () => {
        pendingAvatar = ''; clearAvatar = true;
        if (preview) preview.src = '/icons3d/teacher.webp?v=' + ASSET_V;
        msg('bpTeacherMsg', okMsg('الصورة هتتشال لما تدوس حفظ'));
      });
      on('bpTeacherSave', async () => {
        const r = await act({ action: 'ai-teacher-profile-save',
          name: nameEl.value.trim(),
          avatar: pendingAvatar || undefined, avatarClear: clearAvatar },
          'bpTeacherMsg', 'اتحفظ شكل المدرس ✓');
        if (r && r.aiTeacher) setTeacherProfile(r.aiTeacher);
      });
      on('bpTeacherReset', async () => {
        if (!confirm('ترجع اسم وصورة المدرس للافتراضي؟')) return;
        const r = await act({ action: 'ai-teacher-profile-save', reset: true },
          'bpTeacherMsg', 'رجع الافتراضي ✓');
        if (r && r.aiTeacher) setTeacherProfile(r.aiTeacher);
      });
    })();
    /* ---- AI limits (owner only) ---- */
    (() => {
      const modeEl = document.getElementById('bpAiMode');
      if (!modeEl) return;
      on('bpAiTrialToggle', async () => {
        const btn = document.getElementById('bpAiTrialToggle');
        const turnOn = btn && /شغّل/.test(btn.textContent);
        await act({ action: 'ai-trial-toggle', enabled: !!turnOn },
          'bpAiTrialMsg', turnOn ? 'الاتصال التجريبي اشتغل ✓' : 'رجعنا للاتصال القديم ✓');
        setTimeout(() => location.reload(), 600);
      });
      const intOk = (v) => /^\d{1,5}$/.test(String(v).trim()) &&
        Number(v) >= 0 && Number(v) <= 10000;
      on('bpAiGlobalSave', async () => {
        const mode = modeEl.value;
        const textLimit = val('bpAiTextLimit'), imageLimit = val('bpAiImageLimit');
        if (!intOk(textLimit) || !intOk(imageLimit))
          return msg('bpAiGlobalMsg', errBox('الحدود لازم أرقام صحيحة من 0 لحد 10000'));
        if (mode === 'off' && !confirm('تقفل عبقرينو عن كل الطلاب؟ انت بس هتقدر تستخدمه لحد ما تفتحه تاني من هنا.')) return;
        await act({ action: 'ai-limits-global-save', mode,
          textLimit: Number(textLimit), imageLimit: Number(imageLimit),
          confirm: mode === 'off' }, 'bpAiGlobalMsg', 'اتحفظت حدود المدرس العامة ✓');
      });
      const typeEl = document.getElementById('bpAiType');
      const syncCustom = () => {
        const dis = !typeEl || typeEl.value !== 'custom';
        ['bpAiUserText', 'bpAiUserImage'].forEach(id => {
          const el = document.getElementById(id); if (el) el.disabled = dis;
        });
      };
      if (typeEl) typeEl.onchange = syncCustom;
      syncCustom();
      on('bpAiUserSave', async () => {
        const target = val('bpAiTarget').trim();
        const type = typeEl ? typeEl.value : 'custom';
        if (!target)
          return msg('bpAiUserMsg', errBox('اكتب يوزر الطالب أو الـ ID الأول'));
        const body = { action: 'ai-limits-user-save', target, type };
        if (type === 'custom') {
          if (!intOk(val('bpAiUserText')) || !intOk(val('bpAiUserImage')))
            return msg('bpAiUserMsg', errBox('الحد المخصص لازم أرقام صحيحة من 0 لحد 10000'));
          body.textLimit = Number(val('bpAiUserText'));
          body.imageLimit = Number(val('bpAiUserImage'));
        }
        await act(body, 'bpAiUserMsg', 'اتحفظ الإعداد الخاص ✓');
      });
      on('bpAiUserRemove', async () => {
        const target = val('bpAiTarget').trim();
        if (!target)
          return msg('bpAiUserMsg', errBox('اكتب يوزر الطالب أو الـ ID الأول'));
        if (!confirm('تشيل الإعداد الخاص عن ' + target + ' ويرجع للحد العام؟')) return;
        await act({ action: 'ai-limits-user-remove', target },
          'bpAiUserMsg', 'اتشال الإعداد الخاص ✓');
      });
      main.querySelectorAll('[data-ai-limit-remove]').forEach(b => b.onclick = async () => {
        if (!confirm('تشيل الإعداد الخاص ده ويرجع الطالب للحد العام؟')) return;
        await act({ action: 'ai-limits-user-remove', key: b.dataset.aiLimitRemove },
          'bpAiUserMsg', 'اتشال الإعداد الخاص ✓');
      });
    })();
    /* ---- quran memorization + religion questions admin ---- */
    (async () => {
      const bodyEl = document.getElementById('bpQrBody');
      if (!bodyEl) return;
      const qrAct = async (body) => post('/api/admin/quran-religion', body, ctx.headers());
      let qr = null;
      const qrMsg = (html) => { const el = document.getElementById('bpQrMsg'); if (el) el.innerHTML = html; };
      const questionForm = (q) => {
        q = q || { system: 'عام', subject: '', unit: '', lesson: '', surah: 0,
          difficulty: 'med', question: '', options: ['', '', '', ''], correct: 0, explanation: '' };
        return '<div class="row"><div><label class="f">النظام</label><select class="in" id="bpQrSystem">' +
          ['عام', 'أزهر', 'الكل'].map(x => '<option value="' + x + '"' +
            (q.system === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>' +
          '<div><label class="f">المادة</label><input class="in" id="bpQrSubject" value="' + esc(q.subject) + '"></div>' +
          '<div><label class="f">الوحدة</label><input class="in" id="bpQrUnit" value="' + esc(q.unit) + '"></div></div>' +
          '<div class="row"><div><label class="f">الدرس</label><input class="in" id="bpQrLesson" value="' + esc(q.lesson) + '"></div>' +
          '<div><label class="f">رقم السورة (0 = بدون)</label><input class="in" type="number" min="0" max="114" id="bpQrSurah" value="' + (q.surah || 0) + '"></div>' +
          '<div><label class="f">المستوى</label><select class="in" id="bpQrDiff">' +
          [['easy', 'سهل'], ['med', 'متوسط'], ['hard', 'صعب']].map(([v, l]) =>
            '<option value="' + v + '"' + (q.difficulty === v ? ' selected' : '') + '>' + l + '</option>').join('') +
          '</select></div></div>' +
          '<label class="f">نص السؤال</label><textarea class="in" id="bpQrQ" rows="3">' + esc(q.question) + '</textarea>' +
          [1, 2, 3, 4].map(i => '<label class="f">اختيار ' + i + '</label><input class="in" id="bpQrO' + i +
            '" value="' + esc(q.options[i - 1] || '') + '">').join('') +
          '<label class="f">رقم الإجابة الصحيحة (1-4) — زي ملفك بالظبط</label>' +
          '<input class="in" type="number" min="1" max="4" id="bpQrCorrect" value="' + ((q.correct || 0) + 1) + '">' +
          '<label class="f">الشرح</label><textarea class="in" id="bpQrExpl" rows="2">' + esc(q.explanation || '') + '</textarea>';
      };
      const readForm = () => ({ system: val('bpQrSystem'), subject: val('bpQrSubject'),
        unit: val('bpQrUnit'), lesson: val('bpQrLesson'), surah: parseInt(val('bpQrSurah'), 10) || 0,
        difficulty: val('bpQrDiff'), question: val('bpQrQ'),
        options: [1, 2, 3, 4].map(i => val('bpQrO' + i)),
        correct: parseInt(val('bpQrCorrect'), 10) - 1, explanation: val('bpQrExpl') });
      async function loadQr() {
        try {
          qr = await api('/api/admin/quran-religion', { headers: ctx.headers() });
          drawQr();
        } catch (e) { bodyEl.innerHTML = errBox(e); }
      }
      function drawQr(editing) {
        const c = qr.counts, locks = qr.sectionLocks || {};
        bodyEl.innerHTML =
          '<div class="kv"><span>أسئلة الدين</span><b>' + fmt(c.total) + ' (السلة ' + fmt(c.trash) + ')</b></div>' +
          '<div class="kv"><span>عام / أزهر / الكل</span><b>' + fmt(c.bySystem['عام'] || 0) + ' / ' +
          fmt(c.bySystem['أزهر'] || 0) + ' / ' + fmt(c.bySystem['الكل'] || 0) + '</b></div>' +
          Object.entries(c.bySubject).map(([k, v]) =>
            '<div class="kv"><span>' + esc(k) + '</span><b>' + fmt(v) + '</b></div>').join('') +
          '<div class="kv"><span>طلاب عندهم خطط حفظ / خطط</span><b>' +
          fmt(qr.stats.studentsWithPlans) + ' / ' + fmt(qr.stats.plans) + '</b></div>' +
          '<div class="kv"><span>محاولات أسئلة الدين</span><b>' + fmt(qr.stats.religionAttempts) + '</b></div>' +
          '<div class="switch-row"><span>قفل تحفيظ القرآن على الطلاب</span>' +
          '<input type="checkbox" id="bpQrMemLock"' + (locks.quranmem && locks.quranmem.locked ? ' checked' : '') + '></div>' +
          '<div class="switch-row"><span>قفل أسئلة الدين على الطلاب</span>' +
          '<input type="checkbox" id="bpQrRelLock"' + (locks.religion && locks.religion.locked ? ' checked' : '') + '></div>' +
          '<div class="switch-row"><span>القسم مميز (جاهز للاشتراكات — من غير دفع دلوقتي)</span>' +
          '<input type="checkbox" id="bpQrPremium"' + (qr.settings.premium ? ' checked' : '') + '></div>' +
          '<button class="btn cyan small" id="bpQrSettings" type="button">حفظ القفل والمميز</button>' +
          '<h4 class="admin-sub" style="margin-top:16px">📥 استيراد أسئلة دين من ملف</h4>' +
          '<p class="muted">الصق JSON أو سطر لكل سؤال: النظام | المادة | الوحدة | الدرس | السورة | الصعوبة | السؤال | اختيار1 | اختيار2 | اختيار3 | اختيار4 | رقم الصح (1-4) | الشرح. ' +
          'المعاينة الأول، ومفيش نشر من غير تأكيدك، والإجابات بتفضل زي الملف بالظبط.</p>' +
          '<textarea class="in" id="bpQrImport" rows="6" placeholder="عام | تربية دينية | وحدة | درس | لقمان | سهل | نص السؤال | أ | ب | ج | د | 1 | الشرح"></textarea>' +
          '<div class="row"><button class="btn cyan small" id="bpQrPreview" type="button">معاينة الاستيراد</button>' +
          '<button class="btn gold small" id="bpQrImportBtn" type="button">تأكيد ونشر</button>' +
          '<button class="btn ghost small" id="bpQrExport" type="button">تصدير JSON</button></div>' +
          '<div id="bpQrPreviewBox"></div>' +
          '<h4 class="admin-sub" style="margin-top:16px">' +
          (editing ? '✏️ تعديل سؤال دين' : '➕ إضافة سؤال دين يدوي') + '</h4>' +
          questionForm(editing) +
          '<button class="btn cyan small" id="bpQrSaveQ" type="button">' +
          (editing ? 'حفظ التعديل' : 'إضافة السؤال') + '</button>' +
          (editing ? '<button class="btn ghost small" id="bpQrCancelEdit" type="button">إلغاء التعديل</button>' : '') +
          '<h4 class="admin-sub" style="margin-top:16px">آخر الأسئلة (' + fmt(qr.questions.length) + ' معروض)</h4>' +
          '<div class="panel-list">' + (qr.questions.length ? qr.questions.map(q =>
            '<div class="panel-item"><b>' + esc(q.system) + ' — ' + esc(q.subject) + '</b>' +
            (q.lesson ? ' — ' + esc(q.lesson) : '') + '<br>' + esc(q.question) +
            '<div class="row"><button class="btn ghost small" data-qr-edit="' + esc(q.id) + '" type="button">تعديل</button>' +
            '<button class="btn ghost small" data-qr-del="' + esc(q.id) + '" type="button">حذف للسلة</button></div></div>').join('')
            : '<p class="muted">مفيش أسئلة دين لسه — استورد ملفاتك من فوق.</p>') + '</div>' +
          '<h4 class="admin-sub" style="margin-top:16px">🗑️ سلة أسئلة الدين (' + fmt(qr.trash.length) + ')</h4>' +
          '<div class="panel-list">' + (qr.trash.length ? qr.trash.map(q =>
            '<div class="panel-item">' + esc(q.question) +
            '<div class="row"><button class="btn cyan small" data-qr-restore="' + esc(q.id) + '" type="button">استرجاع</button>' +
            '<button class="btn ghost small" data-qr-purge="' + esc(q.id) + '" type="button">حذف نهائي</button></div></div>').join('')
            : '<p class="muted">السلة فاضية.</p>') + '</div>' +
          '<div id="bpQrMsg"></div>';
        const refresh = async (text) => { await loadQr(); qrMsg(okMsg(text)); };
        on('bpQrSettings', async () => {
          try {
            await qrAct({ action: 'settings', premium: checked('bpQrPremium'),
              quranmemLocked: checked('bpQrMemLock'), religionLocked: checked('bpQrRelLock') });
            sectionAccessCache = null;
            await refresh('اتحفظت إعدادات التحفيظ وأسئلة الدين ✓');
          } catch (e) { qrMsg(errBox(e)); }
        });
        on('bpQrPreview', async () => {
          try {
            const r = await qrAct({ action: 'religion-import-preview', text: val('bpQrImport') });
            document.getElementById('bpQrPreviewBox').innerHTML =
              '<div class="okbox">جاهز للنشر: ' + fmt(r.valid) + ' سؤال — مكرر: ' +
              fmt(r.duplicates) + ' — أخطاء: ' + fmt(r.errors.length) + '</div>' +
              (r.errors.length ? '<div class="err">' + r.errors.slice(0, 10)
                .map(e => '#' + e.index + ' ' + esc(e.error)).join('<br>') + '</div>' : '') +
              (r.sample.length ? '<div class="panel-list">' + r.sample.map(q =>
                '<div class="panel-item"><b>' + esc(q.system) + ' — ' + esc(q.subject) +
                '</b><br>' + esc(q.question) + '<br><span class="muted">الصح: ' +
                esc(q.options[q.correct]) + '</span></div>').join('') + '</div>' : '');
          } catch (e) { qrMsg(errBox(e)); }
        });
        on('bpQrImportBtn', async () => {
          if (!confirm('تنشر أسئلة الدين اللي عاينتها؟')) return;
          try {
            const r = await qrAct({ action: 'religion-import', confirm: true, text: val('bpQrImport') });
            await refresh('اتنشر ' + fmt(r.added) + ' سؤال دين ✓ (مكرر اتساب: ' + fmt(r.duplicates) + ')');
          } catch (e) { qrMsg(errBox(e)); }
        });
        on('bpQrExport', async () => {
          try {
            const r = await fetch('/api/admin/quran-religion/export.json', { headers: ctx.headers() });
            if (!r.ok) throw new Error('تعذر التصدير');
            const blob = await r.blob();
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'qbank-religion-questions.json'; a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 4000);
          } catch (e) { qrMsg(errBox(e)); }
        });
        on('bpQrSaveQ', async () => {
          try {
            await qrAct(editing
              ? { action: 'religion-edit', id: editing.id, question: readForm() }
              : { action: 'religion-add', question: readForm() });
            await refresh(editing ? 'اتعدل السؤال ✓' : 'اتضاف سؤال الدين ✓');
          } catch (e) { qrMsg(errBox(e)); }
        });
        on('bpQrCancelEdit', () => drawQr());
        bodyEl.querySelectorAll('[data-qr-edit]').forEach(b => b.onclick = () => {
          drawQr(qr.questions.find(q => q.id === b.dataset.qrEdit));
          bodyEl.scrollIntoView({ behavior: 'smooth' });
        });
        bodyEl.querySelectorAll('[data-qr-del]').forEach(b => b.onclick = async () => {
          if (!confirm('تنقل سؤال الدين ده للسلة؟')) return;
          try { await qrAct({ action: 'religion-delete', id: b.dataset.qrDel }); await refresh('اتنقل للسلة ✓'); }
          catch (e) { qrMsg(errBox(e)); }
        });
        bodyEl.querySelectorAll('[data-qr-restore]').forEach(b => b.onclick = async () => {
          try { await qrAct({ action: 'religion-restore', id: b.dataset.qrRestore }); await refresh('استرجع السؤال ✓'); }
          catch (e) { qrMsg(errBox(e)); }
        });
        bodyEl.querySelectorAll('[data-qr-purge]').forEach(b => b.onclick = async () => {
          if (!confirm('حذف نهائي؟ مش هيترجع.')) return;
          try { await qrAct({ action: 'religion-purge', id: b.dataset.qrPurge, confirm: true }); await refresh('اتحذف نهائياً ✓'); }
          catch (e) { qrMsg(errBox(e)); }
        });
      }
      loadQr();
    })();

    on('bpImport', async () => {
      const r = await act({ action: 'question-import', text: val('bpImportText') }, 'bpImportMsg');
      if (r) msg('bpImportMsg', okMsg('اتضاف ' + fmt(r.added) + ' سؤال' +
        (r.errors && r.errors.length ? ' — واترفض ' + fmt(r.errors.length) + ': ' +
          r.errors.slice(0, 5).map(e => '#' + e.index + ' ' + e.error).join('؛ ') : '')));
    });
    on('bpAdd', () => act({ action: 'question-add', question: {
      subject: val('bpAddSubject'), path: val('bpAddPath'), difficulty: val('bpAddDiff'),
      question: val('bpAddQ'), options: [1, 2, 3, 4].map(i => val('bpAddO' + i)),
      correct: parseInt(val('bpAddCorrect'), 10) - 1, explanation: val('bpAddExpl') } },
      'bpAddMsg', 'اتضاف السؤال لبنك المنصة ✓'));
    let delPage = 1, trashPage = 1;
    const browse = async () => {
      try {
        const qs = new URLSearchParams({ subject: val('bpDelSubject'), path: val('bpDelPath'),
          q: val('bpDelSearch'), page: delPage });
        const r = await api('/api/admin/panel/questions?' + qs, { headers: ctx.headers() });
        msg('bpDelList', '<p class="muted">الكل: ' + fmt(r.total) + ' — صفحة ' + fmt(r.page) + '/' + fmt(r.pages) + '</p>' +
          r.questions.map(q => '<div class="panel-item"><b dir="ltr">' + esc(q.key) + '</b> — ' +
            esc(q.lessonName || q.path) + '<br>' + esc(q.question) +
            '<div class="row"><button class="btn ghost small" data-q-del="' + esc(q.key) +
            '" type="button">🗑️ حذف للسلة</button></div></div>').join('') +
          '<div class="row"><button class="btn ghost small" id="bpDelPrev" type="button">⬅️ السابق</button>' +
          '<button class="btn ghost small" id="bpDelNext" type="button">التالي ➡️</button></div>');
        main.querySelectorAll('[data-q-del]').forEach(b => b.onclick = async () => {
          if (!confirm('تنقل السؤال ده لسلة المحذوفات؟')) return;
          await act({ action: 'question-delete', key: b.dataset.qDel, confirm: true },
            'bpDelMsg', 'اتنقل للسلة ✓');
        });
        on('bpDelPrev', () => { if (delPage > 1) { delPage--; browse(); } });
        on('bpDelNext', () => { delPage++; browse(); });
      } catch (e) { msg('bpDelMsg', errBox(e)); }
    };
    const browseTrash = async () => {
      try {
        const r = await api('/api/admin/panel/trash?page=' + trashPage, { headers: ctx.headers() });
        msg('bpDelList', '<p class="muted">في السلة: ' + fmt(r.total) + ' — صفحة ' + fmt(r.page) + '/' + fmt(r.pages) + '</p>' +
          r.trash.map(t => '<div class="panel-item"><b dir="ltr">' + esc(t.key) + '</b> — ' +
            esc(t.subjectName) + '<br>' + esc(t.question.q) +
            '<div class="row"><button class="btn cyan small" data-trash-restore="' + esc(t.key) +
            '" type="button">♻️ استرجاع</button>' +
            '<button class="btn ghost small" data-trash-purge="' + esc(t.key) +
            '" type="button">🔥 حذف نهائي</button></div></div>').join('') +
          '<div class="row"><button class="btn cyan small" id="bpTrashRestoreAll" type="button">♻️ استرجاع الكل</button>' +
          '<button class="btn ghost small" id="bpTrashEmpty" type="button">🔥 تفريغ السلة نهائياً</button>' +
          '<button class="btn ghost small" id="bpTrashPrev" type="button">⬅️ السابق</button>' +
          '<button class="btn ghost small" id="bpTrashNext" type="button">التالي ➡️</button></div>');
        main.querySelectorAll('[data-trash-restore]').forEach(b => b.onclick = () =>
          act({ action: 'trash-restore', key: b.dataset.trashRestore }, 'bpDelMsg', 'استرجع ✓'));
        main.querySelectorAll('[data-trash-purge]').forEach(b => b.onclick = async () => {
          if (!confirm('حذف نهائي من غير رجعة؟')) return;
          await act({ action: 'trash-purge', key: b.dataset.trashPurge, confirm: true },
            'bpDelMsg', 'اتحذف نهائياً');
        });
        on('bpTrashRestoreAll', () => act({ action: 'trash-restore-all', confirm: true },
          'bpDelMsg', 'استرجع الكل ✓'));
        on('bpTrashEmpty', async () => {
          if (!confirm('تفريغ السلة نهائياً (لا رجعة)؟')) return;
          await act({ action: 'trash-empty', confirm: true }, 'bpDelMsg', 'اتفرغت السلة');
        });
        on('bpTrashPrev', () => { if (trashPage > 1) { trashPage--; browseTrash(); } });
        on('bpTrashNext', () => { trashPage++; browseTrash(); });
      } catch (e) { msg('bpDelMsg', errBox(e)); }
    };
    on('bpDelBrowse', () => { delPage = 1; browse(); });
    on('bpTrashBrowse', () => { trashPage = 1; browseTrash(); });
    on('bpDelSection', async () => {
      if (!confirm('تنقل كل أسئلة القسم المحدد لسلة المحذوفات؟')) return;
      const r = await act({ action: 'question-delete-section', subject: val('bpDelSubject'),
        path: val('bpDelPath'), confirm: true }, 'bpDelMsg');
      if (r) msg('bpDelMsg', okMsg('اتنقل ' + fmt(r.moved) + ' سؤال للسلة ✓'));
    });
    on('bpWipeAll', async () => {
      if (!confirm('مسح كل أسئلة المنصة عن الطلاب؟ تقدر تسترجع الكل بعدها.')) return;
      await act({ action: 'bank-hide-all', confirm: true, confirmText: val('bpWipeText') },
        'bpDelMsg', 'اتخفت كل الأسئلة — الاسترجاع من السلة');
    });
    on('bpRestoreAll', () => act({ action: 'bank-restore-all', confirm: true },
      'bpDelMsg', 'رجعت كل الأسئلة ✓'));

    on('bpPubNow', async () => {
      const r = await act({ action: 'publish-now', subject: val('bpPubSubject'),
        path: val('bpPubPath'), difficulty: val('bpPubDiff'),
        count: parseInt(val('bpPubCount'), 10) || 1, mode: val('bpPubMode') }, 'bpPubMsg');
      if (r) msg('bpPubMsg', okMsg('اتنشر ' + fmt((r.sent || []).length) + ' Poll' +
        ((r.failed || []).length ? ' — وفشل ' + fmt(r.failed.length) : '')));
    });
    const pubSettings = (extra) => act({ action: 'publish-settings',
      auto: { enabled: checked('bpAutoOn'), intervalMin: parseInt(val('bpAutoInterval'), 10) || 60,
        count: parseInt(val('bpAutoCount'), 10) || 1, subject: val('bpAutoSubject'),
        target: val('bpAutoTarget'), targetIds: [] },
      explanationReply: { enabled: checked('bpReplyOn'),
        delaySec: parseInt(val('bpReplyDelay'), 10) || 60 },
      vote: { subjectMinutes: parseInt(val('bpVoteM1'), 10) || 5,
        questionMinutes: parseInt(val('bpVoteM2'), 10) || 5, targetIds: [] },
      ...(extra || {}) }, 'bpPubMsg', 'اتحفظت إعدادات النشر ✓');
    on('bpPubSettings', () => pubSettings());
    on('bpPubResetHist', () => pubSettings({ resetHistory: true }));
    on('bpVoteStart', async () => { await pubSettings(); await act(
      { action: 'publish-vote-start' }, 'bpPubMsg', 'اتبدأ التصويت ✓'); });
    on('bpSchedAdd', () => act({ action: 'publish-schedule',
      runAt: val('bpSchedAt') ? new Date(val('bpSchedAt')).toISOString() : '',
      subject: val('bpSchedSubject'), count: parseInt(val('bpSchedCount'), 10) || 1,
      mode: 'all' }, 'bpPubMsg', 'اتضافت الجدولة ✓'));
    main.querySelectorAll('[data-sched-cancel]').forEach(b => b.onclick = () =>
      act({ action: 'publish-schedule-cancel', id: b.dataset.schedCancel },
        'bpPubMsg', 'اتلغت الجدولة'));

    on('bpBcSend', async () => {
      const r = await act({ action: 'broadcast-mode', mode: val('bpBcMode'),
        targetId: val('bpBcTarget'), title: val('bpBcTitle'), body: val('bpBcBody'),
        bot: checked('bpBcBot') }, 'bpBcMsg');
      if (r) msg('bpBcMsg', okMsg('اتنفذت الإذاعة ✓'));
    });
    main.querySelectorAll('[data-bcast-del]').forEach(b => b.onclick = async () => {
      if (!confirm('تحذف البث ده من كل الوجهات؟')) return;
      await act({ action: 'broadcast-delete', id: b.dataset.bcastDel, confirm: true },
        'bpBcMsg', 'اتحذف البث');
    });

    on('bpChatAdd', () => act({ action: 'chat-add', title: val('bpChatTitle'),
      id: val('bpChatId'), type: val('bpChatType'), link: val('bpChatLink') },
      'bpChatMsg', 'اتربطت الوجهة ✓'));
    main.querySelectorAll('[data-chat-remove]').forEach(b => b.onclick = async () => {
      if (!confirm('تلغي ربط الوجهة دي من اللوحة؟')) return;
      await act({ action: 'chat-remove', id: b.dataset.chatRemove, confirm: true },
        'bpChatMsg', 'اتلغى الربط');
    });
    main.querySelectorAll('[data-chat-test]').forEach(b => b.onclick = async () => {
      const r = await act({ action: 'chat-test', chatId: b.dataset.chatTest }, 'bpChatMsg');
      if (r && r.chat) msg('bpChatMsg', okMsg('الربط شغال: ' + r.chat.title + ' (' + r.chat.type + ')'));
    });
    main.querySelectorAll('[data-chat-op]').forEach(b => b.onclick = async () => {
      const op = b.dataset.chatOp, chatId = b.dataset.chatId;
      const userInput = main.querySelector('[data-chat-user="' + CSS.escape(chatId) + '"]');
      if (!confirm('تنفذ الإجراء ده في تيليجرام فعلاً؟')) return;
      await act({ action: 'chat-moderate', op, chatId,
        userId: userInput ? userInput.value : '', confirm: true },
        'bpChatMsg', 'اتنفذ في تيليجرام ✓');
    });

    on('bpPkgSave', () => act({ action: 'user-package', id: val('bpPkgUser'),
      packageName: val('bpPkgName'), days: parseInt(val('bpPkgDays'), 10) || 0,
      pointsDelta: parseInt(val('bpPkgPoints'), 10) || 0 },
      'bpPkgMsg', 'اتحفظت الباقة / النقاط ✓'));

    const adminPerms = () => [...main.querySelectorAll('[data-admin-perm]')]
      .filter(x => x.checked).map(x => x.dataset.adminPerm);
    on('bpAdminAll', () => main.querySelectorAll('[data-admin-perm]')
      .forEach(x => { x.checked = true; }));
    on('bpAdminSave', () => act({ action: 'admin-upsert', id: val('bpAdminId'),
      name: val('bpAdminName'), username: val('bpAdminUser'), permissions: adminPerms() },
      'bpAdminMsg', 'اتحفظ الأدمن وصلاحياته ✓'));
    main.querySelectorAll('[data-admin-edit]').forEach(b => b.onclick = () => {
      const a = (d.panel.admins || []).find(x => x.id === b.dataset.adminEdit);
      if (!a) return;
      document.getElementById('bpAdminId').value = a.id;
      document.getElementById('bpAdminName').value = a.name;
      document.getElementById('bpAdminUser').value = a.username || '';
      main.querySelectorAll('[data-admin-perm]').forEach(x => {
        x.checked = a.permissions.includes(x.dataset.adminPerm); });
      document.getElementById('panel-admins').scrollIntoView({ behavior: 'smooth' });
    });
    main.querySelectorAll('[data-admin-remove]').forEach(b => b.onclick = async () => {
      if (!confirm('تنزّل الأدمن ده نهائياً؟')) return;
      await act({ action: 'admin-remove', id: b.dataset.adminRemove, confirm: true },
        'bpAdminMsg', 'اتنزّل الأدمن');
    });

    on('bpButtonsSave', () => {
      const labels = {}, hidden = {};
      main.querySelectorAll('[data-btn-label]').forEach(x => {
        if (x.value.trim()) labels[x.dataset.btnLabel] = x.value.trim(); });
      main.querySelectorAll('[data-btn-hidden]').forEach(x => {
        if (x.checked) hidden[x.dataset.btnHidden] = true; });
      return act({ action: 'buttons-save', labels, hidden },
        'bpButtonsMsg', 'اتحفظت الأزرار ✓');
    });
    on('bpCustomAdd', () => act({ action: 'button-custom-add',
      label: val('bpCustomLabel'), type: val('bpCustomType'), payload: val('bpCustomPayload') },
      'bpButtonsMsg', 'اتضاف الزر المخصص ✓'));
    main.querySelectorAll('[data-custom-del]').forEach(b => b.onclick = async () => {
      if (!confirm('تحذف الزر المخصص ده؟')) return;
      await act({ action: 'button-custom-delete', key: b.dataset.customDel, confirm: true },
        'bpButtonsMsg', 'اتحذف الزر');
    });

    main.querySelectorAll('[data-qstyle]').forEach(b => b.onclick = () =>
      act({ action: 'quiz-style', style: b.dataset.qstyle }, 'bpStyleMsg', 'اتغير شكل الأسئلة ✓'));
    on('bpFsubAdd', () => {
      const box = document.getElementById('bpFsubChats');
      const div = document.createElement('div');
      div.className = 'panel-item'; div.setAttribute('data-fsub-row', '');
      div.innerHTML = '<div class="row">' +
        '<div><label class="f">الاسم</label><input class="in" data-fsub-title></div>' +
        '<div><label class="f">🆔 Chat ID / @يوزر</label><input class="in" data-fsub-id dir="ltr"></div>' +
        '<div><label class="f">🔗 الرابط</label><input class="in" data-fsub-link dir="ltr"></div>' +
        '<div><label class="f">✏️ اسم الزر</label><input class="in" data-fsub-btn></div></div>';
      box.appendChild(div);
    });
    main.querySelectorAll('[data-fsub-del]').forEach(b => b.onclick = () => {
      const row = b.closest('[data-fsub-row]'); if (row) row.remove();
    });
    on('bpFsubSave', () => {
      const chats = [...main.querySelectorAll('[data-fsub-row]')].map(row => ({
        title: row.querySelector('[data-fsub-title]').value,
        id: row.querySelector('[data-fsub-id]').value,
        link: row.querySelector('[data-fsub-link]').value,
        buttonLabel: row.querySelector('[data-fsub-btn]').value }));
      return act({ action: 'fsub-save', enabled: checked('bpFsubOn'),
        requiredCount: parseInt(val('bpFsubCount'), 10) || 0,
        message: val('bpFsubMsg'), verifyLabel: val('bpFsubVerify'), chats },
        'bpFsubMsgBox', 'اتحفظ الاشتراك الإجباري ✓');
    });
    on('bpLibSave', () => act({ action: 'library-save', enabled: checked('bpLibOn'),
      telegramEnabled: false }, 'bpLibMsg', 'اتحفظت المكتبة ✓'));
    on('bpPomoSave', () => act({ action: 'pomodoro-save', enabled: checked('bpPomoOn'),
      groupsEnabled: checked('bpPomoGroups'),
      focusMinutes: parseInt(val('bpPomoFocus'), 10) || 25,
      breakMinutes: parseInt(val('bpPomoBreak'), 10) || 5 }, 'bpPomoMsg', 'اتحفظ البومودورو ✓'));
    on('bpSumSave', () => act({ action: 'summaries-save', enabled: checked('bpSumOn'),
      hiddenSubjects: val('bpSumHidden').split(',').map(x => x.trim()).filter(Boolean) },
      'bpSumMsg', 'اتحفظت الملخصات ✓'));
    on('bpProtSave', () => act({ action: 'protection-toggle', enabled: checked('bpProtOn') },
      'bpProtMsg', 'اتحفظت الحماية ✓'));
    on('bpLinkSave', () => act({ action: 'platform-link', url: val('bpPlatformLink') },
      'bpLinkMsg', 'اتحفظ رابط المنصة ✓'));
    on('bpCleanupPreview', async () => {
      const r = await act({ action: 'cleanup-duplicates', preview: true }, 'bpCleanupMsg');
      if (r) msg('bpCleanupMsg', okMsg('المكرر الحرفي: ' + fmt(r.duplicates) + ' سؤال'));
    });
    on('bpCleanupRun', async () => {
      if (!confirm('تنقل الأسئلة المكررة للسلة؟')) return;
      const r = await act({ action: 'cleanup-duplicates', confirm: true }, 'bpCleanupMsg');
      if (r) msg('bpCleanupMsg', okMsg('اتنقل ' + fmt(r.moved) + ' سؤال مكرر للسلة ✓'));
    });
    on('bpBackupCreate', () => act({ action: 'backup-create' },
      'bpBackupMsg', 'اتعملت نقطة استرجاع ✓'));
    on('bpBackupDownload', async () => {
      try {
        const r = await fetch('/api/admin/panel/backup.json', { headers: ctx.headers() });
        if (!r.ok) throw new Error('تعذر تنزيل النسخة');
        const blob = await r.blob();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'qbank-backup.json'; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        msg('bpBackupMsg', okMsg('نزلت النسخة الاحتياطية ✓'));
      } catch (e) { msg('bpBackupMsg', errBox(e)); }
    });
    main.querySelectorAll('[data-backup-restore]').forEach(b => b.onclick = async () => {
      if (!confirm('تسترجع النسخة دي؟ هيتعمل نسخة من الحالة الحالية الأول.')) return;
      await act({ action: 'backup-restore', id: b.dataset.backupRestore, confirm: true },
        'bpBackupMsg', 'استرجعت النسخة ✓');
    });
  };
})();

/* ================= تحفيظ القرآن + أسئلة الدين (no AI) =================
   Tracking only: plans, daily portions, 1/3/7-day reviews, typed
   recitation graded server-side against the bundled Uthmani text,
   optional browser speech recognition (falls back to typing),
   deterministic تدريب حفظ questions, and the religion question bank
   (honest empty state until Seif's files are imported). */
(function quranMemReligion() {
  const AYAH_COUNTS_C = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  const refLabel = (r) => 'سورة ' + SURAH_NAMES[r.surah - 1] + ' — آية ' + fmt(r.ayah);
  const refsLabel = (refs) => {
    if (!refs || !refs.length) return 'مفيش ورد';
    const bySurah = {};
    for (const r of refs) (bySurah[r.surah] = bySurah[r.surah] || []).push(r.ayah);
    return Object.entries(bySurah).map(([s, list]) =>
      'سورة ' + SURAH_NAMES[s - 1] + ' ' + fmt(Math.min(...list)) +
      (list.length > 1 ? '–' + fmt(Math.max(...list)) : '')).join(' + ');
  };
  const localFallback = {
    load() { return store.get('quranMemLocal', { plans: [], progress: {}, mistakes: {}, streak: 0 }); },
    save(d) { store.set('quranMemLocal', d); },
  };
  let ayahAudio = null;
  function playAyah(url, repeat) {
    if (!ayahAudio) { ayahAudio = document.createElement('audio'); ayahAudio.preload = 'auto'; }
    let left = Math.max(1, repeat || 1);
    ayahAudio.onended = () => { if (--left > 0) { ayahAudio.currentTime = 0; ayahAudio.play().catch(() => {}); } };
    ayahAudio.src = url;
    return ayahAudio.play();
  }
  function playRefs(refs, ayahs, repeatEach) {
    const urls = ayahs.map(a => a.audio).filter(Boolean);
    if (!urls.length) return Promise.reject(new Error('صوت الآيات مش متاح دلوقتي'));
    let i = 0, left = Math.max(1, repeatEach || 1);
    if (!ayahAudio) { ayahAudio = document.createElement('audio'); ayahAudio.preload = 'auto'; }
    return new Promise((resolve, reject) => {
      ayahAudio.onended = () => {
        if (--left > 0) { ayahAudio.currentTime = 0; ayahAudio.play().catch(reject); return; }
        i++; left = Math.max(1, repeatEach || 1);
        if (i >= urls.length) return resolve();
        ayahAudio.src = urls[i]; ayahAudio.play().catch(reject);
      };
      ayahAudio.onerror = () => reject(new Error('تعذر تشغيل صوت الآية — جرّب تلاوة السورة كاملة من قسم القرآن'));
      ayahAudio.src = urls[0]; ayahAudio.play().catch(reject);
    });
  }

  async function viewQuranMem() {
    loading('بنحمّل خطة التحفيظ…');
    let state;
    try { state = await api('/api/quran-mem/state'); }
    catch (e) {
      if (e && e.data && e.data.sectionLocked) return viewSectionLocked('quranmem');
      main.innerHTML = head('تحفيظ القرآن') + errBox(e) +
        '<button class="btn ghost" data-go="home">رجوع للرئيسية</button></div>';
      return;
    }
    const dash = state.dashboard || localFallback.load();
    const plans = dash.plans || [];
    const due = dash.due || [];
    const weak = dash.weak || [];
    const trackCard = (t) => '<div class="panel qm-track' +
      (state.suggestedTrack === t.id ? ' on' : '') + '"><h3 class="admin-h">' + esc(t.title) +
      (state.suggestedTrack === t.id ? ' <span class="chip">المقترح ليك</span>' : '') + '</h3>' +
      t.parts.map(p => '<div class="kv"><span>' + esc(p.label) + '</span><b>' + esc(p.note) + '</b></div>').join('') +
      '<p class="muted">الإجمالي ' + fmt(t.total) + ' آية</p>' +
      '<div class="row"><div><label class="f">أخلص في كام يوم؟</label>' +
      '<input class="in" type="number" min="1" max="365" value="' + (t.id === 'amma' ? 14 : 90) +
      '" id="qmDays-' + t.id + '"></div>' +
      '<div><label class="f">أو كام آية في اليوم؟</label>' +
      '<input class="in" type="number" min="1" max="100" placeholder="اختياري" id="qmPer-' + t.id + '"></div></div>' +
      '<button class="btn gold" data-qm-plan="' + t.id + '">ابدأ خطة المقرر</button></div>';
    const planCard = (p) => '<div class="panel qm-plan"><h3 class="admin-h">' + esc(p.title) +
      (p.paused ? ' <span class="chip">متوقفة</span>' : '') + '</h3>' +
      '<div class="goalbar"><i id="ceProgress" style="width:' + p.pct + '%"></i></div>' +
      '<div class="kv"><span>التقدم</span><b>' + fmt(p.done) + '/' + fmt(p.total) +
      ' آية — ' + fmt(p.pct) + '٪</b></div>' +
      '<div class="kv"><span>ورد النهارده</span><b>' + esc(refsLabel(p.today)) + '</b></div>' +
      '<div class="kv"><span>مراجعات مستحقة</span><b>' + fmt(p.dueCount) + ' آية</b></div>' +
      '<div class="kv"><span>ميعاد الختام</span><b>' + esc(p.finishDate) + '</b></div>' +
      '<div class="row">' +
      (p.today && p.today.length
        ? '<button class="btn gold small" data-qm-session="' + esc(p.id) + '">ابدأ ورد النهارده</button>' : '') +
      '<button class="btn cyan small" data-qm-training="' + esc(p.id) + '">تدريب حفظ</button>' +
      '<button class="btn ghost small" data-qm-pause="' + esc(p.id) + '">' +
      (p.paused ? 'استئناف' : 'إيقاف مؤقت') + '</button>' +
      '<button class="btn ghost small" data-qm-edit="' + esc(p.id) + '">تعديل الخطة</button>' +
      '<button class="btn ghost small" data-qm-delete="' + esc(p.id) + '">حذف</button></div>' +
      '<div id="qmEdit-' + esc(p.id) + '"></div></div>';
    main.innerHTML = head('تحفيظ القرآن',
      'متابعة حفظ من غير AI: ورد يومي، تسميع وتصحيح، ومراجعة بعد يوم و٣ و٧ أيام.' +
      (state.premium ? ' القسم ده مميز.' : '')) +
      '<section class="statstrip"><div class="statcells">' +
      '<div class="statcell"><b>' + fmt(dash.streak || 0) + ' ' + icon('flame') + '</b><span>أيام متتالية</span></div>' +
      '<div class="statcell"><b>' + fmt(due.length) + '</b><span>مراجعة مستحقة</span></div>' +
      '<div class="statcell"><b>' + fmt(weak.length) + '</b><span>آية ضعيفة</span></div>' +
      '<div class="statcell"><b>' + fmt(plans.length) + '</b><span>خطة شغالة</span></div>' +
      '</div></section>' +
      (due.length ? '<div class="panel"><h3 class="admin-h">🔁 مراجعة النهارده (' + fmt(due.length) + ' آية)</h3>' +
        '<p class="muted">' + esc(refsLabel(due.slice(0, 20))) + '</p>' +
        '<button class="btn gold" id="qmReviewBtn">ابدأ المراجعة</button></div>' : '') +
      (weak.length ? '<div class="panel"><h3 class="admin-h">⚠️ آيات بتغلط فيها</h3>' +
        weak.slice(0, 10).map(w => '<div class="kv"><span>' + esc(refLabel(w)) +
          '</span><b>غلطت ' + fmt(w.count) + ' مرة</b></div>').join('') +
        '<button class="btn cyan" id="qmWeakBtn">راجع الآيات الضعيفة</button></div>' : '') +
      (plans.length ? plans.map(planCard).join('')
        : '<div class="panel center"><p class="muted">لسه معندكش خطة حفظ — اختار المقرر عليك أو حفظ حر تحت وابدأ النهارده.</p></div>') +
      '<h3 class="group-title"><span class="group-bar"></span>المقرر عليك</h3>' +
      state.tracks.map(trackCard).join('') +
      '<div class="panel"><h3 class="admin-h">حفظ حر / مراجعة المحفوظ القديم</h3>' +
      '<label class="f">النوع</label><select class="in" id="qmFreeType">' +
      '<option value="free">حفظ حر — أي سورة</option>' +
      '<option value="review">مراجعة المحفوظ القديم</option></select>' +
      '<label class="f">السورة</label><select class="in" id="qmFreeSurah">' +
      state.surahs.map(s => '<option value="' + s.n + '">' + fmt(s.n) + ' — سورة ' +
        esc(s.name) + ' (' + fmt(s.ayahs) + ' آية)</option>').join('') + '</select>' +
      '<div class="row"><div><label class="f">من آية</label>' +
      '<input class="in" type="number" id="qmFreeFrom" min="1" value="1"></div>' +
      '<div><label class="f">لآية</label><input class="in" type="number" id="qmFreeTo" min="1" value="7"></div></div>' +
      '<div class="row"><div><label class="f">أخلص في كام يوم؟</label>' +
      '<input class="in" type="number" id="qmFreeDays" min="1" max="365" value="7"></div>' +
      '<div><label class="f">أو كام آية في اليوم؟</label>' +
      '<input class="in" type="number" id="qmFreePer" min="1" max="100" placeholder="اختياري"></div></div>' +
      '<button class="btn gold" id="qmFreeBtn">ابدأ الخطة</button><div id="qmMsg"></div></div>' +
      '<div class="panel"><h3 class="admin-h">📿 أسئلة الدين</h3>' +
      '<p class="muted">أسئلة التربية الدينية والمواد الشرعية منظمة بالنظام والمادة والدرس.</p>' +
      '<button class="btn cyan" data-go="religion">افتح أسئلة الدين</button></div></div>';
    const msg = (html) => { const el = $('#qmMsg'); if (el) el.innerHTML = html; };
    const createPlan = async (body) => {
      try {
        await post('/api/quran-mem/plan', body);
        sectionAccessCache = null;
        viewQuranMem();
      } catch (e) {
        if (e.status === 401) msg(errBox('افتح المنصة من بوت تيليجرام عشان خطتك تتحفظ على حسابك.'));
        else msg(errBox(e));
      }
    };
    main.querySelectorAll('[data-qm-plan]').forEach(b => b.onclick = () => {
      const t = b.dataset.qmPlan;
      const per = parseInt(($('#qmPer-' + t) || {}).value, 10);
      createPlan({ track: t, days: parseInt(($('#qmDays-' + t) || {}).value, 10) || 14,
        perDay: per > 0 ? per : undefined });
    });
    $('#qmFreeSurah').onchange = (e) => {
      const n = +e.target.value;
      $('#qmFreeTo').value = AYAH_COUNTS_C[n - 1];
      $('#qmFreeTo').max = AYAH_COUNTS_C[n - 1];
    };
    $('#qmFreeBtn').onclick = () => {
      const per = parseInt($('#qmFreePer').value, 10);
      createPlan({ track: $('#qmFreeType').value, surah: +$('#qmFreeSurah').value,
        from: +$('#qmFreeFrom').value, to: +$('#qmFreeTo').value,
        days: parseInt($('#qmFreeDays').value, 10) || 7, perDay: per > 0 ? per : undefined });
    };
    main.querySelectorAll('[data-qm-session]').forEach(b => b.onclick = () => {
      const p = plans.find(x => x.id === b.dataset.qmSession);
      if (p) quranSession(p.today, false, p.title);
    });
    main.querySelectorAll('[data-qm-training]').forEach(b => b.onclick = () => {
      const p = plans.find(x => x.id === b.dataset.qmTraining);
      if (!p) return;
      const refs = (p.today && p.today.length) ? p.today : due.slice(0, 20);
      if (!refs.length) { msg(errBox('مفيش آيات للتدريب دلوقتي — ابدأ ورد النهارده الأول.')); return; }
      quranTraining(refs);
    });
    main.querySelectorAll('[data-qm-pause]').forEach(b => b.onclick = async () => {
      const p = plans.find(x => x.id === b.dataset.qmPause);
      try { await post('/api/quran-mem/plan', { action: p && p.paused ? 'resume' : 'pause', id: b.dataset.qmPause }); viewQuranMem(); }
      catch (e) { msg(errBox(e)); }
    });
    main.querySelectorAll('[data-qm-delete]').forEach(b => b.onclick = async () => {
      if (!confirm('تحذف الخطة دي؟ تقدم الآيات المحفوظة هيفضل متسجل.')) return;
      try { await post('/api/quran-mem/plan', { action: 'delete', id: b.dataset.qmDelete }); viewQuranMem(); }
      catch (e) { msg(errBox(e)); }
    });
    main.querySelectorAll('[data-qm-edit]').forEach(b => b.onclick = () => {
      const p = plans.find(x => x.id === b.dataset.qmEdit);
      const box = $('#qmEdit-' + b.dataset.qmEdit);
      if (!p || !box) return;
      box.innerHTML = '<div class="row"><div><label class="f">أيام الخطة</label>' +
        '<input class="in" type="number" min="1" max="365" value="' + p.days + '" id="qmEditDays"></div>' +
        '<div><label class="f">أو آيات في اليوم</label>' +
        '<input class="in" type="number" min="1" max="100" value="' + p.perDay + '" id="qmEditPer"></div></div>' +
        '<button class="btn cyan small" id="qmEditSave">حفظ التعديل</button>';
      $('#qmEditSave').onclick = () => createPlan({ id: p.id, track: p.track, surah: p.surah,
        from: p.from, to: p.to, startDate: p.startDate,
        days: parseInt($('#qmEditDays').value, 10) || p.days,
        perDay: parseInt($('#qmEditPer').value, 10) || undefined });
    });
    const reviewBtn = $('#qmReviewBtn');
    if (reviewBtn) reviewBtn.onclick = () => quranSession(due.slice(0, 30), true, 'مراجعة الحفظ');
    const weakBtn = $('#qmWeakBtn');
    if (weakBtn) weakBtn.onclick = () => quranSession(weak.slice(0, 20), true, 'الآيات الضعيفة');
  }

  async function fetchAyahs(refs) {
    const bySurah = {};
    for (const r of refs) (bySurah[r.surah] = bySurah[r.surah] || []).push(r.ayah);
    const out = [];
    for (const [surah, list] of Object.entries(bySurah)) {
      const from = Math.min(...list), to = Math.max(...list);
      const d = await api('/api/quran-mem/text?surah=' + surah + '&from=' + from + '&to=' + to);
      for (const a of d.ayahs) if (list.includes(a.ayah)) out.push(a);
    }
    return out.sort((a, b) => (a.surah - b.surah) || (a.ayah - b.ayah));
  }

  async function quranSession(refs, isReview, title) {
    loading('بنجهز الآيات…');
    let ayahs;
    try { ayahs = await fetchAyahs(refs); }
    catch (e) {
      main.innerHTML = head(title || 'جلسة حفظ') + errBox(e) +
        '<button class="btn ghost" data-go="quranmem">رجوع للتحفيظ</button></div>';
      return;
    }
    let hideLevel = 0; /* 0 full, 1 some words, 2 half, 3 all hidden */
    const hideText = (text) => {
      const words = text.split(/\s+/).filter(Boolean);
      if (hideLevel === 0) return esc(text);
      return words.map((w, i) => {
        const hide = hideLevel === 3 || (hideLevel === 1 && i % 3 === 2) ||
          (hideLevel === 2 && i % 2 === 1);
        return hide ? '<span class="qm-hidden">••••</span>' : esc(w);
      }).join(' ');
    };
    const draw = () => {
      main.innerHTML = head(title || 'جلسة حفظ',
        (isReview ? 'مراجعة' : 'ورد جديد') + ' — ' + esc(refsLabel(refs)) +
        '. اسمع وكرر، اخفي الكلمات تدريجياً، وبعدين سمّع.') +
        '<div class="panel"><div class="row">' +
        '<button class="btn cyan small" id="qmListen">▶ اسمع الآيات</button>' +
        '<button class="btn ghost small" id="qmListen3">كرر كل آية ٣ مرات</button>' +
        '<button class="btn ghost small" data-go="quran">تلاوة السورة كاملة</button></div>' +
        '<label class="f">إخفاء الكلمات</label><div class="row">' +
        ['النص كامل', 'اخفي كلمات', 'اخفي النص', 'اخفي الكل'].map((label, i) =>
          '<button class="btn small ' + (hideLevel === i ? 'gold' : 'ghost') +
          '" data-qm-hide="' + i + '">' + label + '</button>').join('') + '</div>' +
        '<div class="qm-ayahs">' + ayahs.map((a, i) =>
          '<div class="qm-ayah"><span class="qm-ayah-no">' + fmt(a.ayah) + '</span>' +
          '<p class="qm-ayah-text">' + hideText(a.text) + '</p>' +
          '<button class="btn ghost small" data-qm-ayah-audio="' + i + '">▶ اسمع الآية</button>' +
          (i + 1 < ayahs.length
            ? '<button class="btn ghost small" data-qm-link="' + i + '">اربطها باللي بعدها</button>' : '') +
          '</div>').join('') + '</div></div>' +
        '<div class="panel"><h3 class="admin-h">🎙️ التسميع</h3>' +
        '<p class="muted">اكتب الآيات من حفظك، أو دوس ميكروفون وسمّع بصوتك لو جهازك بيدعم. النجاح من ٩٠٪.</p>' +
        '<textarea class="in qm-recite" id="qmTyped" rows="6" placeholder="اكتب التسميع هنا…"></textarea>' +
        '<div class="row"><button class="btn gold" id="qmGrade">صحح التسميع</button>' +
        '<button class="btn cyan" id="qmMic">🎙️ سمّع بصوتك</button>' +
        '<button class="btn ghost" data-go="quranmem">رجوع للخطة</button></div>' +
        '<div id="qmResult"></div></div></div>';
      $('#qmListen').onclick = () => playRefs(refs, ayahs, 1).catch(e => { $('#qmResult').innerHTML = errBox(e); });
      $('#qmListen3').onclick = () => playRefs(refs, ayahs, 3).catch(e => { $('#qmResult').innerHTML = errBox(e); });
      main.querySelectorAll('[data-qm-hide]').forEach(b => b.onclick = () => {
        hideLevel = +b.dataset.qmHide; draw();
      });
      main.querySelectorAll('[data-qm-ayah-audio]').forEach(b => b.onclick = () => {
        const a = ayahs[+b.dataset.qmAyahAudio];
        if (a && a.audio) playAyah(a.audio, 3).catch(() => {});
      });
      main.querySelectorAll('[data-qm-link]').forEach(b => b.onclick = async () => {
        const i = +b.dataset.qmLink;
        try { await playRefs(refs.slice(i, i + 2), ayahs.slice(i, i + 2), 2); } catch {}
      });
      $('#qmMic').onclick = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const result = $('#qmResult');
        if (!SR) {
          result.innerHTML = errBox('التسميع الصوتي مش مدعوم على جهازك — اكتب التسميع وهيتصحح بنفس الطريقة.');
          return;
        }
        const rec = new SR();
        rec.lang = 'ar-EG'; rec.interimResults = true; rec.continuous = true;
        let finalText = '';
        rec.onresult = (ev) => {
          let interim = '';
          for (const r of ev.results) {
            if (r.isFinal) finalText += r[0].transcript + ' ';
            else interim += r[0].transcript;
          }
          $('#qmTyped').value = (finalText + interim).trim();
        };
        rec.onerror = () => {
          result.innerHTML = errBox('الميكروفون مش متاح أو الإذن اترفض — اكتب التسميع بدل الصوت.');
        };
        result.innerHTML = '<div class="okbox">🎙️ بسمعك… سمّع الآيات، وبعدين دوس «صحح التسميع».</div>';
        try { rec.start(); } catch { rec.onerror(); }
        setTimeout(() => { try { rec.stop(); } catch {} }, 120000);
      };
      $('#qmGrade').onclick = async () => {
        const typed = $('#qmTyped').value.trim();
        const result = $('#qmResult');
        if (!typed) { result.innerHTML = errBox('اكتب أو سمّع الأول وبعدين دوس تصحيح.'); return; }
        result.innerHTML = '<p class="muted"><span class="spin"></span> بنصحح…</p>';
        try {
          const d = await post('/api/quran-mem/grade', { refs, typed });
          const g = d.grade;
          let saved = null;
          try {
            saved = await post('/api/quran-mem/complete',
              { refs, score: g.score, review: isReview, weakWords: g.weakWords });
          } catch (e) {
            if (e.status !== 401) throw e;
          }
          result.innerHTML = '<div class="' + (g.passed ? 'okbox' : 'err') + '">' +
            (g.passed ? '✅ أحسنت! ' : 'لسه شوية — ') + 'نتيجتك ' + fmt(g.score) + '٪ (' +
            fmt(g.correct) + '/' + fmt(g.total) + ' كلمة صح)' +
            (g.passed ? ' — المراجعة الجاية بعد يوم، وبعدين ٣، وبعدين ٧ أيام.'
              : ' — محتاج ٩٠٪ عشان تعدي. ركز على الكلمات الحمرا وسمّع تاني.') + '</div>' +
            '<p class="qm-ayah-text qm-diff">' + g.words.map(w =>
              '<span class="' + (w.ok ? 'qm-word-ok' : 'qm-word-bad') + '">' + esc(w.word) + '</span>').join(' ') + '</p>' +
            (saved ? '' : '<p class="muted">تقدمك ما اتحفظش على حساب لأنك مش داخل من البوت — افتح المنصة من تيليجرام عشان المتابعة تتسجل.</p>') +
            '<div class="row"><button class="btn cyan small" id="qmAgain">سمّع تاني</button>' +
            '<button class="btn gold small" data-go="quranmem">رجوع للخطة والمراجعات</button></div>';
          const again = $('#qmAgain');
          if (again) again.onclick = () => { $('#qmTyped').value = ''; $('#qmTyped').focus(); };
        } catch (e) { result.innerHTML = errBox(e); }
      };
    };
    draw();
  }

  async function quranTraining(refs) {
    loading('بنجهز تدريب الحفظ…');
    try {
      const first = refs[0];
      const sameSurah = refs.filter(r => r.surah === first.surah);
      const from = Math.min(...sameSurah.map(r => r.ayah));
      const to = Math.max(...sameSurah.map(r => r.ayah));
      const d = await api('/api/quran-mem/training?surah=' + first.surah +
        '&from=' + from + '&to=' + to + '&count=9');
      runMcqQuiz({
        title: 'تدريب حفظ',
        sub: 'أسئلة من نص الآيات نفسها: أكمل الآية، الآية التالية، ومن أي سورة.',
        questions: d.questions.map(q => ({ question: q.question, options: q.options,
          correct: q.correct, label: q.label,
          explanation: 'سورة ' + SURAH_NAMES[q.surah - 1] + ' — آية ' + fmt(q.ayah) })),
        backView: 'quranmem',
      });
    } catch (e) {
      main.innerHTML = head('تدريب حفظ') + errBox(e) +
        '<button class="btn ghost" data-go="quranmem">رجوع للتحفيظ</button></div>';
    }
  }

  function runMcqQuiz({ title, sub, questions, backView, onSubmit }) {
    if (!questions.length) {
      main.innerHTML = head(title, sub) +
        '<div class="panel center"><p class="muted">مفيش أسئلة مطابقة لاختيارك دلوقتي.</p>' +
        '<button class="btn gold pill" data-go="' + backView + '">رجوع</button></div></div>';
      return;
    }
    let idx = 0;
    const answers = new Array(questions.length).fill(null);
    const drawQ = () => {
      const q = questions[idx];
      main.innerHTML = head(title, sub) +
        '<div class="panel"><div class="kv"><span>' + esc(q.label || '') + '</span><b>سؤال ' +
        fmt(idx + 1) + '/' + fmt(questions.length) + '</b></div>' +
        '<div class="goalbar"><i id="ceProgress" style="width:' + Math.round(idx / questions.length * 100) + '%"></i></div>' +
        '<h3 class="qm-question">' + esc(q.question) + '</h3>' +
        q.options.map((o, i) => '<button type="button" class="list-item qm-option' +
          (answers[idx] === i ? ' on' : '') + '" data-qm-opt="' + i + '"><b>' +
          'أبجد'[i] + '</b><span>' + esc(o) + '</span></button>').join('') +
        '<div class="row">' +
        (idx > 0 ? '<button class="btn ghost small" id="qmPrev">السابق</button>' : '') +
        (idx + 1 < questions.length
          ? '<button class="btn gold small" id="qmNext">التالي</button>'
          : '<button class="btn gold small" id="qmFinish">خلصت — شوف النتيجة</button>') +
        '<button class="btn ghost small" data-go="' + backView + '">خروج</button></div>' +
        '<div id="qmQuizMsg"></div></div></div>';
      main.querySelectorAll('[data-qm-opt]').forEach(b => b.onclick = () => {
        answers[idx] = +b.dataset.qmOpt; drawQ();
      });
      const prev = $('#qmPrev'); if (prev) prev.onclick = () => { idx--; drawQ(); };
      const next = $('#qmNext');
      if (next) next.onclick = () => {
        if (answers[idx] === null) { $('#qmQuizMsg').innerHTML = errBox('اختار إجابة الأول.'); return; }
        idx++; drawQ();
      };
      const finish = $('#qmFinish');
      if (finish) finish.onclick = async () => {
        if (answers.some(a => a === null)) {
          $('#qmQuizMsg').innerHTML = errBox('لسه في أسئلة من غير إجابة — ارجع كملها.');
          return;
        }
        let review = questions.map((q, i) => ({ ...q, chosen: answers[i],
          ok: answers[i] === q.correct }));
        if (onSubmit) {
          try { review = await onSubmit(answers); } catch (e) {
            $('#qmQuizMsg').innerHTML = errBox(e); return;
          }
        }
        const correct = review.filter(r => r.ok).length;
        main.innerHTML = head(title + ' — النتيجة') +
          '<div class="panel center"><h2 class="title">' + fmt(correct) + '/' +
          fmt(review.length) + '</h2><p class="sub">' +
          fmt(Math.round(correct / review.length * 100)) + '٪</p></div>' +
          review.map((r, i) => '<div class="panel"><div class="kv"><span>سؤال ' +
            fmt(i + 1) + '</span><b class="' + (r.ok ? 'qm-ok' : 'qm-bad') + '">' +
            (r.ok ? 'صح' : 'غلط') + '</b></div>' +
            '<h3 class="qm-question">' + esc(r.question) + '</h3>' +
            r.options.map((o, j) => '<div class="list-item qm-option' +
              (j === r.correct ? ' qm-correct' : (j === r.chosen ? ' qm-wrong' : '')) +
              '"><b>' + 'أبجد'[j] + '</b><span>' + esc(o) + '</span></div>').join('') +
            (r.explanation ? '<p class="muted">' + esc(r.explanation) + '</p>' : '') +
            '</div>').join('') +
          '<button class="btn gold" data-go="' + backView + '">رجوع</button></div>';
      };
    };
    drawQ();
  }

  async function viewReligion() {
    loading('بنحمّل أسئلة الدين…');
    let meta;
    try { meta = await api('/api/religion/meta'); }
    catch (e) {
      if (e && e.data && e.data.sectionLocked) return viewSectionLocked('religion');
      main.innerHTML = head('أسئلة الدين') + errBox(e) +
        '<button class="btn ghost" data-go="home">رجوع للرئيسية</button></div>';
      return;
    }
    const total = meta.counts.total;
    const opts = (list, allLabel) => '<option value="">' + allLabel + '</option>' +
      list.map(x => '<option value="' + esc(x) + '">' + esc(x) + '</option>').join('');
    main.innerHTML = head('أسئلة الدين',
      'تربية دينية ومواد شرعية منظمة بالنظام والمادة والوحدة والدرس.' +
      (meta.premium ? ' القسم ده مميز.' : '')) +
      '<section class="statstrip"><div class="statcells">' +
      '<div class="statcell"><b>' + fmt(total) + '</b><span>سؤال</span></div>' +
      '<div class="statcell"><b>' + fmt(meta.counts.bySystem['عام'] || 0) + '</b><span>عام</span></div>' +
      '<div class="statcell"><b>' + fmt(meta.counts.bySystem['أزهر'] || 0) + '</b><span>أزهر</span></div>' +
      '<div class="statcell"><b>' + fmt(meta.mistakes || 0) + '</b><span>غلطة للمراجعة</span></div>' +
      '</div></section>' +
      (total === 0
        ? '<div class="panel center"><h3 class="admin-h">الأسئلة لسه بتتجهز</h3>' +
          '<p class="muted">بنك أسئلة الدين هيتفتح أول ما ملفات الأسئلة تتنظم وتتراجع. ' +
          'لحد ما تجهز، درّب حفظك من قسم تحفيظ القرآن.</p>' +
          '<button class="btn gold pill" data-go="quranmem">روح لتحفيظ القرآن</button></div>'
        : '<div class="panel"><label class="f">النظام</label><select class="in" id="relSystem">' +
          '<option value="">الكل</option><option value="عام"' +
          (meta.branch === 'عام' ? ' selected' : '') + '>عام</option><option value="أزهر"' +
          (meta.branch === 'أزهر' ? ' selected' : '') + '>أزهر</option></select>' +
          '<label class="f">المادة</label><select class="in" id="relSubject">' +
          opts(meta.subjects, 'كل المواد') + '</select>' +
          '<label class="f">الوحدة</label><select class="in" id="relUnit">' +
          opts(meta.units, 'كل الوحدات') + '</select>' +
          '<label class="f">الدرس</label><select class="in" id="relLesson">' +
          opts(meta.lessons, 'كل الدروس') + '</select>' +
          '<label class="f">المصدر</label><select class="in" id="relSourceType">' +
          '<option value="">الكل</option><option value="past">امتحانات سنين سابقة (' + fmt((meta.counts.bySourceType||{}).past||0) + ')</option>' +
          '<option value="practice">تدريب بنفس شكل الامتحان (' + fmt((meta.counts.bySourceType||{}).practice||0) + ')</option></select>' +
          '<div class="row"><div><label class="f">السورة (اختياري)</label>' +
          '<select class="in" id="relSurah"><option value="0">أي سورة</option>' +
          SURAH_NAMES.map((n, i) => '<option value="' + (i + 1) + '">' + fmt(i + 1) +
            ' — ' + esc(n) + '</option>').join('') + '</select></div>' +
          '<div><label class="f">المستوى</label><select class="in" id="relDiff">' +
          '<option value="">كل المستويات</option><option value="easy">سهل</option>' +
          '<option value="med">متوسط</option><option value="hard">صعب</option></select></div>' +
          '<div><label class="f">عدد الأسئلة</label><select class="in" id="relCount">' +
          [5, 10, 20, 30].map(n => '<option value="' + n + '"' +
            (n === 10 ? ' selected' : '') + '>' + fmt(n) + '</option>').join('') +
          '</select></div></div>' +
          '<div class="switch-row"><span>راجع غلطاتي بس</span>' +
          '<input type="checkbox" id="relMistakes"></div>' +
          '<button class="btn gold" id="relStart">ابدأ الاختبار</button>' +
          '<div id="relMsg"></div></div>') +
      '<div class="panel"><h3 class="admin-h">🕌 تحفيظ القرآن</h3>' +
      '<p class="muted">المقرر عليك وحفظ حر مع متابعة ومراجعات.</p>' +
      '<button class="btn cyan" data-go="quranmem">افتح التحفيظ</button></div></div>';
    const start = $('#relStart');
    if (start) start.onclick = async () => {
      const msg = $('#relMsg');
      msg.innerHTML = '<p class="muted"><span class="spin"></span> بنجهز الأسئلة…</p>';
      try {
        const d = await post('/api/religion/quiz', {
          system: $('#relSystem').value, subject: $('#relSubject').value,
          unit: $('#relUnit').value, lesson: $('#relLesson').value,
          surah: +$('#relSurah').value, difficulty: $('#relDiff').value, sourceType: $('#relSourceType').value,
          count: +$('#relCount').value, mistakesOnly: $('#relMistakes').checked,
        });
        if (!d.questions.length) {
          msg.innerHTML = errBox('مفيش أسئلة مطابقة لاختيارك — وسّع الفلاتر شوية.');
          return;
        }
        runMcqQuiz({
          title: 'أسئلة الدين',
          sub: 'اختر الإجابة، والنتيجة والشرح بعد ما تخلص.',
          questions: d.questions.map(q => ({ ...q,
            label: [q.system, q.subject, q.lesson, q.source].filter(Boolean).join(' — ') })),
          backView: 'religion',
          onSubmit: async (answers) => {
            const r = await post('/api/religion/submit', {
              answers: d.questions.map((q, i) => ({ id: q.id, chosen: answers[i] })) });
            return r.review;
          },
        });
      } catch (e) { msg.innerHTML = errBox(e); }
    };
  }

  VIEWS.quranmem = viewQuranMem;
  VIEWS.religion = viewReligion;
})();

/* ================= امتحاناتي الخاصة (custom exams by Seif) ================= */
(function customExams() {
  const fmtDateTime = (ts) => ts ? new Date(ts).toLocaleString('ar-EG', {
    timeZone: 'Africa/Cairo', weekday: 'long', day: 'numeric', month: 'long',
    hour: 'numeric', minute: '2-digit' }) : 'من غير معاد محدد';
  const phaseLabel = { live: '🟢 شغال دلوقتي', upcoming: '🗓️ جاي قريب', finished: '🏁 خلص' };
  let listTimer = null;
  function countdownText(exam, serverNow) {
    const now = Date.now() + ((serverNow || Date.now()) - Date.now());
    const target = exam.phase === 'upcoming' ? exam.startsAt
      : exam.phase === 'live' ? exam.endsAt : 0;
    if (!target) return exam.phase === 'live' ? 'مفتوح لحد ما يتقفل من الإدارة' : '';
    let sec = Math.max(0, Math.round((target - now) / 1000));
    const d = Math.floor(sec / 86400); sec %= 86400;
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    const left = (d ? fmt(d) + ' يوم و' : '') + fmt(h) + ' ساعة و' + fmt(m) + ' دقيقة و' + fmt(s) + ' ثانية';
    return exam.phase === 'upcoming' ? 'يبدأ بعد ' + left : 'يقفل بعد ' + left;
  }
  const examCard = (e) =>
    '<div class="panel ce-card ce-' + e.phase + '">' +
    '<div class="row" style="justify-content:space-between;align-items:flex-start">' +
    '<h3 class="admin-h" style="margin:0">📝 ' + esc(e.title) + '</h3>' +
    '<span class="ce-phase">' + phaseLabel[e.phase] + '</span></div>' +
    (e.description ? '<p class="muted">' + esc(e.description) + '</p>' : '') +
    '<div class="ce-meta">' +
    '<span>📚 ' + esc(e.subject || 'عام') + '</span><span>🎓 ' + esc(e.trackLabel) + '</span>' +
    '<span>❓ ' + fmt(e.questionCount) + ' سؤال</span>' +
    '<span>⏱️ ' + fmt(e.durationMinutes) + ' دقيقة</span>' +
     '<span>🔁 ' + fmt(e.attemptsAllowed) + ' محاولة</span>' +
    (e.reentryAllowed != null ? '<span>🚪 إعادة دخول ' + fmt(e.reentryAllowed) + ' مرة</span>' : '') + '</div>' +
    '<p class="muted">🗓️ ' + esc(fmtDateTime(e.startsAt)) + ' بتوقيت القاهرة</p>' +
    '<p class="ce-count" data-ce-count="' + esc(e.id) + '">' + esc(countdownText(e, e.serverNow)) + '</p>' +
    (e.developerPreview && e.phase === 'upcoming' ? '<p class="muted">👁️ معاينة المطور متاحة ليك قبل المعاد (مش هتتحسب)</p>' : '') +
    (e.myAttempts ? '<p class="muted">محاولاتك: ' + fmt(e.myAttempts) + '/' + fmt(e.attemptsAllowed) +
      (e.myBestPct != null ? ' — أحسن نتيجة ' + fmt(e.myBestPct) + '٪' : '') + '</p>' : '') +
    '<button class="btn ' + (e.phase === 'live' ? 'gold' : 'cyan') + '" data-ce-open="' + esc(e.id) + '">' +
    (e.activeAttemptId ? 'كمّل الامتحان' : e.developerPreview && e.phase === 'upcoming' ? '👁️ معاينة المطور' :
      e.phase === 'live' ? 'ادخل الامتحان' :
      e.phase === 'upcoming' ? 'شوف التفاصيل' : 'شوف النتيجة والترتيب') + '</button></div>';

  async function viewCustomExams(arg) {
    loading('بنحمّل امتحاناتي الخاصة…');
    if (!store.get('sessionToken', '') && window.__sessionTick) await window.__sessionTick(false);
    let d;
    try { d = await api('/api/custom-exams'); }
    catch (e) {
      main.innerHTML = head('امتحاناتي الخاصة') + errBox(e) +
        '<button class="btn ghost" data-go="home">رجوع للرئيسية</button></div>';
      return;
    }
    const groups = [['live', '🟢 شغالة دلوقتي'], ['upcoming', '🗓️ جاية قريب'], ['finished', '🏁 خلصت']];
    main.innerHTML = head('امتحاناتي الخاصة 📝',
      'امتحانات وكويزات من إعداد سيف نفسه، بمعاد ومدة ومحاولات محددة.') +
      (d.exams.length
        ? groups.map(([phase, label]) => {
            const list = d.exams.filter(e => e.phase === phase);
            return list.length ? '<h3 class="group-title"><span class="group-bar"></span>' +
              label + '</h3>' + list.map(examCard).join('') : '';
          }).join('')
        : '<div class="panel center" style="padding:34px 18px">' +
          '<div style="font-size:48px">📝</div><h3 class="admin-h">لسه مفيش امتحانات خاصة</h3>' +
          '<p class="muted">أول ما سيف ينزّل امتحان من صنعه هيظهر هنا وهيوصلك تنبيه بمعاده ومدته.</p>' +
          '<button class="btn gold pill" data-go="quiz">اتدرب من بنك الأسئلة</button></div>') +
      '</div>';
    main.querySelectorAll('[data-ce-open]').forEach(b =>
      b.onclick = () => viewCustomExamDetail(b.dataset.ceOpen));
    clearInterval(listTimer);
    listTimer = setInterval(() => {
      if (current !== 'customexams') { clearInterval(listTimer); return; }
      main.querySelectorAll('[data-ce-count]').forEach(el => {
        const e = d.exams.find(x => x.id === el.dataset.ceCount);
        if (e) el.textContent = countdownText(e, d.serverNow);
      });
    }, 1000);
    if (arg) viewCustomExamDetail(arg);
  }

  const leaderboardHTML = (rows, hidden) => hidden
    ? '<div class="panel"><h3 class="admin-h">🏆 ترتيب الامتحان</h3>' +
      '<p class="muted">الترتيب والأوائل هيظهروا بعد قفل الامتحان.</p></div>'
    : rows && rows.length
    ? '<div class="panel"><h3 class="admin-h">🏆 ترتيب الامتحان</h3><div class="panel-list">' +
      rows.map(r => '<div class="panel-item ce-rank"><b>' + fmt(r.rank) + '</b>' +
        (r.photo ? '<img class="ce-avatar" src="' + esc(r.photo) + '" alt="">' : '<span class="ce-avatar ce-avatar-fallback">🎓</span>') +
        '<span class="ce-rank-name">' + esc(r.name) + '</span>' +
        '<b>' + fmt(r.pct) + '٪</b><span class="muted">' + fmt(r.score) + '/' + fmt(r.maxScore) +
        ' — ' + fmt(Math.floor(r.timeSec / 60)) + 'د ' + fmt(r.timeSec % 60) + 'ث</span></div>').join('') +
      '</div></div>'
    : '<div class="panel"><h3 class="admin-h">🏆 ترتيب الامتحان</h3>' +
      '<p class="muted">لسه محدش سلّم الامتحان ده.</p></div>';

  async function viewCustomExamDetail(id) {
    loading('بنحمّل الامتحان…');
    let d;
    try { d = await api('/api/custom-exams/' + encodeURIComponent(id)); }
    catch (e) {
      main.innerHTML = head('امتحاناتي الخاصة') + errBox(e) +
        '<button class="btn ghost" data-go="customexams">رجوع للامتحانات</button></div>';
      return;
    }
    const e = d.exam;
    const last = d.myAttempts.find(a => a.submittedAt);
    main.innerHTML = '<button class="back" data-back-step="1">→ رجوع</button>' +
      '<div class="view"><h2 class="title">📝 ' + esc(e.title) + '</h2>' +
      (e.description ? '<p class="sub">' + esc(e.description) + '</p>' : '') +
      '<div class="panel"><div class="ce-meta">' +
      '<span>📚 ' + esc(e.subject || 'عام') + '</span><span>🎓 ' + esc(e.trackLabel) + '</span>' +
      '<span>❓ ' + fmt(e.questionCount) + ' سؤال (' + fmt(e.mcqCount) + ' اختياري' +
      (e.essayCount ? ' + ' + fmt(e.essayCount) + ' مقالي' : '') + ')</span>' +
      '<span>⏱️ مدة الحل ' + fmt(e.durationMinutes) + ' دقيقة</span>' +
       '<span>🔁 المحاولات ' + fmt(e.attemptsAllowed) + '</span>' +
      (e.reentryAllowed != null ? '<span>🚪 لو خرجت ليك إعادة دخول مرة واحدة بس</span>' : '') + '</div>' +
      '<p>🗓️ البداية: <b>' + esc(fmtDateTime(e.startsAt)) + '</b> بتوقيت القاهرة</p>' +
      (e.endsAt ? '<p>🏁 القفل: <b>' + esc(fmtDateTime(e.endsAt)) + '</b></p>' : '') +
      '<p class="ce-count">' + esc(countdownText(e, e.serverNow)) + '</p>' +
      '<p class="muted">' + (e.resultsHidden
        ? 'استنى درجتك والمراجعة والترتيب بعد قفل الامتحان.'
        : e.resultsRevealedAt
        ? '🏆 النتيجة والمراجعة والترتيب ظهروا خلاص.'
        : e.answerTiming === 'after-submit'
        ? 'النتيجة والمراجعة بعد ما تسلّم على طول.'
        : e.answerTiming === 'after-close'
          ? 'النتيجة والمراجعة بالإجابات بعد قفل الامتحان.'
          : 'النتيجة تظهر بعد التسليم من غير مراجعة إجابات.') + '</p>' +
      (e.developerPreview
        ? '<p class="muted">👁️ وضع معاينة المطور: تقدر تجرب الامتحان قبل المعاد، والمحاولة دي مش هتتحسب في الترتيب ولا هتاكل محاولتك.</p>' +
          '<button class="btn gold" id="ceStart">' +
          (e.activeAttemptId ? 'كمّل معاينة المطور' : '👁️ جرّب الامتحان دلوقتي (معاينة المطور)') + '</button>'
        : e.phase === 'live'
        ? '<button class="btn gold" id="ceStart">' +
          (e.activeAttemptId ? 'كمّل محاولتك' : 'ابدأ الامتحان') + '</button>'
        : e.phase === 'upcoming'
          ? '<p class="muted">استنى المعاد، وهنبعتلك تنبيه قبلها بساعة وعند البداية.</p>'
          : '') +
      '<div id="ceMsg"></div></div>' +
      (last ? (last.resultsHidden
        ? '<div class="panel center"><h3 class="admin-h">✅ اتسلّم الامتحان</h3>' +
          '<p class="muted">استنى درجتك بعد قفل الامتحان' +
          (last.resultsAt ? ' (' + esc(fmtDateTime(last.resultsAt)) + ')' : '') + '.</p></div>'
        : '<div class="panel center"><h3 class="admin-h">' + (last.developerPreview ? 'نتيجة معاينة المطور (مش محسوبة)' : 'نتيجتك') + '</h3>' +
        '<h2 class="title">' + fmt(last.score) + '/' + fmt(last.maxScore) + ' — ' + fmt(last.pct) + '٪</h2>' +
        '<button class="btn cyan" id="ceReview">شوف مراجعتي</button></div>') : '') +
      leaderboardHTML(d.leaderboard, e.resultsHidden) + '</div>';
    const start = $('#ceStart');
    if (start) start.onclick = async () => {
      start.disabled = true;
      try {
        const r = await post('/api/custom-exams/' + encodeURIComponent(id) + '/start', {});
        runCustomExam(r.exam, r.attempt, r.questions);
      } catch (err) { $('#ceMsg').innerHTML = errBox(err); start.disabled = false; }
    };
    const review = $('#ceReview');
    if (review) review.onclick = () => showCustomResult(e, last, d.leaderboard);
  }

  /* Anti-cheat guard: active ONLY while taking a custom exam.
     Honest limit: a web page cannot fully block OS screenshots / a second
     phone camera; this blocks copy/select/drag/shortcuts and hides the
     questions on focus loss, tab switch and PrintScreen attempts. */
  function antiCheatGuard() {
    document.body.classList.add('ce-exam-active');
    const shield = document.createElement('div');
    shield.className = 'ce-exam-shield';
    shield.innerHTML = '<div><img class="result-3d" alt="" src="/icons3d/shield.webp?v=20261215-ai-teacher-1"><b>الامتحان محمي</b>' +
      '<p>الأسئلة مخفية دلوقتي — ارجع للامتحان وكمل حلّك</p>' +
      '<button type="button" class="btn gold">رجوع للامتحان</button></div>';
    document.body.appendChild(shield);
    let flashTimer = null;
    const show = () => shield.classList.add('on');
    const hide = () => { if (!document.hidden && document.hasFocus()) shield.classList.remove('on'); };
    const flash = (ms) => { show(); clearTimeout(flashTimer);
      flashTimer = setTimeout(hide, ms || 1800); };
    shield.querySelector('button').onclick = hide;
    const inEssay = (e) => e.target && e.target.closest && e.target.closest('textarea');
    const block = (e) => { e.preventDefault(); e.stopPropagation(); flash(1400); };
    const onContext = (e) => block(e);
    const onCopyCut = (e) => {
      e.preventDefault(); e.stopPropagation();
      try { e.clipboardData && e.clipboardData.setData('text/plain', ''); } catch {}
      flash(1400); };
    const onDrag = (e) => block(e);
    const onSelect = (e) => { if (!inEssay(e)) e.preventDefault(); };
    const onKey = (e) => {
      const k = (e.key || '').toLowerCase();
      if (k === 'printscreen') { e.preventDefault();
        try { const pr = navigator.clipboard && navigator.clipboard.writeText('');
          if (pr && pr.catch) pr.catch(() => {}); } catch {}
        flash(3000); return; }
      if (k === 'f12') return block(e);
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i','j','c'].includes(k)) return block(e);
      if ((e.ctrlKey || e.metaKey) && ['c','x','s','p','u'].includes(k)) return block(e);
      if ((e.ctrlKey || e.metaKey) && k === 'a' && !inEssay(e)) return block(e);
    };
    const onVis = () => { if (document.hidden) show(); else flash(900); };
    const onBlur = () => show();
    const onFocus = () => flash(700);
    const onPrint = () => show();
    const onPageHide = () => show();
    document.addEventListener('contextmenu', onContext, true);
    document.addEventListener('copy', onCopyCut, true);
    document.addEventListener('cut', onCopyCut, true);
    document.addEventListener('dragstart', onDrag, true);
    document.addEventListener('selectstart', onSelect, true);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    window.addEventListener('beforeprint', onPrint);
    window.addEventListener('pagehide', onPageHide);
    try { window.getSelection && window.getSelection().removeAllRanges(); } catch {}
    return function stopAntiCheatGuard() {
      clearTimeout(flashTimer);
      document.body.classList.remove('ce-exam-active');
      shield.remove();
      document.removeEventListener('contextmenu', onContext, true);
      document.removeEventListener('copy', onCopyCut, true);
      document.removeEventListener('cut', onCopyCut, true);
      document.removeEventListener('dragstart', onDrag, true);
      document.removeEventListener('selectstart', onSelect, true);
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('beforeprint', onPrint);
      window.removeEventListener('pagehide', onPageHide);
    };
  }

  function runCustomExam(exam, attempt, questions) {
    const answers = { ...(attempt.answers || {}) };
    let idx = 0, timer = null, saveTimer = null, finished = false;
    const stopGuard = antiCheatGuard();
    const token = setActiveTest('exam', async () => {
      stopGuard();
      clearInterval(timer);
      try { await post('/api/custom-exams/attempt/' + attempt.id + '/autosave', { answers }); } catch {}
    });
    const remaining = () => Math.max(0, Math.round((attempt.deadlineAt - Date.now()) / 1000));
    const autosave = () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        post('/api/custom-exams/attempt/' + attempt.id + '/autosave', { answers })
          .then(() => { const el = $('#ceSaved'); if (el) el.textContent = 'اتحفظت إجاباتك ✓'; })
          .catch(() => { const el = $('#ceSaved'); if (el) el.textContent = 'الحفظ التلقائي متعطل — كمّل وهنحاول تاني'; });
      }, 600);
    };
    async function submit(auto) {
      if (finished) return;
      if (!auto && !confirm('متأكد إنك عايز تسلّم الامتحان؟')) return;
      finished = true;
      clearInterval(timer); clearTimeout(saveTimer);
      try {
        const r = await post('/api/custom-exams/attempt/' + attempt.id + '/submit', { answers });
        stopGuard();
        clearActiveTest(token);
        showCustomResult(exam, r.attempt, r.leaderboard);
      } catch (e) {
        finished = false;
        const el = $('#ceMsg'); if (el) el.innerHTML = errBox(e);
      }
    }
    function draw(toTop) {
      const q = questions[idx];
      const answered = questions.filter(x => answers[x.id] !== undefined && answers[x.id] !== '' && answers[x.id] !== -1).length;
      main.innerHTML = '<div class="view"><div class="row" style="justify-content:space-between;align-items:center">' +
        '<h2 class="title exam-title-3d" style="margin:0"><img class="ic-inline3d" alt="" src="/icons3d/clipboard.webp?v=20261215-ai-teacher-1">' + esc(exam.title) + '</h2>' +
        '<span class="ce-timer" id="ceTimer"></span></div>' +
        (attempt.developerPreview ? '<p class="muted">👁️ وضع معاينة المطور — المحاولة دي مش هتتحسب في الترتيب</p>' : '') +
        '<p class="muted">سؤال ' + fmt(idx + 1) + ' من ' + fmt(questions.length) +
        ' — جاوبت <span id="ceAnswered">' + fmt(answered) + '</span> <span id="ceSaved"></span></p>' +
        '<div class="goalbar"><i id="ceProgress" style="width:' + Math.round(answered / questions.length * 100) + '%"></i></div>' +
        '<div class="panel">' +
        (q.passage ? '<div class="ce-passage">' + esc(q.passage) + '</div>' : '') +
        (q.image ? '<img draggable="false" class="ce-qimage" src="' + esc(q.image) + '" alt="صورة السؤال">' : '') +
        '<h3 class="qm-question">' + esc(q.text) + '</h3>' +
        (q.type === 'essay'
          ? '<label class="f">إجابتك المقالية</label><textarea class="in" id="ceEssay" rows="6" ' +
            'placeholder="اكتب إجابتك هنا…">' + esc(answers[q.id] || '') + '</textarea>'
          : q.options.map((o, j) =>
              '<button type="button" class="list-item qm-option' + (answers[q.id] === j ? ' on' : '') +
              '" data-ce-opt="' + j + '"><b>' + ['أ','ب','ج','د','هـ','و'][j] + '</b><span>' +
              esc(o) + '</span></button>').join('')) +
         '<div class="row" style="margin-top:14px">' +
        '<button class="btn gold" id="ceSubmitEarly">سلّم دلوقتي</button>' +
        '<button class="btn ghost" id="cePrev"' + (idx === 0 ? ' disabled' : '') + '>السابق</button>' +
        (idx < questions.length - 1
          ? '<button class="btn cyan" id="ceNext">التالي</button>'
          : '<button class="btn gold" id="ceSubmit">سلّم الامتحان</button>') +
        '</div>' +
        '<div class="ce-dots">' + questions.map((x, i) =>
          '<button type="button" class="ce-dot' + (i === idx ? ' on' : '') +
          (answers[x.id] !== undefined && answers[x.id] !== '' && answers[x.id] !== -1 ? ' done' : '') +
          '" data-ce-dot="' + i + '">' + fmt(i + 1) + '</button>').join('') + '</div>' +
        '<div id="ceMsg"></div></div></div>';
      const tick = () => {
        const el = $('#ceTimer'); if (!el) return;
        const sec = remaining();
        el.textContent = fmt(Math.floor(sec / 60)) + ':' + String(sec % 60).padStart(2, '0');
        el.classList.toggle('ce-timer-low', sec <= 60);
        if (sec <= 0) submit(true);
      };
      tick();
      main.querySelectorAll('[data-ce-opt]').forEach(b => b.onclick = () => {
        answers[q.id] = +b.dataset.ceOpt; autosave();
        main.querySelectorAll('[data-ce-opt]').forEach(x => x.classList.toggle('on', x === b));
        const done = questions.filter(x => answers[x.id] !== undefined && answers[x.id] !== '' && answers[x.id] !== -1).length;
        const ca = $('#ceAnswered'); if (ca) ca.textContent = fmt(done);
        const cp = $('#ceProgress'); if (cp) cp.style.width = Math.round(done / questions.length * 100) + '%';
        const dot = main.querySelector('[data-ce-dot="' + idx + '"]'); if (dot) dot.classList.add('done');
      });
      const essay = $('#ceEssay');
      if (essay) essay.oninput = () => { answers[q.id] = essay.value; autosave(); };
      const prev = $('#cePrev'); if (prev) prev.onclick = () => { idx--; draw(true); };
      const next = $('#ceNext'); if (next) next.onclick = () => { idx++; draw(true); };
      const sub = $('#ceSubmit'); if (sub) sub.onclick = () => submit(false);
      if (toTop) window.scrollTo(0, 0);
      const subE = $('#ceSubmitEarly'); if (subE) subE.onclick = () => submit(false);
      main.querySelectorAll('[data-ce-dot]').forEach(b =>
        b.onclick = () => { idx = +b.dataset.ceDot; draw(true); });
    }
    clearInterval(timer);
    timer = setInterval(() => {
      if (current !== 'customexams' || finished) return;
      const el = $('#ceTimer');
      if (el) {
        const sec = remaining();
        el.textContent = fmt(Math.floor(sec / 60)) + ':' + String(sec % 60).padStart(2, '0');
        el.classList.toggle('ce-timer-low', sec <= 60);
        if (sec <= 0) submit(true);
      }
    }, 1000);
    draw();
  }

  function showCustomResult(exam, attempt, leaderboard) {
    if (attempt.resultsHidden) {
      main.innerHTML = '<button class="back" data-back-step="1">→ رجوع</button>' +
        '<div class="view"><div class="panel center"><div style="font-size:48px">✅</div>' +
        '<h2 class="title">اتسلّم الامتحان</h2>' +
        '<p class="muted">استنى درجتك بعد قفل الامتحان' +
        (attempt.resultsAt ? ' (' + esc(fmtDateTime(attempt.resultsAt)) + ')' : '') +
        '. الدرجة والمراجعة والترتيب هيظهروا بعد القفل.</p></div>' +
        leaderboardHTML([], true) +
        '<button class="btn gold" data-go="customexams">رجوع للامتحانات</button></div>';
      return;
    }
    const review = attempt.review || null;
    main.innerHTML = '<button class="back" data-back-step="1">→ رجوع</button>' +
      '<div class="view"><div class="panel center"><h2 class="title">' +
      (attempt.developerPreview ? 'نتيجة معاينة المطور في ' : 'نتيجتك في ') + esc(exam.title) + '</h2>' +
      (attempt.developerPreview ? '<p class="muted">👁️ دي معاينة مطور ومش محسوبة في الترتيب</p>' : '') +
      '<h2 class="title" style="font-size:40px">' + fmt(attempt.score) + '/' + fmt(attempt.maxScore) +
      ' — ' + fmt(attempt.pct) + '٪</h2>' +
      '<p class="muted">صح ' + fmt(attempt.correctCount) + ' من ' + fmt(attempt.mcqCount) +
      ' اختياري — وقتك ' + fmt(Math.floor((attempt.timeSec || 0) / 60)) + ' دقيقة و' +
      fmt((attempt.timeSec || 0) % 60) + ' ثانية' +
      (attempt.autoSubmitted ? ' — اتسلّم تلقائياً لما الوقت خلص' : '') + '</p>' +
      (!review ? '<p class="muted">' + (exam.answerTiming === 'never'
        ? 'مراجعة الإجابات مش متاحة في الامتحان ده.'
        : 'المراجعة بالإجابات هتظهر بعد قفل الامتحان.') + '</p>' : '') +
      '</div>' +
      (review ? review.map((r, i) =>
        '<div class="panel"><div class="kv"><span>سؤال ' + fmt(i + 1) + '</span><b class="' +
        (r.type === 'essay' ? '' : r.ok ? 'qm-ok' : 'qm-bad') + '">' +
        (r.type === 'essay' ? 'مقالي' : r.ok ? 'صح ✓' : 'غلط ✗') + '</b></div>' +
        (r.passage ? '<div class="ce-passage">' + esc(r.passage) + '</div>' : '') +
        (r.image ? '<img draggable="false" class="ce-qimage" src="' + esc(r.image) + '" alt="صورة السؤال">' : '') +
        '<h3 class="qm-question">' + esc(r.text) + '</h3>' +
        (r.type === 'essay'
          ? '<p><b>إجابتك:</b> ' + esc(r.essayAnswer || '—') + '</p>' +
            (r.modelAnswer ? '<p class="muted"><b>الإجابة النموذجية:</b> ' + esc(r.modelAnswer) + '</p>' : '')
          : r.options.map((o, j) => '<div class="list-item qm-option' +
              ((j === r.correct || (r.correctAny || []).includes(j)) ? ' qm-correct' : j === r.chosen ? ' qm-wrong' : '') +
              '"><b>' + ['أ','ب','ج','د','هـ','و'][j] + '</b><span>' + esc(o) +
              ((j === r.correct || (r.correctAny || []).includes(j)) ? ' — الصح' : j === r.chosen ? ' — إجابتك' : '') + '</span></div>').join('')) +
        (r.explanation && r.type !== 'essay' ? '<p class="muted">' + esc(r.explanation) + '</p>' : '') +
        '</div>').join('') : '') +
      leaderboardHTML(leaderboard) +
      '<button class="btn gold" data-go="customexams">رجوع للامتحانات</button></div>';
  }

  VIEWS.customexams = viewCustomExams;

  /* ---------- developer panel section ---------- */
  const adminHeaders = () => adminFetchHeaders();
  const toLocalInput = (ts) => {
    if (!ts) return '';
    const d = new Date(ts - new Date(ts).getTimezoneOffset() * 60000);
    return d.toISOString().slice(0, 16);
  };
  async function wireAdmin(bodyEl) {
    if (!bodyEl || bodyEl.dataset.ceWired) return;
    bodyEl.dataset.ceWired = '1';
    let data = null, editing = null;
    const act = (body) => post('/api/admin/custom-exams', body, adminHeaders());
    const msg = (html) => { const el = $('#bpCeMsg'); if (el) el.innerHTML = html; };
    const ok = (t) => '<div class="okbox">' + esc(t) + '</div>';
    function formHTML(e) {
      e = e || { title: '', subject: '', track: 'all', description: '', status: 'draft',
        startsAt: 0, endsAt: 0, durationMinutes: 30, attemptsAllowed: 1,
        shuffleQuestions: false, shuffleOptions: false, answerTiming: 'after-submit',
        notifyOnPublish: true, notifyReminder: true, notifyBot: true, questions: [] };
      const sel = (id, opts, val) => '<select class="in" id="' + id + '">' + opts.map(([v, l]) =>
        '<option value="' + v + '"' + (val === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select>';
      return '<h4 class="admin-sub">' + (editing ? 'تعديل امتحان' : 'امتحان خاص جديد') + '</h4>' +
        '<label class="f">العنوان</label><input class="in" id="bpCeTitle" value="' + esc(e.title) + '">' +
        '<div class="row"><div><label class="f">المادة</label><input class="in" id="bpCeSubject" value="' + esc(e.subject) + '"></div>' +
        '<div><label class="f">النظام</label>' + sel('bpCeTrack',
          [['all', 'الكل'], ['amma', 'عام'], ['azhar', 'أزهر']], e.track) + '</div>' +
        '<div><label class="f">الحالة</label>' + sel('bpCeStatus',
          [['draft', 'مسودة'], ['scheduled', 'مجدول'], ['published', 'منشور'], ['closed', 'مقفول']], e.status) + '</div></div>' +
        '<label class="f">الوصف</label><textarea class="in" id="bpCeDesc" rows="2">' + esc(e.description) + '</textarea>' +
        '<div class="row"><div><label class="f">البداية (توقيت جهازك/القاهرة)</label>' +
        '<input class="in" type="datetime-local" id="bpCeStart" value="' + toLocalInput(e.startsAt) + '"></div>' +
        '<div><label class="f">القفل (اختياري)</label>' +
        '<input class="in" type="datetime-local" id="bpCeEnd" value="' + toLocalInput(e.endsAt) + '"></div></div>' +
        '<div class="row"><div><label class="f">مدة الحل بالدقائق</label>' +
        '<input class="in" type="number" min="1" max="600" id="bpCeDuration" value="' + (e.durationMinutes || 30) + '"></div>' +
        '<div><label class="f">المحاولات</label>' +
        '<input class="in" type="number" min="1" max="20" id="bpCeAttempts" value="' + (e.attemptsAllowed || 1) + '"></div>' +
        '<div><label class="f">إظهار الإجابات</label>' + sel('bpCeTiming',
          [['after-submit', 'بعد التسليم'], ['after-close', 'بعد قفل الامتحان'], ['never', 'أبداً']],
          e.answerTiming) + '</div></div>' +
        '<div class="switch-row"><span>خلط الأسئلة</span><input type="checkbox" id="bpCeShuffleQ"' +
        (e.shuffleQuestions ? ' checked' : '') + '></div>' +
        '<div class="switch-row"><span>خلط الاختيارات</span><input type="checkbox" id="bpCeShuffleO"' +
        (e.shuffleOptions ? ' checked' : '') + '></div>' +
        '<div class="switch-row"><span>تنبيه عند النشر/الجدولة</span><input type="checkbox" id="bpCeNotifyPub"' +
        (e.notifyOnPublish !== false ? ' checked' : '') + '></div>' +
        '<div class="switch-row"><span>تذكير قبلها بساعة وعند البداية</span><input type="checkbox" id="bpCeNotifyRem"' +
        (e.notifyReminder !== false ? ' checked' : '') + '></div>' +
        '<div class="switch-row"><span>تنبيه بوت تيليجرام كمان</span><input type="checkbox" id="bpCeNotifyBot"' +
        (e.notifyBot !== false ? ' checked' : '') + '></div>' +
        '<h4 class="admin-sub" style="margin-top:16px">الأسئلة (JSON)</h4>' +
        '<p class="muted">كل سؤال: text, options, correct (من صفر), explanation, passage, image. ' +
        'المقالي: type:"essay", text, modelAnswer.</p>' +
        '<textarea class="in" id="bpCeQuestions" rows="10" dir="ltr" style="text-align:left">' +
        esc(JSON.stringify(e.questions || [], null, 2)) + '</textarea>' +
        '<h4 class="admin-sub" style="margin-top:16px">إضافة سؤال بسرعة</h4>' +
        '<label class="f">نص السؤال / القطعة قبلها (اختياري)</label>' +
        '<textarea class="in" id="bpCeQPassage" rows="2" placeholder="القطعة أو المقدمة"></textarea>' +
        '<textarea class="in" id="bpCeQText" rows="2" placeholder="نص السؤال"></textarea>' +
        [1, 2, 3, 4].map(i => '<label class="f">اختيار ' + i + '</label><input class="in" id="bpCeQO' + i + '">').join('') +
        '<div class="row"><div><label class="f">رقم الصح (1-4)</label>' +
        '<input class="in" type="number" min="1" max="4" id="bpCeQCorrect" value="1"></div>' +
        '<div><label class="f">صورة السؤال (اختياري، لحد 1.5MB)</label>' +
        '<input class="in" type="file" id="bpCeQImage" accept="image/png,image/jpeg,image/webp,image/gif"></div></div>' +
        '<label class="f">الشرح</label><textarea class="in" id="bpCeQExpl" rows="2"></textarea>' +
        '<button class="btn ghost small" id="bpCeAddQ" type="button">ضيف السؤال للقائمة</button> ' +
        '<button class="btn ghost small" id="bpCeAddEssay" type="button">ضيفه كمقالي (النص + الشرح كنموذجية)</button>' +
        '<h4 class="admin-sub" style="margin-top:16px">استيراد أسئلة (نص أو JSON)</h4>' +
        '<textarea class="in" id="bpCeImport" rows="5" placeholder="سؤال | اختيار1 | اختيار2 | اختيار3 | اختيار4 | 2 | الشرح"></textarea>' +
        '<div class="row"><button class="btn ghost small" id="bpCeImportPreview" type="button">معاينة الاستيراد</button>' +
        '<button class="btn cyan small" id="bpCeImportGo" type="button">استيراد كامتحان جديد</button></div>' +
        '<div class="row" style="margin-top:14px">' +
        '<button class="btn gold" id="bpCeSave" type="button">' + (editing ? 'احفظ التعديل' : 'اعمل الامتحان') + '</button>' +
        '<button class="btn cyan" id="bpCeSaveNotify" type="button">احفظ وابعت تنبيه دلوقتي</button>' +
        (editing ? '<button class="btn ghost" id="bpCeCancelEdit" type="button">إلغاء التعديل</button>' : '') +
        '</div><div id="bpCeMsg"></div>';
    }
    function readForm() {
      const v = (id) => { const el = document.getElementById(id); return el ? el.value : ''; };
      const c = (id) => { const el = document.getElementById(id); return !!(el && el.checked); };
      let questions;
      try { questions = JSON.parse(v('bpCeQuestions') || '[]'); }
      catch { throw new Error('JSON الأسئلة مش سليم — راجع الأقواس والفواصل'); }
      if (!Array.isArray(questions)) throw new Error('الأسئلة لازم تكون قائمة JSON');
      return { title: v('bpCeTitle'), subject: v('bpCeSubject'), track: v('bpCeTrack'),
        status: v('bpCeStatus'), description: v('bpCeDesc'),
        startsAt: v('bpCeStart') ? Date.parse(v('bpCeStart')) : 0,
        endsAt: v('bpCeEnd') ? Date.parse(v('bpCeEnd')) : 0,
        durationMinutes: +v('bpCeDuration') || 30, attemptsAllowed: +v('bpCeAttempts') || 1,
        answerTiming: v('bpCeTiming'), shuffleQuestions: c('bpCeShuffleQ'),
        shuffleOptions: c('bpCeShuffleO'), notifyOnPublish: c('bpCeNotifyPub'),
        notifyReminder: c('bpCeNotifyRem'), notifyBot: c('bpCeNotifyBot'), questions };
    }
    async function refresh(note) {
      try {
        data = await api('/api/admin/custom-exams', { headers: adminHeaders() });
      } catch (e) { bodyEl.innerHTML = errBox(e); return; }
      const statusLabel = { draft: 'مسودة', scheduled: 'مجدول', published: 'منشور', closed: 'مقفول' };
      bodyEl.innerHTML =
        (data.botConnected ? '' : '<div class="panel-note">⚠️ <b>يحتاج ربط البوت:</b> تنبيهات تيليجرام مش هتتبعت لحد ما BOT_TOKEN يتعين على سيرفر المنصة. التنبيه جوه المنصة شغال.</div>') +
        '<div class="panel-list">' + (data.exams.length ? data.exams.map(e =>
          '<div class="panel-item"><b>📝 ' + esc(e.title) + '</b> — ' + statusLabel[e.status] +
          ' — ' + esc(e.subject || '') + ' — ' + (e.track === 'amma' ? 'عام' : e.track === 'azhar' ? 'أزهر' : 'الكل') +
          '<br><span class="muted">' + esc(fmtDateTime(e.startsAt)) + ' — ' + fmt(e.questions.length) +
          ' سؤال — ' + fmt(e.durationMinutes) + ' دقيقة — بيحلوا دلوقتي ' + fmt(e.activeAttempts || 0) + ' — محاولات مسلّمة ' + fmt(e.attempts) +
          (e.source === 'seed' ? ' — من ملف المنصة' : '') +
          (e.seedConflictVersion ? ' — ⚠️ فيه نسخة ملف أحدث من تعديلك' : '') + '</span>' +
          '<div class="row">' +
          '<button class="btn ghost small" data-ce-edit="' + esc(e.id) + '">تعديل</button>' +
          '<button class="btn ghost small" data-ce-dup="' + esc(e.id) + '">نسخ</button>' +
          '<button class="btn small" data-ce-live="' + esc(e.id) + '">🔴 متابعة لايف</button>' +
          (e.resultsRevealedAt
            ? '<button class="btn ghost small" data-ce-reveal="' + esc(e.id) + '">' +
              (e.firstCertAnnouncedAt
                ? '🏆 النتايج ظاهرة وشهادة الأول اتنشرت في القناة'
                : '🏆 النتايج ظاهرة — انشر شهادة الأول في القناة') + '</button>'
            : '<button class="btn gold small" data-ce-reveal="' + esc(e.id) + '">🏆 إظهار النتايج دلوقتي</button>') +
          '<button class="btn ghost small" data-ce-attempts="' + esc(e.id) + '">المحاولات</button>' +
          '<button class="btn ghost small" data-ce-notify="' + esc(e.id) + '">ابعت تنبيه</button>' +
          '<button class="btn ghost small" data-ce-export="' + esc(e.id) + '">CSV</button>' +
          '<button class="btn ghost small" data-ce-exportjson="' + esc(e.id) + '">JSON</button>' +
          '<button class="btn ghost small" data-ce-del="' + esc(e.id) + '">حذف للسلة</button>' +
          '</div></div>').join('')
          : '<p class="muted">لسه مفيش امتحانات خاصة — اعمل أول امتحان من النموذج تحت، أو ابعت الصور والأسئلة لميوز يرفعها في ملف المنصة.</p>') +
        '</div>' +
        (data.trash.length ? '<h4 class="admin-sub" style="margin-top:16px">🗑️ السلة</h4><div class="panel-list">' +
          data.trash.map(e => '<div class="panel-item"><b>' + esc(e.title) + '</b>' +
            '<div class="row"><button class="btn ghost small" data-ce-restore="' + esc(e.id) + '">استرجاع كمسودة</button>' +
            '<button class="btn ghost small" data-ce-purge="' + esc(e.id) + '">حذف نهائي</button></div></div>').join('') +
          '</div>' : '') +
        '<div id="bpCeAttempts"></div>' + formHTML(editing) ;
      if (note) msg(ok(note));
      wire();
    }
    function wire() {
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
      const save = async (notifyNow) => {
        try {
          const exam = readForm();
          const r = await act({ action: editing ? 'update' : 'create',
            id: editing ? editing.id : undefined, exam, notifyNow });
          editing = null;
          await refresh('اتحفظ الامتحان ✓' + (r.notify
            ? ' — التنبيه وصل جوه المنصة لـ ' + fmt(r.notify.recipients) + ' طالب' +
              (r.notify.botConnected ? ' وبوت تيليجرام بعت ' + fmt(r.notify.botSent) : ' (البوت مش مربوط)')
            : ''));
        } catch (e) { msg(errBox(e)); }
      };
      on('bpCeSave', () => save(false));
      on('bpCeSaveNotify', () => save(true));
      on('bpCeCancelEdit', async () => { editing = null; await refresh(); });
      const pushQuestion = async (essay) => {
        try {
          const v = (id) => document.getElementById(id).value;
          let questions;
          try { questions = JSON.parse(v('bpCeQuestions') || '[]'); } catch { questions = []; }
          const q = essay
            ? { type: 'essay', passage: v('bpCeQPassage'), text: v('bpCeQText'),
                modelAnswer: v('bpCeQExpl') }
            : { type: 'mcq', passage: v('bpCeQPassage'), text: v('bpCeQText'),
                options: [1, 2, 3, 4].map(i => v('bpCeQO' + i)).filter(Boolean),
                correct: (+v('bpCeQCorrect') || 1) - 1, explanation: v('bpCeQExpl') };
          const file = document.getElementById('bpCeQImage').files[0];
          if (file) {
            if (file.size > 1500 * 1024) throw new Error('الصورة أكبر من 1.5MB');
            q.image = await new Promise((resolve, reject) => {
              const r = new FileReader();
              r.onload = () => resolve(r.result); r.onerror = reject;
              r.readAsDataURL(file);
            });
          }
          if (!q.text && !q.image) throw new Error('اكتب نص السؤال أو حط صورة');
          questions.push(q);
          document.getElementById('bpCeQuestions').value = JSON.stringify(questions, null, 2);
          msg(ok('اتضاف السؤال — بقى عندك ' + fmt(questions.length) + ' سؤال. احفظ الامتحان لما تخلص.'));
        } catch (e) { msg(errBox(e)); }
      };
      on('bpCeAddQ', () => pushQuestion(false));
      on('bpCeAddEssay', () => pushQuestion(true));
      on('bpCeImportPreview', async () => {
        try {
          const r = await act({ action: 'import-preview',
            text: document.getElementById('bpCeImport').value, exam: readForm() });
          msg((r.errors && r.errors.length ? errBox(r.errors.join(' — ')) : '') +
            ok('معاينة: ' + fmt(r.preview.questionCount) + ' سؤال جاهزين للاستيراد'));
        } catch (e) { msg(errBox(e)); }
      });
      on('bpCeImportGo', async () => {
        try {
          const r = await act({ action: 'import',
            text: document.getElementById('bpCeImport').value, exam: readForm() });
          editing = null;
          await refresh('اتستورد الامتحان ✓ (' + fmt(r.exam.questions.length) + ' سؤال)');
        } catch (e) { msg(errBox(e)); }
      });
      bodyEl.querySelectorAll('[data-ce-edit]').forEach(b => b.onclick = async () => {
        editing = data.exams.find(e => e.id === b.dataset.ceEdit);
        await refresh();
        bodyEl.scrollIntoView({ behavior: 'smooth' });
      });
      bodyEl.querySelectorAll('[data-ce-dup]').forEach(b => b.onclick = async () => {
        try { await act({ action: 'duplicate', id: b.dataset.ceDup }); await refresh('اتعملت نسخة مسودة ✓'); }
        catch (e) { msg(errBox(e)); }
      });
      bodyEl.querySelectorAll('[data-ce-del]').forEach(b => b.onclick = async () => {
        if (!confirm('تنقل الامتحان للسلة؟')) return;
        try { await act({ action: 'delete', id: b.dataset.ceDel, confirm: true }); await refresh('اتنقل للسلة ✓'); }
        catch (e) { msg(errBox(e)); }
      });
      bodyEl.querySelectorAll('[data-ce-restore]').forEach(b => b.onclick = async () => {
        try { await act({ action: 'restore', id: b.dataset.ceRestore }); await refresh('استرجع كمسودة ✓'); }
        catch (e) { msg(errBox(e)); }
      });
      bodyEl.querySelectorAll('[data-ce-purge]').forEach(b => b.onclick = async () => {
        if (!confirm('حذف نهائي؟ المحاولات هتفضل مسجلة بس الامتحان مش هيرجع.')) return;
        try { await act({ action: 'purge', id: b.dataset.cePurge, confirm: true }); await refresh('اتحذف نهائياً ✓'); }
        catch (e) { msg(errBox(e)); }
      });
      bodyEl.querySelectorAll('[data-ce-reveal]').forEach(b => b.onclick = async () => {
        if (!confirm('تظهر النتيجة والمراجعة والترتيب للطلاب دلوقتي، وتبعت إشعار خاص لكل اللي سلّم، وشهادات أول 3، وصورة شهادة المركز الأول في قناة التحديات؟')) return;
        try {
          let r;
          try { r = await act({ action: 'reveal-results', id: b.dataset.ceReveal }); }
          catch (e) {
            if (!/لسه فيه/.test(String(e && e.message || e)) ||
                !confirm(String(e.message || e) + '\nتظهر النتايج رغم كده؟')) throw e;
            r = await act({ action: 'reveal-results', id: b.dataset.ceReveal, force: true });
          }
          await refresh('النتايج ظهرت ✓ — سلّموا ' + fmt(r.reveal.submitted) +
            ' — إشعارات منصة ' + fmt(r.reveal.recipients) +
            ' — بوت ' + fmt(r.reveal.botSent) + '/' + fmt(r.reveal.botAttempted) +
            ' — شهادات أول 3: ' + fmt(r.reveal.certificates) +
            (r.reveal.firstCertSent ? ' — صورة شهادة الأول اتنشرت في قناة التحديات ✓'
              : ' — صورة شهادة الأول لسه ما اتنشرتش (' + (r.reveal.firstCertReason || '؟') + ')') +
            (r.reveal.channelSent ? ' — إعلان القناة اتنشر ✓' : ' — إعلان القناة ما اتنشرش (' + (r.reveal.channelReason || '؟') + ')'));
        } catch (e) { msg(errBox(e)); }
      });
      bodyEl.querySelectorAll('[data-ce-notify]').forEach(b => b.onclick = async () => {
        try {
          const r = await act({ action: 'notify', id: b.dataset.ceNotify });
          msg(ok('التنبيه وصل جوه المنصة لـ ' + fmt(r.notify.recipients) + ' طالب' +
            (r.notify.botConnected ? ' — بوت تيليجرام بعت ' + fmt(r.notify.botSent) + '/' + fmt(r.notify.botAttempted)
              : ' — البوت مش مربوط فمفيش تنبيه تيليجرام')));
        } catch (e) { msg(errBox(e)); }
      });
      const download = async (path, name) => {
        const r = await fetch(path, { headers: adminHeaders() });
        if (!r.ok) { msg(errBox('التصدير فشل')); return; }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(await r.blob()); a.download = name; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      };
      bodyEl.querySelectorAll('[data-ce-export]').forEach(b => b.onclick = () =>
        download('/api/admin/custom-exams/export.csv?examId=' + encodeURIComponent(b.dataset.ceExport),
          'qbank-custom-exam.csv'));
      bodyEl.querySelectorAll('[data-ce-exportjson]').forEach(b => b.onclick = () =>
        download('/api/admin/custom-exams/export.json?examId=' + encodeURIComponent(b.dataset.ceExportjson),
          'qbank-custom-exam.json'));
      bodyEl.querySelectorAll('[data-ce-live]').forEach(b => b.onclick = () => {
        const box = $('#bpCeAttempts'); const examId = b.dataset.ceLive;
        if (window.__ceLiveTimer) clearInterval(window.__ceLiveTimer);
        const load = async () => {
          if (!document.body.contains(box)) { clearInterval(window.__ceLiveTimer); return; }
          try {
            const r = await api('/api/admin/custom-exams/live?examId=' +
              encodeURIComponent(examId), { headers: adminHeaders() });
            const mins = (ms) => Math.max(0, Math.floor(ms / 60000));
            box.innerHTML = '<h4 class="admin-sub">🔴 متابعة لايف: ' + esc(r.exam.title) + '</h4>' +
              '<p><b>بيحلوا دلوقتي: ' + fmt(r.summary.active) + '</b> — سلّموا: ' +
              fmt(r.summary.submitted) + ' — الكل: ' + fmt(r.summary.total) +
              ' <span class="muted">(بيتحدث كل 10 ثواني)</span></p>' +
              (r.attempts.length ? '<div class="panel-list">' + r.attempts.map(x =>
                '<div class="panel-item"><b>' + esc(x.name) + '</b>' +
                (x.username ? ' @' + esc(x.username) : '') +
                '<br><span class="muted">' + (x.submittedAt
                  ? '✅ سلّم — ' + fmt(x.score) + '/' + fmt(x.maxScore) + ' (' + fmt(x.pct) + '٪) — في ' +
                    fmt(mins((x.timeSec || 0) * 1000)) + ' دقيقة' + (x.autoSubmitted ? ' — تسليم تلقائي' : '')
                  : '✍️ بيحل — جاوب ' + fmt(x.answered) + '/' + fmt(x.totalQuestions) +
                    ' — بدأ من ' + fmt(mins(r.serverNow - x.startedAt)) + ' دقيقة' +
                    (x.deadlineAt ? ' — فاضله ' + fmt(mins(x.deadlineAt - r.serverNow)) + ' دقيقة' : '')) +
                '</span></div>').join('') + '</div>'
                : '<p class="muted">لسه محدش دخل الامتحان.</p>');
          } catch (e) { box.innerHTML = errBox(e); clearInterval(window.__ceLiveTimer); }
        };
        box.innerHTML = '<p class="muted"><span class="spin"></span> بنحمّل المتابعة اللايف…</p>';
        load(); box.scrollIntoView({ behavior: 'smooth' });
        window.__ceLiveTimer = setInterval(load, 10000);
      });
      bodyEl.querySelectorAll('[data-ce-attempts]').forEach(b => b.onclick = async () => {
        const box = $('#bpCeAttempts');
        box.innerHTML = '<p class="muted"><span class="spin"></span> بنحمّل المحاولات…</p>';
        try {
          const r = await api('/api/admin/custom-exams/attempts?examId=' +
            encodeURIComponent(b.dataset.ceAttempts), { headers: adminHeaders() });
          box.innerHTML = '<h4 class="admin-sub">محاولات: ' + esc(r.exam.title) + '</h4>' +
            (r.attempts.length ? '<div class="panel-list">' + r.attempts.map(a =>
              '<div class="panel-item"><b>' + esc(a.name) + '</b>' +
              (a.username ? ' @' + esc(a.username) : '') + ' — ' + esc(a.userId) +
              '<br><span class="muted">' + esc(fmtDateTime(a.startedAt)) + ' — ' +
              (a.submittedAt ? fmt(a.score) + '/' + fmt(a.maxScore) + ' (' + fmt(a.pct) + '٪)' +
                (a.autoSubmitted ? ' — تسليم تلقائي' : '') : 'لسه بيحل') + '</span>' +
              (a.review ? a.review.filter(x => x.type === 'essay').map(x =>
                '<p><b>مقالي:</b> ' + esc(x.text) + '<br>إجابته: ' + esc(x.essayAnswer || '—') + '</p>').join('') : '') +
              '</div>').join('') + '</div>'
              : '<p class="muted">لسه مفيش محاولات.</p>');
          box.scrollIntoView({ behavior: 'smooth' });
        } catch (e) { box.innerHTML = errBox(e); }
      });
    }
    refresh();
  }
  const observer = new MutationObserver(() => {
    const el = document.getElementById('bpCeBody');
    if (el) wireAdmin(el);
  });
  observer.observe(main, { childList: true, subtree: true });
})();


/* ---- my automatic certificates: list + auto-download once ---- */
async function viewCertificates() {
  main.innerHTML = head('شهاداتي 🏅', 'شهادات التكريم اللي كسبتها — بتنزل تلقائياً أول ما توصلك، وتقدر تنزلها تاني أي وقت') +
    '<div class="panel" id="certList"><p class="muted">بنجهز شهاداتك…</p></div></div>';
  let d;
  try { d = await api('/api/certificates/mine'); }
  catch (e) {
    const el = document.getElementById('certList');
    if (el) el.innerHTML = errBox(e);
    return;
  }
  const el = document.getElementById('certList');
  if (!el) return;
  const list = d.certificates || [];
  if (!list.length) {
    el.innerHTML = '<p class="muted">لسه مفيش شهادات — الشهادات بتوصلك تلقائياً لو كنت من أوائل اليوم (الساعة 12 بالليل)، أو من أوائل امتحان بعد ما يقفل، أو كسبت تحدي. عاش يا بطل 💪</p>';
    return;
  }
  el.innerHTML = list.map((c, i) =>
    '<div class="row" style="justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08)">' +
    '<span><b>🏅 ' + esc(c.title) + '</b>' +
    (c.subject ? '<br><span class="muted">' + esc(c.subject) + '</span>' : '') +
    '<br><span class="muted">' + esc(certDateText(c.date)) + '</span></span>' +
    '<button class="btn cyan small" type="button" data-cert="' + i + '">تنزيل ⬇️</button></div>'
  ).join('');
  el.querySelectorAll('[data-cert]').forEach(b => b.onclick = async () => {
    const c = list[+b.dataset.cert];
    b.disabled = true;
    try {
      await showCertificateModal(c, { autoDownload: true });
      post('/api/certificates/' + c.id + '/downloaded', {}).catch(() => {});
    } catch (e) { alert(e.message); }
    b.disabled = false;
  });
}
VIEWS.certificates = viewCertificates;
/* A freshly issued certificate downloads itself the first time the
   student opens the platform (not mid-quiz/exam), exactly once. */
(function autoDownloadCertificate() {
  let tries = 0;
  const attempt = async () => {
    if (document.getElementById('certOverlay')) return;
    if (activeTest && ++tries < 60) return setTimeout(attempt, 10000);
    if (activeTest) return;
    let d;
    try { d = await api('/api/certificates/mine'); } catch { return; }
    const pending = (d.certificates || []).filter(c => !c.downloadedAt);
    if (!pending.length) return;
    const c = pending[pending.length - 1];
    try {
      await showCertificateModal(c, { autoDownload: true });
      await post('/api/certificates/' + c.id + '/downloaded', {});
    } catch {}
  };
  setTimeout(attempt, 3500);
})();

/* ================= cross-device progress sync =================
   Same account in Telegram and the APK: study data stored locally is
   mirrored to the server user record and restored on any device.
   Merge is loss-free (counters max, mistakes union, rest newest). */
const PROGRESS_KEYS = ['stats','subjectStats','mistakesRemoved','mistakes','schedule','lammState',
  'quranMemLocal','quranLast','pomoTodos','pomo','streak'];
let progressSyncTimer = null, progressReady = false;
function progressSnapshot() {
  const meta = store.get('progressMeta', {});
  const out = {};
  for (const k of PROGRESS_KEYS) {
    const v = store.get(k, null);
    if (v !== null && v !== undefined) out[k] = { v, at: meta[k] || 0 };
  }
  return out;
}
function applyProgress(serverProgress) {
  if (!serverProgress || typeof serverProgress !== 'object') return;
  const meta = store.get('progressMeta', {});
  for (const k of PROGRESS_KEYS) {
    const inc = serverProgress[k];
    if (!inc || !('v' in inc)) continue;
    const local = store.get(k, null);
    if (k === 'stats' && local && inc.v) {
      const v = {};
      for (const f of ['exams','answered','correct','points'])
        v[f] = Math.max(+local[f] || 0, +inc.v[f] || 0);
      store.set(k, v);
    } else if (k === 'subjectStats' && local && inc.v) {
      const v = Object.assign({}, local);
      for (const [name, st] of Object.entries(inc.v)) {
        const o = v[name] || { answered: 0, correct: 0 };
        v[name] = { answered: Math.max(+o.answered || 0, +st.answered || 0),
          correct: Math.max(+o.correct || 0, +st.correct || 0) };
      }
      store.set(k, v);
    } else if (k === 'mistakesRemoved' && Array.isArray(inc.v)) {
      const removedList = normalizedMistakesRemoved([
        ...(Array.isArray(local) ? local : []), ...inc.v,
      ]);
      store.set(k, removedList);
      const removed = new Map(removedList.map(r => [r.id, r.at]));
      const curMistakes = store.get('mistakes', []);
      if (Array.isArray(curMistakes))
        store.set('mistakes', curMistakes.filter(m =>
          !m || (removed.get(mistakeId(m)) || 0) < (+m.at || 0)));
    } else if (k === 'mistakes' && Array.isArray(inc.v)) {
      const removed = new Map(normalizedMistakesRemoved(store.get('mistakesRemoved', []))
        .map(r => [r.id, r.at]));
      const seen = new Set(), merged = [];
      [...(Array.isArray(local) ? local : []), ...inc.v].forEach(m => {
        if (!m || !m.q) return;
        const id = mistakeId(m);
        if ((removed.get(id) || 0) >= (+m.at || 0)) return;
        if (!seen.has(id)) { seen.add(id); merged.push(m); }
      });
      merged.sort((a, b) => (b.at || 0) - (a.at || 0));
      store.set(k, merged.slice(0, 500));
    } else if (local === null || (+inc.at || 0) >= (meta[k] || 0)) {
      store.set(k, inc.v);
    }
    meta[k] = Math.max(meta[k] || 0, +inc.at || 0);
  }
  store.set('progressMeta', meta);
  if (typeof updatePointsPill === 'function') updatePointsPill();
}
async function pushProgress() {
  if (!progressReady || !store.get('sessionToken', '')) return;
  try {
    const d = await post('/api/progress', { progress: progressSnapshot() });
    if (d && d.progress) applyProgress(d.progress);
  } catch {}
}
function queueProgressPush() {
  clearTimeout(progressSyncTimer);
  progressSyncTimer = setTimeout(pushProgress, 1200);
}
(function wrapStoreForProgress() {
  const origSet = store.set.bind(store);
  store.set = function (k, v) {
    origSet(k, v);
    if (PROGRESS_KEYS.includes(k)) {
      const meta = store.get('progressMeta', {});
      meta[k] = Date.now();
      origSet('progressMeta', meta);
      queueProgressPush();
    }
  };
})();
async function syncProgressNow() {
  if (!store.get('sessionToken', '')) return;
  try {
    const d = await api('/api/progress');
    /* different account on this device: never merge the previous
       student's local data into the new account */
    const owner = store.get('progressOwner', '');
    const meKey = String(me.id || '');
    if (owner && meKey && owner !== meKey) {
      for (const k of PROGRESS_KEYS) { try { localStorage.removeItem('qbank_' + k); } catch {} }
      store.set('progressMeta', {});
    }
    if (meKey) store.set('progressOwner', meKey);
    applyProgress(d.progress);
    progressReady = true;
    await pushProgress();
  } catch {}
}
setTimeout(syncProgressNow, 2500);
setInterval(syncProgressNow, 120000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pushProgress(); else syncProgressNow();
});

/* ================= games: XO + chess ================= */
let gamesPoll = null, gamesSeq = 0;
function stopGamesPoll() { if (gamesPoll) { clearInterval(gamesPoll); gamesPoll = null; } }
let gameUsageTimer = null, gameUsageSession = null, gameUsageKind = null;
function stopGameUsage() {
  if (gameUsageTimer) { clearInterval(gameUsageTimer); gameUsageTimer = null; }
  const sid = gameUsageSession; gameUsageSession = null; gameUsageKind = null;
  if (sid) post('/api/games/usage', { action: 'stop', sessionId: sid }).catch(() => {});
}
async function trackGameUsage(kind) {
  stopGameUsage();
  const d = await post('/api/games/usage', { action: 'start', game: kind });
  gameUsageSession = d.sessionId; gameUsageKind = kind;
  gameUsageTimer = setInterval(async () => {
    if (current !== 'games' || !gameUsageSession) { stopGameUsage(); return; }
    try {
      await post('/api/games/usage', { action: 'heartbeat', sessionId: gameUsageSession });
    } catch (e) {
      const sid = gameUsageSession; gameUsageSession = null;
      if (gameUsageTimer) clearInterval(gameUsageTimer); gameUsageTimer = null;
      if (e && e.data && e.data.code === 'GAME_DAILY_LIMIT') {
        alert('خلصت ساعة لعب اللعبة دي النهارده — ارجع بكرة يا بطل.');
        viewGames();
      }
    }
  }, 10000);
  return d;
}
async function beginTrackedGame(kind, launch) {
  try { await trackGameUsage(kind); launch(); }
  catch (e) {
    if (e && e.data && e.data.code === 'GAME_DAILY_LIMIT')
      alert('خلصت ساعة لعب اللعبة دي النهارده — ارجع بكرة يا بطل.');
    else alert((e && e.message) || 'مش قادر أبدأ اللعبة دلوقتي.');
    viewGames();
  }
}
function gameRemainingText(access, kind) {
  const u = access && access.usage && access.usage.games && access.usage.games[kind];
  if (!u) return 'حد اللعبة: ساعة في اليوم';
  if (u.remainingSec === null) return 'وقت اللعب مفتوح ليك';
  if (u.exhausted) return 'خلصت ساعة اللعبة دي النهارده';
  const mins = Math.ceil(u.remainingSec / 60);
  return 'باقي ' + numW(mins) + ' دقيقة النهارده';
}
function gameExhausted(access, kind) {
  const u = access && access.usage && access.usage.games && access.usage.games[kind];
  return !!(u && u.exhausted);
}
const GAME_LABEL = { xo: 'إكس أوه', chess: 'الشطرنج' };
const CHESS_GLYPH = { K:'♚', Q:'♛', R:'♜', B:'♝', N:'♞', P:'♟' };

const CHESS_TCS = [['unlimited','من غير وقت'],['60+0','1 دقيقة'],['180+2','3+2'],['300+3','5+3'],
  ['600+5','10+5'],['900+10','15+10'],['1800+20','30+20']];
const chessTC = () => { const v = store.get('chessTimeControl', '600+5');
  return CHESS_TCS.some(x => x[0] === v) ? v : '600+5'; };
const tcLabel = (tc) => !tc ? 'من غير وقت' : (tc.label || 'من غير وقت');
function fmtChessClock(ms) {
  if (ms === null || ms === undefined) return '∞';
  const sec = Math.max(0, ms / 1000);
  if (sec < 20) return sec.toFixed(1);
  const m = Math.floor(sec / 60), ss = Math.floor(sec % 60);
  return m + ':' + String(ss).padStart(2, '0');
}
function capturedHTML(state, side) {
  const init = { P:8, N:2, B:2, R:2, Q:1 }, val = { P:1, N:3, B:3, R:5, Q:9 };
  const count = { w:{}, b:{} };
  state.board.forEach(x => { if (!x) return;
    const c = x === x.toUpperCase() ? 'w' : 'b'; count[c][x.toUpperCase()] = (count[c][x.toUpperCase()] || 0) + 1; });
  const enemy = side === 'w' ? 'b' : 'w'; let html = '', diff = 0;
  for (const k of ['Q','R','B','N','P']) {
    const missing = Math.max(0, init[k] - (count[enemy][k] || 0));
    diff += missing * val[k];
    for (let i = 0; i < missing; i++)
      html += '<img alt="" src="/icons3d/chess-' + enemy + k.toLowerCase() + '.webp?v=' + ASSET_V + '">';
  }
  const myLoss = ['Q','R','B','N','P'].reduce((a,k) =>
    a + Math.max(0, init[k] - (count[side][k] || 0)) * val[k], 0);
  const net = diff - myLoss;
  return '<span class="chess-captured">' + html +
    (net > 0 ? '<b>+' + net + '</b>' : '') + '</span>';
}
function chessControlsHTML(immersive, zoom) {
  return '<div class="chess-tools">' +
    '<button type="button" class="chip" id="chessZoomOut">− تكبير</button>' +
    '<span class="chess-zoom-val">' + Math.round(zoom * 100) + '%</span>' +
    '<button type="button" class="chip" id="chessZoomIn">+ تكبير</button>' +
    '<button type="button" class="chip" id="chessFlip">اقلب الرقعة</button>' +
    '<button type="button" class="chip grad-chip" id="chessFull">' +
      (immersive ? 'اخرج من ملء الشاشة' : 'ملء الشاشة') + '</button></div>';
}
async function toggleChessFullscreen(on) {
  document.body.classList.toggle('chess-immersive', on);
  try {
    if (on && document.documentElement.requestFullscreen && !document.fullscreenElement)
      await document.documentElement.requestFullscreen();
    if (!on && document.fullscreenElement) await document.exitFullscreen();
  } catch {}
}

function gameStatsLine(stats) {
  const g = stats || {};
  const one = (k) => { const s = g[k] || { w:0, l:0, d:0 };
    return GAME_LABEL[k] + ': ' + numW(s.w) + ' فوز · ' + numW(s.l) + ' خسارة · ' + numW(s.d) + ' تعادل'; };
  return one('xo') + ' &nbsp;|&nbsp; ' + one('chess');
}
async function viewGames(arg) {
  stopGamesPoll(); stopGameUsage();
  document.body.classList.add('exact45');
  const seq = ++gamesSeq;
  if (arg && /^g_/i.test(String(arg))) {
    const code = String(arg).slice(2).toUpperCase();
    loading('بنفتح المباراة…');
    try {
      await window.__sessionTick(true);
      const d = await post('/api/games/' + code + '/join', {});
      return gameRoom(code, d.room);
    } catch (e) {
      if (seq !== gamesSeq) return;
      try { const d = await api('/api/games/' + code); return gameRoom(code, d.room); }
      catch { main.innerHTML = '<div class="exact-screen">' + exactTop('الألعاب', 'شطرنج وإكس أوه ومعلومات وأعلام') +
        errBox(e) + '<button class="btn" data-go="games">روح للألعاب</button></div>' + exactDock('quiz'); return; }
    }
  }
  loading('بنجهّز الألعاب…');
  let d;
  try { await window.__sessionTick(true); d = await api('/api/games/lobby'); }
  catch (e) {
    main.innerHTML = '<div class="exact-screen">' + exactTop('الألعاب', 'شطرنج وإكس أوه ومعلومات وأعلام') +
      errBox(e) + '</div>' + exactDock('quiz'); return;
  }
  if (seq !== gamesSeq || current !== 'games') return;
  const access = d.access || { unlocked: true, missions: [] };
  if (!access.unlocked) {
    main.innerHTML = '<div class="exact-screen games-screen">' +
      exactTop('الألعاب', 'مكافأة بعد مهام النهارده') +
      '<div class="exact-glass games-hero games-locked-hero">' +
        '<img alt="" src="/icons3d/gamepad.webp?v=' + ASSET_V + '">' +
        '<div><b>الألعاب مقفولة دلوقتي</b><small>' +
        (access.claimedToday
          ? 'فتحت الألعاب النهارده ووقتها خلص — ارجع بكرة بعد مهام جديدة.'
          : 'خلّص مهام النهارده وافتح الألعاب 30 دقيقة.') +
        '</small></div></div>' +
      '<div class="exact-section-head"><b>مهام النهارده</b><small>خلّص الاتنين عشان تفتح الألعاب</small></div>' +
      '<div class="exact-glass games-missions">' + (access.missions || []).map(m =>
        '<div class="games-mission' + (m.complete ? ' done' : '') + '">' +
        '<span><b>' + esc(m.name) + '</b><small>' + esc(m.desc) + '</small>' +
        '<i class="games-mission-bar"><em style="width:' +
          Math.round(m.progress / m.target * 100) + '%"></em></i></span>' +
         '<strong dir="ltr">' + (m.complete ? 'خلصت' : numW(m.progress) + ' / ' + numW(m.target)) +
        '</strong></div>').join('') + '</div>' +
      (access.canClaim
        ? '<button type="button" class="exact-btn grad games-unlock-btn" id="gamesUnlockBtn">افتح الألعاب 30 دقيقة</button>'
        : '<div class="games-lock-actions">' +
          '<button type="button" class="exact-btn grad" data-go="quiz">روح اختبر نفسك</button></div>') +
      '<div id="gameErr"></div></div>' + exactDock('quiz');
    const ub = $('#gamesUnlockBtn');
    if (ub) ub.onclick = async () => {
      ub.disabled = true;
      try { await post('/api/games/unlock', {}); viewGames(); }
      catch (e) { ub.disabled = false; $('#gameErr').innerHTML = errBox(e); }
    };
    return;
  }
  const roomCard = (r, btn) => '<div class="exact-glass game-room-card">' +
    '<img alt="" src="/icons3d/' + (r.game === 'xo' ? 'xo' : 'chess') + '.webp?v=' + ASSET_V + '">' +
    '<span><b>' + GAME_LABEL[r.game] + '</b><small>' +
      r.players.map(p => esc(p.name) + (p.isMe ? ' (أنت)' : '')).join(' ضد ') +
      (r.game === 'chess' ? ' · ' + tcLabel(r.timeControl) : '') + (r.status === 'playing' ? ' · شغالة دلوقتي' : ' · مستنية لاعب') + '</small></span>' +
    '<button type="button" class="exact-btn grad small" data-game-open="' + r.code + '">' + btn + '</button></div>';
  main.innerHTML = '<div class="exact-screen games-screen">' +
    exactTop('الألعاب', 'اتحدى صاحبك أو عبقرينو') +
    '<div class="exact-glass games-hero"><img alt="" src="/icons3d/gamepad.webp?v=' + ASSET_V + '">' +
      '<div><b>استراحة الأبطال</b><small>' + gameStatsLine(d.gameStats) + '</small></div></div>' +
    (access.unlockedUntil
      ? '<div class="games-countdown"><span>الألعاب مفتوحة — باقي</span>' +
        '<b id="gamesCountdown" data-until="' + access.unlockedUntil + '">--:--</b></div>' : '') +
    '<section class="promo-live"><div class="promo-live-head"><span class="live-dot"></span><b>اتحدى طالب متصل</b><small>في البنك أو إكس أوه وشطرنج — والمباريات بتتنشر في قناة التحديات</small></div>' +
      '<div class="promo-live-actions"><button type="button" class="exact-btn grad" data-go="online">المتصلون الآن</button>' +
      '<button type="button" class="exact-btn glass" data-go="duel">تحدي البنك لايف</button>' +
      '<button type="button" class="exact-btn glass" data-join-channel="https://t.me/Vs_Ta1">قناة التحديات</button></div></section>' +
    (d.invites.length ? '<div class="exact-section-head"><b>دعوات جايالك</b></div>' +
      d.invites.map(r => roomCard(r, 'العب')).join('') : '') +
    (d.mine.length ? '<div class="exact-section-head"><b>مبارياتك الشغالة</b></div>' +
      d.mine.map(r => roomCard(r, 'كمّل')).join('') : '') +
    '<div class="games-grid">' +
    [['xo','xo','إكس أوه','سريعة وحماسية — 3 على خط واحد وتكسب'],
     ['chess','chess','الشطرنج','لعبة الملوك كاملة بالقوانين: تبييت وترقية وكش مات']]
    .map(([game, ic, name, desc]) =>
      '<div class="exact-glass game-card"><img alt="" src="/icons3d/' + ic + '.webp?v=' + ASSET_V + '">' +
      '<b>' + name + '</b><small>' + desc + '</small><small>' +
      gameRemainingText(access, game) + '</small>' +
      '<button type="button" class="exact-btn grad" data-game-abqarino="' + game + '"' +
      (gameExhausted(access, game) ? ' disabled' : '') + '>اتحدى عبقرينو</button>' +
      '<div class="chips game-ai-levels" data-ai-levels="' + game + '">' +
      AI_LEVELS.map(([k,n]) => '<button type="button" class="chip' + (k === 'hard' ? ' on' : '') +
        '" data-game-ai-level="' + k + '">' + n + '</button>').join('') + '</div>' +
      '<button type="button" class="exact-btn glass" data-game-cpu="' + game + '"' +
      (gameExhausted(access, game) ? ' disabled' : '') + '>تدريب سريع ضد عبقرينو</button>' +
      '<button type="button" class="exact-btn glass" data-game-open-room="' + game + '"' +
      (gameExhausted(access, game) ? ' disabled' : '') + '>غرفة مفتوحة لأي طالب</button>' +
      '<button type="button" class="exact-btn glass" data-game-invite="' + game + '"' +
      (gameExhausted(access, game) ? ' disabled' : '') + '>اتحدى صاحبك</button></div>').join('') +
    '</div>' +
    '<div class="exact-glass chess-tc-box"><b>وقت الشطرنج</b><small>اختار نظام الوقت قبل ما تلعب — أو العب براحتك من غير وقت</small>' +
      '<div class="chess-tc-row">' + CHESS_TCS.map(([k, label]) =>
        '<button type="button" class="chip chess-tc' + (chessTC() === k ? ' on' : '') +
        '" data-chess-tc="' + k + '">' + label + '</button>').join('') + '</div></div>' +
    '<div class="exact-section-head"><b>ألعاب سريعة</b><small>10 أسئلة · 20 ثانية للسؤال · من غير نقاط رهان</small></div>' +
    '<div class="games-grid trivia-grid">' +
    [['general','globe','معلومات عامة','جغرافيا وتاريخ وعلوم ورياضة'],
     ['religion','religion','أسئلة دينية','قرآن وسيرة وفقه بشكل خفيف'],
     ['flags','flags','خمّن العلم','شوف العلم واختار الدولة الصح']]
    .map(([kind, ic, name, desc]) =>
      '<div class="exact-glass game-card trivia-card"><img alt="" src="/icons3d/' + ic + '.webp?v=' + ASSET_V + '">' +
      '<b>' + name + '</b><small>' + desc + '</small><small>' +
      gameRemainingText(access, kind) + '</small>' +
      '<button type="button" class="exact-btn grad" data-trivia="' + kind + '"' +
      (gameExhausted(access, kind) ? ' disabled' : '') + '>العب دلوقتي</button></div>').join('') +
    '</div>' +
    '<div class="exact-section-head"><b>ألعاب سريعة جديدة</b><small>كلها جوه وقت الألعاب بعد المهام — من غير نقاط رهان</small></div>' +
    '<div class="games-grid trivia-grid">' + MINI_GAMES.map(([kind, ic, name, desc]) =>
      '<div class="exact-glass game-card trivia-card"><img alt="" src="/icons3d/' + ic + '.webp?v=' + ASSET_V + '">' +
      '<b>' + name + '</b><small>' + desc + '</small><small>' +
      gameRemainingText(access, kind) + '</small>' +
      '<button type="button" class="exact-btn grad" data-mini-game="' + kind + '"' +
      (gameExhausted(access, kind) ? ' disabled' : '') + '>العب دلوقتي</button></div>').join('') + '</div>' +
    '<div class="exact-glass game-join"><b>عندك كود مباراة؟</b>' +
      '<div class="row"><input class="in" id="gameCode" dir="ltr" placeholder="CODE1234" maxlength="8">' +
      '<button type="button" class="exact-btn grad" id="gameJoinBtn">انضم</button></div>' +
      '<div id="gameErr"></div></div>' +
    (d.open.length ? '<div class="exact-section-head"><b>غرف مفتوحة مستنية لاعب</b></div>' +
      d.open.map(r => roomCard(r, 'ادخل')).join('')
      : '<p class="exact-muted center">مفيش غرف مفتوحة دلوقتي — اعمل واحدة وصحابك هيدخلوا.</p>') +
    '<div class="exact-section-head"><b>متصلون الآن — اتحدى حد</b></div>' +
    (d.online.length ? '<div class="exact-glass game-online">' + d.online.slice(0, 20).map(p =>
      '<div class="game-online-row">' + pubWrap(p.pubId, avatarHTML(p.photo, p.name, 'avatar-md') +
      '<span><b>' + nameWithBadge(p) + '</b></span>', 'pub-row') + '<span><small>' +
        (p.status === 'playing' ? 'بيلعب تحدي دلوقتي' : 'متصل الآن') + '</small></span>' +
      '<button type="button" class="chip" data-game-challenge-xo="' + esc(p.pubId) + '" data-name="' + esc(p.name) + '">إكس أوه</button>' +
      '<button type="button" class="chip" data-game-challenge-chess="' + esc(p.pubId) + '" data-name="' + esc(p.name) + '">شطرنج</button></div>').join('') + '</div>'
      : '<p class="exact-muted center">مفيش حد متصل دلوقتي غيرك — العب ضد عبقرينو أو اعمل غرفة مفتوحة.</p>') +
    '</div>' + exactDock('quiz');
  const err = (e) => { const el = $('#gameErr'); if (el) el.innerHTML = errBox(e); };
  const cdEl = $('#gamesCountdown');
  if (cdEl) {
    const until = +cdEl.dataset.until;
    const tickCd = () => {
      const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      cdEl.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' +
        String(left % 60).padStart(2, '0');
      cdEl.classList.toggle('low', left <= 300);
      if (!left) { clearInterval(cdTimer); if (current === 'games') viewGames(); }
    };
    const cdTimer = setInterval(tickCd, 1000); tickCd();
  }
  const create = async (game, targetPubId, isPublic, extra) => {
    try {
      const r = await post('/api/games/create', Object.assign({ game, targetPubId, isPublic,
        timeControl: game === 'chess' ? chessTC() : undefined }, extra || {}));
      gameRoom(r.code, r.room);
    } catch (e) { err(e); window.scrollTo(0, 0); }
  };
  main.querySelectorAll('[data-game-cpu]').forEach(b =>
    b.onclick = () => beginTrackedGame(b.dataset.gameCpu, () => gameVsComputer(b.dataset.gameCpu, chessTC())));
  main.querySelectorAll('[data-game-ai-level]').forEach(b => b.onclick = () => {
    const box = b.closest('[data-ai-levels]');
    box.querySelectorAll('[data-game-ai-level]').forEach(x => x.classList.toggle('on', x === b));
  });
  main.querySelectorAll('[data-game-abqarino]').forEach(b => b.onclick = () => {
    const game = b.dataset.gameAbqarino;
    const box = main.querySelector('[data-ai-levels="' + game + '"] .chip.on');
    create(game, null, false, { vsAbqarino: true, aiLevel: box ? box.dataset.gameAiLevel : 'hard' });
  });
  main.querySelectorAll('[data-chess-tc]').forEach(b => b.onclick = () => {
    store.set('chessTimeControl', b.dataset.chessTc); viewGames(); });
  main.querySelectorAll('[data-trivia]').forEach(b =>
    b.onclick = () => beginTrackedGame(b.dataset.trivia, () => gameTrivia(b.dataset.trivia)));
  main.querySelectorAll('[data-mini-game]').forEach(b =>
    b.onclick = () => beginTrackedGame(b.dataset.miniGame, () => gameMini(b.dataset.miniGame)));
  main.querySelectorAll('[data-game-open-room]').forEach(b =>
    b.onclick = () => create(b.dataset.gameOpenRoom, null, true));
  main.querySelectorAll('[data-game-invite]').forEach(b =>
    b.onclick = () => create(b.dataset.gameInvite, null, false));
  main.querySelectorAll('[data-game-challenge-xo]').forEach(b =>
    b.onclick = () => create('xo', b.dataset.gameChallengeXo, false));
  main.querySelectorAll('[data-game-challenge-chess]').forEach(b =>
    b.onclick = () => create('chess', b.dataset.gameChallengeChess, false));
  main.querySelectorAll('[data-game-open]').forEach(b =>
    b.onclick = async () => {
      try { const r = await post('/api/games/' + b.dataset.gameOpen + '/join', {});
        gameRoom(b.dataset.gameOpen, r.room); }
      catch (e) { err(e); }
    });
  const joinBtn = $('#gameJoinBtn');
  if (joinBtn) joinBtn.onclick = async () => {
    const code = ($('#gameCode').value || '').trim().toUpperCase().replace(/^G_/, '');
    if (!code) return;
    try { const r = await post('/api/games/' + code + '/join', {}); gameRoom(code, r.room); }
    catch (e) { err(e); }
  };
}
VIEWS.games = viewGames;

function gameResultText(room) {
  if (room.status === 'open') return 'مستنيين لاعب تاني يدخل… ابعت الكود أو الرابط لصاحبك';
  if (room.status === 'cancelled')
    return room.reason === 'declined' ? 'الدعوة اترفضت' :
      room.reason === 'expired' ? 'الدعوة انتهت صلاحيتها' : 'المباراة اتلغت';
  if (room.status === 'finished') {
    if (room.winner === 'draw') return 'تعادل! مباراة قوية من الطرفين';
    const meP = room.players.find(p => p.isMe);
    const winP = room.players.find(p => p.side === room.winner);
    const reason = { timeout: 'انتهى الوقت', checkmate: 'كش مات', stalemate: 'جمود', resign: 'انسحاب',
      agreement: 'اتفاق على التعادل', line: 'ثلاثة على خط واحد',
      fifty: 'قاعدة الخمسين نقلة', material: 'قطع غير كافية للمات' }[room.reason] || '';
    return (meP && winP && meP.pubId === winP.pubId ? 'كسبت يا بطل! ' :
      winP ? 'كسب ' + winP.name + ' ' : '') + (reason ? '— ' + reason : '');
  }
  const meP = room.players.find(p => p.isMe);
  if (!meP) return 'بتتفرج على المباراة';
  return room.turn === meP.side
    ? (room.check ? 'دورك — الملك في كش! حرّك بحكمة' : 'دورك دلوقتي')
    : room.vsAbqarino ? 'عبقرينو بيفكر…' : 'دور خصمك…';
}
function chessBoardHTML(state, mySide, selected, legalTargets, lastMove, interactive) {
  const order = [];
  const ranks = mySide === 'b' ? [7,6,5,4,3,2,1,0] : [0,1,2,3,4,5,6,7];
  const files = mySide === 'b' ? [7,6,5,4,3,2,1,0] : [0,1,2,3,4,5,6,7];
  for (const r of ranks) for (const f of files) order.push(r * 8 + f);
  return '<div class="chess-board" dir="ltr">' + order.map(i => {
    const p = state.board[i];
    const dark = (Math.floor(i / 8) + i % 8) % 2 === 1;
    const isTarget = legalTargets && legalTargets.includes(i);
    return '<button type="button" class="chess-sq ' + (dark ? 'dark' : 'light') +
      (selected === i ? ' sel' : '') +
      (lastMove && (lastMove.from === i || lastMove.to === i) ? ' last' : '') +
      '" data-sq="' + i + '"' + (interactive ? '' : ' disabled') + '>' +
      (isTarget ? '<i class="chess-dot' + (p ? ' capture' : '') + '"></i>' : '') +
      (p ? '<img class="chess-piece-img" alt="" src="/icons3d/chess-' +
        (p === p.toUpperCase() ? 'w' : 'b') + p.toLowerCase() + '.webp?v=' + ASSET_V + '">' : '') +
      (i % 8 === (mySide === 'b' ? 7 : 0) ? '<small class="chess-rank">' + (8 - Math.floor(i / 8)) + '</small>' : '') +
      (Math.floor(i / 8) === (mySide === 'b' ? 0 : 7) ? '<small class="chess-file">' + 'abcdefgh'[i % 8] + '</small>' : '') +
      '</button>';
  }).join('') + '</div>';
}
function xoBoardHTML(board, winLine, interactive) {
  return '<div class="xo-board" dir="ltr">' + board.map((c, i) =>
    '<button type="button" class="xo-cell' + (winLine && winLine.includes(i) ? ' win' : '') +
    '" data-cell="' + i + '"' + (interactive && !c ? '' : ' disabled') + '>' +
    (c ? '<span class="xo-' + c.toLowerCase() + '">' + c + '</span>' : '') + '</button>').join('') + '</div>';
}
function gameRoom(code, room) {
  stopGamesPoll();
  document.body.classList.add('exact45');
  let selected = null, promoPending = null, busy = false;
  let immersive = document.body.classList.contains('chess-immersive');
  let zoom = 1, flipped = false, roomAt = Date.now();
  const seq = ++gamesSeq;
  if (room.players.some(p => p.isMe) && ['open','playing'].includes(room.status)) {
    trackGameUsage(room.game).catch(e => {
      if (e && e.data && e.data.code === 'GAME_DAILY_LIMIT') {
        alert('خلصت ساعة لعب اللعبة دي النهارده — ارجع بكرة يا بطل.');
        viewGames();
      }
    });
  }
  function draw() {
    if (seq !== gamesSeq || current !== 'games') { stopGamesPoll(); return; }
    const meP = room.players.find(p => p.isMe);
    const oppP = room.players.find(p => !p.isMe);
    const myTurn = room.status === 'playing' && meP && room.turn === meP.side;
    let boardHTML = '';
    if (room.game === 'xo') boardHTML = xoBoardHTML(room.state, room.winLine, myTurn);
    else {
      const targets = (selected !== null && window.QBankGames)
        ? window.QBankGames.legalMoves(room.state, selected).map(m => m.to) : [];
      const viewSide = flipped ? ((meP ? meP.side : 'w') === 'w' ? 'b' : 'w') : (meP ? meP.side : 'w');
      boardHTML = '<div class="chess-board-wrap" style="--board-zoom:' + zoom + '">' +
        chessBoardHTML(room.state, viewSide, selected,
        [...new Set(targets)], room.lastMove, room.status === 'playing' && !!meP) + '</div>';
    }
    main.innerHTML = '<div class="exact-screen games-screen">' +
      exactTop(GAME_LABEL[room.game], room.game === 'chess' ? tcLabel(room.timeControl) + ' · كود ' + room.code : 'كود المباراة ' + room.code) +
      '<div class="exact-glass game-players">' +
        [oppP, meP].filter(Boolean).map(p =>
          '<div class="game-player' + (room.status === 'playing' && room.turn === p.side ? ' turn' : '') + '">' +
          (p.isAbqarino ? pubWrap('abqarino', avatarHTML(p.photo, p.name, 'avatar-md'), 'conversation-avatar')
            : avatarHTML(p.photo, p.name, 'avatar-md')) +
          '<span>' + (p.isMe ? '<b>' + nameWithBadge(p, ' (أنت)') + '</b>'
            : pubWrap(p.pubId || (p.isAbqarino ? 'abqarino' : ''), '<b>' + nameWithBadge(p) + '</b>', 'game-player-name')) + '<small>' +
            (room.game === 'xo' ? 'بيلعب ' + p.side : (p.side === 'w' ? 'الأبيض' : 'الأسود')) +
            (p.online ? ' · متصل' : '') + '</small>' +
            (room.game === 'chess' ? capturedHTML(room.state, p.side) : '') + '</span>' +
            (room.game === 'chess'
              ? '<b class="chess-clock' + (room.status === 'playing' && room.turn === p.side ? ' turn' : '') +
                '" data-clock-side="' + p.side + '">' +
                fmtChessClock(room.clocks ? room.clocks[p.side] : null) + '</b>' : '') +
            '</div>').join('') +
        (!oppP ? '<div class="game-player waiting"><span><b>مستني خصم…</b><small>ابعت الرابط لصاحبك</small></span></div>' : '') +
      '</div>' +
      '<p class="game-status">' + esc(gameResultText(room)) + '</p>' +
      (room.game === 'chess' ? chessControlsHTML(immersive, zoom) : '') +
      boardHTML +
      (promoPending ? '<div class="exact-glass game-promo"><b>ترقّي البيدق لإيه؟</b><div class="row">' +
        [['Q','وزير'],['R','رخ'],['B','فيل'],['N','حصان']].map(([k, n]) =>
          '<button type="button" class="exact-btn glass" data-promo="' + k + '">' +
          '<img class="chess-promo-img" alt="" src="/icons3d/chess-' + meP.side + k.toLowerCase() +
          '.webp?v=' + ASSET_V + '"> ' + n + '</button>').join('') + '</div></div>' : '') +
      (room.drawOfferBy && meP && room.drawOfferBy !== meP.pubId && room.status === 'playing'
        ? '<div class="exact-glass game-draw-offer"><b>خصمك عارض التعادل</b><div class="row">' +
          '<button type="button" class="exact-btn grad" id="drawAccept">اقبل التعادل</button>' +
          '<button type="button" class="exact-btn glass" id="drawDecline">ارفض وكمل</button></div></div>' : '') +
      '<div class="game-actions">' +
        (room.status === 'open'
          ? '<button type="button" class="exact-btn grad" id="gameShare">ابعت الدعوة لصاحبك</button>' : '') +
        (room.status === 'playing' && meP
          ? '<button type="button" class="exact-btn glass" id="gameDraw">اعرض تعادل</button>' +
            '<button type="button" class="exact-btn glass danger" id="gameResign">انسحب</button>' : '') +
        (room.status === 'open' && meP
          ? '<button type="button" class="exact-btn glass danger" id="gameResign">إلغاء المباراة</button>' : '') +
        (room.status === 'finished' && meP && room.players.length === 2
          ? '<button type="button" class="exact-btn grad" id="gameRematch">العب تاني (تبديل ألوان)</button>' : '') +
        '<button type="button" class="exact-btn glass" data-go="games">كل الألعاب</button>' +
      '</div>' +
      (room.moves && room.moves.length
        ? '<div class="exact-glass game-moves"><b>النقلات</b><p>' +
          (room.game === 'chess'
            ? room.moves.map((m, i) => (i % 2 === 0 ? '<b>' + (i / 2 + 1) + '.</b> ' : '') + esc(m)).join(' ')
            : room.moves.map(esc).join(' · ')) + '</p></div>' : '') +
      '<div id="gameRoomErr"></div></div>' + exactDock('quiz');
    wire();
  }
  const err = (e) => { const el = $('#gameRoomErr'); if (el) el.innerHTML = errBox(e); };
  async function act(path, body) {
    if (busy) return; busy = true;
    try { const d = await post(path, body || {}); room = d.room; roomAt = Date.now(); selected = null; promoPending = null; draw(); }
    catch (e) { err(e); }
    busy = false;
  }
  function wire() {
    const zi = $('#chessZoomIn'), zo = $('#chessZoomOut'), fl = $('#chessFlip'), fu = $('#chessFull');
    if (zi) zi.onclick = () => { zoom = Math.min(1.6, +(zoom + 0.15).toFixed(2)); draw(); };
    if (zo) zo.onclick = () => { zoom = Math.max(0.75, +(zoom - 0.15).toFixed(2)); draw(); };
    if (fl) fl.onclick = () => { flipped = !flipped; draw(); };
    if (fu) fu.onclick = async () => { immersive = !immersive; await toggleChessFullscreen(immersive); draw(); };
    main.querySelectorAll('[data-cell]').forEach(b => b.onclick = () =>
      act('/api/games/' + code + '/move', { cell: +b.dataset.cell }));
    main.querySelectorAll('[data-sq]').forEach(b => b.onclick = () => {
      const sq = +b.dataset.sq;
      const meP = room.players.find(p => p.isMe);
      if (!meP || room.status !== 'playing' || room.turn !== meP.side) return;
      const piece = room.state.board[sq];
      if (selected !== null && window.QBankGames) {
        const moves = window.QBankGames.legalMoves(room.state, selected)
          .filter(m => m.to === sq);
        if (moves.length) {
          if (moves[0].promo) { promoPending = { from: selected, to: sq }; draw(); return; }
          act('/api/games/' + code + '/move', { from: selected, to: sq });
          return;
        }
      }
      selected = (piece && window.QBankGames &&
        window.QBankGames.colorOf(piece) === meP.side) ? sq : null;
      draw();
    });
    main.querySelectorAll('[data-promo]').forEach(b => b.onclick = () =>
      act('/api/games/' + code + '/move',
        { from: promoPending.from, to: promoPending.to, promo: b.dataset.promo }));
    const share = $('#gameShare');
    if (share) share.onclick = async () => {
      const text = 'تعالى العب معايا ' + GAME_LABEL[room.game] + ' في QuizGiant — كود المباراة ' + room.code;
      try {
        if (navigator.share) await navigator.share({ title: 'QuizGiant', text, url: room.inviteLink });
        else if (navigator.clipboard) { await navigator.clipboard.writeText(room.inviteLink);
          share.textContent = 'اتنسخ رابط الدعوة'; }
      } catch {}
    };
    const resign = $('#gameResign');
    if (resign) resign.onclick = () => {
      if (room.status === 'playing' && !confirm('متأكد إنك عايز تنسحب؟ هتتحسب خسارة.')) return;
      act('/api/games/' + code + '/resign', {});
    };
    const drawBtn = $('#gameDraw');
    if (drawBtn) drawBtn.onclick = () => act('/api/games/' + code + '/draw', {});
    const da = $('#drawAccept'), dd = $('#drawDecline');
    if (da) da.onclick = () => act('/api/games/' + code + '/draw', { accept: true });
    if (dd) dd.onclick = () => act('/api/games/' + code + '/draw', { decline: true });
    const rematch = $('#gameRematch');
    if (rematch) rematch.onclick = async () => {
      try { const d = await post('/api/games/rematch', { code }); gameRoom(d.code, d.room); }
      catch (e) { err(e); }
    };
  }
  draw();
  const clockTimer = setInterval(() => {
    if (seq !== gamesSeq || current !== 'games') { clearInterval(clockTimer); return; }
    if (!room.clocks || room.status !== 'playing') return;
    main.querySelectorAll('[data-clock-side]').forEach(el => {
      const side = el.dataset.clockSide;
      let ms = room.clocks[side];
      if (room.turn === side) ms -= (Date.now() - roomAt);
      el.textContent = fmtChessClock(ms);
      el.classList.toggle('low', ms < 30000);
    });
  }, 200);
  gamesPoll = setInterval(async () => {
    if (seq !== gamesSeq || current !== 'games') { stopGamesPoll(); return; }
    if (busy || promoPending) return;
    try {
      const d = await api('/api/games/' + code + '/state');
      if (JSON.stringify(d.room) !== JSON.stringify(room)) { room = d.room; roomAt = Date.now(); draw(); }
    } catch {}
  }, 1500);
}
function gameVsComputer(game, tcKey) {
  stopGamesPoll();
  document.body.classList.add('exact45');
  const seq = ++gamesSeq;
  const G = window.QBankGames;
  let board = game === 'xo' ? Array(9).fill('') : G.chessInit();
  let selected = null, promoPending = null, over = null, lastMove = null, thinking = false;
  let immersive = document.body.classList.contains('chess-immersive');
  let zoom = 1, flipped = false;
  const tcMap = { unlimited:[0,0], '60+0':[60,0], '180+2':[180,2], '300+3':[300,3],
    '600+5':[600,5], '900+10':[900,10], '1800+20':[1800,20] };
  const tc = tcMap[tcKey] || [0,0];
  const clocks = tc[0] ? { w: tc[0] * 1000, b: tc[0] * 1000 } : null;
  let turnAt = Date.now();
  const moves = [];
  function statusText() {
    if (over) return over;
    return thinking ? 'عبقرينو بيفكر…' : 'دورك دلوقتي';
  }
  function draw() {
    if (seq !== gamesSeq || current !== 'games') return;
    let boardHTML;
    if (game === 'xo') {
      const w = G.xoWinner(board);
      boardHTML = xoBoardHTML(board, w && w.line, !over && !thinking);
    } else {
      const targets = selected !== null
        ? [...new Set(G.legalMoves(board, selected).map(m => m.to))] : [];
      boardHTML = '<div class="chess-board-wrap" style="--board-zoom:' + zoom + '">' +
        chessBoardHTML(board, flipped ? 'b' : 'w', selected, targets, lastMove, !over) + '</div>';
    }
    main.innerHTML = '<div class="exact-screen games-screen">' +
      exactTop(GAME_LABEL[game], 'ضد عبقرينو — أنت الأبيض' + (game === 'xo' ? ' (X)' :
        ' · ' + (tc[0] ? (tc[0] / 60) + ' دقيقة' + (tc[1] ? ' +' + tc[1] : '') : 'من غير وقت'))) +
      (game === 'chess'
        ? '<div class="chess-cpu-clocks"><span>عبقرينو ' + capturedHTML(board, 'b') +
          '<b class="chess-clock" data-cpu-clock="b">' + fmtChessClock(clocks ? clocks.b : null) + '</b></span>' +
          '<span>أنت ' + capturedHTML(board, 'w') +
          '<b class="chess-clock" data-cpu-clock="w">' + fmtChessClock(clocks ? clocks.w : null) + '</b></span></div>' +
          chessControlsHTML(immersive, zoom) : '') +
      '<p class="game-status">' + esc(statusText()) + '</p>' + boardHTML +
      (promoPending ? '<div class="exact-glass game-promo"><b>ترقّي البيدق لإيه؟</b><div class="row">' +
        [['Q','وزير'],['R','رخ'],['B','فيل'],['N','حصان']].map(([k, n]) =>
          '<button type="button" class="exact-btn glass" data-promo="' + k + '">' +
          '<img class="chess-promo-img" alt="" src="/icons3d/chess-w' + k.toLowerCase() +
          '.webp?v=' + ASSET_V + '"> ' + n + '</button>').join('') +
        '</div></div>' : '') +
      '<div class="game-actions">' +
        '<button type="button" class="exact-btn grad" id="cpuAgain">لعبة جديدة</button>' +
        '<button type="button" class="exact-btn glass" data-go="games">كل الألعاب</button></div>' +
      (moves.length ? '<div class="exact-glass game-moves"><b>النقلات</b><p>' +
        moves.map(esc).join(' · ') + '</p></div>' : '') +
      '</div>' + exactDock('quiz');
    main.querySelectorAll('[data-cell]').forEach(b => b.onclick = () => {
      const cell = +b.dataset.cell;
      if (over || thinking || board[cell]) return;
      board[cell] = 'X'; moves.push('X:' + (cell + 1));
      let w = G.xoWinner(board);
      if (w) { over = w.winner === 'draw' ? 'تعادل!' : 'كسبت يا بطل!'; draw(); return; }
      thinking = true; draw();
      setTimeout(() => {
        const i = G.xoBest(board.slice(), 'O');
        if (i >= 0) { board[i] = 'O'; moves.push('O:' + (i + 1)); }
        w = G.xoWinner(board);
        if (w) over = w.winner === 'draw' ? 'تعادل!' : 'عبقرينو كسب — جرب تاني';
        thinking = false; draw();
      }, 350);
    });
    main.querySelectorAll('[data-sq]').forEach(b => b.onclick = () => {
      if (over || thinking || board.turn !== 'w') return;
      const sq = +b.dataset.sq;
      if (selected !== null) {
        const cand = G.legalMoves(board, selected).filter(m => m.to === sq);
        if (cand.length) {
          if (cand[0].promo) { promoPending = { from: selected, to: sq }; draw(); return; }
          return cpuChessMove(cand[0]);
        }
      }
      const piece = board.board[sq];
      selected = (piece && G.colorOf(piece) === 'w') ? sq : null;
      draw();
    });
    main.querySelectorAll('[data-promo]').forEach(b => b.onclick = () => {
      const m = G.findMove(board, promoPending.from, promoPending.to, b.dataset.promo);
      promoPending = null;
      if (m) cpuChessMove(m);
    });
    const again = $('#cpuAgain');
    if (again) again.onclick = () => beginTrackedGame(game, () => gameVsComputer(game, tcKey));
    const zi = $('#chessZoomIn'), zo = $('#chessZoomOut'), fl = $('#chessFlip'), fu = $('#chessFull');
    if (zi) zi.onclick = () => { zoom = Math.min(1.6, +(zoom + 0.15).toFixed(2)); draw(); };
    if (zo) zo.onclick = () => { zoom = Math.max(0.75, +(zoom - 0.15).toFixed(2)); draw(); };
    if (fl) fl.onclick = () => { flipped = !flipped; draw(); };
    if (fu) fu.onclick = async () => { immersive = !immersive; await toggleChessFullscreen(immersive); draw(); };
  }
  function cpuChessMove(m) {
    if (clocks) { clocks.w = Math.max(0, clocks.w - (Date.now() - turnAt));
      if (!clocks.w) { over = 'انتهى وقتك — عبقرينو كسب'; draw(); return; }
      clocks.w += tc[1] * 1000; }
    moves.push(G.moveLabel(board, m));
    board = G.applyMove(board, m);
    lastMove = { from: m.from, to: m.to };
    selected = null;
    let st = G.chessStatus(board);
    if (st.over) {
      over = st.winner === 'draw' ? 'تعادل!' :
        st.winner === 'w' ? 'كش مات — كسبت يا بطل!' : 'عبقرينو كسب';
      draw(); return;
    }
    thinking = true; turnAt = Date.now(); draw();
    setTimeout(() => {
      if (clocks) { clocks.b = Math.max(0, clocks.b - (Date.now() - turnAt));
        if (!clocks.b) { over = 'انتهى وقت عبقرينو — كسبت يا بطل!'; thinking = false; draw(); return; }
        clocks.b += tc[1] * 1000; }
      const bm = G.chessBest(board, 2);
      if (bm) {
        moves.push(G.moveLabel(board, bm));
        board = G.applyMove(board, bm);
        lastMove = { from: bm.from, to: bm.to };
      }
      st = G.chessStatus(board);
      if (st.over) over = st.winner === 'draw' ? 'تعادل!' :
        st.winner === 'w' ? 'كش مات — كسبت يا بطل!' : 'كش مات — عبقرينو كسب، جرب تاني';
      else if (G.inCheck(board, 'w')) over = null;
      thinking = false; turnAt = Date.now(); draw();
    }, 60);
  }
  if (game === 'chess' && clocks) {
    const t = setInterval(() => {
      if (seq !== gamesSeq || current !== 'games' || over) { clearInterval(t); return; }
      main.querySelectorAll('[data-cpu-clock]').forEach(el => {
        const side = el.dataset.cpuClock;
        let ms = clocks[side];
        if (board.turn === side) ms -= (Date.now() - turnAt);
        el.textContent = fmtChessClock(ms);
        el.classList.toggle('low', ms < 30000);
        if (ms <= 0) { over = side === 'w' ? 'انتهى وقتك — عبقرينو كسب'
          : 'انتهى وقت عبقرينو — كسبت يا بطل!'; clearInterval(t); draw(); }
      });
    }, 200);
  }
  draw();
}

/* ---- light quiz games: general / religion / flags (no points, no betting) ---- */
const TRIVIA = {
general: [
 ['ما أكبر كوكب في المجموعة الشمسية؟',['الأرض','المشتري','زحل','نبتون'],1,'المشتري أكبر كواكب المجموعة الشمسية.'],
 ['ما عاصمة اليابان؟',['سيول','بكين','طوكيو','بانكوك'],2,'طوكيو عاصمة اليابان.'],
 ['كم عدد قارات العالم؟',['5','6','7','8'],2,'القارات سبع.'],
 ['ما أطول نهر في العالم؟',['الأمازون','النيل','الدانوب','المسيسيبي'],1,'النيل أطول أنهار العالم.'],
 ['من رسم لوحة الموناليزا؟',['فان جوخ','بيكاسو','دافنشي','رامبرانت'],2,'رسمها ليوناردو دافنشي.'],
 ['ما العملة الرسمية في بريطانيا؟',['اليورو','الدولار','الجنيه الإسترليني','الفرنك'],2,'عملة بريطانيا الجنيه الإسترليني.'],
 ['كم ضلعًا للمثمن؟',['6','7','8','9'],2,'المثمن له 8 أضلاع.'],
 ['ما أسرع حيوان بري؟',['الأسد','الفهد الصياد','الحصان','الغزال'],1,'الفهد الصياد أسرع حيوان بري.'],
 ['في أي قارة تقع مصر؟',['آسيا','أفريقيا','أوروبا','أمريكا الجنوبية'],1,'مصر في أفريقيا وجزء منها في آسيا.'],
 ['ما الغاز الذي نتنفسه للبقاء؟',['النيتروجين','الأكسجين','الهيدروجين','الهيليوم'],1,'نحتاج الأكسجين للتنفس.'],
 ['كم دقيقة في اليوم الكامل؟',['720','1080','1440','1600'],2,'24 × 60 = 1440 دقيقة.'],
 ['ما أكبر محيطات العالم؟',['الأطلسي','الهندي','الهادئ','المتجمد الشمالي'],2,'المحيط الهادئ هو الأكبر.'],
 ['من أول من صعد إلى الفضاء؟',['نيل أرمسترونج','يوري جاجارين','باز ألدرين','جون جلين'],1,'يوري جاجارين سنة 1961.'],
 ['ما عاصمة أستراليا؟',['سيدني','ملبورن','كانبرا','بيرث'],2,'كانبرا هي العاصمة.'],
 ['كم لاعبًا في فريق كرة القدم داخل الملعب؟',['9','10','11','12'],2,'كل فريق 11 لاعبًا.'],
 ['ما المعدن السائل في درجة حرارة الغرفة؟',['الحديد','الزئبق','النحاس','الألومنيوم'],1,'الزئبق معدن سائل.'],
],
religion: [
 ['كم عدد سور القرآن الكريم؟',['110','114','120','99'],1,'عدد سور القرآن 114 سورة.'],
 ['ما أول سورة نزلت؟',['الفاتحة','العلق','المدثر','يس'],1,'أول ما نزل من سورة العلق.'],
 ['في أي شهر يصوم المسلمون؟',['شعبان','رمضان','محرم','رجب'],1,'الصيام في شهر رمضان.'],
 ['كم عدد أركان الإسلام؟',['4','5','6','7'],1,'أركان الإسلام خمسة.'],
 ['من أول الخلفاء الراشدين؟',['عمر بن الخطاب','أبو بكر الصديق','عثمان بن عفان','علي بن أبي طالب'],1,'أبو بكر الصديق رضي الله عنه.'],
 ['ما أطول سورة في القرآن؟',['آل عمران','النساء','البقرة','المائدة'],2,'سورة البقرة هي الأطول.'],
 ['كم عدد أجزاء القرآن؟',['20','25','30','40'],2,'القرآن 30 جزءًا.'],
 ['أين ولد النبي محمد ﷺ؟',['المدينة','مكة','الطائف','تبوك'],1,'ولد ﷺ في مكة المكرمة.'],
 ['ما السورة التي تسمى قلب القرآن؟',['الكهف','يس','الملك','الرحمن'],1,'سورة يس قلب القرآن.'],
 ['كم صلاة مفروضة في اليوم؟',['3','4','5','6'],2,'الصلوات المفروضة خمس.'],
 ['من النبي الملقب بكليم الله؟',['إبراهيم','موسى','عيسى','نوح'],1,'موسى عليه السلام كليم الله.'],
 ['ما أول مسجد أسس على التقوى؟',['المسجد النبوي','مسجد قباء','المسجد الأقصى','مسجد الحرام'],1,'مسجد قباء.'],
 ['كم عدد أسماء الله الحسنى؟',['90','99','100','114'],1,'لله 99 اسمًا.'],
 ['من أم النبي إسماعيل عليه السلام؟',['سارة','هاجر','آسية','مريم'],1,'هاجر عليها السلام.'],
 ['ما أقصر سورة في القرآن؟',['الإخلاص','الكوثر','العصر','النصر'],1,'سورة الكوثر أقصر سورة.'],
 ['في أي ليلة نزل القرآن؟',['ليلة النصف من شعبان','ليلة القدر','ليلة الإسراء','ليلة عرفة'],1,'نزل في ليلة القدر.'],
],
flags: [
 ['مصر','eg',['مصر','العراق','السودان','اليمن']],
 ['اليابان','jp',['الصين','اليابان','كوريا الجنوبية','تايلاند']],
 ['فرنسا','fr',['إيطاليا','فرنسا','بلجيكا','هولندا']],
 ['ألمانيا','de',['النمسا','ألمانيا','بلجيكا','بولندا']],
 ['إيطاليا','it',['المكسيك','إيطاليا','أيرلندا','المجر']],
 ['السعودية','sa',['قطر','السعودية','الكويت','عُمان']],
 ['الإمارات','ae',['الكويت','الأردن','الإمارات','فلسطين']],
 ['فلسطين','ps',['الأردن','فلسطين','السودان','الكويت']],
 ['تركيا','tr',['تونس','تركيا','الجزائر','المغرب']],
 ['السويد','se',['النرويج','السويد','فنلندا','الدنمارك']],
 ['النرويج','no',['آيسلندا','النرويج','السويد','فنلندا']],
 ['اليونان','gr',['الأرجنتين','اليونان','أوروغواي','فنلندا']],
 ['كندا','ca',['أمريكا','كندا','المكسيك','أستراليا']],
 ['البرازيل','br',['الأرجنتين','البرازيل','البرتغال','إسبانيا']],
 ['الهند','in',['باكستان','الهند','بنغلاديش','سريلانكا']],
 ['المغرب','ma',['الجزائر','المغرب','تونس','ليبيا']],
]};
function flagSVG(code) {
  const F = {
    eg:'<rect width="300" height="66" fill="#CE1126"/><rect y="66" width="300" height="68" fill="#fff"/><rect y="134" width="300" height="66" fill="#000"/><circle cx="150" cy="100" r="17" fill="#C09300"/>',
    jp:'<rect width="300" height="200" fill="#fff"/><circle cx="150" cy="100" r="42" fill="#BC002D"/>',
    fr:'<rect width="100" height="200" fill="#0055A4"/><rect x="100" width="100" height="200" fill="#fff"/><rect x="200" width="100" height="200" fill="#EF4135"/>',
    de:'<rect width="300" height="66" fill="#000"/><rect y="66" width="300" height="68" fill="#DD0000"/><rect y="134" width="300" height="66" fill="#FFCC00"/>',
    it:'<rect width="100" height="200" fill="#009246"/><rect x="100" width="100" height="200" fill="#fff"/><rect x="200" width="100" height="200" fill="#CE2B37"/>',
    sa:'<rect width="300" height="200" fill="#006C35"/><rect x="55" y="72" width="190" height="16" rx="8" fill="#fff"/><rect x="70" y="122" width="160" height="9" rx="4" fill="#fff"/>',
    ae:'<rect width="300" height="66" fill="#00732F"/><rect y="66" width="300" height="68" fill="#fff"/><rect y="134" width="300" height="66" fill="#000"/><polygon points="0,0 92,0 92,200 0,200" fill="#FF0000"/>',
    ps:'<rect width="300" height="66" fill="#000"/><rect y="66" width="300" height="68" fill="#fff"/><rect y="134" width="300" height="66" fill="#009736"/><polygon points="0,0 105,100 0,200" fill="#EE1C25"/>',
    tr:'<rect width="300" height="200" fill="#E30A17"/><circle cx="128" cy="100" r="52" fill="#fff"/><circle cx="142" cy="100" r="42" fill="#E30A17"/><polygon points="198,78 206,94 223,94 210,105 215,121 198,110 182,121 187,105 174,94 191,94" fill="#fff"/>',
    se:'<rect width="300" height="200" fill="#006AA7"/><rect x="82" width="42" height="200" fill="#FECC02"/><rect y="79" width="300" height="42" fill="#FECC02"/>',
    no:'<rect width="300" height="200" fill="#BA0C2F"/><rect x="72" width="62" height="200" fill="#fff"/><rect y="69" width="300" height="62" fill="#fff"/><rect x="86" width="34" height="200" fill="#00205B"/><rect y="83" width="300" height="34" fill="#00205B"/>',
    gr:'<rect width="300" height="200" fill="#0D5EAF"/>' + [1,3,5,7].map(i => '<rect y="' + (i * 22.2) + '" width="300" height="22.2" fill="#fff"/>').join('') + '<rect width="111" height="111" fill="#0D5EAF"/><rect x="44" width="23" height="111" fill="#fff"/><rect y="44" width="111" height="23" fill="#fff"/>',
    ca:'<rect width="75" height="200" fill="#D80621"/><rect x="75" width="150" height="200" fill="#fff"/><rect x="225" width="75" height="200" fill="#D80621"/><polygon points="150,42 162,76 190,62 178,94 206,98 182,120 196,148 162,134 156,164 144,164 138,134 104,148 118,120 94,98 122,94 110,62 138,76" fill="#D80621"/>',
    br:'<rect width="300" height="200" fill="#009739"/><polygon points="150,22 278,100 150,178 22,100" fill="#FEDD00"/><circle cx="150" cy="100" r="42" fill="#012169"/><path d="M112 82 Q160 118 192 92" stroke="#fff" stroke-width="9" fill="none"/>',
    in:'<rect width="300" height="66" fill="#FF9933"/><rect y="66" width="300" height="68" fill="#fff"/><rect y="134" width="300" height="66" fill="#138808"/><circle cx="150" cy="100" r="24" fill="none" stroke="#000080" stroke-width="6"/>',
    ma:'<rect width="300" height="200" fill="#C1272D"/><polygon points="150,58 164,94 202,94 172,116 183,152 150,130 117,152 128,116 98,94 136,94" fill="none" stroke="#006233" stroke-width="7"/>',
  };
  return '<svg class="flag-svg" viewBox="0 0 300 200" role="img" aria-label="علم">' + (F[code] || '') + '</svg>';
}
function shuffleArr(a) { const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x; }
function gameTrivia(kind) {
  stopGamesPoll(); document.body.classList.add('exact45');
  const seq = ++gamesSeq;
  const titles = { general: 'معلومات عامة', religion: 'أسئلة دينية', flags: 'خمّن العلم' };
  const icons = { general: 'globe', religion: 'religion', flags: 'flags' };
  let qs;
  if (kind === 'flags') qs = shuffleArr(TRIVIA.flags).slice(0, 10).map(([name, code, opts]) => {
    const o = shuffleArr(opts); return { q: 'علم أي دولة ده؟', flag: code, o, c: o.indexOf(name),
      e: 'ده علم ' + name + '.' }; });
  else qs = shuffleArr(TRIVIA[kind]).slice(0, 10).map(([q, opts, c, e]) => {
    const pairs = shuffleArr(opts.map((o, i) => [o, i === c]));
    return { q, o: pairs.map(x => x[0]), c: pairs.findIndex(x => x[1]), e }; });
  let i = 0, score = 0, picked = null, left = 20, timer = null;
  function draw() {
    if (seq !== gamesSeq || current !== 'games') { clearInterval(timer); return; }
    if (i >= qs.length) {
      clearInterval(timer);
      main.innerHTML = '<div class="exact-screen games-screen">' +
        exactTop(titles[kind], 'خلصت اللعبة') +
        '<div class="exact-glass trivia-result"><img alt="" src="/icons3d/' + icons[kind] + '.webp?v=' + ASSET_V + '">' +
        '<b>' + numW(score) + ' من ' + numW(qs.length) + '</b><small>' +
        (score >= 8 ? 'مستوى بطل! معلوماتك قوية.' : score >= 5 ? 'كويس جدًا، كمّل وهتبقى أقوى.' : 'بداية حلوة، العب تاني وهتتحسن.') +
        '</small><button type="button" class="exact-btn grad" id="triviaAgain">العب تاني</button>' +
        '<button type="button" class="exact-btn glass" data-go="games">كل الألعاب</button></div></div>' + exactDock('quiz');
      $('#triviaAgain').onclick = () => beginTrackedGame(kind, () => gameTrivia(kind)); return;
    }
    const q = qs[i];
    main.innerHTML = '<div class="exact-screen games-screen">' +
      exactTop(titles[kind], 'السؤال ' + numW(i + 1) + ' من ' + numW(qs.length)) +
      '<div class="trivia-head"><span>نتيجتك: ' + numW(score) + '</span>' +
      '<b class="chess-clock' + (left <= 5 ? ' low' : '') + '" id="triviaClock">' + numW(left) + '</b></div>' +
      '<div class="exact-glass trivia-q">' + (q.flag ? flagSVG(q.flag) : '') +
      '<b>' + esc(q.q) + '</b></div>' +
      '<div class="trivia-opts">' + q.o.map((o, oi) =>
        '<button type="button" class="trivia-opt' +
        (picked !== null && oi === q.c ? ' right' : picked === oi ? ' wrong' : '') +
        '" data-trivia-opt="' + oi + '"' + (picked !== null ? ' disabled' : '') + '>' +
        esc(o) + (picked !== null && oi === q.c ? ' — صح' : picked === oi ? ' — غلط' : '') +
        '</button>').join('') + '</div>' +
      (picked !== null
        ? '<div class="exact-glass trivia-explain">' + esc(q.e) + '</div>' +
          '<button type="button" class="exact-btn grad trivia-next" id="triviaNext">' +
          (i + 1 >= qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</button>' : '') +
      '</div>' + exactDock('quiz');
    main.querySelectorAll('[data-trivia-opt]').forEach(b => b.onclick = () => answer(+b.dataset.triviaOpt));
    const nx = $('#triviaNext'); if (nx) nx.onclick = () => { i++; picked = null; left = 20; draw(); arm(); };
  }
  function answer(v) {
    if (picked !== null) return;
    picked = v; clearInterval(timer);
    if (v === qs[i].c) score++;
    draw();
  }
  function arm() {
    clearInterval(timer);
    timer = setInterval(() => {
      if (seq !== gamesSeq || current !== 'games') { clearInterval(timer); return; }
      left--;
      const el = $('#triviaClock');
      if (el) { el.textContent = numW(Math.max(0, left)); el.classList.toggle('low', left <= 5); }
      if (left <= 0) answer(-1);
    }, 1000);
  }
  draw(); arm();
}


/* ===== standalone online section + extra mini games (missions-gated) ===== */
let onlineSeq = 0, onlinePoll = null;
async function viewOnline() {
  document.body.classList.add('exact45');
  const seq = ++onlineSeq;
  if (onlinePoll) clearInterval(onlinePoll);
  loading('بنجهّز المتصلين…');
  const draw = async () => {
    let d, access = null;
    try { await ensureChallengeSession(); d = await api('/api/challenge/online'); }
    catch (e) { if (seq === onlineSeq && current === 'online')
      main.innerHTML = '<div class="exact-screen">' + exactTop('المتصلون الآن','اتحدى أي طالب موجود') + errBox(e) + '</div>' + exactDock('quiz'); return; }
    try { access = (await api('/api/games/lobby')).access; } catch {}
    if (seq !== onlineSeq || current !== 'online') return;
    const row = (p, isMe) => '<div class="exact-glass online-card">' +
      pubWrap(p.pubId, avatarHTML(p.photo, p.name, 'avatar-md') +
        '<span class="player-info"><b>' + nameWithBadge(p, isMe ? ' (أنت)' : '') + '</b>' +
        '<span class="online-line"><i class="online-dot"></i>' + chStatusText(p.status) + '</span></span>', 'pub-row') +
      (isMe ? '<span class="chip on">أنت</span>' :
        '<span class="online-actions">' +
        '<button type="button" class="chip grad-chip" data-online-bank="' + esc(p.pubId) + '" data-name="' + esc(p.name) + '"' + (p.status==='playing'?' disabled':'') + '>تحدي بنك</button>' +
        '<button type="button" class="chip" data-online-game="xo" data-pub="' + esc(p.pubId) + '">إكس أوه</button>' +
        '<button type="button" class="chip" data-online-game="chess" data-pub="' + esc(p.pubId) + '">شطرنج</button></span>') +
      '</div>';
    main.innerHTML = '<div class="exact-screen online-screen">' +
      exactTop('المتصلون الآن', 'اتحدى في البنك أو العب — الاسم والصورة بس') +
      '<section class="promo-live"><div class="promo-live-head"><span class="live-dot"></span><b>' +
      fmt(d.count) + ' متصل دلوقتي</b><small>' +
      (access && !access.unlocked ? 'تحدي البنك مفتوح للكل — ألعاب إكس أوه والشطرنج بتفتح بعد مهام النهارده 30 دقيقة.'
        : 'الألعاب مفتوحة ليك دلوقتي — اختار أي طالب واتحداه.') + '</small></div>' +
      '<div class="promo-live-actions"><button type="button" class="exact-btn grad" data-go="duel">مباريات مباشرة</button>' +
      '<button type="button" class="exact-btn glass" data-go="games">كل الألعاب</button>' +
      '<button type="button" class="exact-btn glass" data-join-channel="https://t.me/Vs_Ta1">قناة التحديات</button></div></section>' +
      (d.me ? row(d.me, true) : '') +
      (d.online.length ? d.online.map(p => row(p, false)).join('')
        : '<div class="exact-glass center" style="padding:26px"><b>لسه مفيش حد غيرك متصل</b><p class="exact-muted">اعمل تحدي مفتوح وهيتنشر في قناة التحديات، أو اتفرج على المباريات المباشرة.</p><button type="button" class="exact-btn grad" data-go="duel">روح للتحديات</button></div>') +
      channelJoinHTML('https://t.me/Vs_Ta1') + '<div id="onlineErr"></div></div>' + exactDock('quiz');
    main.querySelectorAll('[data-online-bank]').forEach(b => b.onclick = () => {
      window.__pendingChallengeTarget = { pubId: b.dataset.onlineBank, name: b.dataset.name };
      go('duel');
    });
    main.querySelectorAll('[data-online-game]').forEach(b => b.onclick = async () => {
      b.disabled = true;
      try {
        const r = await post('/api/games/create', { game: b.dataset.onlineGame,
          targetPubId: b.dataset.pub, timeControl: b.dataset.onlineGame === 'chess' ? chessTC() : undefined });
        go('games', 'g_' + r.code);
      } catch (e) {
        b.disabled = false;
        if (e.status === 403) { alert('الألعاب مقفولة — خلّص مهام النهارده الأول وافتحها 30 دقيقة.'); go('games'); }
        else { const el = $('#onlineErr'); if (el) el.innerHTML = errBox(e); }
      }
    });
  };
  await draw();
  onlinePoll = setInterval(() => { if (current !== 'online' || seq !== onlineSeq) { clearInterval(onlinePoll); onlinePoll = null; return; } draw().catch(()=>{}); }, 5000);
}
VIEWS.online = viewOnline;

const MINI_GAMES = [
  ['memory','dna','لعبة الذاكرة','طابق البطاقات في أقل محاولات'],
  ['connect4','geometry','4 في صف','ضد عبقرينو — وصّل أربعة قبل ما يوصّل'],
  ['math','atom','سباق الحساب','10 عمليات سريعة ضد الوقت'],
  ['words','quill','رتّب الكلمة','حروف متلخبطة وانت ترتبها'],
  ['guess','target','خمّن الرقم','رقم من 1 لـ100 في 7 محاولات'],
  ['rps','bolt','حجر ورقة مقص','الأفضل من 5 جولات ضد عبقرينو'],
  ['reaction','trivia','سرعة رد الفعل','دوس أول ما اللون يبقى أخضر'],
  ['sequence','tubes','كمّل النمط','اكتشف الرقم اللي جاي في التسلسل'],
  ['mines','shield','حقل الألغام','افتح الخانات الآمنة ومتدوسش على لغم'],
  ['game2048','calculator','2048','ادمج الأرقام ووصل لأعلى رقم'],
  ['snake','steps','الثعبان','كل واكبر من غير ما تخبط'],
  ['simon','speech','سايمون','احفظ تسلسل الألوان وكرره'],
  ['hangman','summaries','خمّن الكلمة','اختار الحروف قبل ما تخلص المحاولات'],
  ['stroop','mistakes','لون ولا كلمة','اختار لون الحبر مش الكلمة'],
  ['typing','phone','سباق الكتابة','اكتب الجملة صح وبسرعة'],
  ['whack','swords','صيد الهدف','دوس على الهدف قبل ما يتحرك'],
  ['dice','invite','نرد الحظ','ارمي النرد واكسب عبقرينو'],
  ['higherlower','friends','أعلى ولا أقل','خمّن الرقم الجاي أعلى ولا أقل'],
  ['sliding','schedule','البازل المنزلق','رتّب الأرقام من 1 لـ8'],
  ['numbermemory','beads','ذاكرة الأرقام','احفظ الرقم واكتبه من ذاكرتك'],
  ['truefalse','addbot','صح ولا غلط','10 معلومات سريعة ضد الوقت'],
];
function miniShell(title, sub, body) {
  main.innerHTML = '<div class="exact-screen games-screen">' + exactTop(title, sub) + body +
    '<button type="button" class="exact-btn glass" data-go="games">كل الألعاب</button></div>' + exactDock('quiz');
}
function gameMini(kind) {
  stopGamesPoll(); document.body.classList.add('exact45'); ++gamesSeq;
  if (kind === 'memory') {
    const syms = shuffleArr(['أ','ب','ج','د','هـ','و','ز','ح'].flatMap(x=>[x,x]));
    let open=[], done=new Set(), tries=0, lock=false;
    const draw=()=>{ miniShell('لعبة الذاكرة','محاولات: '+numW(tries),
      '<div class="mini-grid memory-grid">'+syms.map((s,i)=>'<button type="button" class="mini-card'+(done.has(i)?' done':open.includes(i)?' open':'')+'" data-mem="'+i+'">'+(done.has(i)||open.includes(i)?esc(s):'؟')+'</button>').join('')+'</div>'+
      (done.size===16?'<div class="exact-glass trivia-result"><b>كسبت في '+numW(tries)+' محاولة</b><button type="button" class="exact-btn grad" id="miniAgain">العب تاني</button></div>':''));
      main.querySelectorAll('[data-mem]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mem;if(lock||done.has(i)||open.includes(i))return;open.push(i);if(open.length===2){tries++;if(syms[open[0]]===syms[open[1]]){done.add(open[0]);done.add(open[1]);open=[];}else{lock=true;setTimeout(()=>{open=[];lock=false;draw();},650);}}draw();});
      const ag=$('#miniAgain'); if(ag)ag.onclick=()=>beginTrackedGame('memory',()=>gameMini('memory')); };
    return draw();
  }
  if (kind === 'connect4') {
    let board=Array(42).fill(''), over='';
    const win=(bd,s)=>{for(let r=0;r<6;r++)for(let c=0;c<7;c++){if(bd[r*7+c]!==s)continue;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let ok=true;for(let k=1;k<4;k++){const rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>5||cc<0||cc>6||bd[rr*7+cc]!==s)ok=false;}if(ok)return true;}}return false;};
    const drop=(bd,c,s)=>{for(let r=5;r>=0;r--)if(!bd[r*7+c]){bd[r*7+c]=s;return true;}return false;};
    const cpu=()=>{for(const s of['O','X'])for(let c=0;c<7;c++){const cp=board.slice();if(drop(cp,c,s)&&win(cp,s)){board=cp;return;}}
      const cols=shuffleArr([3,2,4,1,5,0,6]);for(const c of cols)if(drop(board,c,'O'))return;};
    const draw=()=>{miniShell('4 في صف',over||'دوس على عمود عشان تنزّل قطعتك',
      '<div class="c4-board">'+board.map((v,i)=>'<button type="button" class="c4-cell '+v.toLowerCase()+'" data-c4="'+(i%7)+'" aria-label="عمود '+(i%7+1)+'"></button>').join('')+'</div>'+
      (over?'<button type="button" class="exact-btn grad" id="miniAgain">العب تاني</button>':''));
      main.querySelectorAll('[data-c4]').forEach(b=>b.onclick=()=>{if(over)return;if(!drop(board,+b.dataset.c4,'X'))return;
        if(win(board,'X'))over='كسبت يا بطل!';else if(board.every(Boolean))over='تعادل!';else{cpu();if(win(board,'O'))over='عبقرينو كسب — الجاية بتاعتك';else if(board.every(Boolean))over='تعادل!';}draw();});
      const ag=$('#miniAgain');if(ag)ag.onclick=()=>beginTrackedGame('connect4',()=>gameMini('connect4'));};
    return draw();
  }
  if (kind === 'math' || kind === 'sequence' || kind === 'words') {
    let i=0,score=0,picked=null,left=15,timer=null,qs=[];
    if(kind==='math')for(let n=0;n<10;n++){const a=3+Math.floor(Math.random()*40),b=2+Math.floor(Math.random()*30),op=['+','−','×'][n%3];
      const ans=op==='+'?a+b:op==='−'?a-b:a*b;const opts=shuffleArr([ans,ans+2,ans-3,ans+10]);qs.push({q:a+' '+op+' '+b+' = ؟',o:opts.map(String),c:opts.indexOf(ans)});}
    if(kind==='sequence'){const seqs=[[2,4,8,16,32],[3,6,11,18,27],[5,10,20,35,55],[1,4,9,16,25],[100,90,81,73,66],[7,14,21,28,35],[2,3,5,8,13],[4,9,19,39,79],[1,2,6,24,120],[9,18,27,36,45]];
      qs=shuffleArr(seqs).map(s=>{const ans=s[4],opts=shuffleArr([ans,ans+2,ans-2,ans+5]);return{q:s.slice(0,4).join(' ، ')+' ، ؟',o:opts.map(String),c:opts.indexOf(ans)};});}
    if(kind==='words'){const words=['مدرسة','فيزياء','كيمياء','هندسة','تاريخ','جغرافيا','أحياء','رياضيات','قرآن','نجاح'];
      qs=shuffleArr(words).map(w=>{let sh=shuffleArr(w.split('')).join('');if(sh===w)sh=w.split('').reverse().join('');
        const opts=shuffleArr([w,...shuffleArr(words.filter(x=>x!==w)).slice(0,3)]);return{q:'رتّب الحروف: '+sh,o:opts,c:opts.indexOf(w)};});}
    const titles={math:'سباق الحساب',sequence:'كمّل النمط',words:'رتّب الكلمة'};
    const draw=()=>{if(i>=qs.length){clearInterval(timer);miniShell(titles[kind],'خلصت','<div class="exact-glass trivia-result"><b>'+numW(score)+' من '+numW(qs.length)+'</b><button type="button" class="exact-btn grad" id="miniAgain">العب تاني</button></div>');
        $('#miniAgain').onclick=()=>beginTrackedGame(kind,()=>gameMini(kind));return;}
      const q=qs[i];miniShell(titles[kind],'سؤال '+numW(i+1)+' من '+numW(qs.length)+' • نتيجتك '+numW(score)+' • باقي '+numW(left)+' ثانية',
        '<div class="exact-glass trivia-q"><b>'+esc(q.q)+'</b></div><div class="trivia-opts">'+q.o.map((o,oi)=>'<button type="button" class="trivia-opt'+(picked!==null&&oi===q.c?' right':picked===oi?' wrong':'')+'" data-mini-opt="'+oi+'"'+(picked!==null?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
        (picked!==null?'<button type="button" class="exact-btn grad trivia-next" id="miniNext">'+(i+1>=qs.length?'شوف النتيجة':'اللي بعده')+'</button>':''));
      main.querySelectorAll('[data-mini-opt]').forEach(b=>b.onclick=()=>ans(+b.dataset.miniOpt));
      const nx=$('#miniNext');if(nx)nx.onclick=()=>{i++;picked=null;left=15;draw();arm();};};
    const ans=v=>{if(picked!==null)return;picked=v;clearInterval(timer);if(v===qs[i].c)score++;draw();};
    const arm=()=>{clearInterval(timer);timer=setInterval(()=>{if(current!=='games'){clearInterval(timer);return;}left--;if(left<=0)ans(-1);else draw();},1000);};
    draw();arm();return;
  }
  if (kind === 'guess') {
    const target=1+Math.floor(Math.random()*100);let tries=0,msg='خمّن رقم من 1 لـ100 — عندك 7 محاولات',over=false;
    const draw=()=>{miniShell('خمّن الرقم',msg,'<div class="exact-glass game-join"><div class="row"><input class="in" id="guessIn" type="number" min="1" max="100" placeholder="اكتب الرقم"><button type="button" class="exact-btn grad" id="guessBtn"'+(over?' disabled':'')+'>خمّن</button></div></div>'+(over?'<button type="button" class="exact-btn grad" id="miniAgain">العب تاني</button>':''));
      const goGuess=()=>{const v=+($('#guessIn').value||0);if(!v)return;tries++;if(v===target){msg='صح! الرقم '+target+' في '+tries+' محاولات';over=true;}
        else if(tries>=7){msg='خلصت المحاولات — الرقم كان '+target;over=true;}else msg=(v<target?'أكبر من كده':'أصغر من كده')+' — باقي '+(7-tries)+' محاولات';draw();};
      $('#guessBtn').onclick=goGuess;$('#guessIn').addEventListener('keydown',e=>{if(e.key==='Enter')goGuess();});
      const ag=$('#miniAgain');if(ag)ag.onclick=()=>beginTrackedGame('guess',()=>gameMini('guess'));};
    return draw();
  }
  if (kind === 'rps') {
    let meS=0,cpuS=0,msg='اختار: حجر ولا ورقة ولا مقص؟ الأفضل من 5';
    const names={rock:'حجر',paper:'ورقة',scissors:'مقص'};
    const draw=()=>{const over=meS>=3||cpuS>=3;miniShell('حجر ورقة مقص',msg+' • أنت '+numW(meS)+' — عبقرينو '+numW(cpuS),
      '<div class="trivia-opts">'+Object.keys(names).map(k=>'<button type="button" class="trivia-opt" data-rps="'+k+'"'+(over?' disabled':'')+'>'+names[k]+'</button>').join('')+'</div>'+
      (over?'<div class="exact-glass trivia-result"><b>'+(meS>cpuS?'كسبت يا بطل!':'عبقرينو كسب — الجاية بتاعتك')+'</b><button type="button" class="exact-btn grad" id="miniAgain">العب تاني</button></div>':''));
      main.querySelectorAll('[data-rps]').forEach(b=>b.onclick=()=>{const mine=b.dataset.rps,cpu=Object.keys(names)[Math.floor(Math.random()*3)];
        if(mine===cpu)msg='تعادل — انتوا الاتنين '+names[mine];
        else if((mine==='rock'&&cpu==='scissors')||(mine==='paper'&&cpu==='rock')||(mine==='scissors'&&cpu==='paper')){meS++;msg='كسبت الجولة: '+names[mine]+' يكسب '+names[cpu];}
        else{cpuS++;msg='خسرت الجولة: '+names[cpu]+' يكسب '+names[mine];}draw();});
      const ag=$('#miniAgain');if(ag)ag.onclick=()=>beginTrackedGame('rps',()=>gameMini('rps'));};
    return draw();
  }
  if (kind === 'reaction') {
    let state='wait',t0=0,timer=null,msg='استنى اللون الأخضر…';
    const draw=()=>{miniShell('سرعة رد الفعل',msg,'<button type="button" class="reaction-pad '+state+'" id="reactPad">'+(state==='ready'?'دوس دلوقتي!':state==='done'?'العب تاني':'استنى…')+'</button>');
      $('#reactPad').onclick=()=>{if(state==='wait'){clearTimeout(timer);msg='بدري أوي! استنى الأخضر';state='done';draw();}
        else if(state==='ready'){msg='رد فعلك '+Math.round(performance.now()-t0)+' مللي ثانية';state='done';draw();}
        else beginTrackedGame('reaction',()=>gameMini('reaction'));};};
    draw();timer=setTimeout(()=>{if(current!=='games')return;state='ready';t0=performance.now();msg='دلوقتي!';draw();},1200+Math.random()*2800);return;
  }
  const againHTML = '<button type="button" class="exact-btn grad" id="miniAgain">العب تاني</button>';
  const wireAgain = () => { const ag=$('#miniAgain');
    if (ag) ag.onclick=()=>beginTrackedGame(kind,()=>gameMini(kind)); };
  if (kind === 'mines') {
    const mines=new Set(shuffleArr([...Array(25).keys()]).slice(0,5));
    let open=new Set(), over='';
    const near=i=>{let n=0;for(let r=-1;r<2;r++)for(let c=-1;c<2;c++){
      const x=Math.floor(i/5)+r,y=i%5+c;if(x>=0&&x<5&&y>=0&&y<5&&mines.has(x*5+y))n++;}return n;};
    const draw=()=>{miniShell('حقل الألغام',over||('فتحت '+numW(open.size)+' من 20 خانة آمنة'),
      '<div class="mini-grid mines-grid">'+[...Array(25).keys()].map(i=>
        '<button type="button" class="mini-card'+(open.has(i)?' done':'')+'" data-mine="'+i+'">'+
        (over&&mines.has(i)?'×':open.has(i)?numW(near(i)):'؟')+'</button>').join('')+'</div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-mine]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mine;
        if(over||open.has(i))return;
        if(mines.has(i))over='دست على لغم! وصلت لـ'+numW(open.size)+' خانة';
        else{open.add(i);if(open.size===20)over='كسبت يا بطل! فتحت كل الخانات الآمنة';}
        draw();});};
    return draw();
  }
  if (kind === 'game2048') {
    let board=Array(16).fill(0),score=0,over='';
    const add=()=>{const e=board.map((v,i)=>v?null:i).filter(v=>v!==null);
      if(e.length)board[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4;};
    add();add();
    const slide=row=>{const a=row.filter(Boolean);let gained=0;
      for(let i=0;i<a.length-1;i++)if(a[i]===a[i+1]){a[i]*=2;gained+=a[i];a.splice(i+1,1);}
      while(a.length<4)a.push(0);return{row:a,gained};};
    const move=dir=>{if(over)return;const old=board.slice();let gained=0;
      for(let k=0;k<4;k++){let idx=[];
        if(dir==='left')idx=[k*4,k*4+1,k*4+2,k*4+3];
        if(dir==='right')idx=[k*4+3,k*4+2,k*4+1,k*4];
        if(dir==='up')idx=[k,k+4,k+8,k+12];
        if(dir==='down')idx=[k+12,k+8,k+4,k];
        const r=slide(idx.map(i=>board[i]));gained+=r.gained;
        idx.forEach((pos,i)=>board[pos]=r.row[i]);}
      if(board.join()!==old.join()){score+=gained;add();
        if(board.includes(2048))over='وصلت 2048 يا بطل!';
        else if(!board.includes(0))over='خلصت الحركات — نتيجتك '+numW(score);}
      draw();};
    const draw=()=>{miniShell('2048',over||('نتيجتك '+numW(score)+' — ادمج الأرقام المتشابهة'),
      '<div class="mini-grid g2048-grid">'+board.map(v=>
        '<div class="mini-card g2048-cell v'+v+'">'+(v?numW(v):'')+'</div>').join('')+'</div>'+
      '<div class="game-pad"><span></span><button data-dir="up">↑</button><span></span>'+
      '<button data-dir="left">→</button><button data-dir="down">↓</button><button data-dir="right">←</button></div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>move(b.dataset.dir));};
    return draw();
  }
  if (kind === 'snake') {
    let snake=[44,45,46],dir=1,nextDir=1,food=55,score=0,over='',timer=null;
    const place=()=>{do{food=Math.floor(Math.random()*100);}while(snake.includes(food));};
    const draw=()=>{miniShell('الثعبان',over||('نتيجتك '+numW(score)+' — كل النقطة الحمرا'),
      '<div class="snake-board">'+[...Array(100).keys()].map(i=>
        '<i class="'+(snake[0]===i?'head':snake.includes(i)?'body':food===i?'food':'')+'"></i>').join('')+'</div>'+
      '<div class="game-pad"><span></span><button data-sdir="-10">↑</button><span></span>'+
      '<button data-sdir="1">→</button><button data-sdir="10">↓</button><button data-sdir="-1">←</button></div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-sdir]').forEach(b=>b.onclick=()=>{const d=+b.dataset.sdir;
        if(d!==-dir)nextDir=d;});};
    timer=setInterval(()=>{if(current!=='games'||over){clearInterval(timer);return;}
      dir=nextDir;const head=snake[0],row=Math.floor(head/10),col=head%10;
      let nh=head+dir;
      if((dir===1&&col===9)||(dir===-1&&col===0)||nh<0||nh>99||snake.includes(nh)){
        over='خبطت! نتيجتك '+numW(score);clearInterval(timer);draw();return;}
      snake.unshift(nh);
      if(nh===food){score+=10;place();}else snake.pop();
      draw();},240);
    draw();return;
  }
  if (kind === 'simon') {
    const colors=[['أحمر','#ef4444'],['أزرق','#3b82f6'],['أخضر','#22c55e'],['أصفر','#eab308']];
    let seq=[],input=[],level=0,playing=false,over='',active=-1;
    const draw=()=>{miniShell('سايمون',over||(playing?'ركّز في التسلسل…':'كرر التسلسل — المستوى '+numW(level)),
      '<div class="simon-grid">'+colors.map((c,i)=>
        '<button type="button" class="simon-btn'+(active===i?' on':'')+'" data-simon="'+i+
        '" style="--simon:'+c[1]+'">'+c[0]+'</button>').join('')+'</div>'+
      (over?againHTML:'<button type="button" class="exact-btn grad" id="simonStart">'+
        (level?'المستوى اللي بعده':'ابدأ')+'</button>'));wireAgain();
      const st=$('#simonStart');if(st)st.onclick=next;
      main.querySelectorAll('[data-simon]').forEach(b=>b.onclick=()=>press(+b.dataset.simon));};
    const next=()=>{level++;seq.push(Math.floor(Math.random()*4));input=[];playing=true;draw();
      seq.forEach((v,i)=>{setTimeout(()=>{active=v;draw();
        setTimeout(()=>{active=-1;draw();if(i===seq.length-1)playing=false;},360);},550*(i+1));});};
    const press=i=>{if(playing||over||!seq.length)return;input.push(i);
      if(seq[input.length-1]!==i){over='غلط! وصلت للمستوى '+numW(level);draw();return;}
      if(input.length===seq.length){seq=[];draw();}};
    draw();return;
  }
  if (kind === 'hangman') {
    const words=['مدرسة','فيزياء','كيمياء','هندسة','تاريخ','جغرافيا','أحياء','رياضيات','نجاح','تفوق'];
    const word=words[Math.floor(Math.random()*words.length)];
    const letters='ابتثجحخدذرزسشصضطظعغفقكلمنهوية'.split('');
    let guessed=new Set(),wrong=0,over='';
    const draw=()=>{const shown=word.split('').map(ch=>guessed.has(ch)?ch:'_').join(' ');
      miniShell('خمّن الكلمة',over||('غلطاتك '+numW(wrong)+' من 6'),
      '<div class="exact-glass trivia-q hangman-word"><b>'+esc(shown)+'</b></div>'+
      '<div class="letter-grid">'+letters.map(ch=>
        '<button type="button" class="mini-card" data-letter="'+ch+'"'+
        (guessed.has(ch)||over?' disabled':'')+'>'+ch+'</button>').join('')+'</div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>{const ch=b.dataset.letter;
        guessed.add(ch);if(!word.includes(ch))wrong++;
        if(word.split('').every(x=>guessed.has(x)))over='كسبت! الكلمة '+word;
        else if(wrong>=6)over='خلصت المحاولات — الكلمة كانت '+word;
        draw();});};
    return draw();
  }
  if (kind === 'stroop') {
    const colors=[['أحمر','#ef4444'],['أزرق','#3b82f6'],['أخضر','#22c55e'],['أصفر','#eab308'],['بنفسجي','#a855f7']];
    let round=0,score=0,word,ink,over='';
    const next=()=>{word=Math.floor(Math.random()*colors.length);
      do{ink=Math.floor(Math.random()*colors.length);}while(ink===word);};
    next();
    const draw=()=>{miniShell('لون ولا كلمة',over||('اختار لون الحبر — جولة '+numW(round+1)+' من 10 • نتيجتك '+numW(score)),
      '<div class="exact-glass trivia-q"><b class="stroop-word" style="color:'+colors[ink][1]+'">'+colors[word][0]+'</b></div>'+
      '<div class="trivia-opts">'+colors.map((c,i)=>
        '<button type="button" class="trivia-opt" data-stroop="'+i+'"'+(over?' disabled':'')+'>'+c[0]+'</button>').join('')+'</div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-stroop]').forEach(b=>b.onclick=()=>{
        if(+b.dataset.stroop===ink)score++;round++;
        if(round>=10)over='خلصت — نتيجتك '+numW(score)+' من 10';else next();
        draw();});};
    return draw();
  }
  if (kind === 'typing') {
    const phrases=['المذاكرة اليومية تصنع التفوق','النجاح يحتاج صبرا وتنظيما','راجع أخطاءك وتعلم منها دائما','التركيز مفتاح الحل الصحيح'];
    const phrase=phrases[Math.floor(Math.random()*phrases.length)];
    let left=30,over='',timer=null,result='';
    const draw=()=>{miniShell('سباق الكتابة',over||('اكتب الجملة زي ما هي — باقي '+numW(left)+' ثانية'),
      '<div class="exact-glass trivia-q"><b>'+esc(phrase)+'</b></div>'+
      '<div class="exact-glass game-join"><input class="in" id="typingIn" placeholder="اكتب هنا" '+(over?'disabled':'')+'>'+
      '<button type="button" class="exact-btn grad" id="typingBtn"'+(over?' disabled':'')+'>خلصت</button></div>'+
      (result?'<p class="game-status">'+esc(result)+'</p>':'')+(over?againHTML:''));wireAgain();
      const inp=$('#typingIn');if(inp&&!over)inp.focus();
      const finish=()=>{if(over)return;clearInterval(timer);
        const typed=(inp.value||'').trim();
        const ok=typed===phrase;
        over=ok?'كتبتها صح يا بطل!':'مش مطابقة للجملة';
        result='الوقت المستخدم: '+numW(30-left)+' ثانية';draw();};
      const btn=$('#typingBtn');if(btn)btn.onclick=finish;
      if(inp)inp.addEventListener('keydown',e=>{if(e.key==='Enter')finish();});};
    timer=setInterval(()=>{if(current!=='games'||over){clearInterval(timer);return;}
      left--;if(left<=0){over='خلص الوقت';clearInterval(timer);}draw();},1000);
    draw();return;
  }
  if (kind === 'whack') {
    let target=Math.floor(Math.random()*9),score=0,left=30,over='',timer=null;
    const draw=()=>{miniShell('صيد الهدف',over||('دوس على الهدف — نتيجتك '+numW(score)+' • باقي '+numW(left)+' ثانية'),
      '<div class="mini-grid whack-grid">'+[...Array(9).keys()].map(i=>
        '<button type="button" class="mini-card'+(i===target&&!over?' open':'')+'" data-whack="'+i+'">'+
        (i===target&&!over?'◎':'')+'</button>').join('')+'</div>'+(over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-whack]').forEach(b=>b.onclick=()=>{
        if(over||+b.dataset.whack!==target)return;score++;
        let n;do{n=Math.floor(Math.random()*9);}while(n===target);target=n;draw();});};
    timer=setInterval(()=>{if(current!=='games'||over){clearInterval(timer);return;}
      left--;target=Math.floor(Math.random()*9);
      if(left<=0){over='خلص الوقت — نتيجتك '+numW(score);clearInterval(timer);}
      draw();},1000);
    draw();return;
  }
  if (kind === 'dice') {
    let me=0,cpu=0,msg='أول واحد يوصل 5 نقط يكسب',over='';
    const draw=()=>{miniShell('نرد الحظ',over||msg,
      '<div class="dice-row"><div class="exact-glass"><small>أنت</small><b>'+numW(me)+'</b></div>'+
      '<div class="exact-glass"><small>عبقرينو</small><b>'+numW(cpu)+'</b></div></div>'+
      (over?againHTML:'<button type="button" class="exact-btn grad" id="diceBtn">ارمي النرد</button>'));wireAgain();
      const btn=$('#diceBtn');if(btn)btn.onclick=()=>{
        const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);
        if(a>b){me++;msg='رميت '+numW(a)+' والكمبيوتر '+numW(b)+' — نقطة ليك';}
        else if(b>a){cpu++;msg='رميت '+numW(a)+' والكمبيوتر '+numW(b)+' — نقطة لعبقرينو';}
        else msg='تعادل '+numW(a)+' و'+numW(b);
        if(me>=5)over='كسبت يا بطل!';
        else if(cpu>=5)over='عبقرينو كسب — الجاية بتاعتك';
        draw();};};
    return draw();
  }
  if (kind === 'higherlower') {
    let card=2+Math.floor(Math.random()*11),streak=0,over='',msg='الرقم الجاي أعلى ولا أقل؟';
    const draw=()=>{miniShell('أعلى ولا أقل',over||(msg+' • سلسلتك '+numW(streak)),
      '<div class="exact-glass trivia-q"><b class="big-card">'+numW(card)+'</b></div>'+
      (over?againHTML:'<div class="row"><button type="button" class="exact-btn grad" data-hl="higher">أعلى</button>'+
      '<button type="button" class="exact-btn glass" data-hl="lower">أقل</button></div>'));wireAgain();
      main.querySelectorAll('[data-hl]').forEach(b=>b.onclick=()=>{
        let next;do{next=1+Math.floor(Math.random()*13);}while(next===card);
        const ok=(b.dataset.hl==='higher')===(next>card);
        msg='طلع '+numW(next);
        if(ok){streak++;card=next;if(streak>=10)over='10 صح ورا بعض يا بطل!';}
        else over='غلط — طلع '+numW(next)+' وسلسلتك '+numW(streak);
        draw();});};
    return draw();
  }
  if (kind === 'sliding') {
    let board=[1,2,3,4,5,6,7,8,0],moves=0,over='';
    const swap=(a,b)=>{[board[a],board[b]]=[board[b],board[a]];};
    for(let n=0;n<80;n++){const z=board.indexOf(0),opts=[];
      if(z%3>0)opts.push(z-1);if(z%3<2)opts.push(z+1);
      if(z>2)opts.push(z-3);if(z<6)opts.push(z+3);
      swap(z,opts[Math.floor(Math.random()*opts.length)]);}
    const draw=()=>{miniShell('البازل المنزلق',over||('رتّب 1 لـ8 — حركاتك '+numW(moves)),
      '<div class="mini-grid sliding-grid">'+board.map((v,i)=>
        '<button type="button" class="mini-card'+(v?' open':'')+'" data-slide="'+i+'">'+
        (v?numW(v):'')+'</button>').join('')+'</div>'+(over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>{const i=+b.dataset.slide,z=board.indexOf(0);
        if(over||![z-1,z+1,z-3,z+3].includes(i))return;
        if(Math.abs(i-z)===1&&Math.floor(i/3)!==Math.floor(z/3))return;
        swap(i,z);moves++;
        if(board.join()=== '1,2,3,4,5,6,7,8,0')over='حلتها في '+numW(moves)+' حركة يا بطل!';
        draw();});};
    return draw();
  }
  if (kind === 'numbermemory') {
    let level=3,seq='',phase='show',over='',msg='';
    const make=()=>{seq=Array.from({length:level},()=>Math.floor(Math.random()*10)).join('');phase='show';};
    make();
    const draw=()=>{miniShell('ذاكرة الأرقام',over||msg||(phase==='show'?'احفظ الرقم ده':'اكتب الرقم اللي شفته'),
      phase==='show'
        ? '<div class="exact-glass trivia-q"><b class="big-card" dir="ltr">'+seq+'</b></div>'+
          '<button type="button" class="exact-btn grad" id="numHide">حفظته</button>'
        : '<div class="exact-glass game-join"><input class="in" id="numIn" inputmode="numeric" dir="ltr" placeholder="اكتب الرقم" '+(over?'disabled':'')+'>'+
          '<button type="button" class="exact-btn grad" id="numBtn"'+(over?' disabled':'')+'>تأكيد</button></div>'+
          (over?againHTML:''));
      wireAgain();
      const hide=$('#numHide');if(hide)hide.onclick=()=>{phase='input';msg='';draw();
        const inp=$('#numIn');if(inp)inp.focus();};
      const btn=$('#numBtn');if(btn)btn.onclick=()=>{
        const v=($('#numIn').value||'').trim();
        if(v===seq){level++;msg='صح! المستوى اللي بعده '+numW(level)+' أرقام';make();}
        else over='غلط — الرقم كان '+seq+' ووصلت لـ'+numW(level-1)+' أرقام';
        draw();};};
    return draw();
  }
  if (kind === 'truefalse') {
    const facts=[['الشمس نجم',true],['القمر أكبر من الأرض',false],
      ['الماء يغلي عند 100 درجة مئوية عند سطح البحر',true],
      ['العنكبوت له 6 أرجل',false],['مصر تقع في أفريقيا وآسيا',true],
      ['الصوت أسرع من الضوء',false],['قلب الإنسان يضخ الدم',true],
      ['الخفاش طائر',false],['الأكسجين ضروري للتنفس',true],
      ['الحديد معدن سائل في درجة حرارة الغرفة',false],
      ['النيل يمر بمصر',true],['المثلث له 4 أضلاع',false]];
    let qs=shuffleArr(facts).slice(0,10),i=0,score=0,over='';
    const draw=()=>{miniShell('صح ولا غلط',over||('سؤال '+numW(i+1)+' من 10 • نتيجتك '+numW(score)),
      i<qs.length?'<div class="exact-glass trivia-q"><b>'+esc(qs[i][0])+'</b></div>'+
      '<div class="row"><button type="button" class="exact-btn grad" data-tf="1">صح</button>'+
      '<button type="button" class="exact-btn glass" data-tf="0">غلط</button></div>':againHTML);
      wireAgain();
      main.querySelectorAll('[data-tf]').forEach(b=>b.onclick=()=>{
        if((b.dataset.tf==='1')===qs[i][1])score++;i++;
        if(i>=qs.length)over='خلصت — نتيجتك '+numW(score)+' من 10';
        draw();});};
    return draw();
  }
}


/* ================= posts feed (X-style, Seif 2026-12-18) ================= */
async function viewPosts() {
  document.body.classList.add('exact45');
  stopChallengePoll();
  loading('بنحمّل المنشورات…');
  let mode = 'all';
  let state = { posts: [] };
  let storyGroups = [];
  let mePerson = { name: me.name, photo: me.photo || '' };
  const load = async () => {
    await ensureSocialSession();
    const [d, sd] = await Promise.all([
      api('/api/social/posts?mode=' + mode),
      api('/api/social/stories').catch(() => ({ groups: [] }))]);
    state = { posts: d.posts || [] };
    if (d.me) mePerson = d.me;
    storyGroups = sd.groups || [];
  };
  try { await load(); }
  catch (e) {
    main.innerHTML = '<div class="qx-screen qx-posts-screen">' +
      '<div class="qx-topbar"><button type="button" class="qx-back" data-back-step="1" aria-label="رجوع">→</button>' +
      '<h1>المنشورات</h1></div>' + errBox(e) +
      '<p class="qx-note">افتح المنصة من بوت QuizGiant عشان تنشر وتتفاعل بهويتك.</p></div>';
    return;
  }
  const draw = () => {
    const mineGroup = storyGroups.find(g => g.mine);
    main.innerHTML = '<div class="qx-screen qx-posts-screen">' +
      '<div class="qx-topbar"><button type="button" class="qx-back" data-back-step="1" aria-label="رجوع">→</button>' +
      '<h1>المنشورات</h1><span class="qx-topbar-spacer"></span>' +
      '<button type="button" class="qx-icon-btn" data-go="notifications" aria-label="الإشعارات">' + exactIcon('bell') + '</button>' +
      '<button type="button" class="qx-icon-btn" data-go="chat" aria-label="المحادثات">' + exactIcon('chat') + '</button></div>' +
      '<div class="qx-feed-tabs" role="tablist">' +
      [['all','الكل'],['following','اللي بتابعهم']].map(([k,label]) =>
        '<button type="button" role="tab" data-feed-mode="' + k + '"' +
        (mode === k ? ' class="on" aria-selected="true"' : ' aria-selected="false"') + '>' + label + '</button>').join('') +
      '</div>' +
      '<section class="qx-stories" aria-label="الاستوريهات">' +
      '<button type="button" class="qx-story" id="feedStoryAdd"><span class="qx-story-ring own">' +
        avatarHTML(mePerson.photo, mePerson.name, 'avatar-md') + '<i>+</i></span><b>استوريك</b></button>' +
      '<button type="button" class="qx-story" data-pub-profile="abqarino"><span class="qx-story-ring">' +
        avatarHTML(teacherProfile().avatarUrl, teacherProfile().name, 'avatar-md') +
        '</span><b>' + nameWithBadge(teacherProfile()) + '</b></button>' +
      storyGroups.filter(g => !g.mine).slice(0, 20).map((g, i) =>
        '<button type="button" class="qx-story" data-feed-story="' + i + '"><span class="qx-story-ring' +
        (g.unseen ? '' : ' seen') + '">' + avatarHTML(g.author.photo, g.author.name, 'avatar-md') +
        '</span><b>' + esc(displayNameOrStudent(g.author.name)) + '</b></button>').join('') +
      '</section>' +
      '<div id="feedPosts">' + postsHTML(state.posts, true) + '</div>' +
      '<button type="button" class="qx-fab" id="feedFab" aria-label="منشور جديد">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>' +
      '</div>';
    const holder = $('#feedPosts');
    const redraw = () => { holder.innerHTML = postsHTML(state.posts, true); wirePosts(holder, state, redraw); };
    wirePosts(holder, state, redraw);
    main.querySelectorAll('[data-feed-mode]').forEach(b => b.onclick = async () => {
      if (b.dataset.feedMode === mode) return;
      mode = b.dataset.feedMode;
      main.querySelectorAll('[data-feed-mode]').forEach(x => x.classList.toggle('on', x === b));
      holder.innerHTML = '<div class="qx-empty"><p><span class="spin"></span> بنحمّل…</p></div>';
      try { await load(); redraw(); }
      catch (e) { holder.innerHTML = errBox(e); }
    });
    const fab = $('#feedFab');
    if (fab) fab.onclick = () => {
      const t = $('#postText');
      if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => t.focus(), 250); }
    };
    const add = $('#feedStoryAdd');
    if (add) add.onclick = () => {
      if (mineGroup && (mineGroup.stories || []).length)
        openBottomSheet('استوريك',
          sheetRow('id="feedStoryView"', icon('search'), 'شوف استوريهاتك', mineGroup.stories.length + ' استوري نشطة') +
          sheetRow('id="feedStoryNew"', icon('pencil'), 'ضيف استوري جديدة', 'صورة أو كلام · ٢٤ ساعة'),
          el => {
            el.querySelector('#feedStoryView').onclick = () => { closeBottomSheet(); openStoryGroup(mineGroup, () => viewPosts()); };
            el.querySelector('#feedStoryNew').onclick = () => { closeBottomSheet(); openStoryComposer(() => viewPosts()); };
          });
      else openStoryComposer(() => viewPosts());
    };
    main.querySelectorAll('[data-feed-story]').forEach(b => b.onclick = () => {
      const groups = storyGroups.filter(g => !g.mine);
      openStoryGroup(groups[Number(b.dataset.feedStory || 0)], () => viewPosts());
    });
  };
  draw();
}
VIEWS.posts = viewPosts;

/* ================= heroes / leaderboard (X-style) ================= */
async function viewLeaderboardExact() {
  document.body.classList.add('exact45');
  loading('بنحمّل لوحة الشرف…');
  let d;
  try { d = await api('/api/leaderboard'); }
  catch (e) {
    main.innerHTML = '<div class="qx-screen qx-heroes-screen">' + exactTop('الأبطال', 'أوائل QuizGiant') +
      errBox(e) + '</div>' + exactDock('leaderboard'); return;
  }
  const tabs = [['all', 'الكل', d.top || [], 'نقطة'],
    ['week', 'الأسبوع', d.correctWeek || [], 'إجابة صح'],
    ['month', 'الشهر', d.correctMonth || [], 'إجابة صح']];
  let active = 'all';
  const valueOf = (u, tab) => tab === 'week' ? (u.correctWeek || 0)
    : tab === 'month' ? (u.correctMonth || 0) : (u.points || 0);
  const initial = (name) => esc(displayNameOrStudent(name).charAt(0) || 'ط');
  const avatarOrInitial = (u, cls) => u.photo
    ? avatarHTML(u.photo, u.name, cls)
    : '<span class="lb-initial ' + cls + '">' + initial(u.name) + '</span>';
  function draw() {
    const tab = tabs.find(t => t[0] === active);
    const rows = tab[2].slice().sort((a, b) => valueOf(b, active) - valueOf(a, active));
    const top3 = rows.slice(0, 3);
    const rest = rows.slice(3);
    const meRow = rows.find(u => u.isMe);
    const meRank = meRow ? rows.indexOf(meRow) + 1 : null;
    const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);
    const rankOf = (u) => rows.indexOf(u) + 1;
    main.innerHTML = '<div class="qx-screen qx-heroes-screen lb-screen">' +
      exactTop('الأبطال', active === 'week' ? 'أبطال الأسبوع — إجابات صح' : active === 'month' ? 'أبطال الشهر — إجابات صح' : 'الأعلى نقاطًا في QuizGiant') +
      '<div class="lb-tabs">' + tabs.map(([k, label]) =>
        '<button type="button" class="lb-tab' + (k === active ? ' on' : '') +
        '" data-lb-tab="' + k + '">' + label + '</button>').join('') + '</div>' +
      '<div class="exact-glass lb-row abqarino-hero-row">' +
      pubWrap('abqarino', avatarHTML(teacherProfile().avatarUrl, teacherProfile().name, 'avatar-md') +
        '<span class="lb-row-name"><b>' + nameWithBadge(teacherProfile()) + '</b>' +
        '<small>مساعد QuizGiant الذكي — جاهز يتحداك</small></span>', 'pub-row') +
      '<button type="button" class="qx-cta-btn" id="heroesAiChallenge">اتحداني</button></div>' +
      (rows.length
        ? '<div class="lb-podium-wrap"><img class="lb-trophy" alt="" src="/icons3d/trophy.webp?v=' + ASSET_V + '">' +
          '<div class="lb-podium">' + podiumOrder.map(u => {
            const r = rankOf(u);
            const inner = (r === 1 ? '<span class="qx-crown" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6Z"/></svg></span>' : '') +
              '<span class="qx-pod-ring">' + avatarOrInitial(u, 'lb-pod-avatar') + '</span>' +
              '<b>' + nameWithBadge(u, u.isMe ? ' (أنت)' : '') + '</b>' +
              '<span class="lb-pod-pts">' + numW(valueOf(u, active)) + ' ' + tab[3] + '</span>' +
              '<div class="lb-pod-base">' + numW(r) + '</div>';
            return '<div class="lb-pod lb-pod-' + r + '">' +
              (u.isMe ? inner : pubWrap(u.pubId, inner, 'qx-pod-link')) + '</div>';
          }).join('') + '</div></div>' +
          '<h2 class="qx-rank-title">الترتيب الكامل</h2>' +
          '<div class="lb-rows">' + rest.map(u => {
            const r = rankOf(u);
            const pct = Math.max(3, Math.round(valueOf(u, active) / Math.max(1, valueOf(rows[0], active)) * 100));
            const inner = '<span class="lb-row-rank">' + numW(r) + '</span>' +
              avatarOrInitial(u, 'avatar-md') +
              '<span class="lb-row-name"><b>' + nameWithBadge(u, u.isMe ? ' (أنت)' : '') + '</b>' +
              (u.title ? '<small>' + esc(u.title) + '</small>' : '<small>بطل QuizGiant</small>') +
              '<span class="qx-rank-bar"><i style="width:' + pct + '%"></i></span></span>' +
              '<b class="lb-row-pts">' + numW(valueOf(u, active)) + '</b>';
            return u.isMe
              ? '<div class="exact-glass lb-row me">' + inner + '</div>'
              : '<div class="exact-glass lb-row">' + pubWrap(u.pubId, inner, 'pub-row') + '</div>';
          }).join('') + '</div>' +
          (meRow
            ? '<div class="qx-me-card"><div><b>أنت · المركز ' + numW(meRank) + '</b>' +
              '<small>' + (meRank > 1
                ? 'فاضل ' + numW(Math.max(0, valueOf(rows[meRank - 2], active) - valueOf(meRow, active) + 1)) +
                  ' ' + tab[3] + ' على المركز ' + numW(meRank - 1)
                : 'انت الأول — حافظ على الصدارة') + '</small></div>' +
              '<strong>' + numW(valueOf(meRow, active)) + '</strong></div>'
            : '<div class="qx-me-card"><div><b>لسه مش في الترتيب ده</b>' +
              '<small>حل أسئلة صح وهيظهر مركزك هنا</small></div>' +
              '<button type="button" class="qx-cta-btn" data-go="quiz">ابدأ اختبار</button></div>')
        : '<div class="exact-glass center" style="padding:28px"><b>لسه مفيش أسماء هنا</b>' +
          '<p class="exact-muted">حل اختبار وكن أول اسم يظهر في الأبطال.</p>' +
          '<button class="exact-btn grad" data-go="quiz">ابدأ اختبار</button></div>') +
      '<div class="exact-glass lb-cert-card"><img alt="" src="/icons3d/trophy.webp?v=' + ASSET_V + '">' +
        '<span><b>شهادة الأول بتنزل 12 بالليل</b>' +
        '<small>وبتتنشر في قناة التحديات</small></span></div>' +
      '<div id="honorsSlot"></div></div>' + exactDock('leaderboard');
    main.querySelectorAll('[data-lb-tab]').forEach(b => b.onclick = () => {
      active = b.dataset.lbTab; draw();
    });
    const heroesAi = $('#heroesAiChallenge');
    if (heroesAi) heroesAi.onclick = () => openFriendChallenge(
      { pubId: 'abqarino', name: teacherProfile().name });
    if (typeof loadHonorsPanel === 'function') loadHonorsPanel();
  }
  draw();
}
VIEWS.leaderboard = viewLeaderboardExact;


/* ================= smart teacher (ModeAgent, image + specialist chat) ================= */
/* Student text is always shown literally (escaped, line breaks only).
   Teacher replies use the server's structured plain text: everything is
   escaped first, then only **bold**, ━━━ separator lines, whole-line
   **headings** and > blockquote lines (final answer / trick) become
   markup — strong/blockquote/br with fixed classes, nothing else, so
   no raw Markdown or HTML can ever reach the page. */
function teacherInlineHTML(line) {
  /* `code` spans and bare equation runs render as LTR <code> (fractions
     become ÷, never a stray "/5"); **bold** stays bold. Everything is
     escaped first, so no model HTML can reach the page. */
  const mathRun = /[A-Za-z0-9_(√Δ][A-Za-z0-9_Ωμ πΔ√²³°%.,:;()\[\]+×÷\/=→≈≥≤≠|، -]*/g;
  const hint = /[=÷×→≈≥≤≠√Ω²³]|\/\d/;
  const codeHTML = (s) => '<code dir="ltr">' +
    esc(s.replace(/(?<=[\d)\]])\s*\/\s*(?=\d)/g, ' ÷ ').replace(/\/(?=\d)/g, '÷ ')) + '</code>';
  return String(line).split(/(`[^`\n]*`)/g).map((seg) => {
    if (!seg) return '';
    if (seg.startsWith('`') && seg.endsWith('`') && seg.length > 2)
      return codeHTML(seg.slice(1, -1));
    return seg.split(/(\*\*[^*\n]*\*\*)/g).map((part) => {
      if (!part) return '';
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4)
        return '<strong>' + esc(part.slice(2, -2)
          .replace(/(?<=\d)\/(?=\d)/g, ' ÷ ').replace(/\/(?=\d)/g, '÷ ')) + '</strong>';
      part = part.replace(/\*\*/g, '');
      let out = part.replace(mathRun, (run) => {
        const lead = run.match(/^\s*/)[0];
        const core = run.trim().replace(/[.,;:،([{+\-×÷=→]+$/g, '').trim();
        const trail = run.slice(lead.length + core.length);
        if (core.length < 3 || !hint.test(core) || !/[0-9A-Za-z]/.test(core))
          return esc(run.replace(/(?<=\d)\/(?=\d)/g, ' ÷ ').replace(/\/(?=\d)/g, '÷ '));
        return esc(lead) + codeHTML(core.replace(/\s*\/\s*/g, ' ÷ ').replace(/\s{2,}/g, ' ')) + esc(trail);
      });
      /* text outside math runs still needs escaping */
      return out.split(/(<code dir="ltr">[^<]*<\/code>)/g)
        .map((p) => p.startsWith('<code') ? p : esc(p.replace(/\/(?=\d)/g, '÷ '))).join('');
    }).join('');
  }).join('');
}
function teacherReplyHTML(text, isModel) {
  let t = String(text ?? '').replace(/\r\n?/g, '\n');
  if (!isModel) return esc(t).replace(/\n/g, '<br>');
  /* legacy/tampered stored replies: neutralise any HTML first */
  t = t.replace(/<\s*br\s*\/?\s*>/gi, '\n')
    .replace(/<\s*(b|strong)(?=[\s>])[^>]*>/gi, '**')
    .replace(/<\s*\/\s*(b|strong)\s*>/gi, '**')
    .replace(/<\s*blockquote(?=[\s>])[^>]*>/gi, '\n> ')
    .replace(/<\s*\/\s*blockquote\s*>/gi, '\n')
    .replace(/<\s*code(?=[\s>])[^>]*>/gi, '`')
    .replace(/<\s*\/\s*code\s*>/gi, '`')
    .replace(/<\/?[a-zA-Z][^>]*>/g, '');
  const parts = [];
  let para = [], quote = [];
  const flushPara = () => { if (para.length) { parts.push(para.join('<br>')); para = []; } };
  const flushQuote = () => {
    if (quote.length) { parts.push('<blockquote>' + quote.join('<br>') + '</blockquote>'); quote = []; }
  };
  for (const raw0 of t.split('\n')) {
   /* one exclusion per block even if the model packs several in a line */
   const chunks = raw0
     .replace(/\s+(?=(?:❌|✗|✘|✔|✅)\s*(?:الاختيار|اختيار)?\s*\()/g, '\n')
     .split('\n');
   for (const raw of chunks) {
    const line = raw.trim();
    if (!line) { flushPara(); flushQuote(); continue; }
    if (/^(❌|✗|✘|✔|✅)/.test(line) || /^الاختيار\s*\(/.test(line)) {
      flushPara(); flushQuote();
      const ok = /^(✔|✅)/.test(line);
      parts.push('<div class="teacher-excl ' + (ok ? 'ok' : 'no') + '">' +
        teacherInlineHTML(line) + '</div>');
      continue;
    }
    if (/^[A-Za-z0-9_(√Δ][A-Za-z0-9_Ωμ πΔ√²³°%.,:;()\[\]+×÷\/=→≈≥≤≠|، -]*$/.test(line) &&
        /[=÷×→≈≥≤≠]/.test(line) && line.length >= 3) {
      flushPara(); flushQuote();
      parts.push('<div class="teacher-eq" dir="ltr">' +
        teacherInlineHTML(line) + '</div>');
      continue;
    }
    if (/^[━─—_=\-*]{3,}$/.test(line)) {
      flushPara(); flushQuote();
      parts.push('<strong class="teacher-sep" aria-hidden="true">━━━━━━━━━━━━━━━</strong>');
      continue;
    }
    if (/^>+\s?/.test(line)) { flushPara(); quote.push(teacherInlineHTML(line.replace(/^>+\s?/, ''))); continue; }
    flushQuote();
    const head = line.match(/^\*\*([^*]+)\*\*:?$/);
    if (head) {
      flushPara();
      parts.push('<strong class="teacher-h">' + esc(head[1].trim()) + '</strong>');
      continue;
    }
    para.push(teacherInlineHTML(line));
   }
  }
  flushPara(); flushQuote();
  return parts.join('');
}
async function viewTeacher() {
  document.body.classList.add('exact45');
  const subjects = ['عام','أحياء','كيمياء','فيزياء','رياضيات','عربي','إنجليزي','تاريخ','جغرافيا','جيولوجيا','إحصاء','مواد شرعية'];
  let subject = store.get('teacherSubject', 'عام');
  if (!subjects.includes(subject)) subject = 'عام';
  /* persistent history PER SUBJECT (migrates the old single chat once) */
  let chats = store.get('teacherChatsV2', null);
  if (!chats || typeof chats !== 'object' || Array.isArray(chats)) {
    chats = {};
    const old = store.get('teacherChat', []);
    if (Array.isArray(old) && old.length) chats[subject] = old;
  }
  const cleanMsgs = (arr) => (Array.isArray(arr) ? arr : [])
    .filter(m => m && ['user','model'].includes(m.role) && typeof m.text === 'string' && m.text)
    .map(m => ({ id: m.id || ('m' + Math.random().toString(36).slice(2, 9)), role: m.role,
      text: String(m.text).slice(0, 12000), ts: +m.ts || 0,
      imageName: m.imageName ? String(m.imageName).slice(0, 80) : '',
      thumb: /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(String(m.thumb || '')) &&
        String(m.thumb).length < 90000 ? m.thumb : '',
      reaction: ['🔥','❤️'].includes(m.reaction) ? m.reaction : '',
      error: !!m.error })).slice(-40);
  for (const k of Object.keys(chats)) {
    if (!subjects.includes(k) && k !== 'فضفضة') { delete chats[k]; continue; }
    chats[k] = cleanMsgs(chats[k]);
  }
  let mode = store.get('teacherMode', 'solve') === 'vent' ? 'vent' : 'solve';
  const bucket = () => mode === 'vent' ? 'فضفضة' : subject;
  const msgs = () => chats[bucket()] || (chats[bucket()] = []);
  let pendingImage = null, sending = false, configured = null;
  let liveStatus = '', livePreview = '';
  /* FocusCamp: entering the mode pre-creates the student's saved
     conversation in the background, so the first message is fast. */
  const touchSession = (reset) => {
    post('/api/ai-teacher/session', { mode, subject, reset: !!reset })
      .then(d => { configured = d.configured !== false; applyLimitState(d);
        const rl = $('#teacherRemainingLine'); if (rl) rl.textContent = remainingLine();
        const tl = $('#teacherLimits'); if (tl) tl.innerHTML = remainingHTML(); })
      .catch(() => {});
  };
  let expanded = true, draft = ''; /* Abqarino is always a full-screen chat */
  /* Dictation only: speech becomes text in the composer for review.
     No voice note is recorded or sent to Abqarino. */
  const voice = { state: 'idle', t0: 0, hold: false, timer: null,
    sr: null, baseDraft: '', finalTranscript: '', interimTranscript: '',
    acceptResults: false, cancelled: false, error: '' };
  let limits = { text: 20, image: 10 }, remaining = { text: null, image: null };
  let aiBlocked = false, aiBlockReason = null, aiUnlimited = false;
  const applyLimitState = (d) => {
    if (!d) return;
    if (d.limits) limits = d.limits;
    if (d.remainingText !== undefined) remaining.text = d.remainingText;
    if (d.remainingImage !== undefined) remaining.image = d.remainingImage;
    if (d.blocked !== undefined) aiBlocked = !!d.blocked;
    if (d.blockReason !== undefined) aiBlockReason = d.blockReason;
    if (d.unlimited !== undefined) aiUnlimited = !!d.unlimited;
  };
  let lastRequest = null; /* in-memory only: regenerate/retry with image */
  let streamTimer = null;
  const suggestionsBy = {
    'عام': ['اشرح لي درس صعب بطريقة بسيطة','اعمل لي خطة مذاكرة للنهارده','اختبرني بسؤال واحد وصحح لي','لخّص لي أهم أفكار الدرس'],
    'فيزياء': ['اشرح لي قانون أوم بمثال','حل مسألة كهربية خطوة خطوة','إيه الفرق بين الشغل والقدرة؟','اختبرني في الكهربية'],
    'كيمياء': ['اشرح لي أعداد التأكسد ببساطة','حل مسألة اتزان كيميائي','إيه أهم تفاعلات العضوية؟','اختبرني في الكيمياء'],
    'أحياء': ['اشرح لي الدعامة والحركة','قارن بين الهرمونات النباتية','إيه أهم أسئلة الهرمونات؟','اختبرني في الأحياء'],
    'رياضيات': ['اشرح لي التفاضل بمثال','حل مسألة تكامل خطوة خطوة','إيه قوانين النهايات المهمة؟','اختبرني في الرياضيات'],
  };
  const suggestions = () => suggestionsBy[subject] || suggestionsBy['عام'];
  const timeLabel = (ts) => ts ? new Date(ts).toLocaleTimeString('ar-EG',
    { hour: 'numeric', minute: '2-digit' }) : '';
  function save() {
    for (const k of Object.keys(chats)) chats[k] = chats[k].slice(-40);
    store.set('teacherChatsV2', chats); store.set('teacherSubject', subject); store.set('teacherMode', mode);
  }
  function remainingHTML() {
    if (aiBlocked)
      return '<span class="teacher-limit low">' +
        (aiBlockReason === 'off' ? 'المدرس مقفول دلوقتي من الإدارة' : 'استخدام المدرس موقوف لحسابك') + '</span>';
    const part = (label, rem, lim, lowAt) => lim === null || lim === undefined
      ? '<span class="teacher-limit">' + label + ' <b>مفتوحة</b></span>'
      : '<span class="teacher-limit' + ((rem === null ? lim : rem) <= lowAt ? ' low' : '') +
        '">باقي ' + label + ' <b>' + (rem === null ? lim : rem) + '</b> من ' + lim + '</span>';
    return part('كتابة', remaining.text, limits.text, 3) +
      part('صور', remaining.image, limits.image, 2);
  }
  function remainingLine() {
    if (aiUnlimited) return '👑 الـAI بدون حدود لحسابك.';
    if (mode === 'vent') return '🤍 الفضفضة بدون حد يومي.';
    const part = (label, rem, lim) => lim === null || lim === undefined
      ? label + ': غير محدود'
      : label + ': متبقي ' + (rem === null ? lim : rem) + ' من ' + lim + ' النهاردة';
    return '🧮 حد حل مسائل النهاردة — ' + part('نص', remaining.text, limits.text) +
      '، ' + part('صور', remaining.image, limits.image) + '.';
  }
  function msgHTML(m, tp, isLastModel) {
    const acts = m.role === 'model' && !m.error
      ? '<div class="teacher-acts"><button type="button" data-teacher-copy="' + m.id + '">نسخ الرد</button>' +
        (isLastModel && lastRequest && lastRequest.bucket === bucket()
          ? '<button type="button" data-teacher-regen="1">رد تاني</button>' : '') + '</div>'
      : m.error
        ? '<div class="teacher-acts"><button type="button" data-teacher-retry="' + m.id + '">حاول تاني</button></div>' : '';
    const time = m.ts ? '<small class="teacher-time">' + timeLabel(m.ts) + '</small>' : '';
    if (m.role === 'user')
      return '<div class="teacher-row user"><div class="teacher-bubble user">' +
        (m.thumb ? '<img class="teacher-msg-img" alt="صورة السؤال" src="' + m.thumb + '">' :
          m.imageName ? '<span class="teacher-img-tag">صورة مرفقة</span>' : '') +
        teacherReplyHTML(m.text, false) + time +
        (m.reaction ? '<span class="teacher-reaction" aria-label="رياكشن عبقرينو">' + m.reaction + '</span>' : '') +
        '</div></div>';
    return '<div class="teacher-row model"><img class="teacher-mini" alt="" src="' + esc(tp.avatarUrl) + '">' +
      '<div class="teacher-bubble model' + (m.error ? ' err' : '') + '">' +
      teacherReplyHTML(m.text, true) + time + acts + '</div></div>';
  }
  function draw(keepScroll) {
    const tp = teacherProfile();
    const list = msgs();
    const lastModelId = [...list].reverse().find(m => m.role === 'model' && !m.error)?.id;
    const oldChat = $('#teacherChat');
    const prevTop = oldChat ? oldChat.scrollTop : 0;
    const oldInput = $('#teacherInput');
    if (oldInput) draft = oldInput.value;
    const hadFocus = !!(oldInput && document.activeElement === oldInput);
    const selStart = hadFocus ? oldInput.selectionStart : null;
    const selEnd = hadFocus ? oldInput.selectionEnd : null;
    document.body.classList.add('teacher-expanded-open');
    const statusText = aiBlocked ? (aiBlockReason === 'off' ? 'مقفول دلوقتي من الإدارة' : 'موقوف لحسابك من الإدارة') : configured === null ? 'بنجهّز عبقرينو…' : configured ? 'متاح دلوقتي' : 'لسه محتاج تفعيل من الإدارة';
    main.innerHTML = '<div class="exact-screen teacher-screen teacher-expanded teacher-fullchat">' +
      '<header class="teacher-chat-head">' +
        '<button type="button" class="teacher-head-btn" id="teacherHome" aria-label="رجوع للرئيسية" title="رجوع">‹</button>' +
        '<div class="teacher-head-id"><div class="teacher-avatar-wrap"><img class="teacher-avatar" alt="' + esc(tp.name) + '" src="' + esc(tp.avatarUrl) + '"><i></i></div>' +
        '<div class="teacher-head-text"><b>' + nameWithBadge(tp) + '</b><small><span id="teacherStatus">' + statusText + '</span>' +
        '<span class="teacher-limits" id="teacherLimits">' + remainingHTML() + '</span></small></div></div>' +
        '<button type="button" class="teacher-head-btn teacher-new-head" id="teacherClear" aria-label="محادثة جديدة" title="محادثة جديدة">＋</button>' +
      '</header>' +
      '<div class="teacher-mode-actions">' +
        '<button type="button" class="tma-new" id="teacherNew">🆕 محادثة جديدة</button>' +
        '<button type="button" class="tma-switch" id="teacherSwitch">' +
          (mode === 'vent' ? '🧮 حوّل لحل المسائل' : '💬 حوّل للفضفضة') + '</button>' +
        '<button type="button" class="tma-home" id="teacherExit">🏠 القائمة الرئيسية (خروج)</button></div>' +
      '<div class="teacher-chat-tools">' +
        (mode === 'vent' ? '' : '<div class="teacher-subjects" role="tablist" aria-label="تخصص عبقرينو">' + subjects.map(x =>
          '<button type="button" class="teacher-subject' + (x === subject ? ' on' : '') + '" data-teacher-subject="' + esc(x) + '">' + esc(x) +
          ((chats[x] || []).length ? '<i>' + chats[x].length + '</i>' : '') + '</button>').join('') + '</div>') +
      '</div>' +
      '<section class="teacher-chat" id="teacherChat" aria-live="polite">' +
        (list.length ? list.map(m => msgHTML(m, tp, m.id === lastModelId)).join('')
          : '<div class="teacher-empty"><img alt="" src="' + esc(tp.avatarUrl) + '"><b>' + (mode === 'vent' ? '💬 أهلاً بيك في ركن الفضفضة 🤍' : '🧮 أهلاً بيك في قسم حل مسائل الثانوية العامة 📚') + '</b><small>' + (mode === 'vent'
              ? 'إزيك يا بطل؟ أنا هنا عشان أسمعك من غير أي أحكام. لو مخنوق من المذاكرة، حاسس بضغط، خايف من الامتحانات، أو بس عايز تحكي وتفضفض... اكتبلي أي حاجة حاسس بيها دلوقتي وأنا معاك 🫂'
              : 'ابعتلي أي مسألة أو سؤال كتابة أو صورة (فيزياء، كيمياء، رياضيات، أحياء، جيولوجيا، عربي، إنجليزي...) وهحلّهولك بالخطوات المنظمة + استبعاد الاختيارات الغلط + تريكة الامتحان بالعامية المصرية! 🔥') + '</small>' +
            '<small id="teacherRemainingLine">' + remainingLine() + '</small>' +
            (mode === 'vent' ? '' : '<div class="teacher-empty-suggestions">' + suggestions().map(x => '<button type="button" data-teacher-suggest="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div>') + '</div>') +
        (sending ? '<div class="teacher-row model"><img class="teacher-mini" alt="" src="' + esc(tp.avatarUrl) + '"><div class="teacher-bubble model' + (livePreview ? '' : ' teacher-typing') + '" id="teacherLive">' +
          (livePreview ? teacherReplyHTML(livePreview, true) + ' ▌'
            : '<span></span><span></span><span></span><em>' + esc(liveStatus || (mode === 'vent' ? '🤍 سامعك... ثواني بفكر معاك' : '🧮 جاري قراءة المسألة وحلها...')) + '</em>') +
          '</div></div>' : '') +
      '</section>' +
      '<div class="teacher-composer-wrap"><div id="teacherPreview"></div><div id="teacherErr"></div>' +
      '<form class="teacher-composer' + (voice.state !== 'idle' ? ' recording' : '') + '" id="teacherForm">' +
        '<div class="teacher-voice-bar" id="teacherVoiceBar" role="group" aria-label="تحويل الصوت لكلام">' +
          '<button type="button" class="tv-cancel" id="teacherVoiceCancel" aria-label="إلغاء التسجيل">✕</button>' +
          '<span class="tv-dot"></span><span class="tv-time" id="teacherVoiceTime">0:00</span>' +
          '<div class="tv-wave" id="teacherVoiceWave" aria-hidden="true">' +
            Array.from({ length: 28 }, () => '<i></i>').join('') + '</div>' +
          '<span class="tv-hint">بيسمع… الكلام هيتكتب في الخانة</span>' +
          '<button type="button" class="tv-send" id="teacherVoiceSend" aria-label="خلصت، خلي الكلام مكتوب">' + icon('send') + '</button>' +
        '</div>' +
        '<label class="teacher-attach" title="إرفاق صورة سؤال" aria-label="إرفاق صورة">' + icon('image') +
          '<input id="teacherImage" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>' +
        '<textarea id="teacherInput" rows="1" maxlength="4000" enterkeyhint="send" autocomplete="off" autocorrect="on" placeholder="' + (mode === 'vent' ? 'احكيلي مالك يا بطل…' : 'اسأل ' + esc(tp.name) + '…') + '">' + esc(draft) + '</textarea>' +
        '<button type="button" class="teacher-mic" id="teacherMic" aria-label="حوّل صوتك لكلام: دوس أو اضغط مطولًا" title="اتكلم والكلام هيتكتب في الخانة"' + (sending ? ' disabled' : '') + '>' + icon('mic') + '</button>' +
        '<button class="teacher-send" id="teacherSend" type="submit" aria-label="إرسال"' + (sending ? ' disabled' : '') + '>' + icon('send') + '</button></form></div>' +
      '</div>';
    wire();
    const chat = $('#teacherChat');
    if (chat) chat.scrollTop = keepScroll ? prevTop : chat.scrollHeight;
    const input = $('#teacherInput');
    if (input && draft) { input.style.height = 'auto'; input.style.height = Math.min(120, input.scrollHeight) + 'px'; }
    if (input && hadFocus && voice.state === 'idle') {
      input.focus({ preventScroll: true });
      try { input.setSelectionRange(selStart, selEnd); } catch {}
    }
    renderVoiceUI();
  }
  function showPreview() {
    const box = $('#teacherPreview'); if (!box) return;
    box.innerHTML = pendingImage
      ? '<div class="teacher-preview"><img alt="الصورة المرفقة" src="' + pendingImage.preview + '"><span>' + esc(pendingImage.name) + '</span><button type="button" id="teacherRemoveImage">شيل الصورة</button></div>' : '';
    const rm = $('#teacherRemoveImage');
    if (rm) rm.onclick = () => { pendingImage = null; showPreview(); };
  }
  async function compressImage(file) {
    if (!file || !['image/png','image/jpeg','image/webp'].includes(file.type)) throw new Error('اختار صورة PNG أو JPG أو WebP');
    if (file.size > 12 * 1024 * 1024) throw new Error('الصورة كبيرة جدًا، اختار صورة أصغر');
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = url; });
      const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      let quality = 0.9, dataUrl = canvas.toDataURL('image/jpeg', quality);
      while (dataUrl.length > 520_000 && quality > 0.62) { quality -= 0.07; dataUrl = canvas.toDataURL('image/jpeg', quality); }
      if (dataUrl.length > 3_600_000) throw new Error('الصورة لسه كبيرة، قرّب الكاميرا على السؤال وصوّر تاني');
      /* small thumbnail kept in history so the student sees what they sent */
      const tScale = Math.min(1, 720 / Math.max(canvas.width, canvas.height));
      const tc = document.createElement('canvas');
      tc.width = Math.max(1, Math.round(canvas.width * tScale));
      tc.height = Math.max(1, Math.round(canvas.height * tScale));
      tc.getContext('2d').drawImage(canvas, 0, 0, tc.width, tc.height);
      let thumb = tc.toDataURL('image/jpeg', 0.82);
      if (thumb.length > 85000) thumb = '';
      return { mimeType: 'image/jpeg', data: dataUrl.split(',')[1], preview: dataUrl, thumb, name: file.name || 'صورة سؤال' };
    } finally { URL.revokeObjectURL(url); }
  }
  async function ask(req, replaceModelId) {
    if (sending) return;
    sending = true;
    liveStatus = req.image ? '🖼️ جاري رفع الصورة وقراءتها...'
      : req.mode === 'vent' ? '🤍 سامعك... ثواني بفكر معاك'
      : '🧮 جاري قراءة المسألة وحلها...';
    livePreview = '';
    draw();
    /* hm smooth streaming: steady rAF reveal of the live bubble only.
       Text grows at a constant pace, the chat is never re-rendered per
       chunk, and scrolling only follows when the student is already
       near the bottom (reading above is never yanked down). */
    let targetText = '', shownLen = 0, liveRaf = 0, lastPaintAt = 0;
    const nearBottom = (chat) =>
      !chat || chat.scrollHeight - chat.scrollTop - chat.clientHeight < 160;
    const paintLiveNow = () => {
      const el = $('#teacherLive'); if (!el) return;
      const chat = $('#teacherChat');
      const pinned = nearBottom(chat);
      if (shownLen > 0) {
        el.classList.remove('teacher-typing');
        el.innerHTML = teacherReplyHTML(targetText.slice(0, shownLen), true) +
          '<span class="teacher-caret">▌</span>';
      } else {
        el.innerHTML = '<span></span><span></span><span></span><em>' + esc(liveStatus) + '</em>';
      }
      if (chat && pinned) chat.scrollTop = chat.scrollHeight;
    };
    const liveFrame = (ts) => {
      liveRaf = 0;
      if (ts - lastPaintAt < 33 && shownLen < targetText.length) {
        liveRaf = requestAnimationFrame(liveFrame); return;
      }
      lastPaintAt = ts;
      if (shownLen < targetText.length) {
        const remaining = targetText.length - shownLen;
        shownLen = Math.min(targetText.length,
          shownLen + Math.min(28, Math.max(3, Math.ceil(remaining / 16))));
        livePreview = targetText.slice(0, shownLen);
        paintLiveNow();
      }
      if (shownLen < targetText.length) liveRaf = requestAnimationFrame(liveFrame);
    };
    const paintLive = () => {
      if (!targetText) { paintLiveNow(); return; }
      if (!liveRaf) liveRaf = requestAnimationFrame(liveFrame);
    };
    const waitReveal = async (full) => {
      targetText = full; paintLive();
      const t0 = Date.now();
      while (shownLen < targetText.length && Date.now() - t0 < 5000)
        await new Promise(r => setTimeout(r, 40));
      shownLen = targetText.length; livePreview = targetText; paintLiveNow();
    };
    try {
      if (!store.get('sessionToken', '') && window.__sessionTick) await window.__sessionTick(false);
      const headers = { 'Content-Type': 'application/json', 'x-qbank-device': deviceId };
      const tok = store.get('sessionToken', '');
      if (tok) headers['x-qbank-session'] = tok;
      const r = await fetch('/api/ai-teacher/chat', { method: 'POST', headers,
        body: JSON.stringify({ message: req.text, subject: req.subject, mode: req.mode, stream: true,
          image: req.image ? { mimeType: req.image.mimeType, data: req.image.data } : null,
          audio: null }) });
      let d = null;
      if ((r.headers.get('content-type') || '').includes('text/event-stream') && r.body) {
        const reader = r.body.getReader(), dec = new TextDecoder();
        let buf = '';
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          let ix;
          while ((ix = buf.indexOf('\n\n')) >= 0) {
            const line = buf.slice(0, ix).trim(); buf = buf.slice(ix + 2);
            if (!line.startsWith('data:')) continue;
            let ev; try { ev = JSON.parse(line.slice(5).trim()); } catch { continue; }
            if (ev.type === 'status') { liveStatus = ev.text || liveStatus; paintLive(); }
            else if (ev.type === 'delta') { if (ev.text) targetText = ev.text; paintLive(); }
            else if (ev.type === 'final') d = ev;
            else if (ev.type === 'error')
              throw Object.assign(new Error(ev.error || 'حصلت مشكلة، حاول تاني'), { data: ev });
          }
        }
        if (!d) throw new Error('❌ موصلش رد، جرب تبعت تاني.');
      } else {
        d = await r.json().catch(() => null);
        if (!r.ok) throw Object.assign(new Error((d && d.error) || 'حصلت مشكلة، حاول تاني'),
          { status: r.status, data: d });
      }
      configured = true;
      applyLimitState(d);
      /* gradual reveal: if the streamed preview is behind the final
         text, type the rest in smoothly instead of dumping it at once */
      const fullText = String(d.reply || '');
      if (fullText) await waitReveal(fullText);
      const reply = { id: 'm' + Date.now().toString(36), role: 'model',
        text: d.reply || '❌ موصلش رد، جرب تبعت تاني.', ts: Date.now() };
      const list = chats[req.bucket] || (chats[req.bucket] = []);
      if (replaceModelId) {
        const ix = list.findIndex(m => m.id === replaceModelId);
        if (ix >= 0) list.splice(ix, 1);
      }
      list.push(reply);
      sending = false; liveStatus = ''; livePreview = ''; save(); draw();
    } catch (e) {
      const rawMsg = String((e && e.message) || '');
      const netErr = /network error|failed to fetch|load failed|networkerror/i.test(rawMsg);
      /* connection dropped before any reply text: retry once quietly */
      if (netErr && !req.__retried && !livePreview) {
        sending = false; liveStatus = ''; livePreview = '';
        await new Promise(r => setTimeout(r, 1500));
        return ask({ ...req, __retried: true }, replaceModelId);
      }
      if (e && e.data && e.data.code === 'AI_NOT_CONFIGURED') configured = false;
      if (e && e.data) applyLimitState(e.data);
      const list = chats[req.bucket] || (chats[req.bucket] = []);
      list.push({ id: 'e' + Date.now().toString(36), role: 'model', error: true, ts: Date.now(),
        text: netErr ? '❌ الاتصال اتقطع قبل ما يوصل الرد. دوس «حاول تاني» أو ابعت تاني بعد لحظة.'
          : (rawMsg || 'حصلت مشكلة، حاول تاني') });
      sending = false; liveStatus = ''; livePreview = ''; save(); draw();
    }
  }
  /* ---- keyboard/viewport stability ----
     interactive-widget=resizes-content (index.html) makes Android resize the
     layout with the keyboard; visualViewport vars pin the expanded chat to
     the visible area on iOS/Telegram where the layout does not resize.
     Updates are rAF-throttled and only applied on real change, so the
     composer does not jitter while the keyboard animates. */
  function syncTeacherViewport() {
    const vv = window.visualViewport;
    const h = vv ? vv.height : window.innerHeight;
    const top = vv ? vv.offsetTop : 0;
    const rootEl = document.documentElement;
    const prevH = parseFloat(rootEl.style.getPropertyValue('--teacher-vh')) || 0;
    if (Math.abs(prevH - h) > 1) rootEl.style.setProperty('--teacher-vh', h + 'px');
    const prevTop = parseFloat(rootEl.style.getPropertyValue('--teacher-vv-top')) || 0;
    if (Math.abs(prevTop - top) > 1) rootEl.style.setProperty('--teacher-vv-top', top + 'px');
    const kb = current === 'teacher' && (window.innerHeight - h - top) > 120;
    document.body.classList.toggle('teacher-keyboard-open', kb);
  }
  if (window.__teacherVVHandler && window.visualViewport) {
    window.visualViewport.removeEventListener('resize', window.__teacherVVHandler);
    window.visualViewport.removeEventListener('scroll', window.__teacherVVHandler);
  }
  let vvRaf = 0;
  window.__teacherVVHandler = () => {
    if (vvRaf) return;
    vvRaf = requestAnimationFrame(() => { vvRaf = 0; syncTeacherViewport(); });
  };
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', window.__teacherVVHandler);
    window.visualViewport.addEventListener('scroll', window.__teacherVVHandler);
  }
  syncTeacherViewport();

  /* ---- Dictation only (tap or press-and-hold) ----
     SpeechRecognition writes interim + final text straight into the input.
     There is deliberately no MediaRecorder/audio-file fallback: unsupported
     browsers get a clear message and nothing is sent. */
  function voiceTimeLabel(ms) {
    const sec = Math.floor(ms / 1000);
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }
  function renderVoiceUI() {
    const form = $('#teacherForm'); if (!form) return;
    form.classList.toggle('recording', voice.state !== 'idle');
    const hint = form.querySelector('.tv-hint');
    if (hint) hint.textContent = voice.hold
      ? 'سيب عشان يوقف، والكلام هيفضل مكتوب'
      : 'بيسمع… الكلام هيتكتب في الخانة';
    paintWave();
  }
  function paintWave() {
    const wave = $('#teacherVoiceWave'); if (!wave) return;
    const bars = wave.children;
    const t = voice.state === 'recording' ? (Date.now() - voice.t0) / 180 : 0;
    for (let i = 0; i < bars.length; i++) {
      const lv = voice.state === 'recording'
        ? 0.25 + 0.55 * Math.abs(Math.sin(t + i * 0.72)) : 0;
      bars[i].style.height = Math.max(4, Math.min(34, 4 + lv * 34)) + 'px';
    }
    const time = $('#teacherVoiceTime');
    if (time && voice.state === 'recording')
      time.textContent = voiceTimeLabel(Date.now() - voice.t0);
  }
  function setVoiceInput(text, focus) {
    draft = String(text || '').slice(0, 4000);
    const input = $('#teacherInput');
    if (!input) return;
    input.value = draft;
    input.style.height = 'auto';
    input.style.height = Math.min(120, input.scrollHeight) + 'px';
    if (focus) {
      input.focus({ preventScroll: true });
      try { input.setSelectionRange(input.value.length, input.value.length); } catch {}
    }
  }
  function voiceDraftText() {
    const spoken = (voice.finalTranscript + ' ' + voice.interimTranscript)
      .replace(/\s+/g, ' ').trim();
    if (!spoken) return voice.baseDraft;
    return (voice.baseDraft ? voice.baseDraft.replace(/\s+$/, '') + ' ' : '') + spoken;
  }
  function showVoiceError(message) {
    const err = $('#teacherErr');
    if (err) err.innerHTML = errBox(new Error(message));
  }
  function startVoice(hold) {
    if (sending || voice.state !== 'idle') return;
    const err = $('#teacherErr'); if (err) err.innerHTML = '';
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showVoiceError('المايك مش متاح هنا. اكتب سؤالك في الخانة.');
      return;
    }
    const input = $('#teacherInput');
    voice.baseDraft = input ? input.value : draft;
    voice.finalTranscript = ''; voice.interimTranscript = '';
    voice.cancelled = false; voice.error = ''; voice.acceptResults = true;
    voice.hold = !!hold; voice.t0 = Date.now();
    let rec;
    try {
      rec = new SR();
      rec.lang = 'ar-EG';
      rec.interimResults = true;
      rec.continuous = true;
      rec.maxAlternatives = 1;
      rec.onresult = (ev) => {
        if (voice.sr !== rec || voice.cancelled || !voice.acceptResults) return;
        let finalText = '', interimText = '';
        for (let i = 0; i < ev.results.length; i++) {
          const text = String(ev.results[i][0]?.transcript || '').trim();
          if (!text) continue;
          if (ev.results[i].isFinal) finalText += text + ' ';
          else interimText += text + ' ';
        }
        voice.finalTranscript = finalText.trim();
        voice.interimTranscript = interimText.trim();
        setVoiceInput(voiceDraftText(), false);
      };
      rec.onerror = (ev) => {
        if (voice.sr !== rec || voice.cancelled) return;
        const code = String(ev?.error || '');
        if (code === 'aborted') return;
        voice.error = code === 'not-allowed' || code === 'service-not-allowed'
          ? 'اسمح باستخدام المايك عشان كلامك يتكتب في الخانة.'
          : code === 'no-speech'
            ? 'ما سمعتش كلام واضح. جرّب تاني واتكلم قريب من المايك، أو اكتب سؤالك.'
            : 'المايك وقف. اكتب سؤالك في الخانة.';
        finishVoice(true);
      };
      rec.onend = () => {
        if (voice.sr !== rec) return;
        voice.sr = null; voice.acceptResults = false;
        if (voice.state === 'recording' && !voice.cancelled) finishVoice(true);
      };
      voice.sr = rec;
      voice.state = 'recording';
      rec.start();
    } catch {
      voice.sr = null; voice.state = 'idle'; voice.acceptResults = false;
      renderVoiceUI();
      showVoiceError('المايك مش متاح هنا دلوقتي. اكتب سؤالك في الخانة.');
      return;
    }
    if (input) input.blur();
    renderVoiceUI();
    clearInterval(voice.timer);
    voice.timer = setInterval(() => {
      paintWave();
      if (Date.now() - voice.t0 >= 60000) finishVoice(true);
    }, 250);
  }
  function finishVoice(keep) {
    if (voice.state !== 'recording') return;
    const hadSpeech = !!(voice.finalTranscript || voice.interimTranscript);
    voice.state = 'idle';
    voice.cancelled = !keep;
    voice.acceptResults = !!keep; /* keep a late final result, never audio */
    clearInterval(voice.timer);
    const rec = voice.sr;
    if (rec) { try { rec.stop(); } catch {} }
    if (!keep) setVoiceInput(voice.baseDraft, true);
    else {
      setVoiceInput(voiceDraftText(), true);
      if (voice.error) showVoiceError(voice.error);
      else if (!hadSpeech)
        showVoiceError('ما سمعتش كلام واضح. جرّب تاني، أو اكتب سؤالك في الخانة.');
    }
    renderVoiceUI();
  }
  /* Leaving the teacher screen cancels any recording in progress. */
  const voiceGuard = setInterval(() => {
    if (current === 'teacher') return;
    clearInterval(voiceGuard);
    document.body.classList.remove('teacher-keyboard-open');
    document.body.classList.remove('teacher-expanded-open');
    if (voice.state === 'recording') finishVoice(false);
  }, 800);
  function wire() {
    main.querySelectorAll('[data-teacher-subject]').forEach(b => b.onclick = () => {
      if (sending) return;
      subject = b.dataset.teacherSubject; save(); draw(); touchSession(false);
    });
    main.querySelectorAll('[data-teacher-suggest]').forEach(b => b.onclick = () => {
      const i = $('#teacherInput'); if (!i) return;
      i.value = b.dataset.teacherSuggest; i.focus();
      i.style.height = 'auto'; i.style.height = Math.min(120, i.scrollHeight) + 'px';
    });
    main.querySelectorAll('[data-teacher-copy]').forEach(b => b.onclick = async () => {
      const m = msgs().find(x => x.id === b.dataset.teacherCopy); if (!m) return;
      const plain = m.text.replace(/\*\*/g, '').replace(/^>\s?/gm, '');
      try { await navigator.clipboard.writeText(plain); b.textContent = 'اتنسخ ✓'; }
      catch {
        const ta = document.createElement('textarea');
        ta.value = plain; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); b.textContent = 'اتنسخ ✓'; } catch { b.textContent = 'معرفش أنسخ'; }
        ta.remove();
      }
      setTimeout(() => { b.textContent = 'نسخ الرد'; }, 1600);
    });
    main.querySelectorAll('[data-teacher-regen]').forEach(b => b.onclick = () => {
      if (!lastRequest || sending) return;
      const lastModel = [...msgs()].reverse().find(m => m.role === 'model' && !m.error);
      ask(lastRequest, lastModel && lastModel.id);
    });
    main.querySelectorAll('[data-teacher-retry]').forEach(b => b.onclick = () => {
      if (sending) return;
      const list = msgs();
      const ix = list.findIndex(m => m.id === b.dataset.teacherRetry);
      if (ix >= 0) list.splice(ix, 1);
      if (lastRequest && lastRequest.bucket === bucket()) { save(); ask(lastRequest); }
      else { save(); draw(); const i = $('#teacherInput'); if (i) i.focus(); }
    });
    const expandBtn = $('#teacherExpand');
    if (expandBtn) expandBtn.onclick = () => { expanded = true; draw(); const i = $('#teacherInput'); if (i) i.focus(); };
    const collapseBtn = $('#teacherCollapse');
    if (collapseBtn) collapseBtn.onclick = () => { expanded = false; draw(); };
    const clear = $('#teacherClear');
    if (clear) clear.onclick = () => {
      if (sending) return;
      chats[bucket()] = [{ id: 'm' + Date.now().toString(36), role: 'model', ts: Date.now(),
        text: mode === 'vent' ? '🆕 تمام، بدأنا صفحة جديدة في الفضفضة! احكيلي مالك 🤍'
          : '🆕 تمام، بدأنا محادثة جديدة لحل المسائل! ابعت مسألتك أو صورتها 🧮' }];
      pendingImage = null;
      if (lastRequest && lastRequest.bucket === bucket()) lastRequest = null;
      save(); draw(); touchSession(true);
    };
    const newBtn = $('#teacherNew');
    if (newBtn) newBtn.onclick = () => { const c = $('#teacherClear'); if (c) c.click(); };
    const exitBtn = $('#teacherExit');
    if (exitBtn) exitBtn.onclick = () => go('home');
    const switchBtn = $('#teacherSwitch');
    if (switchBtn) switchBtn.onclick = () => {
      if (sending) return;
      mode = mode === 'vent' ? 'solve' : 'vent';
      pendingImage = null; save(); draw(); touchSession(false);
    };
    const homeBtn = $('#teacherHome');
    if (homeBtn) homeBtn.onclick = () => { if (window.__qbankBack) window.__qbankBack(); else go('home'); };
    const file = $('#teacherImage');
    if (file) file.onchange = async () => {
      try { pendingImage = file.files[0] ? await compressImage(file.files[0]) : null; showPreview(); }
      catch (e) { const err = $('#teacherErr'); if (err) err.innerHTML = errBox(e); }
      file.value = '';
    };
    const input = $('#teacherInput');
    if (input) input.oninput = () => { draft = input.value; input.style.height = 'auto'; input.style.height = Math.min(120, input.scrollHeight) + 'px'; };
    /* dictation: tap = listen until Done/cancel; hold = listen, release to
       stop. Either way the transcript stays in the input for review. */
    const mic = $('#teacherMic');
    if (mic) {
      mic.oncontextmenu = (ev) => ev.preventDefault();
      mic.onpointerdown = (ev) => {
        ev.preventDefault();
        if (sending || voice.state !== 'idle') return;
        try { mic.setPointerCapture(ev.pointerId); } catch {}
        startVoice(true);
      };
      const release = () => {
        if (voice.state !== 'recording' || !voice.hold) return;
        if (Date.now() - voice.t0 >= 380) finishVoice(true);
        else { voice.hold = false; renderVoiceUI(); } /* quick tap: stay recording */
      };
      mic.onpointerup = release;
      mic.onpointercancel = release;
    }
    const vSend = $('#teacherVoiceSend');
    if (vSend) vSend.onclick = () => finishVoice(true);
    const vCancel = $('#teacherVoiceCancel');
    if (vCancel) vCancel.onclick = () => finishVoice(false);
    if (input) {
      input.onfocus = () => {
        syncTeacherViewport();
        /* one gentle settle: only scroll if the composer is actually
           hidden behind the keyboard, never on every keystroke */
        setTimeout(() => {
          const form2 = $('#teacherForm'); if (!form2 || current !== 'teacher') return;
          const vvH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
          const r = form2.getBoundingClientRect();
          if (r.bottom > vvH - 4 && !expanded)
            form2.scrollIntoView({ block: 'end', behavior: 'auto' });
          const chat = $('#teacherChat');
          if (chat) chat.scrollTop = chat.scrollHeight;
        }, 320);
      };
      input.onblur = () => setTimeout(syncTeacherViewport, 60);
    }
    const form = $('#teacherForm');
    if (form) form.onsubmit = async (ev) => {
      ev.preventDefault(); if (sending) return;
      const text = input.value.trim();
      if (!text && !pendingImage) return;
      const image = pendingImage;
      msgs().push({ id: 'u' + Date.now().toString(36), role: 'user', ts: Date.now(),
        text: text || '📷 صورة سؤال',
        reaction: mode === 'vent' ? '❤️' : '🔥',
        imageName: image ? image.name : '', thumb: image ? image.thumb : '' });
      lastRequest = { text, subject, mode, bucket: bucket(), image };
      pendingImage = null; draft = ''; input.value = ''; input.style.height = 'auto'; save();
      ask(lastRequest);
    };
    showPreview();
  }
  save(); draw(); touchSession(false);
  try {
    const d = await api('/api/ai-teacher/status');
    configured = !!d.configured;
    applyLimitState(d);
    if (d.profile) setTeacherProfile(d.profile);
    if (current === 'teacher' && !sending) draw(true);
  } catch {}
}
VIEWS.teacher = viewTeacher;



/* ================= back navigation (Telegram + APK + browser) =================
   The SPA previously changed sections without creating history entries
   and never enabled Telegram's BackButton, so Android/Telegram back
   closed the whole Mini App/APK from challenges and every section.
   Now home is the root history entry, each section gets its own entry,
   and back walks the in-app stack (challenges opened from home returns
   home; nested sections return to the previous section, then home).
   Telegram's native back button is shown outside home and drives the
   same stack. Overlays close first, and back during a running
   quiz/challenge goes through the existing active-test guard: staying
   restores the history position, leaving cancels then navigates. */
(function backNavigation() {
  const goInner = go;
  const homeEntry = { view: 'home', arg: null };
  let stack = [homeEntry];
  let index = 0;
  let currentEntry = homeEntry;
  let suppressPop = 0;

  const normalize = (view, arg) => ({
    view: (view === 'support' || view === 'ai') ? 'teacher' : String(view || 'home'),
    arg: arg == null ? null : String(arg),
  });
  const sameEntry = (a, b) => !!a && !!b && a.view === b.view && a.arg === b.arg;
  const stateFor = (entry, i) => ({ qbankNav: 1, view: entry.view, arg: entry.arg, index: i });
  const replaceEntry = (entry, i) => {
    try { history.replaceState(stateFor(entry, i), '', location.href); } catch {}
  };
  const pushEntry = (entry, i) => {
    try { history.pushState(stateFor(entry, i), '', location.href); } catch {}
  };

  /* Topmost transient layer, if any. Returns its close action. The
     forced-subscribe overlay is intentionally not dismissible by back. */
  function topOverlayClose() {
    if (examGuard) return () => {
      const g = examGuard; closeExamGuard(); if (g && g.onStay) g.onStay();
    };
    if (document.getElementById('fsubOverlay')) return () => {};
    const img = document.querySelector('.img-zoom [data-z="close"]');
    if (img) return () => img.click();
    const calc = document.querySelector('#calcOverlay.on #calcClose');
    if (calc) return () => calc.click();
    const crop = document.querySelector('.crop-overlay #cropCancel');
    if (crop) return () => crop.click();
    const cert = document.querySelector('#certOverlay #certClose');
    if (cert) return () => cert.click();
    const onboarding = document.querySelector('.onboarding-overlay:not(#fsubOverlay) .onboarding-skip');
    if (onboarding) return () => onboarding.click();
    if (document.body.classList.contains('chess-immersive')) return () => {
      const btn = document.getElementById('chessFull');
      if (btn) btn.click();
      else {
        document.body.classList.remove('chess-immersive');
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      }
    };
    return null;
  }
  function closeTransientOverlays(targetView) {
    document.querySelectorAll('.img-zoom [data-z="close"]').forEach(b => b.click());
    const calc = document.querySelector('#calcOverlay.on #calcClose');
    if (calc) calc.click();
    const crop = document.querySelector('.crop-overlay #cropCancel');
    if (crop) crop.click();
    const cert = document.querySelector('#certOverlay #certClose');
    if (cert) cert.click();
    const onboarding = document.querySelector('.onboarding-overlay:not(#fsubOverlay) .onboarding-skip');
    if (onboarding) onboarding.click();
    if (targetView !== 'games' && document.body.classList.contains('chess-immersive')) {
      document.body.classList.remove('chess-immersive');
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    }
  }

  /* One fixed back button, same spot on every internal page
     (top inline-start), always exactly one step back. In-page back
     buttons are hidden by CSS while this is on so there is never a
     second, differently-placed back control. */
  const fixedBack = document.createElement('button');
  fixedBack.type = 'button';
  fixedBack.id = 'qbFixedBack';
  fixedBack.setAttribute('aria-label', 'رجوع');
  fixedBack.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  fixedBack.hidden = true;
  document.body.appendChild(fixedBack);
  fixedBack.addEventListener('click', () => handleBack());
  function syncTelegramBack() {
    const canBack = current !== 'applogin' && (index > 0 || current !== 'home' || !!topOverlayClose());
    fixedBack.hidden = !canBack;
    document.body.classList.toggle('qb-has-fixed-back', canBack);
    try {
      if (!tg || !tg.BackButton) return;
      if (canBack) tg.BackButton.show();
      else tg.BackButton.hide();
    } catch {}
  }

  function commit(entry) {
    currentEntry = entry;
    if (sameEntry(stack[index], entry)) {
      stack[index] = entry;
      replaceEntry(entry, index);
      return;
    }
    stack = stack.slice(0, index + 1);
    stack.push(entry);
    index++;
    pushEntry(entry, index);
  }

  function perform(view, arg, opts) {
    opts = opts || {};
    const entry = normalize(view, arg);
    const blocked = (needsAppLogin() && entry.view !== 'admin') ||
      (typeof maintenanceOn !== 'undefined' && maintenanceOn && entry.view !== 'admin');
    const proceed = () => {
      closeTransientOverlays(entry.view);
      goInner(view, arg);
      if (!blocked) {
        if (opts.fromPop) {
          stack[index] = entry;
          currentEntry = entry;
        } else commit(entry);
      }
      syncTelegramBack();
    };
    if (!blocked && activeTest && entry.view !== current) {
      showExamGuard(proceed, opts.onStay);
      syncTelegramBack();
      return;
    }
    proceed();
  }

  go = function (view, arg) { perform(view, arg); };
  window.go = go;
  window.__qbankNavState = () => ({
    current, index, stack: stack.map(e => ({ view: e.view, arg: e.arg })),
  });

  function handleBack() {
    const close = topOverlayClose();
    if (close) { close(); syncTelegramBack(); return; }
    /* Quiz-setup internal step: one back = previous setup step. */
    const setupBack = document.getElementById('setupBack');
    if (setupBack) { setupBack.click(); syncTelegramBack(); return; }
    /* Exactly one step back to the previous page, even from home when
       home was reached from a section. Only the root home (index 0)
       has nowhere to go back to inside the platform. */
    if (index > 0) { try { history.back(); return; } catch {} }
    if (current !== 'home') perform('home');
  }
  window.__qbankBack = handleBack;
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-back-step]');
    if (b) { e.preventDefault(); handleBack(); }
  });

  window.addEventListener('popstate', (e) => {
    if (suppressPop > 0) { suppressPop--; syncTelegramBack(); return; }
    /* Back first dismisses a modal/immersive layer and stays in the
       section underneath (restore the entry we just popped from). */
    const close = topOverlayClose();
    if (close) {
      close();
      suppressPop++;
      try { history.forward(); } catch { suppressPop--; }
      syncTelegramBack();
      return;
    }
    const st = e.state;
    if (!st || !st.qbankNav) {
      if (current !== 'home') {
        stack = [homeEntry]; index = 0; currentEntry = homeEntry;
        replaceEntry(homeEntry, 0);
        closeTransientOverlays('home');
        goInner('home');
      }
      syncTelegramBack();
      return;
    }
    const entry = normalize(st.view, st.arg);
    const previousIndex = index;
    const targetIndex = Number.isInteger(st.index) ? st.index : Math.max(0, index - 1);
    index = targetIndex;
    stack[index] = entry;
    if (sameEntry(entry, currentEntry) && entry.view === current) {
      syncTelegramBack();
      return;
    }
    perform(entry.view, entry.arg, {
      fromPop: true,
      onStay: () => {
        /* Student chose to keep solving: put the browser position back
           on the test entry so the next back asks again instead of
           silently exiting or skipping a section. */
        index = previousIndex;
        if (previousIndex === targetIndex) return;
        suppressPop++;
        try {
          if (previousIndex > targetIndex) history.forward();
          else history.back();
        } catch { suppressPop--; }
      },
    });
  });

  /* Seed home as the root entry before the deferred start() navigation,
     so even a deep link straight into challenges/games/chat has home
     underneath it for the first back press. */
  replaceEntry(homeEntry, 0);
  try {
    if (tg && tg.BackButton && tg.BackButton.onClick) tg.BackButton.onClick(handleBack);
  } catch {}
  syncTelegramBack();
  window.addEventListener('pageshow', syncTelegramBack);
  document.addEventListener('click', () => setTimeout(syncTelegramBack, 0), true);
  new MutationObserver(() => syncTelegramBack())
    .observe(document.body, { childList: true });
})();

/* ===== X spec desktop 3-column rails (mobile untouched, home order normal) ===== */
(function xDesktopRails() {
  if (document.getElementById('xRailNav')) return;
  const nav = document.createElement('aside');
  nav.id = 'xRailNav'; nav.className = 'x-rail x-rail-nav'; nav.setAttribute('aria-label', 'تنقل QuizGiant');
  nav.innerHTML = '<div class="x-rail-brand"><b>QuizGiant</b><small>منصتي التعليمية</small></div>' +
    [['home','الرئيسية'],['quiz','استكشف المواد'],['notifications','الإشعارات'],['chat','الرسائل'],
     ['summaries','المحفوظات والملخصات'],['duel','التحديات والمجموعات'],['profile','الملف الشخصي']]
    .map(x => '<button type="button" class="x-rail-link" data-go="' + x[0] + '">' + x[1] + '</button>').join('') +
    '<button type="button" class="x-rail-post" data-go="profile">انشر سؤال / ملخص</button>';
  const side = document.createElement('aside');
  side.id = 'xRailSide'; side.className = 'x-rail x-rail-side';
  side.innerHTML = '<label class="x-rail-search"><input id="xRailSearch" type="search" placeholder="ابحث عن مواد، معلمين، أو أسئلة…"></label>' +
    '<section class="x-rail-card"><h3>ماذا يحدث في التعليم</h3>' +
    [['الترند في مصر · فيزياء','#ثانوية_عامة_2027'],['تعليم','#توقعات_الامتحان'],['مادة الكهربية','#فيزياء_الكهربية']]
    .map(x => '<button type="button" class="x-trend" data-go="quiz"><small>' + x[0] + '</small><b>' + x[1] + '</b></button>').join('') +
    '</section><section class="x-rail-card"><h3>مقترح للمتابعة</h3><div id="xRailSuggested"><p class="muted">افتح لوحة الشرف وشوف نخبة الطلاب.</p>' +
    '<button type="button" class="btn cyan small" data-go="leaderboard">لوحة الشرف</button></div></section>';
  document.body.appendChild(nav); document.body.appendChild(side);
  const search = side.querySelector('#xRailSearch');
  if (search) search.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && window.go) go('quiz');
  });
})();

/* ===== X drawer + dedicated settings page 2026-12-16 ===== */
(function qbDrawerSettings() {
  const ic = {
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>',
    badge:'<path d="M12 2l2.4 2.1 3.1-.5 1 3 3 1-.5 3.1L23 13l-2 2.3.5 3.1-3 1-1 3-3.1-.5L12 24l-2.4-2.1-3.1.5-1-3-3-1 .5-3.1L1 13l2-2.3-.5-3.1 3-1 1-3 3.1.5z" transform="scale(.92)"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.8-5.5 6.5-5.5s5.5 2 6.5 5.5"/><circle cx="17.5" cy="9" r="2.8"/><path d="M16 14.7c2.4.3 4.3 2 5.2 4.8"/>',
    bookmark:'<path d="M6 3h12v18l-6-4.5L6 21z"/>',
    list:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    rocket:'<path d="M12 15c5-4 7-9 7-12-3 0-8 2-12 7l-3 7 7-3z"/><circle cx="14.5" cy="9.5" r="1.8"/><path d="M5 15c-1.5 1-2.5 4-2.5 6 2 0 5-1 6-2.5"/>',
    gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
    bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
    lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    palette:'<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r=".8" fill="currentColor"/><circle cx="12" cy="7.5" r=".8" fill="currentColor"/><circle cx="15.5" cy="10" r=".8" fill="currentColor"/><path d="M12 21c4 0 2-4 5-4"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.5 2.5 0 1 1 12 12v1.5"/><circle cx="12" cy="17" r=".8" fill="currentColor"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'};
  const svg = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic[k] + '</svg>';
  const ownPhoto = (prof) => safePhoto(prof && (prof.photo || prof.avatar)) ||
    safePhoto(profileCache && profileCache.photo) || safePhoto(me.photo) ||
    safePhoto(profileImgBackup().photo);
  const ownAvatarHTML = (prof, cls) =>
    avatarHTML(ownPhoto(prof), (prof && prof.name) || me.name, cls || 'avatar-md');
  /* drawer */
  const overlay = document.createElement('div'); overlay.className = 'qb-drawer-overlay';
  const drawer = document.createElement('aside'); drawer.className = 'qb-drawer'; drawer.setAttribute('aria-label', 'القائمة الجانبية');
  document.body.appendChild(overlay); document.body.appendChild(drawer);
  let drawerProf = null;
  const closeDrawer = () => { drawer.classList.remove('on'); overlay.classList.remove('on'); };
  const renderDrawer = () => {
    const prof = drawerProf || {};
    const following = prof.followingCount || 0, followers = prof.followersCount || prof.followers || 0;
    drawer.innerHTML =
      '<div class="qb-drawer-avatar">' + ownAvatarHTML(prof, 'avatar-md') + '</div>' +
      '<div class="qb-drawer-name">' + esc(prof.name || me.name || 'طالب') + '</div>' +

      '<div class="qb-drawer-follow"><span><b>' + fmt(following) + '</b> متابعة</span>' +
      '<span><b>' + fmt(followers) + '</b> متابِعون</span></div><hr>' +
      [['profile','user','الملف الشخصي',''],['quiz','list','اختبر نفسك',''],
       ['teacher','rocket','عبقرينو',''],['duel','users','التحديات',''],
       ['models','bookmark','النماذج الاسترشادية',''],['mistakes','bookmark','بنك أخطائي',''],
       ['exams','list','امتحاناتي',''],['books','list','الكتب',''],
       ['summaries','list','الملخصات',''],['pomodoro','phone','بومودورو',''],
       ['leaderboard','badge','لوحة الشرف',''],['chat','mail','المحادثات',''],
       ['notifications','bell','الإشعارات',''],['friends','users','أصدقائي',''],
       ['settings','gear','الإعدادات','']]
      .map(x => '<button type="button" class="qb-drawer-link" data-drawer-go="' + x[0] + '">' + svg(x[1]) + x[2] + x[3] + '</button>').join('') +
      '<hr><div class="qb-drawer-foot">QuizGiant | تالتة ثانوي 2027 — عام وأزهر</div>';
    drawer.querySelectorAll('[data-drawer-go]').forEach(b => b.onclick = () => { closeDrawer(); go(b.dataset.drawerGo); });
  };
  renderDrawer();
  const openDrawer = async () => {
    renderDrawer(); drawer.classList.add('on'); overlay.classList.add('on');
    try {
      const id = (typeof myId === 'function' && myId()) || me.id;
      if (id) { drawerProf = await api('/api/profile?id=' + encodeURIComponent(id)); renderDrawer(); }
    } catch {}
  };
  overlay.onclick = closeDrawer;
  const top = document.querySelector('header.top');
  if (top && !document.getElementById('qbDrawerBtn')) {
    const btn = document.createElement('button');
    btn.id = 'qbDrawerBtn'; btn.className = 'qb-drawer-btn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'فتح القائمة الجانبية'); btn.innerHTML = ownAvatarHTML(null, 'avatar-md');
    btn.onclick = openDrawer;
    top.insertBefore(btn, top.firstChild);
  }
  window.__refreshOwnAvatar = () => {
    const btn = document.getElementById('qbDrawerBtn');
    if (btn) btn.innerHTML = ownAvatarHTML(drawerProf, 'avatar-md');
    renderDrawer();
  };
  /* dedicated settings page, X style, organised in sections */
  const row = (sec, icon, title, sub) =>
    '<button type="button" class="qb-settings-row" data-settings-sec="' + sec + '">' + svg(icon) +
    '<span class="qb-settings-row-copy"><b>' + title + '</b><small>' + sub + '</small></span>' +
    '<span class="qb-settings-chev">‹</span></button>';
  async function viewSettings() {
    const prof0 = Object.assign({ name: me.name, username: me.username || '', bio: '', photo: '' }, profileCache || {});
    let prof = stripProfilePrivilege(prof0);
    try { const d = await api('/api/profile?id=' + encodeURIComponent(myId()));
      if (d && typeof d === 'object') prof = Object.assign({}, prof0, d); } catch {}
    if (!safePhoto(prof.photo)) prof.photo = ownPhoto(prof);
    const prefs = window.qbPrefs();
    const priv = Object.assign({ followers:'everyone', following:'everyone', mention:'everyone',
      message: prof.acceptMessages ? 'everyone' : 'friends', call:'everyone', challengeChat:'everyone', typing:true },
      prof.privacyPrefs || store.get('privacyPrefs', {}));
    const curSkin = store.get('skin','x');
    const mode = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    const circle = (id,name,a,b,sel,del) =>
      '<div class="qb-theme-cell"><button type="button" class="qb-theme-circle' + (sel?' on':'') +
      '" data-theme-pick="' + id + '" aria-label="' + name + '" style="background:linear-gradient(135deg,' + a + ' 50%,' + b + ' 50%)">' +
      (sel?'<span class="qb-theme-check">✓</span>':'') + '</button>' +
      (del?'<button type="button" class="qb-theme-del" data-theme-del="' + id + '" aria-label="حذف الثيم">×</button>':'') +
      '<span>' + name + '</span></div>';
    const lightSel = id => mode==='light' && (id==='light' ? curSkin==='x' : curSkin===id);
    const darkSel = id => mode==='dark' && curSkin===id;
    const privRow = (key,icon,title) =>
      '<div class="qb-set-row" data-set-search="' + title + '">' + svg(icon) +
      '<span class="qb-set-row-copy"><b>' + title + '</b></span>' +
      '<select class="qb-priv-sel" data-priv="' + key + '">' +
      [['everyone','الجميع'],['friends','الأصدقاء'],['none','لا أحد']].map(o =>
        '<option value="' + o[0] + '"' + (priv[key]===o[0]?' selected':'') + '>' + o[1] + '</option>').join('') +
      '</select></div>';
    const toggleRow = (key,icon,title,sub,on) =>
      '<div class="qb-set-row" data-set-search="' + title + ' ' + sub + '">' + svg(icon) +
      '<span class="qb-set-row-copy"><b>' + title + '</b><small>' + sub + '</small></span>' +
      '<button type="button" class="qb-switch' + (on?' on':'') + '" data-toggle="' + key + '" role="switch" aria-checked="' + !!on + '"><i></i></button></div>';
    main.innerHTML = '<div class="qb-settings qb-onepage">' +
      '<div class="qb-settings-head"><button type="button" class="qb-settings-back" id="qbSettingsBack" aria-label="رجوع">›</button><h2>إعدادات المنصة</h2></div>' +
      '<label class="qb-settings-search">' + svg('search') +
      '<input id="qbSettingsSearch" type="search" placeholder="بحث"></label>' +
      /* edit profile, screenshot style */
      '<section class="qb-set-sec" data-set-search="تعديل الملف الشخصي الاسم نبذة صورة">' +
      '<div class="qb-edit-head"><button type="button" id="qbEditCancel">إلغاء</button><h3>تعديل الملف الشخصي</h3>' +
      '<button type="button" id="qbEditDone">تم</button></div>' +
      '<div class="qb-edit-photo"><button type="button" id="qbEditPhotoBtn" aria-label="تغيير الصورة">' +
      avatarHTML(safePhoto(prof.photo), prof.name, 'avatar-lg') + '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></i>' + '</button>' +
      '<input type="file" id="qbEditPhoto" accept="image/*" class="visually-hidden"></div>' +
      '<label class="qb-field"><span>الاسم</span><input id="qbEditName" maxlength="60" value="' + esc(prof.name||'') + '"></label>' +
      (isOwnerProfile(prof) ? '<div class="qb-name-fx-settings"><span>تأثير اسمي</span><div class="qb-name-fx-preview" id="qbNameFxPreview">' + nameBadgeHTML(prof.name, prof) + '</div>' +
        '<div class="qb-name-fx-row">' +
        [['none','عادي'],['gold','ينور ذهبي'],['lightning','صاعقة صفرا'],['color','لون من اختياري']].map(o =>
          '<button type="button" class="btn ghost small' + (((prof.nameEffect && prof.nameEffect.type) || 'none') === o[0] ? ' on' : '') + '" data-name-fx="' + o[0] + '">' + o[1] + '</button>').join('') +
        '<label class="qb-name-fx-color">اللون <input type="color" id="qbNameFxColor" value="' + esc((prof.nameEffect && prof.nameEffect.color) || '#f5c542') + '"></label></div>' +
        '<small>التأثير ده ليك انت بس يا سيف، الطلبة ما يقدروش يعملوه.</small></div>' : '') +
      '<label class="qb-field"><span class="qb-field-top">نبذة <em id="qbBioCount"></em></span>' +
      '<textarea id="qbEditBio" maxlength="200" rows="3">' + esc(prof.bio||'') + '</textarea></label>' +
      '<div class="qb-tg-profile"><div><b>صورة وبايو تيليجرام</b><small>' +
      (prof.useTelegramProfile
        ? 'شغالين أساسي وبيتحدثوا من تيليجرام عند الدخول. اليوزر والآيدي مش بيظهروا لحد.'
        : 'انت معدل صورتك أو نبذتك هنا، فمش هنكتب فوق تعديلك. دوس الزر لو عايز ترجع لصورة وبايو تيليجرام.') +
      '</small></div><button type="button" class="btn cyan small" id="qbUseTelegramProfile">' +
      'استخدم صورة وبايو تيليجرام</button></div>' +

      '<label class="qb-field"><span>النظام</span><select id="qbEditBranch">' +
      '<option value=""' + (!prof.branch?' selected':'') + '>اختر…</option>' +
      '<option value="عام"' + (prof.branch==='عام'?' selected':'') + '>عام</option>' +
      '<option value="أزهر"' + (prof.branch==='أزهر'?' selected':'') + '>أزهر</option></select></label>' +
      '<label class="qb-field"><span>الشعبة / المسار</span><input id="qbEditTrack" maxlength="40" value="' + esc(prof.track||'') + '"></label>' +
      '<div id="qbEditMsg"></div></section>' +
      /* appearance */
      '<section class="qb-set-sec" data-set-search="المظهر ثيمات ثيماتي الوضع التلقائي فقاعات خط">' +
      '<h3 class="qb-set-title">المظهر</h3>' +
      '<div class="qb-set-sub">ثيماتي</div><div class="qb-theme-grid">' +
      '<div class="qb-theme-cell"><button type="button" class="qb-theme-new" id="qbThemeNew">+</button><span>ثيم جديد</span></div>' +
      window.qbCustomThemes().map(t => circle('custom:'+t.id, esc(t.name), t.accent, t.bg, curSkin==='custom:'+t.id, true)).join('') +
      '</div><div id="qbThemeForm"></div>' +
      '<div class="qb-set-sub">ثيمات فاتحة</div><div class="qb-theme-grid">' +
      window.QB_LIGHT_THEMES.map(t => circle(t[0],t[1],t[2],t[3],lightSel(t[0]))).join('') + '</div>' +
      '<div class="qb-set-sub">ثيمات داكنة</div><div class="qb-theme-grid">' +
      window.QB_DARK_THEMES.map(t => circle(t[0],t[1],t[2],t[3],darkSel(t[0]))).join('') + '</div>' +
      '<div class="qb-set-sub">الوضع التلقائي</div>' +
      toggleRow('autoTime','palette','تبديل تلقائي حسب الوقت','ثيم فاتح من 6 صباحاً حتى 7 مساءً، وثيم داكن باقي اليوم',prefs.autoTime) +
      '<div class="qb-set-sub">لون فقاعاتي</div><div class="qb-bubble-row">' +
      ['#1d9bf0','#22c55e','#a855f7','#f59e0b','#ec4899','#06b6d4'].map(col =>
        '<button type="button" class="qb-bubble' + (prefs.bubble===col?' on':'') + '" data-bubble="' + col + '" style="background:' + col + '" aria-label="لون فقاعة"></button>').join('') + '</div>' +
      '<div class="qb-set-sub">حجم خط الرسائل</div><div class="qb-seg">' +
      [['small','صغير'],['normal','عادي'],['large','كبير'],['xlarge','كبير جداً']].map(o =>
        '<button type="button" class="' + (prefs.msgSize===o[0]?'on':'') + '" data-msgsize="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>' +
      '<div class="qb-set-sub">نوع الخط</div><div class="qb-font-row">' +
      [['default','الافتراضي'],['cairo','القاهرة'],['tajawal','تجوال'],['marai','المراعي'],['plex','روبوتو']].map(o =>
        '<button type="button" class="qb-font-card' + (prefs.font===o[0]?' on':'') + '" data-font="' + o[0] + '"><b>با</b><span>' + o[1] + '</span></button>').join('') + '</div>' +
      '</section>' +
      /* platform + privacy */
      '<section class="qb-set-sec" data-set-search="ترتيب مخصص الأخبار فيد لك الخصوصية">' +
      toggleRow('personalOrder','list','ترتيب مخصص لك','الفيد يرتّب المنشورات حسب ذوقك — أو الأحدث أولاً',prefs.personalOrder) +
      toggleRow('newsInFeed','rocket','الأخبار في فيد «لك»','إظهار منشورات الحسابات الإخبارية داخل الفيد الرئيسي',prefs.newsInFeed) +
      '<div class="qb-set-sub">الخصوصية</div>' +
      privRow('followers','lock','من يمكنه رؤية متابعيني') +
      privRow('following','lock','من يمكنه رؤية من أتابعهم') +
      privRow('mention','mail','من يمكنه الإشارة إليك') +
      privRow('message','mail','من يمكنه مراسلتي') +
      privRow('challengeChat','mail','شات التحدي') +
      privRow('call','phone','من يمكنه الاتصال بي') +
      toggleRow('typing','mail','إظهار أني أكتب','إظهار مؤشر «يكتب…» للطرف الآخر أثناء كتابتك',priv.typing !== false) +
      '</section>' +
      '<section class="qb-set-sec" data-set-search="حسابك Premium التوثيق الإشعارات شرح المنصة">' +
      '<div class="qb-set-sub">حسابك</div>' + accountPanelHTML() +
      '<div class="qb-set-row">' + svg('badge') + '<span class="qb-set-row-copy"><b>Premium والتوثيق</b><small>التوثيق من الإدارة وهيبقى باشتراك لما يفتح — مش بيتغير من عندك</small></span></div>' +
      '<button type="button" class="qb-set-row" data-go="notifications">' + svg('bell') +
      '<span class="qb-set-row-copy"><b>الإشعارات</b><small>تنبيهات التحديات والتكريم والمنصة</small></span><span class="qb-settings-chev">‹</span></button>' +
      '<div class="qb-set-row">' + svg('help') + '<span class="qb-set-row-copy"><b>شرح المنصة والدعم</b></span>' +
      '<button type="button" class="btn ghost small" id="qbSettingsOnboarding">شرح المنصة</button></div>' +
      '</section></div>';
    wireAccountPanel();
    const back = $('#qbSettingsBack'); if (back) back.onclick = () => { if (window.__qbankBack) window.__qbankBack(); else go('profile'); };
    const cancel = $('#qbEditCancel'); if (cancel) cancel.onclick = () => go('profile');
    const bio = $('#qbEditBio'), bioCount = $('#qbBioCount');
    const updCount = () => { if (bioCount) bioCount.textContent = (bio.value.length) + ' / ٢٠٠'; };
    if (bio) { bio.oninput = updCount; updCount(); }
    const useTgBtn = $('#qbUseTelegramProfile');
    if (useTgBtn) useTgBtn.onclick = async () => {
      useTgBtn.disabled = true;
      try {
        const saved = await post('/api/profile', { tg_id: me.id, anon_id: me.anon || '',
          useTelegramProfile: true, initData: (tg && tg.initData) || '' });
        const p = saved && saved.profile;
        if (p) {
          prof = Object.assign({}, prof, p);
          profileCache = Object.assign({}, profileCache || {},
            { photo: p.photo, bio: p.bio, photoSource: p.photoSource,
              bioSource: p.bioSource, useTelegramProfile: p.useTelegramProfile });
          store.set('profile', profileCache);
          setProfileImgBackup('photo', '');
          if (bio) { bio.value = p.bio || ''; updCount(); }
          const pb = $('#qbEditPhotoBtn');
          if (pb) pb.innerHTML = avatarHTML(safePhoto(p.photo), prof.name, 'avatar-lg') +
            '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></i>';
          if (window.__refreshOwnAvatar) window.__refreshOwnAvatar();
          $('#qbEditMsg').innerHTML = '<div class="okbox">بقيت بصورة وبايو تيليجرام، وبيتحدثوا عند الدخول ✓</div>';
        }
      } catch (e) { $('#qbEditMsg').innerHTML = errBox(e); }
      useTgBtn.disabled = false;
    };
    let newPhoto = null;
    const photoBtn = $('#qbEditPhotoBtn'), photoIn = $('#qbEditPhoto');
    if (photoBtn && photoIn) { photoBtn.onclick = () => photoIn.click();
      photoIn.onchange = async () => { const f = photoIn.files && photoIn.files[0];
        photoIn.value = ''; if (!f) return;
        try {
          const cropped = await compressPhoto(f);
          if (!cropped) return;
          newPhoto = cropped; prof.photo = cropped;
          setProfileImgBackup('photo', cropped);
          photoBtn.innerHTML = avatarHTML(cropped, $('#qbEditName').value, 'avatar-lg') + '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></i>';
          $('#qbEditMsg').innerHTML = '<p class="muted"><span class="spin"></span> بنحفظ الصورة…</p>';
          const saved = await post('/api/profile', { tg_id: me.id, anon_id: me.anon || '',
            name: realDisplayName($('#qbEditName').value) || prof.name,
            username: me.username || '', photo: cropped, photoManual: true,
            initData: (tg && tg.initData) || '' });
          if (saved && saved.profile && safePhoto(saved.profile.photo)) {
            prof.photo = saved.profile.photo;
            photoBtn.innerHTML = avatarHTML(prof.photo, $('#qbEditName').value, 'avatar-lg') + '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></i>';
          }
          profileCache = Object.assign({}, profileCache || {},
            { photo: prof.photo, hasUploadedPhoto: true });
          store.set('profile', profileCache);
          if (window.__refreshOwnAvatar) window.__refreshOwnAvatar();
          $('#qbEditMsg').innerHTML = '<div class="okbox">اتغيرت صورة البروفايل واتحفظت على طول ✓</div>';
        } catch (e) { $('#qbEditMsg').innerHTML = errBox(
          'الصورة باينة عندك بس الحفظ على السيرفر فشل: ' + (e && e.message || e)); } }; }
    let nameFx = prof.nameEffect ? { type: prof.nameEffect.type, color: prof.nameEffect.color || '#f5c542' } : null;
    const drawNameFx = () => {
      const prev = $('#qbNameFxPreview');
      if (prev) prev.innerHTML = nameBadgeHTML($('#qbEditName').value || prof.name,
        Object.assign({}, prof, { nameEffect: nameFx }));
      main.querySelectorAll('[data-name-fx]').forEach(b =>
        b.classList.toggle('on', b.dataset.nameFx === ((nameFx && nameFx.type) || 'none')));
    };
    main.querySelectorAll('[data-name-fx]').forEach(b => b.onclick = () => {
      const type = b.dataset.nameFx;
      const color = ($('#qbNameFxColor') || {}).value || '#f5c542';
      nameFx = type === 'none' ? null : { type, color: type === 'lightning' ? '#facc15' : color };
      drawNameFx();
    });
    const fxColor = $('#qbNameFxColor');
    if (fxColor) fxColor.oninput = () => {
      if (nameFx && nameFx.type === 'color') nameFx.color = fxColor.value;
      else if (nameFx && nameFx.type === 'gold') nameFx.color = fxColor.value;
      drawNameFx();
    };
    const done = $('#qbEditDone');
    if (done) done.onclick = async () => {
      done.disabled = true;
      const name = realDisplayName($('#qbEditName').value) || prof.name;
      try {
        const saved = await post('/api/profile', { tg_id: me.id, anon_id: me.anon || '', name,
          displayName: name, username: me.username || '',
          bio: bio.value.trim() === String(prof.bio || '').trim() ? undefined : bio.value.trim().slice(0,200),
          branch: ($('#qbEditBranch')||{}).value || '', track: (($('#qbEditTrack')||{}).value||'').trim(),
          photo: newPhoto || undefined, photoManual: !!newPhoto, privacyPrefs: priv,
          nameEffect: isOwnerProfile(prof) ? nameFx : undefined,
          initData: (tg && tg.initData) || '' });
        profileCache = Object.assign({}, profileCache || {}, { name,
          bio: (saved.profile && saved.profile.bio) || bio.value.trim(),
          photo: (saved.profile && saved.profile.photo) || newPhoto || prof.photo,
          photoSource: saved.profile && saved.profile.photoSource,
          bioSource: saved.profile && saved.profile.bioSource,
          useTelegramProfile: saved.profile && saved.profile.useTelegramProfile });
        store.set('profile', profileCache); me.name = name; store.set('name', name);
        if (window.__refreshOwnAvatar) window.__refreshOwnAvatar();
        $('#qbEditMsg').innerHTML = '<div class="okbox">اتحفظ ملفك بنجاح.</div>';
      } catch (e) { $('#qbEditMsg').innerHTML = errBox(e); }
      done.disabled = false;
    };
    /* themes */
    main.querySelectorAll('[data-theme-pick]').forEach(b => b.onclick = () => {
      const id = b.dataset.themePick;
      if (id.startsWith('custom:')) window.applySkin(id);
      else if (window.QB_LIGHT_THEMES.some(t => t[0] === id)) {
        document.documentElement.dataset.theme = 'light'; store.set('theme','light');
        window.applySkin(id === 'light' ? 'x' : id);
      } else { document.documentElement.dataset.theme = 'dark'; store.set('theme','dark');
        window.applySkin(id); }
      viewSettings();
    });
    main.querySelectorAll('[data-theme-del]').forEach(b => b.onclick = () => {
      const id = b.dataset.themeDel.replace('custom:','');
      store.set('customThemes', window.qbCustomThemes().filter(t => t.id !== id));
      if (store.get('skin','x') === b.dataset.themeDel) window.applySkin('x');
      viewSettings();
    });
    const newBtn = $('#qbThemeNew');
    if (newBtn) newBtn.onclick = () => {
      $('#qbThemeForm').innerHTML = '<div class="qb-theme-form">' +
        '<input id="qbThemeName" maxlength="20" placeholder="اسم الثيم">' +
        '<label>اللون <input type="color" id="qbThemeAccent" value="#1d9bf0"></label>' +
        '<label>الخلفية <input type="color" id="qbThemeBg" value="#101820"></label>' +
        '<select id="qbThemeMode"><option value="dark">داكن</option><option value="light">فاتح</option></select>' +
        '<button type="button" class="btn cyan small" id="qbThemeSave">حفظ الثيم</button></div>';
      $('#qbThemeSave').onclick = () => {
        const t = { id: Date.now().toString(36), name: ($('#qbThemeName').value.trim() || 'ثيمي').slice(0,20),
          accent: $('#qbThemeAccent').value, bg: $('#qbThemeBg').value,
          surface: $('#qbThemeBg').value, mode: $('#qbThemeMode').value };
        store.set('customThemes', [...window.qbCustomThemes(), t].slice(0,12));
        window.applySkin('custom:' + t.id); viewSettings();
      };
    };
    main.querySelectorAll('[data-bubble]').forEach(b => b.onclick = () => {
      prefs.bubble = b.dataset.bubble; window.qbSavePrefs(prefs); viewSettings(); });
    main.querySelectorAll('[data-msgsize]').forEach(b => b.onclick = () => {
      prefs.msgSize = b.dataset.msgsize; window.qbSavePrefs(prefs); viewSettings(); });
    main.querySelectorAll('[data-font]').forEach(b => b.onclick = () => {
      prefs.font = b.dataset.font; window.qbSavePrefs(prefs); viewSettings(); });
    main.querySelectorAll('[data-toggle]').forEach(b => b.onclick = async () => {
      const key = b.dataset.toggle, on = !b.classList.contains('on');
      b.classList.toggle('on', on); b.setAttribute('aria-checked', on);
      if (key === 'typing') { priv.typing = on; savePriv(); }
      else { prefs[key] = on; window.qbSavePrefs(prefs); if (key === 'autoTime') viewSettings(); }
    });
    const savePriv = async () => {
      store.set('privacyPrefs', priv);
      try { await post('/api/chat/prefs', { privacyPrefs: priv,
        acceptMessages: priv.message === 'everyone' }); } catch {}
    };
    main.querySelectorAll('[data-priv]').forEach(sel => sel.onchange = () => {
      priv[sel.dataset.priv] = sel.value; savePriv(); });
    const ob = $('#qbSettingsOnboarding');
    if (ob) ob.onclick = () => { if (window.__openOnboarding) window.__openOnboarding(true); };
    const search = $('#qbSettingsSearch');
    if (search) search.oninput = () => { const q = search.value.trim();
      main.querySelectorAll('.qb-set-sec').forEach(sec =>
        sec.style.display = !q || sec.textContent.includes(q) ? '' : 'none'); };
  }
  VIEWS.settings = viewSettings;
  window.__qbOpenDrawer = openDrawer;
})();

/* ================= المقالي (2026-12-17): locked section shell.
   go() already shows the locked screen for students; this view is
   only reached by the owner preview, a granted student, or after
   the owner unlocks the section from the developer panel. ===== */
async function viewEssay() {
  loading('بنفتح قسم المقالي…');
  try { await api('/api/essay'); } catch (e) {
    if (e && e.data && e.data.sectionLocked) return viewSectionLocked('essay');
    if (!panelIsOwner()) throw e;
  }
  main.innerHTML = head('المقالي', 'أسئلة مقالية في كل المواد — اكتب إجابتك وتتصحح خطوة خطوة') +
    '<div class="panel center" style="padding:38px 20px">' +
    '<span class="tile-ic">' + icon3d('quill') + '</span>' +
    '<h2 class="title" style="margin-top:14px">قسم المقالي بيجهز</h2>' +
    '<p class="sub">القسم اتعمل ومقفول على الطلاب لحد ما الأسئلة المقالية تجهز، وهيتفتح من الإدارة أول ما يبقى جاهز إن شاء الله.</p>' +
    '<button class="btn gold pill" data-go="home">رجوع للرئيسية</button></div></div>';
}
VIEWS.essay = viewEssay;

/* ===== segment: prelude (QGVerify stub until verify-sub segment loads) ===== */
/* QuizGiant v5 live bundle — assembled locally, see REPORT.md.
   Segment order: v5 original + v5-layer + core + social + sections +
   games-cert-quran + owner-exams + verify-sub + host glue.
   No QG_DATA, no 246-question sample, no preview adapter. */
window.QGVerify = window.QGVerify || {
  renderBadge: function () { return ''; },
  renderLabel: function () { return ''; },
  nameHTML: function (name) { return name || ''; },
  verifiedForPub: function () { return ''; },
  sanitizeCopy: function (html) { return html; }
};
;
/* ===== segment: v5 original (supplied design, verified-calls codemod) ===== */

"use strict";
/* ================= icons ================= */
var P={
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
bell:'<path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
chat:'<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z"/>',
home:'<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
post:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
swords:'<path d="m14.5 12.5-8.2 8.2a2.1 2.1 0 1 1-3-3l8.2-8.2"/><path d="m16 16 5-5"/><path d="m21 3-7.5 7.5"/><path d="M14 5l5 5"/><path d="m9.5 12.5 8.2 8.2a2.1 2.1 0 1 0 3-3l-8.2-8.2"/><path d="m8 16-5-5"/><path d="m3 3 7.5 7.5"/><path d="M10 5 5 10"/>',
trophy:'<path d="M8 21h8M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0Z"/><path d="M7 6H4a2 2 0 0 0 2 4h1M17 6h3a2 2 0 0 1-2 4h-1"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-3.6 4.5-5 8-5s6.5 1.4 8 5"/>',
chevL:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
chevR:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6Z"/>',
check:'<path d="m4.5 12.5 5 5 10-11"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
heart:'<path d="M12 20.5C6 16.5 3 13.3 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.7-3 6.9-9 10.9Z"/>',
comment:'<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z"/>',
repost:'<path d="m17 2.5 3.5 3.5L17 9.5"/><path d="M20.5 6H8a4 4 0 0 0-4 4v1"/><path d="m7 21.5-3.5-3.5L7 14.5"/><path d="M3.5 18H16a4 4 0 0 0 4-4v-1"/>',
share:'<path d="M12 3v12"/><path d="m7 7 5-4 5 4"/><path d="M5 13v7h14v-7"/>',
feather:'<path d="M20 4c-6 0-12 6-13 13l-2 3 3-2C15 17 20 11 20 4Z"/><path d="M5 19c2-6 6-10 11-12"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="m4 18 5.5-5.5 3 3L17 11l3 3.5"/>',
poll:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.6V14"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="9.5" r=".7" fill="currentColor"/><circle cx="15" cy="9.5" r=".7" fill="currentColor"/>',
pin:'<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z"/>',
wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v3"/><path d="M3 7v11a2 2 0 0 0 2 2h16v-9H5a2 2 0 0 1-2-2Z"/><circle cx="16.5" cy="15.5" r="1.1" fill="currentColor"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
game:'<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="16" cy="11" r=".8" fill="currentColor"/><circle cx="18.4" cy="14" r=".8" fill="currentColor"/>',
users:'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c1-3.3 3.5-4.8 6.5-4.8s5.5 1.5 6.5 4.8"/><path d="M16 5.4a3.5 3.5 0 0 1 0 6.2M18.6 15.6c1.5.7 2.5 2 3 4.4"/>',
settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>',
bookmark:'<path d="M6 3.5h12V21l-6-4.2L6 21Z"/>',
send:'<path d="M21 3 10.5 13.5"/><path d="M21 3 14 21l-3.5-7.5L3 10Z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
zap:'<path d="M13 2.5 4 14h6l-1 7.5L18 10h-6Z"/>',
shield:'<path d="M12 3 5 5.5V11c0 4.6 3 8.1 7 10 4-1.9 7-5.4 7-10V5.5Z"/><path d="m9 11.5 2.2 2.2L15.5 9.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15.5l.8 2.2 2.2.8-2.2.8L19 21.5l-.8-2.2-2.2-.8 2.2-.8Z"/>',
bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4.5M8.5 4.5h7"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/><path d="M9.5 17h5"/>',
flame:'<path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-4-3-6-4.5-9C12.8 3.7 12.5 2.5 12.5 2.5S8 6 8 10c-1-.7-1.7-1.8-2-3.2C4.9 8.6 4 11 4 13.2A6.5 6.5 0 0 0 12 21Z"/>',
gift:'<rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v9h13v-9M12 8v13"/><path d="M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3ZM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3Z"/>',
atom:'<circle cx="12" cy="12" r="1.4" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/>',
flask:'<path d="M10 3h4M10.5 3v5.5L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19L13.5 8.5V3"/><path d="M7.5 15h9"/>',
dna:'<path d="M8 3c0 6 8 6 8 12M16 3c0 6-8 6-8 12M8 21c0-2.5 1.4-4 3.2-5.2M16 21c0-2.5-1.4-4-3.2-5.2M8.6 6.5h6.8M8.6 17.5h6.8M9.8 12h4.4"/>',
sigma:'<path d="M18 4H7l6.5 8L7 20h11"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.6 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.6-4-9s1.3-6.4 4-9Z"/>',
landmark:'<path d="m3 9 9-6 9 6"/><path d="M4 9v10M9.3 9v10M14.7 9v10M20 9v10M2.5 21h19"/>',
brain:'<path d="M9.5 4A3.5 3.5 0 0 0 6 7.5c-1.7.5-3 2-3 3.9 0 1 .4 1.9 1 2.6A4 4 0 0 0 7.5 21c1.2 0 2-.8 2-2V6c0-1.1.1-2 0-2Z"/><path d="M14.5 4A3.5 3.5 0 0 1 18 7.5c1.7.5 3 2 3 3.9 0 1-.4 1.9-1 2.6A4 4 0 0 1 16.5 21c-1.2 0-2-.8-2-2V6c0-1.1-.1-2 0-2Z"/>',
scale:'<path d="M12 3v18M6 21h12M12 6H5m7 0h7"/><path d="m5 6-2.5 6a3.6 3.6 0 0 0 5 0Z"/><path d="m19 6-2.5 6a3.6 3.6 0 0 0 5 0Z"/>',
lang:'<path d="M4 5h9M8.5 3v2c0 4.5-2.3 8.4-5.5 10.5M5.5 8.5c1.4 3.2 4 6 7.5 7.5"/><path d="m13 21 4.5-10L22 21M14.8 17h5.4"/>',
mosque:'<path d="M12 3c.8 1.8 4.5 3.4 4.5 7H7.5C7.5 6.4 11.2 4.8 12 3Z"/><path d="M5 21v-8M19 21v-8M3 21h18"/><path d="M9.5 21v-3.5a2.5 2.5 0 0 1 5 0V21"/>',
play:'<path d="M7 4.5v15l13-7.5Z"/>',
layers:'<path d="m12 3 9.5 5L12 13 2.5 8Z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>',
chart:'<path d="M4 20V4"/><path d="M4 20h17"/><path d="m7 15 4-5 3.5 3L19 7"/>',
edit:'<path d="M17 3.5a2.8 2.8 0 0 1 4 4L8.5 20 3 21.5 4.5 16Z"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 14h9l1-14"/>',
eye:'<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/><circle cx="12" cy="12" r="3"/>',
dots:'<circle cx="5" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
dotsV:'<circle cx="12" cy="5" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.7" fill="currentColor" stroke="none"/>',
leaf:'<path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-13 15"/><path d="M5 19c2-6 6-10 11-12"/>',
snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M12 3l-2.2 2.4M12 3l2.2 2.4M12 21l-2.2-2.4M12 21l2.2-2.4"/>',
drop:'<path d="M12 3.5c3 4.2 6.5 8 6.5 11.5a6.5 6.5 0 1 1-13 0C5.5 11.5 9 7.7 12 3.5Z"/>',
gem:'<path d="m7 4h10l3.5 5L12 20 3.5 9Z"/><path d="M3.5 9h17M12 20 8.5 9 12 4l3.5 5Z"/>'
};
function ic(n,sz){return '<svg width="'+(sz||22)+'" height="'+(sz||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||P.star)+'</svg>';}
function verified(color){var c=color||"#F5B301";return '<svg class="verified" viewBox="0 0 24 24" aria-label="موثّق" role="img"><path fill="'+c+'" d="M12 .9l2.1 2 2.8-.7 1.2 2.7 2.8.8-.3 2.9 2.2 1.9-1.8 2.3 1.1 2.7-2.7 1.1-.5 2.9-2.9-.5L12 21.6 9.4 19l-2.9.5-.5-2.9-2.7-1.1 1.1-2.7L2.6 10.5l2.2-1.9-.3-2.9 2.8-.8L8.5 2.2l2.8.7Z"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m8.3 12.3 2.6 2.6 4.8-5.4"/></svg>';}
function arNum(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});}
function shieldBadge(){return '<span class="shieldbadge" title="مساهم">'+ic("shield",15)+'</span>';}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function num(n){return Number(n).toLocaleString("en-US");}
function avatar(name,size,grad,online){return '<span class="avatar'+(online?" online":"")+'" style="width:'+size+'px;height:'+size+'px;font-size:'+Math.round(size*.42)+'px;background:'+grad+'">'+esc(name.trim().charAt(0))+'</span>';}
/* ================= state ================= */
var S={
 view:"home", homeTab:"curricula", slide:0, points:0, premium:false, plan:"month",
 grade:null, subject:null, chapter:null, accountTab:"overview", searchTab:"tests",
 schedStep:0, sched:{}, quiz:null, duel:null, chatWith:null, theme:"dark",
 settings:{notif:true,sound:true,public:true,challenge:true},
 savedPosts:{}, liked:{}, reposted:{}, following:{},
 profileUser:null, profileTab:"challenges", profileFilter:"الكل",
 profileTheme:"none", profileFrame:"none",
 composerTemp:false, composerNoComments:false, composerOpts:false
};
var GRADS=["linear-gradient(135deg,#F59E0B,#EF4444)","linear-gradient(135deg,#1D9BF0,#7C3AED)","linear-gradient(135deg,#22C55E,#0D9488)","linear-gradient(135deg,#E91E63,#F59E0B)","linear-gradient(135deg,#7C3AED,#E91E63)","linear-gradient(135deg,#0EA5E9,#22C55E)","linear-gradient(135deg,#F43F5E,#7C3AED)","linear-gradient(135deg,#F5B301,#B45309)"];

var SUBJECTS=[];
var ALL_SUBJECTS=[];SUBJECTS.forEach(function(g){g.items.forEach(function(s){ALL_SUBJECTS.push(s);});});

var QUESTIONS=[];

var POSTS=[];
var HEROES=[];
var ONLINE=[];
var NOTIFS=[];
var CHATS=[];
var CHAT_MSGS={};

/* ================= shell ================= */
var app=document.getElementById("app"),overlay=document.getElementById("overlay");
var NAV=[["home","الرئيسية","home"],["posts","منشورات","post"],["challenges","تحديات","swords"],["heroes","الأبطال","trophy"],["account","حسابي","user"]];
function renderNav(){
 document.getElementById("bottomnav").innerHTML=NAV.map(function(n){
  var on=(S.view===n[0])||(n[0]==="home"&&["subjects","chapters","quiz"].indexOf(S.view)>-1);
  return '<button class="navitem'+(on?" on":"")+'" data-go="'+n[0]+'" aria-label="'+n[1]+'">'+ic(n[2],21)+n[1]+'</button>';
 }).join("");
}
function topbar(tabs){
 var h='<header class="topbar"><div class="toprow">'
 +'<button class="iconbtn" data-act="drawer" aria-label="القائمة الجانبية">'+ic("menu")+'</button>'
 +'<div class="topicons">'
 +'<button class="iconbtn" data-go="chats" aria-label="المحادثات">'+ic("chat")+'<span class="dotbadge"></span></button>'
 +'<button class="iconbtn" data-go="notifications" aria-label="الإشعارات">'+ic("bell")+'<span class="dotbadge"></span></button>'
 +'<button class="iconbtn" data-go="search" aria-label="البحث">'+ic("search")+'</button>'
 +'</div></div>';
 if(tabs){
  h+='<div class="tabs" role="tablist">'
  +[["curricula","المناهج"],["latest","الأحدث"],["updates","التحديثات"]].map(function(t){
    return '<button class="tab'+(S.homeTab===t[0]?" on":"")+'" data-hometab="'+t[0]+'">'+t[1]+'</button>';}).join("")
  +'</div>';
 }
 return h+'</header>';
}
function backHead(title,sub,back){
 return '<div class="backrow"><button class="iconbtn" data-go="'+(back||"home")+'" aria-label="رجوع">'+ic("chevR",20)+'</button><div><h1 style="font-size:20px">'+esc(title)+'</h1>'+(sub?'<div class="sub">'+esc(sub)+'</div>':"")+'</div></div>';
}
function toast(msg){
 var t=document.getElementById("toast");t.textContent=msg;t.classList.add("on");
 clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("on");},2600);
}
function modal(html){
 overlay.innerHTML='<div class="modalwrap" data-act="scrimclose"><div class="modal" role="dialog" aria-modal="true"><button class="x" data-act="closemodal" aria-label="إغلاق">'+ic("x",17)+'</button>'+html+'</div></div>';
}
function closeModal(){overlay.innerHTML="";}
function addPoints(n,why){S.points+=n;if(n>0)toast("+"+n+" نقطة"+(why?" — "+why:""));}

/* ================= home ================= */
var SLIDES=[
 {bg:"linear-gradient(120deg,#8A6100,#C98F04 60%,#F5B301)",t:"اشترك لفتح جميع الأسئلة ومميزات",p:"كل الأسئلة والمميزات باشتراك واحد",cta:"اشترك الآن",go:"subscribe"},
 {bg:"linear-gradient(120deg,#0B2A4A,#155E8A 60%,#1D9BF0)",t:"لم المنهج",p:"رتّب موادك واعمل جدولك وخلّص المتراكم قبل الامتحان",cta:"جرّب الآن",go:"schedule"},
 {bg:"linear-gradient(120deg,#052E1B,#0B5C33 60%,#22C55E)",t:"المحفظة",p:"رصيدك ونقاطك واشتراكك في مكان واحد",cta:"افتح المحفظة",go:"wallet"},
 {bg:"linear-gradient(120deg,#2E1065,#5B21B6 60%,#9333EA)",t:"مكتبة أسئلتك",p:"اعمل اختباراتك بالذكاء أو يدويًا ونظّم أسئلتك",cta:"افتح المكتبة",go:"library"}
];
function carouselHTML(){
 var s=SLIDES[S.slide];
 return '<div class="slide on" style="background:'+s.bg+'"><h2>'+s.t+'</h2><p>'+s.p+'</p><button class="cta" data-go="'+s.go+'">'+s.cta+'</button></div>'
 +'<div class="dots">'+SLIDES.map(function(x,i){return '<button data-slide="'+i+'" class="'+(i===S.slide?" on":"")+'" aria-label="شريحة '+(i+1)+'"></button>';}).join("")+'</div>';
}
function gradeCard(cls,tile,name,meta,locked,go){
 return '<button class="grade '+cls+'" '+(locked?'data-act="locked"':'data-go="'+go+'"')+'>'
 +'<span class="tile">'+tile+'</span>'
 +'<span class="grow"><span class="name">'+name+'</span><br><span class="meta">'+meta+'</span></span>'
 +(locked?'<span class="lockwrap"><span class="lk">'+ic("lock",15)+'</span><span class="soon">قريبًا</span></span>'
          :'<span class="chev">'+ic("chevL",20)+'</span>')
 +'</button>';
}
function vHome(){
 var h=topbar(true)+'<main class="page">';
 if(S.homeTab==="curricula"){
  h+='<div class="carousel" id="carousel">'+carouselHTML()+'</div>';
  h+='<div style="margin:20px 2px 4px"><h1>بنك الأسئلة</h1><div class="sub">5117 اختبار • 30 مادة دراسية</div></div>';
  h+='<div class="sec">تالتة ثانوي — جديد</div>'
   +gradeCard("g-navy","3","الثالث الثانوي (جديد)","13 مادة دراسية • 4844 اختبار",false,"subjects");
  h+='<div class="sec">تالتة ثانوي أزهر — نظام جديد</div>'
   +gradeCard("g-green","أ","الثالث الثانوي الأزهري (نظام جديد)","7 مادة دراسية • 10 اختبار",false,"subjects");
  h+='<div class="sec">الصفوف الدراسية</div>'
   +gradeCard("g-teal","1","الأول الثانوي","0 مادة دراسية • 0 اختبار",true)
   +gradeCard("g-purple","2","الثاني الثانوي","0 مادة دراسية • 0 اختبار",true)
   +gradeCard("g-red","3","الثالث الثانوي","0 مادة دراسية • 0 اختبار",false,"subjects");
  h+='<div class="sec">أقسام الأزهر</div>'
   +gradeCard("g-darkgreen","أ1","الأزهر - الأول الثانوي","0 مادة دراسية • 0 اختبار",true)
   +gradeCard("g-teal","أ2","الأزهر - الثاني الثانوي","0 مادة دراسية • 0 اختبار",true)
   +gradeCard("g-azhar3","أ3","الأزهر - الثالث الثانوي","10 مادة دراسية • 263 اختبار",false,"subjects");
  h+='<div class="sec">أقسام إضافية</div>'
   +gradeCard("g-violet",ic("brain",24),"اختبارات معلومات وذكاء","602 اختبار • دينية وذكاء وتحدي وسرعة",false,"games");
 }else if(S.homeTab==="latest"){
  h+='<h1 style="margin:4px 2px 14px">الأحدث</h1>'+ALL_SUBJECTS.slice(0,8).map(function(s,i){
   return subjectRow(s,"اختبار جديد • "+["قبل ساعة","قبل ٣ ساعات","اليوم","أمس"][i%4]);}).join("");
 }else{
  h+='<h1 style="margin:4px 2px 14px">التحديثات</h1>'
   +[["sparkles","#1D9BF0","rgba(29,155,240,.14)","تحديث بنك الأسئلة","تمت إضافة اختبارات جديدة في الفيزياء والكيمياء والأحياء.","اليوم"],
     ["swords","#E91E63","rgba(233,30,99,.14)","تحديات مباشرة","تحدي جديد كل ليلة الساعة ٩ بنقاط مضاعفة.","أمس"],
     ["crown","#F5B301","rgba(245,179,1,.15)","الاشتراك المميز","خطط جديدة: شهري و٣ شهور وسنوي بأسعار مخفضة.","قبل يومين"],
     ["calendar","#22C55E","rgba(34,197,94,.14)","لم المنهج","اعمل جدول مذاكرة ذكي في ٤ خطوات بس.","قبل ٣ أيام"]]
    .map(function(u){return '<div class="row" style="cursor:default"><span class="squircle" style="background:'+u[2]+';color:'+u[1]+'">'+ic(u[0],23)+'</span><span class="grow"><span class="name">'+u[3]+'</span><br><span class="meta">'+u[4]+'</span></span><span class="meta">'+u[5]+'</span></div>';}).join("");
 }
 return h+'</main>';
}
function subjectRow(s,meta){
 return '<button class="row" data-subject="'+esc(s.name)+'"><span class="squircle" style="background:'+s.bg+';color:'+s.color+'">'+ic(s.icon,23)+'</span>'
 +'<span class="grow"><span class="name">'+esc(s.name)+'</span><br><span class="meta">'+(meta||(num(s.tests)+" اختبار"))+'</span></span>'
 +'<span class="chev">'+ic("chevL",19)+'</span></button>';
}
function vSubjects(){
 var h=topbar(false)+'<main class="page">'+backHead("الثالث الثانوي (جديد)","13 مادة دراسية • 4844 اختبار","home");
 SUBJECTS.forEach(function(g){
  h+='<div class="sec">'+g.g+'</div>'+g.items.map(function(s){return subjectRow(s);}).join("");
 });
 return h+'</main>';
}
function findSubject(name){for(var i=0;i<ALL_SUBJECTS.length;i++)if(ALL_SUBJECTS[i].name===name)return ALL_SUBJECTS[i];return ALL_SUBJECTS[0];}
function vChapters(){
 var s=S.subject||ALL_SUBJECTS[0];
 var h=topbar(false)+'<main class="page">'+backHead(s.name,num(s.tests)+" اختبار","subjects");
 if(S.chapter==null){
  h+='<div class="sec">فصول المادة</div>'+s.chapters.map(function(c,i){
   var n=Math.max(3,Math.round(s.tests/s.chapters.length)-i*7);
   return '<button class="row" data-chapter="'+i+'"><span class="squircle" style="background:'+s.bg+';color:'+s.color+'"><b style="font-size:16px">'+(i+1)+'</b></span><span class="grow"><span class="name">'+esc(c)+'</span><br><span class="meta">'+num(n)+' اختبار</span></span><span class="chev">'+ic("chevL",19)+'</span></button>';
  }).join("");
 }else{
  var c=s.chapters[S.chapter];
  h+='<div class="sec">'+esc(c)+'</div>';
  for(var i=0;i<6;i++){
   h+='<button class="row" data-act="startquiz"><span class="squircle" style="background:'+s.bg+';color:'+s.color+'">'+ic("quiz",23)+'</span><span class="grow"><span class="name">اختبار '+(i+1)+' — '+esc(c)+'</span><br><span class="meta">10 أسئلة • '+(i%2?"متوسط":"سهل")+' • '+(10+i*5)+' نقطة</span></span>'
    +(i>1&&!S.premium?'<span class="badge gold">'+ic("crown",12)+' مميز</span>':'<span class="chev">'+ic("chevL",19)+'</span>')+'</button>';
  }
  h+='<button class="btn ghost block" data-act="backchapters" style="margin-top:6px">رجوع لفصول '+esc(s.name)+'</button>';
 }
 return h+'</main>';
}
/* ================= quiz ================= */
function startQuiz(duel){
 var qs=QUESTIONS.slice().sort(function(){return Math.random()-.5;}).slice(0,5);
 S.quiz={qs:qs,i:0,score:0,picked:null,done:false,duel:!!duel,opp:0};
 S.view="quiz";render();
}
function vQuiz(){
 var q=S.quiz;
 var h=topbar(false)+'<main class="page">';
 if(!q){return h+backHead("اختبار","","home")+'<div class="empty">لا يوجد اختبار جارٍ</div></main>';}
 if(q.done){
  var pct=Math.round(q.score/q.qs.length*100);
  h+=backHead(q.duel?"نتيجة التحدي":"نتيجة الاختبار","","home")
   +'<div class="card" style="text-align:center;padding:30px 20px">'
   +'<span class="squircle" style="width:78px;height:78px;border-radius:26px;margin:0 auto 12px;background:rgba(245,179,1,.16);color:var(--gold)">'+ic("trophy",38)+'</span>'
   +'<h1>'+q.score+' من '+q.qs.length+'</h1>'
   +'<p class="sub" style="margin:6px 0 4px">'+(pct>=80?"ممتاز يا بطل، مستواك يفرح":pct>=50?"كويس، كمّل وهتوصل للأوائل":"متزعلش، راجع وحاول تاني وهتتحسن")+'</p>'
   +(q.duel?'<p style="font-weight:900;color:'+(q.score>=q.opp?"var(--green)":"var(--red)")+'">'+(q.score>q.opp?"كسبت التحدي":q.score===q.opp?"تعادل":"خسرت التحدي")+' — خصمك جاب '+q.opp+' من '+q.qs.length+'</p>':"")
   +'<div class="progress" style="margin:16px 0"><i style="width:'+pct+'%"></i></div>'
   +'<button class="btn block" data-act="startquiz" style="margin-bottom:10px">اختبار جديد</button>'
   +'<button class="btn ghost block" data-go="'+(q.duel?"challenges":"subjects")+'">'+(q.duel?"رجوع للتحديات":"رجوع للمواد")+'</button></div>';
  return h+'</main>';
 }
 var cur=q.qs[q.i],letters=["أ","ب","ج","د"];
 h+=backHead(q.duel?"تحدي مباشر":"اختبار","سؤال "+(q.i+1)+" من "+q.qs.length+" • النتيجة "+q.score,"home")
  +'<div class="progress" style="margin-bottom:16px"><i style="width:'+((q.i)/q.qs.length*100)+'%"></i></div>';
 if(q.duel){
  h+='<div class="card" style="padding:13px 16px;margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-weight:900;font-size:13px;margin-bottom:7px"><span style="color:var(--blue)">أنت: '+q.score+'</span><span style="color:#F472B6">خصمك: '+q.opp+'</span></div><div class="duelbar"><i style="width:'+(50+(q.score-q.opp)*10)+'%;background:var(--blue)"></i><i style="flex:1;background:var(--pink)"></i></div></div>';
 }
 h+='<div class="card" style="margin-bottom:14px"><h2 style="font-size:17.5px;line-height:1.75">'+esc(cur.q)+'</h2></div>'
  +cur.o.map(function(o,i){
    var cls="opt";
    if(q.picked!=null){if(i===cur.a)cls+=" right";else if(i===q.picked)cls+=" wrong";}
    return '<button class="'+cls+'" data-answer="'+i+'" '+(q.picked!=null?"disabled":"")+'><span class="letter">'+letters[i]+'</span>'+esc(o)+'</button>';
   }).join("");
 if(q.picked!=null){
  h+='<div class="card" style="border-color:'+(q.picked===cur.a?"rgba(34,197,94,.5)":"rgba(239,68,68,.5)")+';margin:4px 0 14px"><b style="color:'+(q.picked===cur.a?"var(--green)":"var(--red)")+'">'+(q.picked===cur.a?"إجابة صحيحة، برافو عليك":"إجابة غلط، الصح: "+esc(cur.o[cur.a]))+'</b><div class="sub" style="margin-top:3px">'+esc(cur.why)+'</div></div>'
   +'<button class="btn block" data-act="nextq">'+(q.i+1>=q.qs.length?"عرض النتيجة":"السؤال اللي بعده")+'</button>';
 }
 return h+'</main>';
}
/* ================= posts ================= */
function likersHTML(p){
 var l=p.likers||[];
 if(!l.length)return "";
 return '<span class="likers" title="أعجب به">'+l.slice(0,3).map(function(n,i){
   return avatar(n,24,GRADS[(n.length+i)%8]);
 }).join("")+'</span>';
}
function postCard(p){
 var liked=!!S.liked[p.id],rep=!!S.reposted[p.id],saved=!!S.savedPosts[p.id];
 return '<article class="post"><div class="phead">'+avatar(p.name,44,p.grad)
 +'<div style="flex:1;min-width:0"><button class="pname" data-profile="'+esc(p.name)+'">'+esc(p.name)+QGVerify.renderBadge(p)+'</button>'
 +'<div class="phandle"><span dir="ltr">'+esc(p.handle)+'</span> · '+esc(p.time)+(p.edited?' · <span class="pedited">اتعدّل</span>':"")+'</div></div>'
 +'<button class="iconbtn" data-act="postmenu" aria-label="خيارات المنشور" style="color:var(--muted)">'+ic("dots",22)+'</button></div>'
 +'<p class="ptext">'+esc(p.text)+'</p>'
 +(p.temp?'<span class="ptemp">'+ic("clock",14)+'منشور مؤقت · يختفي بعد ٢٤ ساعة</span>':"")
 +(p.img?'<div class="pimg" style="background:'+p.img[0]+'"><span style="position:relative">'+esc(p.img[1])+'</span></div>':"")
 +'<div class="pactions">'
 +'<button class="pact'+(liked?" liked":"")+'" data-like="'+p.id+'" aria-label="إعجاب">'+ic("heart",22)+arNum(p.likes+(liked?1:0))+'</button>'
 +(p.noComments
   ?'<button class="pact" data-act="commentsclosed" aria-label="الردود مغلقة">'+ic("comment",22)+arNum(p.comments.length)+'</button>'
   :'<button class="pact" data-comment="'+p.id+'" aria-label="تعليق">'+ic("comment",22)+arNum(p.comments.length)+'</button>')
 +'<button class="pact'+(rep?" reposted":"")+'" data-repost="'+p.id+'" aria-label="إعادة نشر">'+ic("repost",22)+arNum(p.reposts+(rep?1:0))+'</button>'
 +'<button class="pact" data-act="share" aria-label="مشاركة">'+ic("send",22)+'</button>'
 +'<button class="pact'+(saved?" saved":"")+'" data-save="'+p.id+'" aria-label="حفظ">'+ic("bookmark",22)+'</button>'
 +likersHTML(p)
 +'</div>'
 +(p._open&&!p.noComments?'<div style="margin-top:8px">'
   +p.comments.map(function(c){return '<div style="display:flex;gap:9px;margin-bottom:9px">'+avatar(c.name,32,GRADS[c.name.length%8])+'<div style="background:var(--chip);border-radius:14px;padding:7px 12px;flex:1"><b style="font-size:13px">'+esc(c.name)+'</b><div style="font-size:13.5px;font-weight:600">'+esc(c.text)+'</div></div></div>';}).join("")
   +'<div style="display:flex;gap:8px"><input class="input" id="cmt-'+p.id+'" placeholder="اكتب تعليقك…" style="border-radius:99px;padding:9px 15px"><button class="sendbtn" style="width:44px;height:44px;flex-basis:44px" data-sendcomment="'+p.id+'" aria-label="إرسال التعليق">'+ic("send",19)+'</button></div></div>':"")
 +'</article>';
}
function vPosts(){
 return topbar(false)+'<main class="page"><div style="display:flex;align-items:center;justify-content:space-between;margin:2px 2px 8px"><h1>المنشورات</h1><span class="badge blue">'+ic("flame",12)+' نشاط الطلاب</span></div>'
 +POSTS.map(postCard).join("")
 +'</main><button class="fab" data-act="compose" aria-label="منشور جديد">'+ic("feather",25)+'</button>';
}
function composerHTML(){
 return '<div class="composerwrap" role="dialog" aria-modal="true" aria-label="منشور جديد"><div class="composerin">'
 +'<div class="composerhead"><button class="cancel" data-act="cancelcompose">إلغاء</button>'
 +'<span style="flex:1"></span>'
 +'<button class="iconbtn" data-act="composeropts" aria-label="خيارات المنشور" style="color:#fff">'+ic("dots",24)+'</button>'
 +'<button class="pub" id="composerPub" data-act="publishpost" disabled>نشر</button></div>'
 +'<div class="composerbody"><textarea id="composerText" placeholder="ما الجديد؟" maxlength="500" aria-label="نص المنشور"></textarea>'
 +avatar("زائر",44,"linear-gradient(135deg,#1D9BF0,#7C3AED)")+'</div>'
 +(S.composerTemp?'<div class="tempnotice">'+ic("clock",18)+'سيختفي هذا المنشور بعد 24 ساعة</div>':"")
 +(S.composerOpts
   ?'<div class="optsheet">'
    +'<button class="optrow" data-act="toggletemp"><span class="sq" style="background:rgba(245,179,1,.16);color:#FBBF24">'+ic("clock",21)+'</span><span style="flex:1"><b style="display:block;font-size:15px">منشور مؤقت</b><span style="font-size:12.5px;color:#8B9BB4;font-weight:700">يختفي بعد 24 ساعة</span></span><span class="switch'+(S.composerTemp?" on":"")+'"></span></button>'
    +'<button class="optrow" data-act="togglenocomments"><span class="sq" style="background:rgba(239,68,68,.15);color:#F87171">'+ic("comment",21)+'</span><span style="flex:1"><b style="display:block;font-size:15px">منع التعليقات</b><span style="font-size:12.5px;color:#8B9BB4;font-weight:700">إغلاق الردود على هذا المنشور</span></span><span class="switch'+(S.composerNoComments?" on":"")+'"></span></button>'
    +'</div>'
   :"")
 +'<div class="composertools">'
 +'<button class="iconbtn" data-tool="صورة" aria-label="صورة" title="صورة">'+ic("image",22)+'</button>'
 +'<button class="iconbtn" data-tool="GIF" aria-label="GIF" style="font-weight:900;font-size:11px;width:auto;padding:0 8px">GIF</button>'
 +[["poll","استطلاع"],["quiz","كويز"],["mic","صوت"],["smile","إيموجي"],["pin","موقع"]].map(function(t){
   return '<button class="iconbtn" data-tool="'+t[1]+'" aria-label="'+t[1]+'" title="'+t[1]+'">'+ic(t[0],22)+'</button>';}).join("")
 +'</div></div></div>';
}
function openComposer(){
 S.composerTemp=false;S.composerNoComments=false;S.composerOpts=false;
 overlay.innerHTML=composerHTML();
 bindComposer();
}
function bindComposer(){
 var t=document.getElementById("composerText"),pub=document.getElementById("composerPub");
 if(t){
  t.focus();
  t.addEventListener("input",function(){if(pub)pub.disabled=!t.value.trim();});
 }
}
function refreshComposer(){
 var t=document.getElementById("composerText"),v=t?t.value:"";
 overlay.innerHTML=composerHTML();
 var n=document.getElementById("composerText");
 if(n){n.value=v;}
 bindComposer();
 var pub=document.getElementById("composerPub");
 if(pub)pub.disabled=!v.trim();
}
/* ================= challenges ================= */
function vChallenges(){
 var h=topbar(false)+'<main class="page"><h1 style="margin:2px 2px 14px">التحديات</h1>'
 +'<div class="grid2">'
 +'<button class="bigcard" data-act="channel" style="background:linear-gradient(135deg,#0B2A4A,#5B21B6)">'+ic("send",34)+'<b style="font-size:16px">انضم لقناة التحديات</b><span style="font-size:12.5px;opacity:.88;font-weight:700">تحدي جديد كل ليلة</span></button>'
 +'<button class="bigcard" data-act="startduel" style="background:linear-gradient(135deg,#831843,#E91E63)">'+ic("swords",34)+'<b style="font-size:16px">ابدأ تحدي</b><span style="font-size:12.5px;opacity:.88;font-weight:700">٥ أسئلة ضد خصم مباشر</span></button>'
 +'</div>'
 +'<div style="position:relative;margin:16px 0 4px"><input class="input" id="oppSearch" placeholder="ابحث عن خصم…" style="border-radius:99px;padding-inline-start:46px"><span style="position:absolute;inset-inline-start:15px;top:50%;transform:translateY(-50%);color:var(--muted)">'+ic("search",19)+'</span></div>'
 +'<div class="sec">متصلون الآن <span class="badge green">'+ONLINE.length+' متصل</span></div>'
 +ONLINE.map(function(u){
   return '<div class="row"><span style="position:relative">'+avatar(u.name,48,u.grad,true)+'</span><span class="grow"><span class="name" style="display:flex;align-items:center;gap:5px">'+esc(u.name)+QGVerify.renderBadge(u)+'</span><span class="meta">'+esc(u.lvl)+' • جاهز للتحدي</span></span><button class="btn pink" data-duel="'+esc(u.name)+'" style="min-height:40px;padding:7px 18px;font-size:13.5px">تحدَّ</button></div>';
  }).join("")
 +'<div class="sec">سجلي</div><div class="card"><div class="stats" style="margin:0">'
 +'<div><b>'+(S.duelWins||0)+'</b><span>فوز</span></div><div><b>'+(S.duelLosses||0)+'</b><span>خسارة</span></div><div><b>'+num(S.points)+'</b><span>نقطة</span></div><div><b>'+(S.premium?"مميز":"زائر")+'</b><span>الحساب</span></div>'
 +'</div></div></main>';
 return h;
}
/* ================= heroes ================= */
function vHeroes(){
 var top=HEROES.slice(0,3),rest=HEROES.slice(3);
 var order=[top[1],top[0],top[2]],heights=[86,118,66],cols=["linear-gradient(180deg,#94A3B8,#64748B)","linear-gradient(180deg,#FFC93C,#D97706)","linear-gradient(180deg,#D97706,#92400E)"],ranks=[2,1,3],sizes=[58,72,54];
 var h=topbar(false)+'<main class="page"><div style="text-align:center;margin-top:4px"><span class="squircle" style="width:60px;height:60px;border-radius:20px;margin:0 auto 8px;background:rgba(245,179,1,.16);color:var(--gold)">'+ic("trophy",30)+'</span><h1>الأبطال</h1><div class="sub">أعلى الطلاب نقاطًا هذا الأسبوع</div></div>'
 +'<div class="podium">'+order.map(function(u,i){
   return '<div class="pod">'+avatar(u.name,sizes[i],u.grad)
   +'<button class="pname" data-profile="'+esc(u.name)+'" style="margin:7px auto 0;color:var(--text)">'+esc(u.name)+QGVerify.renderBadge(u)+'</button>'
   +'<div class="ppts">'+num(u.pts)+' نقطة</div>'
   +'<div class="stand" style="height:'+heights[i]+'px;background:'+cols[i]+'"><span style="position:relative">'+ranks[i]+'</span></div></div>';
  }).join("")+'</div>'
 +rest.map(function(u,i){
   return '<div class="row"><span class="ranknum">'+(i+4)+'</span>'+avatar(u.name,46,u.grad)
   +'<span class="grow"><button class="name" data-profile="'+esc(u.name)+'" style="display:flex;align-items:center;gap:5px;color:var(--text);padding:0;min-height:0;text-align:right">'+esc(u.name)+QGVerify.renderBadge(u)+'</button>'
   +'<span class="progress" style="display:block;margin-top:6px"><i style="width:'+Math.round(u.pts/HEROES[0].pts*100)+'%"></i></span></span>'
   +'<b style="color:var(--blue)">'+num(u.pts)+'</b></div>';
  }).join("")
 +'<div class="card" style="display:flex;align-items:center;gap:13px;margin-top:4px">'+avatar("زائر",48,GRADS[1])
 +'<span class="grow"><b>أنت — زائر</b><br><span class="sub">'+num(S.points)+' نقطة • حل اختبارات واكسب نقاط عشان تطلع في الترتيب</span></span>'
 +'<button class="btn" data-act="startquiz" style="min-height:42px;padding:8px 18px;font-size:13.5px">العب الآن</button></div></main>';
 return h;
}
/* ================= profile themes (برق etc.) ================= */
var PROFILE_THEMES=[
 {id:"none",name:"بدون",bg:"linear-gradient(135deg,#334155,#1E293B)",icon:"x",color:"#94A3B8"},
 {id:"lightning",name:"برق",bg:"linear-gradient(135deg,#2E1065,#4C1D95)",icon:"zap",color:"#8B5CF6"},
 {id:"rain",name:"مطر",bg:"linear-gradient(135deg,#0C2A4A,#155E8A)",icon:"drop",color:"#38BDF8"},
 {id:"storm",name:"مطر ورعد",bg:"linear-gradient(135deg,#111827,#1E3A5F)",icon:"zap",color:"#FACC15"},
 {id:"fire",name:"نار",bg:"linear-gradient(135deg,#450A0A,#991B1B)",icon:"flame",color:"#FB923C"},
 {id:"snow",name:"ثلج",bg:"linear-gradient(135deg,#1E3A5F,#33527A)",icon:"snow",color:"#E0F2FE"},
 {id:"stars",name:"نجوم",bg:"linear-gradient(135deg,#0B1026,#1E1B4B)",icon:"star",color:"#FDE68A"},
 {id:"bubbles",name:"فقاعات",bg:"linear-gradient(135deg,#083344,#0E7490)",icon:"sparkles",color:"#A5F3FC"},
 {id:"hearts",name:"قلوب",bg:"linear-gradient(135deg,#500724,#9D174D)",icon:"heart",color:"#F9A8D4"},
 {id:"leaves",name:"أوراق",bg:"linear-gradient(135deg,#052E1B,#166534)",icon:"leaf",color:"#86EFAC"},
 {id:"sand",name:"رمال",bg:"linear-gradient(135deg,#451A03,#92400E)",icon:"sun",color:"#FCD34D"},
 {id:"fireworks",name:"ألعاب نارية",bg:"linear-gradient(135deg,#1E1B4B,#6D28D9)",icon:"sparkles",color:"#F0ABFC"},
 {id:"crystal",name:"كريستال",bg:"linear-gradient(135deg,#164E63,#155E75)",icon:"gem",color:"#A5F3FC"},
 {id:"water",name:"ماء",bg:"linear-gradient(135deg,#082F49,#0369A1)",icon:"drop",color:"#7DD3FC"}
];
var PROFILE_FRAMES=[
 {id:"none",name:"بدون",color:"transparent"},
 {id:"gold",name:"ذهبي",color:"#F5B301"},
 {id:"silver",name:"فضي",color:"#CBD5E1"},
 {id:"bronze",name:"برونزي",color:"#D97706"},
 {id:"blue",name:"أزرق",color:"#1D9BF0"},
 {id:"green",name:"أخضر",color:"#22C55E"},
 {id:"red",name:"أحمر",color:"#EF4444"},
 {id:"pink",name:"وردي",color:"#E91E63"},
 {id:"purple",name:"بنفسجي",color:"#8B5CF6"}
];
function themeById(id){for(var i=0;i<PROFILE_THEMES.length;i++)if(PROFILE_THEMES[i].id===id)return PROFILE_THEMES[i];return PROFILE_THEMES[0];}
function frameById(id){for(var i=0;i<PROFILE_FRAMES.length;i++)if(PROFILE_FRAMES[i].id===id)return PROFILE_FRAMES[i];return PROFILE_FRAMES[0];}
function fxHTML(id,light){
 if(!id||id==="none")return "";
 var t=themeById(id),h='<div class="fx" aria-hidden="true">',i,x,y,d;
 if(id==="lightning"||id==="storm"){
  var bolts=[[12,16,34],[46,8,26],[74,20,40],[88,10,24]];
  for(i=0;i<bolts.length;i++)h+='<span class="bolt'+(id==="storm"?" bolty":"")+'" style="inset-inline-start:'+bolts[i][0]+'%;top:'+bolts[i][1]+'%;animation-delay:'+(i*.55)+'s">'+ic("zap",bolts[i][2])+'</span>';
 }
 if(id==="rain"||id==="storm"){
  for(i=0;i<26;i++){x=(i*53+7)%100;d=(i%7)*.28;
   h+='<i style="inset-inline-start:'+x+'%;top:-14px;width:2px;height:15px;background:rgba(125,211,252,.75);transform:rotate(14deg);animation:fxfall 1.15s linear '+d+'s infinite"></i>';}
 }
 if(id==="snow"||id==="sand"||id==="leaves"){
  var col=id==="snow"?"rgba(255,255,255,.9)":id==="sand"?"rgba(252,211,77,.8)":"rgba(134,239,172,.85)";
  var n=light?16:28;
  for(i=0;i<n;i++){x=(i*67+13)%100;y=(i*41+7)%88;d=(i%9)*.45;var sz=id==="leaves"?7:3+(i%3);
   h+='<i style="inset-inline-start:'+x+'%;top:'+(light?y:-8)+'%;width:'+sz+'px;height:'+sz+'px;background:'+col+';opacity:.85;animation:'+(light?"fxtwinkle 3.4s ease-in-out "+d+"s infinite":"fxdrift "+(3.6+(i%4))+"s linear "+d+"s infinite")+'"></i>';}
 }
 if(id==="fire"||id==="bubbles"||id==="hearts"||id==="water"){
  var col2=id==="fire"?"rgba(251,146,60,.9)":id==="hearts"?"rgba(249,168,212,.9)":"rgba(165,243,252,.65)";
  for(i=0;i<20;i++){x=(i*59+11)%96;d=(i%8)*.4;var sz2=4+(i%4)*2;
   h+='<i style="inset-inline-start:'+x+'%;bottom:4px;width:'+sz2+'px;height:'+sz2+'px;background:'+col2+';animation:fxrise '+(2.8+(i%4)*.6)+'s ease-in '+d+'s infinite"></i>';}
 }
 if(id==="stars"||id==="fireworks"||id==="crystal"){
  for(i=0;i<26;i++){x=(i*61+9)%98;y=(i*47+5)%88;d=(i%7)*.35;var sz3=2+(i%3);
   h+='<i style="inset-inline-start:'+x+'%;top:'+y+'%;width:'+sz3+'px;height:'+sz3+'px;background:'+t.color+';box-shadow:0 0 8px '+t.color+';animation:fxtwinkle '+(1.8+(i%4)*.5)+'s ease-in-out '+d+'s infinite"></i>';}
 }
 return h+'</div>';
}
function coverHTML(themeId,lightSnow){
 var bg=themeId&&themeId!=="none"?themeById(themeId).bg:"linear-gradient(120deg,#0B1526,#16233C 55%,#1E2A4A)";
 return '<div class="coverfx" style="background:'+bg+'">'+fxHTML(themeId&&themeId!=="none"?themeId:(lightSnow?"snow":"none"),!!lightSnow)+'</div>';
}
function ringAvatar(name,size,grad,themeId,frameId){
 var t=themeById(themeId),f=frameById(frameId);
 var ring=f.id!=="none"?f.color:(t.id!=="none"?t.color:"transparent");
 var glow=ring!=="transparent"?'box-shadow:0 0 0 3px '+ring+',0 0 22px '+ring+'99;':"";
 return '<span class="glowring" style="background:var(--bg);'+glow+'">'+avatar(name,size,grad)+'</span>';
}
function lockedFeature(){
 modal('<div style="text-align:center"><span class="squircle" style="width:76px;height:76px;border-radius:25px;margin:2px auto 13px;background:linear-gradient(180deg,#FFE29A,#F5B301);color:#7A5200">'+ic("crown",37)+'</span>'
 +'<h2>ميزة للمشتركين</h2><p class="sub" style="margin:8px 4px 19px;font-size:14px">هذه الميزة حصرية للمشتركين، اشترك الآن للوصول إليها.</p>'
 +'<button class="btn gold block" data-go="subscribe">'+ic("crown",19)+' اشترك الآن</button>'
 +'<button class="btn ghost block" data-act="closemodal" style="margin-top:10px">لاحقًا</button></div>');
}
/* ================= other user profile ================= */
function findUser(name){
 var i,p=null;
 for(i=0;i<POSTS.length;i++)if(POSTS[i].name===name)p=POSTS[i];
 var hero=null;for(i=0;i<HEROES.length;i++)if(HEROES[i].name===name)hero=HEROES[i];
 var on=null;for(i=0;i<ONLINE.length;i++)if(ONLINE[i].name===name)on=ONLINE[i];
 var base=p||hero||on||{name:name,handle:"@student",grad:GRADS[name.length%8],ver:false};
 return {
  name:name,handle:base.handle||"@student",grad:base.grad,ver:!!base.ver,
  private:!!(p&&p.private),pts:hero?hero.pts:(base.ver?6420:3180),
  theme:base.ver?"lightning":"snow",
  followers:base.ver?1284:342,following:base.ver?96:210
 };
}
function vProfile(){
 var u=S.profileUser||findUser("طالب");
 var lvl=1+Math.floor(u.pts/900);
 var following=!!S.following[u.handle];
 var h=topbar(false)+'<main class="page">'+backHead("الملف الشخصي","","posts")
 +'<div class="coverwrap">'+coverHTML(u.theme,false)+'</div>'
 +'<div style="display:flex;align-items:flex-end;gap:14px;margin:-38px 8px 0;position:relative">'
 +ringAvatar(u.name,76,u.grad,u.theme,"none")
 +'<span style="flex:1"></span>'
 +'<button class="followbtn'+(following?" on":"")+'" data-follow="'+esc(u.handle)+'">'+(following?"بتتابعه":"متابعة")+'</button></div>';
 if(u.private&&!following){
  h+='<div style="margin:14px 8px 0"><h1 style="font-size:22px;display:flex;align-items:center;gap:6px">'+esc(u.name)+QGVerify.renderBadge(u)+'</h1>'
  +'<div class="sub" dir="ltr" style="text-align:right">'+esc(u.handle)+'</div></div>'
  +'<div class="empty" style="padding:38px 20px"><div class="big">'+ic("lock",34)+'</div>'
  +'<b style="color:var(--text);font-size:17px">هذا الحساب خاص</b>'
  +'<div>تابعه عشان تشوف منشوراته وتحدياته</div>'
  +'<button class="btn" data-follow="'+esc(u.handle)+'" style="margin-top:16px">تابعه</button></div></main>';
  return h;
 }
 h+='<div style="display:flex;align-items:center;gap:10px;margin:12px 8px 0">'
 +'<span class="likers" style="margin:0">'+["طالب","طالب","ليلى حسن"].map(function(n,i){return avatar(n,26,GRADS[(n.length+i)%8]);}).join("")+'</span>'
 +'<span class="sub"><b style="color:var(--text)">'+arNum(u.followers)+'</b> متابِع · <b style="color:var(--text)">'+arNum(u.following)+'</b> متابَع</span></div>'
 +'<div style="margin:10px 8px 0"><h1 style="font-size:22px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">'+esc(u.name)+QGVerify.renderBadge(u)
 +(u.ver?' <span class="subpill">'+ic("crown",12)+'مشترك</span>':"")+'</h1>'
 +'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:5px;font-weight:800;font-size:13.5px">'
 +'<span style="color:var(--gold)">'+arNum(u.pts)+' نقطة</span><span class="sub">· المستوى '+arNum(lvl)+'</span>'
 +shieldBadge()+'<span class="sub">مساهم</span></div>'
 +'<div class="sub" dir="ltr" style="text-align:right;margin-top:2px">'+esc(u.handle)+'</div></div>'
 +'<div style="display:flex;gap:10px;margin:16px 0 4px">'
 +'<button class="btn" data-duel="'+esc(u.name)+'" style="flex:1">'+ic("swords",19)+' نافس</button>'
 +'<button class="btn" data-giftpoints="'+esc(u.name)+'" style="flex:1">'+ic("gift",19)+' إهداء نقاط</button></div>'
 +'<div class="tabs" style="margin-top:14px;border-bottom:1px solid var(--line)">'
 +[["challenges","التحديات"],["posts","المنشورات"],["results","النتائج"],["rating","التقييم"]].map(function(t){
   return '<button class="tab'+(S.profileTab===t[0]?" on":"")+'" data-profiletab="'+t[0]+'">'+t[1]+'</button>';}).join("")
 +'</div><div style="padding-top:16px">';
 if(S.profileTab==="challenges"){
  h+='<div class="chiprow" style="margin-bottom:8px">'
   +["الكل","فيزياء","كيمياء","أحياء","رياضيات"].map(function(f){
     return '<button class="chip'+(S.profileFilter===f?" on":"")+'" data-profilefilter="'+f+'">'+f+'</button>';}).join("")
   +'</div><div class="empty"><div class="big">'+ic("swords",34)+'</div><b style="color:var(--text)">لا توجد تحديات بعد</b><div>نافسه في أول تحدي بينكم</div></div>';
 }else if(S.profileTab==="posts"){
  var mine=POSTS.filter(function(p){return p.name===u.name;});
  h+=mine.length?mine.map(postCard).join("")
   :'<div class="empty"><div class="big">'+ic("feather",34)+'</div><b style="color:var(--text)">لا توجد منشورات بعد</b></div>';
 }else if(S.profileTab==="results"){
  h+='<div class="card"><div class="stats" style="margin:0"><div><b>'+arNum(u.pts)+'</b><span>النقاط</span></div><div><b>'+arNum(lvl)+'</b><span>المستوى</span></div><div><b>'+arNum(48+u.name.length*3)+'</b><span>اختبار محلول</span></div><div><b>'+arNum(17+u.name.length)+'</b><span>فوز بالتحديات</span></div></div></div>';
 }else{
  h+='<div class="card" style="text-align:center"><div style="color:var(--gold);display:flex;justify-content:center;gap:3px">'
   +[1,2,3,4,5].map(function(){return ic("star",26);}).join("")
   +'</div><h2 style="margin-top:8px">٤٫٨ من ٥</h2><div class="sub">تقييم زمايله في التحديات والمساعدة</div></div>';
 }
 return h+'</div></main>';
}
/* ================= account ================= */
function vAccount(){
 var lvl=1+Math.floor(S.points/200);
 var h=topbar(false)+'<main class="page">'
 +'<div class="coverwrap">'+coverHTML(S.premium?S.profileTheme:"none",!S.premium||S.profileTheme==="none")+'</div>'
 +'<div style="display:flex;align-items:flex-end;gap:14px;margin:-38px 8px 0;position:relative">'
 +ringAvatar("زائر",76,"linear-gradient(135deg,#1D9BF0,#7C3AED)",S.premium?S.profileTheme:"none",S.premium?S.profileFrame:"none")
 +'</div>'
 +'<div style="margin:12px 8px 0"><h1 style="font-size:22px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">زائر'+(S.premium?""+' <span class="subpill">'+ic("crown",12)+'مشترك</span>':"")+'</h1>'
 +'<div class="sub" dir="ltr" style="text-align:right">@guest • '+(S.premium?"حساب مميز موثّق":"حساب زائر")+'</div></div>'
 +'<div class="stats"><div><b>'+arNum(S.points)+'</b><span>النقاط</span></div><div><b>'+arNum(lvl)+'</b><span>المستوى</span></div><div><b>٠</b><span>المتابَعون</span></div><div><b>٠</b><span>المتابِعون</span></div></div>'
 +(S.premium
   ?'<div class="premium" style="background:linear-gradient(120deg,#8A7A1F,#B8860B 60%,#D9A514);color:#FFF8E1"><span class="squircle" style="background:rgba(255,255,255,.22);border-radius:50%">'+ic("crown",20)+'</span><span class="grow" style="flex:1"><b style="font-size:16px">اشتراكك المميز مفعّل</b><br><span style="font-size:12.5px;font-weight:800;opacity:.9">كل الأسئلة والمميزات مفتوحة ليك</span></span>'+""+'</div>'
   :'<button class="premium" data-go="subscribe" style="background:linear-gradient(120deg,#8A7A1F,#B8860B 60%,#D9A514);color:#FFF8E1"><span class="squircle" style="background:rgba(255,255,255,.22);border-radius:50%">'+ic("crown",20)+'</span><span style="flex:1"><b style="font-size:16px">الاشتراك المميز</b><br><span style="font-size:12.5px;font-weight:800;opacity:.9">افتح جميع الأسئلة والمميزات والتوثيق الذهبي</span></span><span class="chev">'+ic("chevL",20)+'</span></button>')
 +'<div class="tabs" style="margin-top:16px;border-bottom:1px solid var(--line)">'
 +[["overview","نظرة عامة"],["myposts","منشوراتي"],["gifts","الهدايا"]].map(function(t){
   return '<button class="tab'+(S.accountTab===t[0]?" on":"")+'" data-accounttab="'+t[0]+'">'+t[1]+'</button>';}).join("")
 +'</div><div style="padding-top:16px">';
 if(S.accountTab==="overview"){
  h+='<div class="card" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;align-items:center"><b>تقدّمك للمستوى '+(lvl+1)+'</b><span class="badge blue">'+num(S.points%200)+' / 200 نقطة</span></div><div class="progress" style="margin-top:11px"><i style="width:'+Math.round((S.points%200)/2)+'%"></i></div><div class="sub" style="margin-top:8px">كل إجابة صحيحة بـ ١٠ نقاط، والفوز في التحدي بـ ٥٠ نقطة.</div></div>'
   +[["wallet","#22C55E","rgba(34,197,94,.14)","المحفظة","رصيدك ونقاطك واشتراكك","wallet"],
     ["book","#A78BFA","rgba(167,139,250,.16)","مكتبة أسئلتك","اختباراتك وأسئلتك المحفوظة","library"],
     ["bookmark","#F5B301","rgba(245,179,1,.15)","المنشورات المحفوظة","كل اللي حفظته في مكان واحد","saved"],
     ["zap","#8B5CF6","rgba(139,92,246,.16)","المظهر","ثيم البروفايل البرق وإطار الصورة","appearance"],
     ["settings","#8B9BB4","rgba(139,155,180,.16)","الإعدادات","الحساب والإشعارات والمظهر","settings"]]
    .map(function(r){return '<button class="row" data-go="'+r[5]+'"><span class="squircle" style="background:'+r[2]+';color:'+r[1]+'">'+ic(r[0],23)+'</span><span class="grow"><span class="name">'+r[3]+'</span><br><span class="meta">'+r[4]+'</span></span><span class="chev">'+ic("chevL",19)+'</span></button>';}).join("");
 }else if(S.accountTab==="myposts"){
  var mine=POSTS.filter(function(p){return p.mine;});
  h+=mine.length?mine.map(postCard).join("")
   :'<div class="empty"><div class="big">'+ic("feather",34)+'</div><b style="color:var(--text)">لسه ما نشرت حاجة</b><div>شارك أول منشور ليك مع الطلاب</div><button class="btn" data-act="compose" style="margin-top:14px">اكتب منشور</button></div>';
 }else{
  h+='<div class="grid2">'
   +[["gift","هدية يومية","افتحها كل يوم","daily"],["star","نجمة ذهبية","٥٠ نقطة","star"],["zap","نقاط مضاعفة","لساعة واحدة","boost"],["shield","حماية التحدي","مرة واحدة","shield"]]
    .map(function(g){return '<button class="card" data-gift="'+g[3]+'" style="text-align:center;padding:20px 12px"><span class="squircle" style="width:56px;height:56px;border-radius:18px;margin:0 auto 9px;background:rgba(245,179,1,.15);color:var(--gold)">'+ic(g[0],27)+'</span><b style="display:block">'+g[1]+'</b><span class="sub">'+g[2]+'</span></button>';}).join("")
   +'</div>';
 }
 return h+'</div></main>';
}
/* ================= subscribe ================= */
var PLANS=[
 {id:"month",name:"شهري",price:25,per:"شهر واحد",note:""},
 {id:"quarter",name:"٣ شهور",price:50,per:"٣ شهور",note:"الأكثر اختيارًا"},
 {id:"year",name:"سنوي",price:100,per:"سنة كاملة",note:"أوفر خطة"}
];
function vSubscribe(){
 var plan=PLANS.filter(function(p){return p.id===S.plan;})[0];
 var h=topbar(false)+'<main class="page">'+backHead("الاشتراك المميز","","account")
 +'<div style="text-align:center;padding:6px 0 4px"><span class="squircle" style="width:84px;height:84px;border-radius:28px;margin:0 auto 12px;background:linear-gradient(180deg,#FFE29A,#F5B301);color:#7A5200;box-shadow:0 16px 36px rgba(245,179,1,.4)">'+ic("crown",42)+'</span>'
 +'<h1>الاشتراك المميز</h1><div style="font-size:26px;font-weight:900;color:var(--gold);margin-top:4px">'+plan.price+' جنيه <span style="font-size:14px;color:var(--muted)">/ '+plan.per+'</span></div></div>'
 +'<div class="card" style="margin:14px 0">'
 +["فتح جميع الأسئلة والاختبارات في كل المواد","علامة التوثيق الذهبية جنب اسمك","تحديات غير محدودة ونقاط مضاعفة","مكتبة أسئلتك بالذكاء الاصطناعي","جدول مذاكرة ذكي «لم المنهج»","بدون إعلانات نهائيًا"]
  .map(function(f){return '<div class="feat"><span class="ck">'+ic("check",13)+'</span>'+f+'</div>';}).join("")
 +'</div>'
 +'<div class="sec">اختر خطتك</div>'
 +PLANS.map(function(p){
   return '<button class="plan'+(S.plan===p.id?" on":"")+'" data-plan="'+p.id+'"><span class="squircle" style="background:rgba(245,179,1,.15);color:var(--gold)">'+ic("crown",23)+'</span><span class="grow" style="flex:1"><b style="font-size:16px">'+p.name+'</b>'+(p.note?' <span class="badge gold">'+p.note+'</span>':"")+'<br><span class="meta" style="color:var(--muted);font-size:12.5px;font-weight:700">'+p.per+' — كل المميزات</span></span><b style="font-size:18px;color:var(--gold)">'+p.price+' جنيه</b></button>';
  }).join("")
 +(S.premium
   ?'<div class="card" style="text-align:center;border-color:rgba(245,179,1,.5)"><b style="color:var(--gold)">اشتراكك المميز مفعّل بالفعل</b><div class="sub">استمتع بكل الأسئلة والمميزات والتوثيق الذهبي</div></div>'
   :'<button class="btn gold block" data-act="dosubscribe" style="margin-top:6px">'+ic("crown",19)+' اشترك الآن — '+plan.price+' جنيه</button>'
    +'<button class="btn ghost block" data-act="allplans" style="margin-top:10px">عرض كل الخطط</button>')
 +'</main>';
 return h;
}
/* ================= sub pages ================= */
function vLibrary(){
 return topbar(false)+'<main class="page">'+backHead("مكتبة أسئلتك","اعمل اختباراتك ونظّم أسئلتك","home")
 +'<div class="grid2">'
 +'<button class="bigcard" data-act="startquiz" style="background:linear-gradient(135deg,#2E1065,#7C3AED)">'+ic("sparkles",34)+'<b style="font-size:16px">اختبار بالذكاء</b><span style="font-size:12.5px;opacity:.88;font-weight:700">أسئلة على مقاس مستواك</span></button>'
 +'<button class="bigcard" data-act="manualtest" style="background:linear-gradient(135deg,#0B2A4A,#1D9BF0)">'+ic("edit",34)+'<b style="font-size:16px">اختبار يدوي</b><span style="font-size:12.5px;opacity:.88;font-weight:700">اختار المادة والفصل بنفسك</span></button>'
 +'</div><div class="sec">اختباراتي</div>'
 +[]
  .map(function(t){return '<button class="row" data-act="startquiz"><span class="squircle" style="background:rgba(167,139,250,.16);color:#A78BFA">'+ic("book",23)+'</span><span class="grow"><span class="name">'+t[0]+'</span><br><span class="meta">'+t[1]+'</span></span><span class="chev">'+ic("chevL",19)+'</span></button>';}).join("")
 +'<div class="sec">أسئلة محفوظة</div><div class="empty" style="padding:28px 16px"><div class="big">'+ic("bookmark",34)+'</div><b style="color:var(--text)">لا توجد أسئلة محفوظة بعد</b><div>احفظ أي سؤال وانت بتحل وهتلاقيه هنا</div></div></main>';
}
var SCHED=[
 {t:"إنت في سنة كام؟",opts:["تالتة ثانوي","تانية ثانوي","أولى ثانوي","تالتة أزهر"]},
 {t:"شعبتك إيه؟",opts:["علمي علوم","علمي رياضة","أدبي","أزهري"]},
 {t:"تقدر تذاكر كام ساعة في اليوم؟",opts:["ساعتين","٤ ساعات","٦ ساعات","٨ ساعات فأكتر"]},
 {t:"إيه أكتر مادة متراكمة عليك؟",opts:["الفيزياء","الكيمياء","الأحياء","الرياضيات","العربي","الإنجليزي"]}
];
function vSchedule(){
 var h=topbar(false)+'<main class="page">'+backHead("لم المنهج","جدول مذاكرة ذكي في ٤ خطوات","home");
 if(S.schedStep>=SCHED.length){
  var days=["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
  var mats=[S.sched[3]||"الفيزياء","الكيمياء","الأحياء","اللغة العربية","اللغة الإنجليزية","مراجعة شاملة"];
  h+='<div class="card" style="text-align:center;margin-bottom:14px"><span class="squircle" style="width:66px;height:66px;border-radius:22px;margin:0 auto 10px;background:rgba(34,197,94,.15);color:var(--green)">'+ic("check",32)+'</span><h2>جدولك جاهز يا بطل</h2><div class="sub">'+esc(S.sched[0]||"")+' • '+esc(S.sched[1]||"")+' • '+esc(S.sched[2]||"")+' يوميًا</div></div>'
   +days.map(function(d,i){return '<div class="row"><span class="squircle" style="background:rgba(29,155,240,.14);color:var(--blue)">'+ic("calendar",23)+'</span><span class="grow"><span class="name">'+d+'</span><br><span class="meta">'+mats[i]+' + حل اختبار من بنك الأسئلة</span></span><span class="badge blue">'+(i===5?"مراجعة":"مذاكرة")+'</span></div>';}).join("")
   +'<button class="btn block" data-act="schedrestart" style="margin-top:8px">اعمل جدول جديد</button>';
  return h+'</main>';
 }
 var st=SCHED[S.schedStep];
 h+='<div class="steps">'+SCHED.map(function(_,i){return '<i class="'+(i<=S.schedStep?"on":"")+'"></i>';}).join("")+'</div>'
 +'<div class="sub" style="font-weight:900">خطوة '+(S.schedStep+1)+' من '+SCHED.length+'</div>'
 +'<h1 style="font-size:21px;margin:6px 0 18px">'+st.t+'</h1>'
 +'<div class="chiprow">'+st.opts.map(function(o){return '<button class="chip'+(S.sched[S.schedStep]===o?" on":"")+'" data-schedopt="'+esc(o)+'" style="padding:11px 20px;font-size:14.5px">'+o+'</button>';}).join("")+'</div>'
 +'<div style="display:flex;gap:10px;margin-top:26px">'
 +(S.schedStep>0?'<button class="btn ghost" data-act="schedback" style="flex:1">رجوع</button>':"")
 +'<button class="btn" data-act="schednext" style="flex:2" '+(S.sched[S.schedStep]?"":"disabled")+'>'+(S.schedStep===SCHED.length-1?"اعمل جدولي":"التالي")+'</button></div></main>';
 return h;
}
var GAMES=[
 ["تحدي السرعة","جاوب قبل ما الوقت يخلص","zap","#F59E0B","rgba(245,158,11,.16)"],
 ["معلومات عامة","٦٠٢ اختبار ذكاء ومعلومات","brain","#A78BFA","rgba(167,139,250,.16)"],
 ["أسئلة دينية","اختبر معلوماتك الدينية","mosque","#2DD4BF","rgba(45,212,191,.15)"],
 ["مين الأسرع؟","تحدي مباشر ضد صديق","swords","#F472B6","rgba(244,114,182,.15)"],
 ["ذاكرة الأبطال","افتكر وطابق البطاقات","layers","#38BDF8","rgba(56,189,248,.16)"]
];
function vGames(){
 return topbar(false)+'<main class="page">'+backHead("الألعاب","العب واكسب نقاط وانت بتتعلم","home")
 +'<div class="carousel" style="height:128px"><div class="slide on" style="background:linear-gradient(120deg,#3B0764,#7C3AED 60%,#E91E63)"><h2>اختبارات معلومات وذكاء</h2><p>602 اختبار • دينية وذكاء وتحدي وسرعة</p><button class="cta" data-act="startquiz">العب الآن</button></div></div>'
 +'<div class="sec">كل الألعاب</div>'
 +GAMES.map(function(g){return '<button class="row" data-act="startquiz"><span class="squircle" style="background:'+g[4]+';color:'+g[3]+'">'+ic(g[2],23)+'</span><span class="grow"><span class="name">'+g[0]+'</span><br><span class="meta">'+g[1]+'</span></span><span class="badge gold">+٥٠ نقطة</span></button>';}).join("")
 +'</main>';
}
function vWallet(){
 return topbar(false)+'<main class="page">'+backHead("المحفظة","رصيدك ونقاطك واشتراكك في مكان واحد","home")
 +'<div class="card" style="background:linear-gradient(130deg,#052E1B,#0B5C33 65%,#128A4C);color:#fff;border:0;position:relative;overflow:hidden;padding:22px">'
 +'<div style="display:flex;justify-content:space-between;align-items:flex-start;position:relative"><div><div style="font-weight:800;opacity:.85;font-size:13px">رصيد المحفظة</div><div style="font-size:32px;font-weight:900;line-height:1.3">0 جنيه</div></div>'+ic("wallet",34)+'</div>'
 +'<div style="display:flex;gap:22px;margin-top:14px;position:relative"><div><b style="font-size:19px">'+num(S.points)+'</b><div style="font-size:12px;font-weight:800;opacity:.85">نقطة</div></div><div><b style="font-size:19px">'+(S.premium?"مميز":"زائر")+'</b><div style="font-size:12px;font-weight:800;opacity:.85">الاشتراك</div></div><div><b style="font-size:19px">'+(1+Math.floor(S.points/200))+'</b><div style="font-size:12px;font-weight:800;opacity:.85">المستوى</div></div></div></div>'
 +'<div style="display:flex;gap:10px;margin:14px 0"><button class="btn" data-act="topup" style="flex:1">'+ic("plus",18)+' اشحن رصيد</button><button class="btn gold" data-go="subscribe" style="flex:1">'+ic("crown",18)+' الاشتراك المميز</button></div>'
 +'<div class="sec">آخر العمليات</div>'
 +(S.points>0?'<div class="row"><span class="squircle" style="background:rgba(245,179,1,.15);color:var(--gold)">'+ic("star",23)+'</span><span class="grow"><span class="name">نقاط من الحل والتحديات</span><br><span class="meta">اليوم</span></span><b style="color:var(--green)">+'+num(S.points)+'</b></div>'
   :'<div class="empty" style="padding:30px 16px"><div class="big">'+ic("wallet",34)+'</div><b style="color:var(--text)">لا توجد عمليات بعد</b><div>حل اختبارات واكسب أول نقاط ليك</div></div>')
 +'</main>';
}
function vContributors(){
 var list=[];
 return topbar(false)+'<main class="page">'+backHead("المساهمون","الطلاب اللي بيبنوا بنك الأسئلة معانا","home")
 +'<div class="card" style="text-align:center;margin-bottom:14px;border-color:rgba(245,179,1,.45)"><span class="badge gold">'+ic("crown",12)+' مساهم الأسبوع</span>'
 +'<div style="margin:12px 0 6px;display:grid;place-items:center">'+avatar("طالب",76,GRADS[1])+'</div>'
 +'<h2 style="display:flex;align-items:center;justify-content:center;gap:6px">طالب '+""+'</h2><div class="sub">أضاف ١٢٤٠ سؤال وساعد مئات الطلاب هذا الأسبوع</div></div>'
 +list.map(function(u){return '<div class="row">'+avatar(u[0],48,u[2])+'<span class="grow"><button class="name" data-profile="'+u[0]+'" style="display:flex;align-items:center;gap:5px;color:var(--text);padding:0;min-height:0;text-align:right">'+u[0]+""+shieldBadge()+'</button><span class="meta">'+u[4]+' مضافة</span></span><button class="chip'+(S.following[u[1]]?" on":"")+'" data-follow="'+u[1]+'">'+(S.following[u[1]]?"بتتابعه":"تابعه")+'</button></div>';}).join("")
 +'</main>';
}
function vGuide(){
 var secs=[
  ["book","المناهج والاختبارات","كل مواد تالتة ثانوي عام وأزهر، اختبارات مرتبة بالفصول والدروس مع تصحيح فوري وشرح لكل إجابة."],
  ["swords","التحديات","اتحدى زمايلك مباشرة في ٥ أسئلة، واللي يجاوب صح أكتر يكسب نقاط ويرتفع في ترتيب الأبطال."],
  ["star","النقاط والمستويات","كل إجابة صحيحة بـ ١٠ نقاط، والفوز في التحدي بـ ٥٠. اجمع نقاط واطلع مستويات وافتح هدايا."],
  ["crown","الاشتراك والتوثيق","الاشتراك المميز بيفتح كل الأسئلة والمميزات ويديك علامة التوثيق الذهبية جنب اسمك."],
  ["calendar","لم المنهج","جدول مذاكرة ذكي بيترتب على شعبتك ووقتك والمادة المتراكمة عليك."],
  ["bot","المساعد الذكي","اسأل المساعد في أي سؤال واقف معاك وهيشرحهولك خطوة خطوة من قسم المحادثات."]
 ];
 return topbar(false)+'<main class="page">'+backHead("دليل المميزات","كل اللي البوت وبنك الأسئلة بيعملوه في مكان واحد","home")
 +secs.map(function(s){return '<div class="card" style="display:flex;gap:14px;margin-bottom:11px"><span class="squircle" style="background:rgba(29,155,240,.14);color:var(--blue)">'+ic(s[0],23)+'</span><div><b style="font-size:15.5px">'+s[1]+'</b><div class="sub" style="font-size:13.5px;margin-top:2px">'+s[2]+'</div></div></div>';}).join("")
 +'<button class="btn block" data-go="subscribe" style="margin-top:6px">اشترك وافتح كل المميزات</button></main>';
}
function vArticle(){
 return topbar(false)+'<main class="page">'+backHead("مميزات البوت","مقال","home")
 +'<div class="carousel" style="height:150px;margin-bottom:16px"><div class="slide on" style="background:linear-gradient(120deg,#0B2A4A,#5B21B6 60%,#E91E63)"><h2>كل اللي البوت وبنك الأسئلة بيعملوه في مكان واحد</h2><p>اختبارات، أبطال، معسكرات، محادثات، وأكتر</p></div></div>'
 +[["اختبارات لكل مادة وفصل","أكتر من ٥١١٧ اختبار في ٣٠ مادة دراسية، مرتبين بالصف والشعبة والفصل، مع تصحيح فوري وشرح مبسط لكل سؤال عشان تتعلم من غلطك."],
   ["تحديات وأبطال","ادخل تحديات مباشرة ضد زمايلك، اجمع نقاط، واطلع في ترتيب الأبطال الأسبوعي. الفوز بيقربك من الهدايا والتوثيق الذهبي."],
   ["لم المنهج ومكتبة أسئلتك","اعمل جدول مذاكرة على مقاسك، وابنِ اختباراتك الخاصة بالذكاء أو يدويًا من مكتبة أسئلتك."],
   ["منشورات ومحادثات","شارك تقدمك وأسئلتك مع الطلاب في المنشورات، واسأل المساعد الذكي في المحادثات في أي وقت."]]
  .map(function(a){return '<h2 style="margin:18px 2px 6px">'+a[0]+'</h2><p style="margin:0 2px;font-weight:600;color:var(--muted)">'+a[1]+'</p>';}).join("")
 +'<button class="btn block" data-go="subscribe" style="margin-top:24px">اشترك الآن وافتح كل حاجة</button></main>';
}
function vSaved(){
 var saved=POSTS.filter(function(p){return S.savedPosts[p.id];});
 return topbar(false)+'<main class="page">'+backHead("المنشورات المحفوظة","","home")
 +(saved.length?saved.map(postCard).join("")
  :'<div class="empty"><div class="big">'+ic("bookmark",34)+'</div><b style="color:var(--text)">لا توجد منشورات محفوظة</b><div>اضغط علامة الحفظ على أي منشور وهتلاقيه هنا</div><button class="btn" data-go="posts" style="margin-top:14px">تصفح المنشورات</button></div>')
 +'</main>';
}
function vPublish(){
 return topbar(false)+'<main class="page">'+backHead("نشر أسئلة في قناة/جروب","انشر أسئلة بنك الأسئلة عندك تلقائيًا","home")
 +'<div class="card"><label class="f" style="margin-top:0">رابط القناة أو الجروب</label><input class="input" id="pubLink" placeholder="https://t.me/…" dir="ltr" style="text-align:left">'
 +'<label class="f">المادة</label><select class="input" id="pubSubject">'+ALL_SUBJECTS.map(function(s){return '<option>'+esc(s.name)+'</option>';}).join("")+'</select>'
 +'<label class="f">عدد الأسئلة في اليوم</label><div class="chiprow" id="pubCount">'
 +["٥ أسئلة","١٠ أسئلة","٢٠ سؤال"].map(function(c,i){return '<button class="chip'+(i===1?" on":"")+'" data-pubcount="'+c+'">'+c+'</button>';}).join("")
 +'</div><label class="f">وقت النشر</label><input class="input" id="pubTime" type="time" value="21:00">'
 +'<button class="btn block" data-act="dopublish" style="margin-top:20px">'+ic("send",18)+' فعّل النشر التلقائي</button></div></main>';
}
function vAppearance(){
 var h=topbar(false)+'<main class="page">'+backHead("المظهر","اختر شكل المنصة وبروفايلك","account")
 +'<div class="sec" style="margin-top:2px">ثيم التطبيق</div>'
 +'<div class="grid2">'
 +'<button class="card" data-theme-set="dark" style="text-align:center;padding:22px 12px;border:2px solid '+(S.theme==="dark"?"var(--blue)":"var(--line)")+'"><span class="squircle" style="width:58px;height:58px;border-radius:18px;margin:0 auto 10px;background:#131E33;color:#F5B301;border:1px solid #24334F">'+ic("moon",27)+'</span><b style="display:block">داكن</b><span class="sub">الكحلي الأصلي</span>'+(S.theme==="dark"?'<div style="margin-top:8px"><span class="badge blue">المفعّل</span></div>':"")+'</button>'
 +'<button class="card" data-theme-set="light" style="text-align:center;padding:22px 12px;border:2px solid '+(S.theme==="light"?"var(--blue)":"var(--line)")+'"><span class="squircle" style="width:58px;height:58px;border-radius:18px;margin:0 auto 10px;background:#EEF3FA;color:#F59E0B;border:1px solid #D7E2F0">'+ic("sun",27)+'</span><b style="display:block">فاتح</b><span class="sub">أبيض مريح للنهار</span>'+(S.theme==="light"?'<div style="margin-top:8px"><span class="badge blue">المفعّل</span></div>':"")+'</button>'
 +'</div>'
 +'<div class="sec">ثيم البروفايل '+(S.premium?"":'<span class="badge gold">'+ic("crown",12)+' للمشتركين</span>')+'</div>'
 +'<div class="card" style="margin-bottom:14px;padding:14px"><div class="coverwrap">'+coverHTML(S.premium?S.profileTheme:"lightning",false)+'</div>'
 +'<div style="display:flex;align-items:flex-end;gap:12px;margin:-34px 8px 0;position:relative">'
 +ringAvatar("زائر",64,"linear-gradient(135deg,#1D9BF0,#7C3AED)",S.premium?S.profileTheme:"lightning",S.premium?S.profileFrame:"none")
 +'<div style="padding-bottom:4px"><b style="font-size:16px;display:flex;align-items:center;gap:5px">زائر'+""+'</b>'
 +'<span class="sub">معاينة: '+(S.premium?themeById(S.profileTheme).name:"برق")+'</span></div></div></div>'
 +'<div class="tilegrid">'
 +PROFILE_THEMES.map(function(t){
   var on=S.premium&&S.profileTheme===t.id;
   return '<button class="themecell'+(on?" on":"")+'" data-profiletheme="'+t.id+'" aria-label="ثيم '+t.name+'">'
   +'<span class="themetile" style="background:'+t.bg+';color:'+t.color+'">'+ic(t.icon,26)
   +(t.id!=="none"?'<span class="crownmini">'+ic("crown",11)+'</span>':"")
   +'</span><span class="lbl">'+t.name+'</span></button>';
  }).join("")
 +'</div>'
 +'<div class="sec">إطار الصورة '+(S.premium?"":'<span class="badge gold">'+ic("crown",12)+' للمشتركين</span>')+'</div>'
 +'<div class="tilegrid">'
 +PROFILE_FRAMES.map(function(f){
   var on=S.premium&&S.profileFrame===f.id;
   return '<button class="themecell'+(on?" on":"")+'" data-profileframe="'+f.id+'" aria-label="إطار '+f.name+'">'
   +'<span class="themetile frametile" style="background:linear-gradient(135deg,#1D9BF0,#7C3AED);color:#fff;'+(f.id!=="none"?"box-shadow:inset 0 0 0 4px "+f.color+",0 0 14px "+f.color+"88;":"")+'"><b style="font-size:22px">ز</b>'
   +(f.id!=="none"?'<span class="crownmini">'+ic("crown",11)+'</span>':"")
   +'</span><span class="lbl">'+f.name+'</span></button>';
  }).join("")
 +'</div></main>';
 return h;
}
function vSettings(){
 var rows=[["notif","bell","الإشعارات","تنبيهات التحديات والمنشورات"],["sound","mic","أصوات التطبيق","أصوات الإجابة الصحيحة والفوز"],["public","eye","الملف الشخصي عام","الطلاب يقدروا يشوفوا نقاطك وترتيبك"],["challenge","swords","قبول التحديات","اسمح للطلاب يتحدوك مباشرة"]];
 return topbar(false)+'<main class="page">'+backHead("الإعدادات","","home")
 +'<div class="sec">الحساب</div>'
 +'<div class="row">'+avatar("زائر",48,GRADS[1])+'<span class="grow"><span class="name" style="display:flex;align-items:center;gap:5px">زائر'+""+'</span><span class="meta">'+(S.premium?"حساب مميز موثّق":"حساب زائر — اشترك للتوثيق")+'</span></span>'+(S.premium?"":'<button class="btn gold" data-go="subscribe" style="min-height:40px;padding:7px 16px;font-size:13px">اشترك</button>')+'</div>'
 +'<div class="sec">التفضيلات</div>'
 +rows.map(function(r){return '<div class="row"><span class="squircle" style="background:rgba(29,155,240,.13);color:var(--blue)">'+ic(r[1],22)+'</span><span class="grow"><span class="name">'+r[2]+'</span><br><span class="meta">'+r[3]+'</span></span><button class="switch'+(S.settings[r[0]]?" on":"")+'" data-setting="'+r[0]+'" aria-label="'+r[2]+'"></button></div>';}).join("")
 +'<button class="row" data-go="appearance"><span class="squircle" style="background:rgba(167,139,250,.16);color:#A78BFA">'+ic("moon",22)+'</span><span class="grow"><span class="name">المظهر</span><br><span class="meta">'+(S.theme==="dark"?"داكن":"فاتح")+'</span></span><span class="chev">'+ic("chevL",19)+'</span></button>'
 +'<button class="row" data-go="guide"><span class="squircle" style="background:rgba(34,197,94,.14);color:var(--green)">'+ic("shield",22)+'</span><span class="grow"><span class="name">دليل المميزات</span><br><span class="meta">اتعرف على كل إمكانيات المنصة</span></span><span class="chev">'+ic("chevL",19)+'</span></button>'
 +'</main>';
}
function vSearch(){
 var q=(S.searchQ||"").trim();
 var h=topbar(false)+'<main class="page">'+backHead("البحث","","home")
 +'<div style="position:relative"><input class="input" id="searchInput" placeholder="ابحث عن اختبار أو مادة أو منشور…" value="'+esc(S.searchQ||"")+'" style="border-radius:99px;padding-inline-start:46px"><span style="position:absolute;inset-inline-start:15px;top:50%;transform:translateY(-50%);color:var(--muted)">'+ic("search",19)+'</span></div>'
 +'<div class="tabs" style="margin-top:10px;border-bottom:1px solid var(--line)">'
 +[["tests","اختبارات"],["posts","منشورات"]].map(function(t){return '<button class="tab'+(S.searchTab===t[0]?" on":"")+'" data-searchtab="'+t[0]+'">'+t[1]+'</button>';}).join("")
 +'</div><div style="padding-top:16px">';
 if(S.searchTab==="tests"){
  var res=ALL_SUBJECTS.filter(function(s){return !q||s.name.indexOf(q)>-1;});
  h+=res.length?res.map(function(s){return subjectRow(s);}).join("")
   :'<div class="empty"><div class="big">'+ic("search",34)+'</div><b style="color:var(--text)">لا توجد نتائج</b><div>جرّب كلمة تانية</div></div>';
 }else{
  var rp=POSTS.filter(function(p){return !q||p.text.indexOf(q)>-1||p.name.indexOf(q)>-1;});
  h+=rp.length?rp.map(postCard).join("")
   :'<div class="empty"><div class="big">'+ic("search",34)+'</div><b style="color:var(--text)">لا توجد منشورات</b><div>جرّب كلمة تانية</div></div>';
 }
 return h+'</div></main>';
}
function vNotifications(){
 return topbar(false)+'<main class="page">'+backHead("الإشعارات","","home")
 +NOTIFS.map(function(n){return '<div class="row"><span class="squircle" style="background:'+n.bg+';color:'+n.color+'">'+ic(n.icon,23)+'</span><span class="grow"><span class="name">'+n.title+'</span><br><span class="meta">'+n.body+'</span></span><span class="meta">'+n.time+'</span></div>';}).join("")
 +'</main>';
}
function vChats(){
 if(S.chatWith){
  var c=CHATS.filter(function(x){return x.id===S.chatWith;})[0];
  var msgs=CHAT_MSGS[c.id]||[];
  return topbar(false)+'<main class="page">'
  +'<div class="backrow"><button class="iconbtn" data-act="backchats" aria-label="رجوع للمحادثات">'+ic("chevR",20)+'</button>'
  +(c.icon?'<span class="avatar" style="width:46px;height:46px;background:'+c.grad+'">'+ic(c.icon,23)+'</span>':avatar(c.name,46,c.grad))
  +'<div><h1 style="font-size:18px;display:flex;align-items:center;gap:5px">'+esc(c.name)+QGVerify.renderBadge(c)+'</h1><div class="sub">'+esc(c.handle)+'</div></div></div>'
  +'<div id="chatMsgs">'+msgs.map(function(m){return '<div class="chatbubble '+m.from+'">'+esc(m.text)+'</div>';}).join("")+'</div>'
  +'<div class="chatbar"><input class="input" id="chatInput" placeholder="اكتب رسالتك…"><button class="sendbtn" data-act="sendchat" aria-label="إرسال">'+ic("send",21)+'</button></div></main>';
 }
 return topbar(false)+'<main class="page">'+backHead("المحادثات","","home")
 +CHATS.map(function(c){
   return '<button class="row" data-chat="'+c.id+'">'
   +(c.icon?'<span class="avatar" style="width:50px;height:50px;background:'+c.grad+'">'+ic(c.icon,24)+'</span>':avatar(c.name,50,c.grad))
   +'<span class="grow"><span class="name" style="display:flex;align-items:center;gap:5px">'+esc(c.name)+QGVerify.renderBadge(c)+'</span><span class="meta" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(c.last)+'</span></span>'
   +'<span style="text-align:center"><span class="meta" style="display:block">'+c.time+'</span>'+(c.unread?'<span class="badge" style="background:var(--blue);color:#fff;margin-top:3px">'+c.unread+'</span>':"")+'</span></button>';
  }).join("")
 +'</main>';
}
/* ================= drawer ================= */
var DRAWER=[
 ["calendar","لم المنهج","schedule","#38BDF8"],["layers","المناهج","home","#4ADE80"],
 ["book","مكتبة أسئلتك","library","#C084FC"],["clock","الجدول","schedule","#FBBF24"],
 ["game","الألعاب","games","#F472B6"],["wallet","المحفظة","wallet","#34D399"],
 ["users","المساهمون","contributors","#F59E0B"],["sparkles","دليل المميزات","guide","#38BDF8"],
 ["edit","مقالي","article","#FB7185"],["bookmark","المنشورات المحفوظة","saved","#F5B301"],
 ["send","نشر أسئلة في قناة/جروب","publish","#2DD4BF"],["moon","المظهر","appearance","#A78BFA"],
 ["settings","الإعدادات","settings","#CBD5E1"]
];
function renderDrawer(){
 document.getElementById("drawer").innerHTML=
 '<div class="dhead">'+avatar("زائر",54,GRADS[1])
 +'<div style="flex:1"><b style="font-size:17px;display:flex;align-items:center;gap:5px">زائر'+""+'</b>'
 +'<div style="font-size:12.5px;opacity:.8;font-weight:700">'+num(S.points)+' نقطة • '+(S.premium?"حساب مميز":"حساب زائر")+'</div></div>'
 +'<button class="iconbtn" data-act="closedrawer" aria-label="إغلاق القائمة" style="color:#fff">'+ic("x",20)+'</button></div>'
 +DRAWER.map(function(d){return '<button class="ditem" data-go="'+d[2]+'"><span class="sq" style="color:'+d[3]+'">'+ic(d[0],19)+'</span>'+d[1]+'</button>';}).join("")
 +(S.premium?"":'<button class="btn gold block" data-go="subscribe" style="margin-top:16px">'+ic("crown",18)+' اشترك الآن</button>');
}
function openDrawer(){renderDrawer();document.getElementById("drawer").classList.add("on");document.getElementById("scrim").classList.add("on");}
function closeDrawer(){document.getElementById("drawer").classList.remove("on");document.getElementById("scrim").classList.remove("on");}

/* ================= router ================= */
var VIEWS={home:vHome,subjects:vSubjects,chapters:vChapters,quiz:vQuiz,posts:vPosts,challenges:vChallenges,heroes:vHeroes,account:vAccount,subscribe:vSubscribe,library:vLibrary,schedule:vSchedule,games:vGames,wallet:vWallet,contributors:vContributors,guide:vGuide,article:vArticle,saved:vSaved,publish:vPublish,appearance:vAppearance,settings:vSettings,search:vSearch,notifications:vNotifications,chats:vChats,profile:vProfile};
function render(keepScroll){
 var fn=VIEWS[S.view]||vHome;
 app.innerHTML=fn();
 renderNav();
 if(!keepScroll)window.scrollTo(0,0);
 var si=document.getElementById("searchInput");
 if(si){si.addEventListener("input",function(){S.searchQ=si.value;var pos=si.selectionStart;render(true);var n=document.getElementById("searchInput");if(n){n.focus();n.setSelectionRange(pos,pos);}});}
 var ci=document.getElementById("chatInput");
 if(ci){ci.addEventListener("keydown",function(e){if(e.key==="Enter")sendChat();});}
 var os=document.getElementById("oppSearch");
 if(os){os.addEventListener("input",function(){
   var q=os.value.trim();
   document.querySelectorAll("[data-duel]").forEach(function(b){
     b.closest(".row").style.display=(!q||b.getAttribute("data-duel").indexOf(q)>-1)?"":"none";
   });
 });}
}
function go(view){S.view=view;if(view!=="chats")S.chatWith=null;closeDrawer();closeModal();render();}
function sendChat(){
 var inp=document.getElementById("chatInput");if(!inp)return;
 var txt=inp.value.trim();if(!txt)return;
 var id=S.chatWith;CHAT_MSGS[id].push({from:"me",text:txt});render(true);
 setTimeout(function(){
  var reply;
  if(id==="ai")reply="سؤال جميل. خلينا نمشي خطوة خطوة: حدد المعطيات الأول، واكتب القانون اللي بيربطها بالمطلوب، وبعدين عوّض بالأرقام. لو تبعتلي السؤال كامل بالأرقام هحله معاك للآخر.";
  else if(id==="official")reply="وصلتنا رسالتك، فريق بنك الأسئلة هيرد عليك قريب. للاشتراك والمميزات افتح قسم الاشتراك المميز من حسابك.";
  else reply="تمام، وصلتني رسالتك. هرد عليك بالتفصيل قريب إن شاء الله.";
  CHAT_MSGS[id].push({from:"them",text:reply});
  if(S.view==="chats"&&S.chatWith===id)render(true);
 },900);
}

/* ================= events ================= */
document.addEventListener("click",function(e){
 var el=e.target.closest("[data-go],[data-act],[data-hometab],[data-slide],[data-subject],[data-chapter],[data-answer],[data-like],[data-comment],[data-repost],[data-save],[data-sendcomment],[data-tool],[data-duel],[data-accounttab],[data-plan],[data-schedopt],[data-gift],[data-follow],[data-theme-set],[data-setting],[data-searchtab],[data-chat],[data-pubcount],[data-profile],[data-profiletab],[data-profilefilter],[data-profiletheme],[data-profileframe],[data-giftpoints]");
 if(!el)return;
 if(el.hasAttribute("data-profile")){S.profileUser=findUser(el.getAttribute("data-profile"));S.profileTab="challenges";S.profileFilter="الكل";go("profile");return;}
 if(el.hasAttribute("data-profiletab")){S.profileTab=el.getAttribute("data-profiletab");render(true);return;}
 if(el.hasAttribute("data-profilefilter")){S.profileFilter=el.getAttribute("data-profilefilter");render(true);return;}
 if(el.hasAttribute("data-profiletheme")){
  var th=el.getAttribute("data-profiletheme");
  if(th!=="none"&&!S.premium){lockedFeature();return;}
  S.profileTheme=th;toast("ثيم البروفايل: "+themeById(th).name);render(true);return;
 }
 if(el.hasAttribute("data-profileframe")){
  var fr=el.getAttribute("data-profileframe");
  if(fr!=="none"&&!S.premium){lockedFeature();return;}
  S.profileFrame=fr;toast("إطار الصورة: "+frameById(fr).name);render(true);return;
 }
 if(el.hasAttribute("data-giftpoints")){
  if(S.points<10){toast("نقاطك أقل من ١٠، حل اختبارات واكسب نقاط الأول");return;}
  S.points-=10;toast("أهديت ١٠ نقاط لـ "+el.getAttribute("data-giftpoints"));render(true);return;
 }
 if(el.hasAttribute("data-go")){go(el.getAttribute("data-go"));return;}
 if(el.hasAttribute("data-hometab")){S.homeTab=el.getAttribute("data-hometab");render();return;}
 if(el.hasAttribute("data-slide")){S.slide=+el.getAttribute("data-slide");render(true);return;}
 if(el.hasAttribute("data-subject")){S.subject=findSubject(el.getAttribute("data-subject"));S.chapter=null;go("chapters");return;}
 if(el.hasAttribute("data-chapter")){S.chapter=+el.getAttribute("data-chapter");render();return;}
 if(el.hasAttribute("data-answer")){
  var i=+el.getAttribute("data-answer"),q=S.quiz;
  if(!q||q.picked!=null)return;
  q.picked=i;
  if(i===q.qs[q.i].a){q.score++;S.points+=10;}
  if(q.duel&&Math.random()<0.55)q.opp++;
  render(true);return;
 }
 if(el.hasAttribute("data-like")){var id=+el.getAttribute("data-like");S.liked[id]=!S.liked[id];render(true);return;}
 if(el.hasAttribute("data-repost")){var id2=+el.getAttribute("data-repost");S.reposted[id2]=!S.reposted[id2];if(S.reposted[id2])toast("تمت إعادة النشر");render(true);return;}
 if(el.hasAttribute("data-save")){var id3=+el.getAttribute("data-save");S.savedPosts[id3]=!S.savedPosts[id3];toast(S.savedPosts[id3]?"اتحفظ في المنشورات المحفوظة":"اتشال من المحفوظة");render(true);return;}
 if(el.hasAttribute("data-comment")){
  var p=POSTS.filter(function(x){return x.id===+el.getAttribute("data-comment");})[0];
  p._open=!p._open;render(true);return;
 }
 if(el.hasAttribute("data-sendcomment")){
  var pid=+el.getAttribute("data-sendcomment");
  var inp=document.getElementById("cmt-"+pid);
  var txt=inp?inp.value.trim():"";if(!txt)return;
  POSTS.filter(function(x){return x.id===pid;})[0].comments.push({name:"زائر",text:txt});
  addPoints(2,"تعليق");render(true);return;
 }
 if(el.hasAttribute("data-tool")){toast(el.getAttribute("data-tool")+" — قريبًا في حسابك");return;}
 if(el.hasAttribute("data-duel")){toast("بدأ التحدي ضد "+el.getAttribute("data-duel"));startQuiz(true);return;}
 if(el.hasAttribute("data-accounttab")){S.accountTab=el.getAttribute("data-accounttab");render(true);return;}
 if(el.hasAttribute("data-plan")){S.plan=el.getAttribute("data-plan");render(true);return;}
 if(el.hasAttribute("data-schedopt")){S.sched[S.schedStep]=el.getAttribute("data-schedopt");render(true);return;}
 if(el.hasAttribute("data-gift")){
  var g=el.getAttribute("data-gift");
  if(g==="daily"||g==="star"){addPoints(50,"هدية");render(true);}
  else toast(g==="boost"?"نقاطك مضاعفة لمدة ساعة":"حماية التحدي اتفعّلت");
  return;
 }
 if(el.hasAttribute("data-follow")){var h=el.getAttribute("data-follow");S.following[h]=!S.following[h];render(true);return;}
 if(el.hasAttribute("data-theme-set")){
  S.theme=el.getAttribute("data-theme-set");
  document.documentElement.setAttribute("data-theme",S.theme);
  toast(S.theme==="dark"?"المظهر الداكن اتفعّل":"المظهر الفاتح اتفعّل");render(true);return;
 }
 if(el.hasAttribute("data-setting")){var k=el.getAttribute("data-setting");S.settings[k]=!S.settings[k];render(true);return;}
 if(el.hasAttribute("data-searchtab")){S.searchTab=el.getAttribute("data-searchtab");render(true);return;}
 if(el.hasAttribute("data-chat")){
  S.chatWith=el.getAttribute("data-chat");
  CHATS.forEach(function(c){if(c.id===S.chatWith)c.unread=0;});
  render();return;
 }
 if(el.hasAttribute("data-pubcount")){
  document.querySelectorAll("[data-pubcount]").forEach(function(b){b.classList.remove("on");});
  el.classList.add("on");return;
 }
 var act=el.getAttribute("data-act");
 if(act==="drawer")openDrawer();
 else if(act==="closedrawer")closeDrawer();
 else if(act==="closemodal")closeModal();
 else if(act==="scrimclose"&&e.target===el)closeModal();
 else if(act==="locked")toast("القسم ده قريبًا، تالتة ثانوي مفتوحة دلوقتي");
 else if(act==="compose")openComposer();
 else if(act==="publishpost"){
  var t=document.getElementById("composerText"),v=t?t.value.trim():"";
  if(!v){toast("اكتب حاجة الأول");return;}
  POSTS.unshift({id:Date.now(),name:"زائر",handle:"@guest",time:"اليوم",grad:"linear-gradient(135deg,#1D9BF0,#7C3AED)",ver:S.premium,text:v,likes:0,comments:[],reposts:0,mine:true,temp:S.composerTemp,noComments:S.composerNoComments,likers:[]});
  closeModal();S.view="posts";addPoints(5,"منشور جديد");render();
 }
 else if(act==="postmenu")toast("خيارات المنشور: حفظ، مشاركة، إبلاغ");
 else if(act==="commentsclosed")toast("الردود مغلقة على هذا المنشور");
 else if(act==="cancelcompose")closeModal();
 else if(act==="composeropts"){S.composerOpts=!S.composerOpts;refreshComposer();}
 else if(act==="toggletemp"){S.composerTemp=!S.composerTemp;refreshComposer();if(S.composerTemp)toast("سيختفي هذا المنشور بعد 24 ساعة");}
 else if(act==="togglenocomments"){S.composerNoComments=!S.composerNoComments;refreshComposer();}
 else if(act==="share")toast("تم نسخ رابط المنشور");
 else if(act==="channel")toast("قناة التحديات: تحدي جديد كل ليلة الساعة ٩");
 else if(act==="startduel")startQuiz(true);
 else if(act==="startquiz")startQuiz(false);
 else if(act==="nextq"){
  var q2=S.quiz;q2.i++;q2.picked=null;
  if(q2.i>=q2.qs.length){
   q2.done=true;
   if(q2.duel){
    if(q2.score>q2.opp){S.duelWins=(S.duelWins||0)+1;S.points+=50;}
    else if(q2.score<q2.opp)S.duelLosses=(S.duelLosses||0)+1;
   }
  }
  render();
 }
 else if(act==="backchapters"){S.chapter=null;render();}
 else if(act==="manualtest"){go("subjects");toast("اختار المادة والفصل وابدأ اختبارك");}
 else if(act==="schednext"){if(S.sched[S.schedStep]){S.schedStep++;render();}}
 else if(act==="schedback"){S.schedStep=Math.max(0,S.schedStep-1);render();}
 else if(act==="schedrestart"){S.schedStep=0;S.sched={};render();}
 else if(act==="topup")toast("الشحن بيتم من بوت الاشتراك، رصيدك الحالي 0 جنيه");
 else if(act==="allplans"){window.scrollTo(0,document.body.scrollHeight);toast("دي كل الخطط: شهري و٣ شهور وسنوي");}
 else if(act==="dosubscribe"){
  S.premium=true;
  modal('<div style="text-align:center"><span class="squircle" style="width:78px;height:78px;border-radius:26px;margin:0 auto 12px;background:linear-gradient(180deg,#FFE29A,#F5B301);color:#7A5200">'+ic("crown",38)+'</span>'
  +'<h2>مبروك، اشتراكك المميز اتفعّل</h2><p class="sub" style="margin:8px 0 18px">كل الأسئلة والمميزات بقت مفتوحة، وعلامة التوثيق الذهبية ظهرت جنب اسمك.</p>'
  +'<button class="btn gold block" data-go="account">روح لحسابك</button></div>');
 }
 else if(act==="dopublish"){
  var link=document.getElementById("pubLink"),lv=link?link.value.trim():"";
  if(!lv){toast("حط رابط القناة أو الجروب الأول");return;}
  modal('<div style="text-align:center"><span class="squircle" style="width:72px;height:72px;border-radius:24px;margin:0 auto 12px;background:rgba(34,197,94,.15);color:var(--green)">'+ic("check",34)+'</span>'
  +'<h2>اتفعّل النشر التلقائي</h2><p class="sub" style="margin:8px 0 18px">هننشر أسئلة '+esc(document.getElementById("pubSubject").value)+' في قناتك كل يوم في المعاد اللي اخترته.</p>'
  +'<button class="btn block" data-act="closemodal">تمام</button></div>');
 }
 else if(act==="backchats"){S.chatWith=null;render();}
 else if(act==="sendchat")sendChat();
 else if(act==="welcomesub"){closeModal();go("subscribe");}
});
document.getElementById("scrim").addEventListener("click",closeDrawer);
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeModal();closeDrawer();}});

/* carousel auto-advance */
setInterval(function(){
 if(S.view!=="home"||S.homeTab!=="curricula"||overlay.innerHTML)return;
 S.slide=(S.slide+1)%SLIDES.length;
 var c=document.getElementById("carousel");if(!c)return;
 c.innerHTML=carouselHTML();
},4200);

/* ================= deep original-match layer ================= */
P.camera='<path d="M4 8h3l2-2.5h6L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>';
P.video='<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10.5 5-3v9l-5-3"/>';
P.file='<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4"/>';
P.phone='<path d="M5 4h4l1.5 5L8 11a13 13 0 0 0 5 5l2-2.5 5 1.5v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/>';
P.flag='<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>';
P.ban='<circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/>';
P.link='<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>';
P.code='<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>';
P.analytics='<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>';
P.mute='<path d="M11 5 6 9H3v6h3l5 4Z"/><path d="m16 9 5 6M21 9l-5 6"/>';
P.history='<path d="M4 5v5h5"/><path d="M4.5 10a8 8 0 1 1-1 6"/><path d="M12 8v4l3 2"/>';
P.join='<path d="M15 4h4v16h-4"/><path d="m10 8 4 4-4 4M14 12H3"/>';
P.question='<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.6V14"/><circle cx="12" cy="17.2" r=".7" fill="currentColor"/>';
P.pencil='<path d="M17 3.5a2.8 2.8 0 0 1 4 4L8.5 20 3 21.5 4.5 16Z"/>';
P.devices='<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>';
P.storage='<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>';
P.privacy='<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
P.help='<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.6V14"/><circle cx="12" cy="17.2" r=".7" fill="currentColor"/>';

S.userAvatarImg=null;S.coverImg=null;S.appTheme="dark";S.accountTab="challenges";
S.chatMode="list";S.chatSearch="";S.newChatFilter="الكل";S.newChatSearch="";S.replyTo=null;S.aiAttach=null;S.chatAttach=null;
S.comp={text:"",attach:null};S.postDetailId=null;S.commentTab="top";S.replyAttach=null;
S.challengeSetup=null;S.oppSearch="";S.heroOpen=null;S.postQuizAnswered={};S.postPollVoted={};
S.profileTheme="default";S.profileFrame="none";S.callTimer=null;S.callSeconds=0;
S.mutedAuthors={};S.blockedAuthors={};S.pinnedPostId=null;

QUESTIONS.forEach(function(q,i){q.subject=["الفيزياء","الفيزياء","الكيمياء","الأحياء","الأحياء","الرياضيات البحتة","اللغة الإنجليزية","التاريخ","الكيمياء","الجغرافيا"][i]||"عام";});

CHATS=[
 {id:"ai",name:"مساعد بنك الأسئلة الذكي",handle:"اسأل أي سؤال…",last:"اسأل أي سؤال…",time:"الآن",unread:1,pinned:true,type:"ai",icon:"bot",grad:"linear-gradient(135deg,#1D9BF0,#7C3AED)",blueVer:true},
 {id:"quizbot",name:"QuizBot | بنك الأسئلة",handle:"القناة الرسمية…",last:"القناة الرسمية…",time:"قبل ساعة",unread:2,pinned:true,type:"channel",icon:"book",grad:"linear-gradient(135deg,#F5B301,#B45309)",blueVer:true},
 {id:"ahmed",name:"طالب",handle:"",last:"بعتلك ملخص الفصل الأول، شوفه",time:"أمس",unread:0,type:"private",grad:GRADS[1],ver:true},
 {id:"sara",name:"طالب",handle:"",last:"تمام، نتقابل في تحدي الليلة",time:"أمس",unread:0,type:"private",grad:GRADS[3],ver:true},
 {id:"group1",name:"جروب تالتة ثانوي",handle:"١٢٤٠ عضو",last:"عمر: مين جاهز لتحدي الفيزياء؟",time:"قبل ٢٠ دقيقة",unread:3,type:"group",icon:"users",grad:"linear-gradient(135deg,#22C55E,#0D9488)"},
 {id:"group2",name:"مذاكرة الأحياء",handle:"٦٨٠ عضو",last:"ليلى: بعتت ملخص المناعة",time:"أمس",unread:0,type:"group",icon:"dna",grad:"linear-gradient(135deg,#E91E63,#7C3AED)"}
];
var _mid=100;
function msg(from,text,extra){var m={id:++_mid,from:from,text:text||"",reactions:{},myReaction:null};if(extra)for(var k in extra)m[k]=extra[k];return m;}
CHAT_MSGS={
 ai:[msg("them","أهلًا بيك، أنا مساعد بنك الأسئلة الذكي. اسأل أي سؤال أو ابعت صورة سؤال وهشرحهولك خطوة خطوة.")],
 quizbot:[msg("them","أهلًا بيك في QuizBot | بنك الأسئلة.\nالقناة الرسمية للمنصة: هنا توصلك التحديات والاختبارات الجديدة والعروض أول بأول."),msg("them","تحدي الليلة الساعة ٩: ١٠ أسئلة فيزياء ونقاط مضاعفة لأول ٣ أبطال.")],
 ahmed:[msg("them","بعتلك ملخص الفصل الأول، شوفه وقولي رأيك.",{reactions:{"❤️":2}}),msg("me","تمام يا صاحبي، هشوفه النهاردة وأحل عليه اختبار.")],
 sara:[msg("them","تمام، نتقابل في تحدي الليلة إن شاء الله.",{reactions:{"🔥":1}})],
 group1:[msg("them","مين جاهز لتحدي الفيزياء الليلة؟",{sender:"طالب",reactions:{"🔥":5,"❤️":3}}),msg("them","أنا جاهزة، خلصت الفصل الأول كله",{sender:"طالب"}),msg("me","وأنا معاكم، هبدأ أول ما التحدي يفتح")],
 group2:[msg("them","بعتت ملخص المناعة في المنشورات، اللي محتاجه يدخل يشوفه",{sender:"ليلى حسن",reactions:{"❤️":4}})]
};
POSTS.forEach(function(p){p.comments.forEach(function(c,i){c.time=["قبل ساعة","قبل ٣ ساعات","أمس"][i%3];c.likes=8+i*7;c.following=i===0;});});

var _avatar=avatar;
avatar=function(name,size,grad,online){
 if(name==="زائر"&&S.userAvatarImg)return '<span class="avatar'+(online?" online":"")+'" style="width:'+size+'px;height:'+size+'px;background:'+grad+'"><img src="'+S.userAvatarImg+'" alt="صورة البروفايل"></span>';
 return _avatar(name,size,grad,online);
};
function userAvatar(size){
 if(S.userAvatarImg)return avatar("زائر",size,"linear-gradient(135deg,#E91E63,#F59E0B)");
 return '<span class="avatar" style="width:'+size+'px;height:'+size+'px;font-size:'+Math.round(size*.42)+'px;background:linear-gradient(135deg,#E91E63,#F472B6)">ز</span>';
}
function sheet(html){
 overlay.innerHTML='<div class="sheetwrap" data-xact="sheet-scrim"><div class="sheet" role="dialog" aria-modal="true"><div class="sheetgrab"></div>'+html+'</div></div>';
}
function sheetItem(act,icon,label,sub,danger,extra){
 return '<button class="sheetitem'+(danger?" danger":"")+'" data-xact="'+act+'" '+(extra||"")+'><span class="sq">'+ic(icon,20)+'</span><span style="flex:1"><b style="display:block">'+label+'</b>'+(sub?'<span class="sub">'+sub+'</span>':"")+'</span></button>';
}
function pickFile(accept,capture,cb){
 var inp=document.createElement("input");inp.type="file";inp.accept=accept||"*/*";
 if(capture)inp.setAttribute("capture","environment");
 inp.style.display="none";document.body.appendChild(inp);
 inp.addEventListener("change",function(){
  var f=inp.files&&inp.files[0];inp.remove();if(!f)return;
  if(f.type.indexOf("image/")===0){
   var r=new FileReader();r.onload=function(){cb({kind:"image",name:f.name,src:r.result,type:f.type,size:f.size});};r.readAsDataURL(f);
  }else if(f.type.indexOf("video/")===0){
   cb({kind:"video",name:f.name,src:URL.createObjectURL(f),type:f.type,size:f.size});
  }else if(f.type.indexOf("audio/")===0){
   cb({kind:"audio",name:f.name,src:URL.createObjectURL(f),type:f.type,size:f.size,dur:0});
  }else{
   cb({kind:"file",name:f.name,src:URL.createObjectURL(f),type:f.type,size:f.size});
  }
 });
 inp.click();
}
var _rec=null;
function toggleRecord(cb,btn){
 if(_rec&&_rec.mr&&_rec.mr.state==="recording"){_rec.mr.stop();return;}
 if(!navigator.mediaDevices||!window.MediaRecorder){cb({kind:"audio",name:"رسالة صوتية",src:null,dur:3});return;}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
  var chunks=[],mr=new MediaRecorder(stream),started=Date.now();
  _rec={mr:mr,stream:stream};
  if(btn)btn.classList.add("recording");
  toast("بيسجل دلوقتي… اضغط المايك تاني للإرسال");
  mr.ondataavailable=function(e){if(e.data.size)chunks.push(e.data);};
  mr.onstop=function(){
   stream.getTracks().forEach(function(t){t.stop();});
   var blob=new Blob(chunks,{type:mr.mimeType||"audio/webm"});
   _rec=null;
   cb({kind:"audio",name:"رسالة صوتية",src:URL.createObjectURL(blob),dur:Math.max(1,Math.round((Date.now()-started)/1000))});
  };
  mr.start();
 }).catch(function(){cb({kind:"audio",name:"رسالة صوتية",src:null,dur:3});});
}
function fmtDur(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2);}
function voiceHTML(a){
 var bars=[8,14,20,12,24,16,10,18,13,21,9,15].map(function(h){return '<i style="height:'+h+'px"></i>';}).join("");
 return '<span class="voicebubble"><button class="voiceplay" data-xact="play-voice" data-src="'+esc(a.src||"")+'" aria-label="تشغيل الصوت">'+ic("play",17)+'</button><span class="voicebars">'+bars+'</span><b>'+fmtDur(a.dur||3)+'</b></span>';
}
function attachPreviewHTML(a,removeAct){
 if(!a)return "";
 var inner="";
 if(a.kind==="image")inner='<img src="'+a.src+'" alt="'+esc(a.name||"صورة مرفقة")+'">';
 else if(a.kind==="video")inner='<video src="'+a.src+'" controls playsinline></video>';
 else if(a.kind==="audio")inner='<div class="attachfile">'+ic("mic",24)+voiceHTML(a)+'</div>';
 else if(a.kind==="gif")inner='<div class="gifbox" style="background-image:'+a.bg+'">GIF</div>';
 else if(a.kind==="quiz")inner='<div class="attachfile">'+ic("quiz",24)+'<span>'+esc(a.question)+'</span></div>';
 else if(a.kind==="poll")inner='<div class="attachfile">'+ic("poll",24)+'<span>'+esc(a.question)+'</span></div>';
 else inner='<div class="attachfile">'+ic("file",24)+'<span>'+esc(a.name||"ملف مرفق")+'</span></div>';
 return '<div class="attachpreview">'+inner+'<button class="remove" data-xact="'+removeAct+'" aria-label="إزالة المرفق">'+ic("x",16)+'</button></div>';
}
PROFILE_THEMES=[
 {id:"default",name:"افتراضي",bg:"linear-gradient(135deg,#334155,#1E293B)",icon:"sparkles",color:"#94A3B8"},
 {id:"gold",name:"ذهبي",bg:"linear-gradient(135deg,#8A6100,#F5B301)",icon:"crown",color:"#FFE29A"},
 {id:"ocean",name:"محيط",bg:"linear-gradient(135deg,#082F49,#0369A1)",icon:"drop",color:"#7DD3FC"},
 {id:"pink",name:"وردي",bg:"linear-gradient(135deg,#500724,#E91E63)",icon:"heart",color:"#F9A8D4"},
 {id:"lightning",name:"برق",bg:"linear-gradient(135deg,#2E1065,#4C1D95)",icon:"zap",color:"#8B5CF6"},
 {id:"fire",name:"نار",bg:"linear-gradient(135deg,#450A0A,#991B1B)",icon:"flame",color:"#FB923C"},
 {id:"stars",name:"نجوم متلألئة",bg:"linear-gradient(135deg,#0B1026,#1E1B4B)",icon:"star",color:"#FDE68A"},
 {id:"animated",name:"إطار متحرك",bg:"linear-gradient(135deg,#1E1B4B,#6D28D9)",icon:"sparkles",color:"#F0ABFC"},
 {id:"storm",name:"مطر ورعد",bg:"linear-gradient(135deg,#111827,#1E3A5F)",icon:"zap",color:"#FACC15"}
];
PROFILE_FRAMES=[
 {id:"none",name:"بدون",color:"transparent"},
 {id:"gold",name:"ذهبي متحرك",color:"#F5B301"}
];
var _fxHTML=fxHTML;
fxHTML=function(id,light){
 if(id==="gold"||id==="ocean"||id==="pink"||id==="animated"){
  var t=themeById(id),h='<div class="fx" aria-hidden="true">';
  for(var i=0;i<24;i++){var x=(i*61+9)%98,y=(i*47+5)%88,d=(i%7)*.35,sz=2+(i%3);
   h+='<i style="inset-inline-start:'+x+'%;top:'+y+'%;width:'+sz+'px;height:'+sz+'px;background:'+t.color+';box-shadow:0 0 9px '+t.color+';animation:fxtwinkle '+(1.8+(i%4)*.5)+'s ease-in-out '+d+'s infinite"></i>';}
  return h+'</div>';
 }
 if(id==="default")return light?_fxHTML("snow",true):"";
 return _fxHTML(id,light);
};
coverHTML=function(themeId,lightSnow){
 var bg=themeId&&themeId!=="default"&&themeId!=="none"?themeById(themeId).bg:"linear-gradient(120deg,#0B1526,#16233C 55%,#1E2A4A)";
 return '<div class="coverfx" style="background:'+bg+'">'+fxHTML(themeId||"default",!!lightSnow)+'</div>';
};
ringAvatar=function(name,size,grad,themeId,frameId){
 var t=themeById(themeId),animated=frameId==="gold"||themeId==="animated";
 var ring=frameId==="gold"?"#F5B301":(t.id!=="default"?t.color:"transparent");
 var style='background:var(--bg);'+(ring!=="transparent"?'box-shadow:0 0 0 3px '+ring+',0 0 22px '+ring+'99;':"");
 return '<span class="glowring'+(animated?" animated-ring":"")+'" style="'+style+'">'+avatar(name,size,grad)+'</span>';
};

/* ================= chats ================= */
function chatAvatar(c,size){
 if(c.icon)return '<span class="avatar" style="width:'+size+'px;height:'+size+'px;background:'+c.grad+'">'+ic(c.icon,Math.round(size*.48))+'</span>';
 return avatar(c.name,size,c.grad);
}
function chatRow(c){
 return '<button class="chatcard" data-xchat="'+c.id+'">'+chatAvatar(c,54)
 +'<span class="grow"><span class="chatname">'+esc(c.name)+QGVerify.renderBadge(c)+'</span>'
 +'<span class="chatpreview" style="display:block">'+esc(c.last)+'</span></span>'
 +(c.pinned?'<span class="pin-pill">'+ic("pin",12)+'مثبتة</span>'
   :'<span style="text-align:center"><span class="meta" style="display:block;color:var(--muted);font-size:12px;font-weight:800">'+c.time+'</span>'+(c.unread?'<span class="badge" style="background:var(--blue);color:#fff;margin-top:3px">'+arNum(c.unread)+'</span>':"")+'</span>')
 +'</button>';
}
function vChatsNew(){
 if(S.chatWith)return vChatThread();
 if(S.chatMode==="search"){
  var q=S.chatSearch.trim();
  var res=CHATS.filter(function(c){return !q||c.name.indexOf(q)>-1||c.last.indexOf(q)>-1;});
  return topbar(false)+'<main class="page"><div class="searchline"><div class="searchbox"><input class="input" id="chatSearchInput" placeholder="ابحث في محادثاتك…" value="'+esc(S.chatSearch)+'"><span>'+ic("search",19)+'</span></div><button class="canceltext" data-xact="chat-search-cancel">إلغاء</button></div>'
  +(res.length?res.map(chatRow).join(""):'<div class="empty"><div class="big">'+ic("search",34)+'</div><b style="color:var(--text)">لا توجد محادثات مطابقة</b></div>')
  +'</main>';
 }
 if(S.chatMode==="new"){
  var people=HEROES.map(function(u){return {name:u.name,handle:u.handle,grad:u.grad,ver:u.ver,type:"private"};});
  var groups=CHATS.filter(function(c){return c.type==="group";}).map(function(c){return {id:c.id,name:c.name,handle:c.handle,grad:c.grad,icon:c.icon,type:"group"};});
  var all=people.concat(groups);
  if(S.newChatFilter==="الخاص"||S.newChatFilter==="الأشخاص")all=people;
  if(S.newChatFilter==="الجروبات")all=groups;
  var nq=S.newChatSearch.trim();
  all=all.filter(function(u){return !nq||u.name.indexOf(nq)>-1||(u.handle||"").indexOf(nq)>-1;});
  return topbar(false)+'<main class="page"><div class="pagehead"><h1>محادثة جديدة</h1><button class="headround" data-xact="chat-new-cancel" aria-label="إلغاء">'+ic("x",19)+'</button></div>'
  +'<div class="chiprow" style="margin-bottom:14px">'+["الكل","الخاص","الجروبات","الأشخاص"].map(function(f){return '<button class="chip'+(S.newChatFilter===f?" on":"")+'" data-xnewfilter="'+f+'">'+f+'</button>';}).join("")+'</div>'
  +'<div class="searchbox" style="margin-bottom:14px"><input class="input" id="newChatSearchInput" placeholder="ابحث عن شخص أو جروب…" value="'+esc(S.newChatSearch)+'"><span>'+ic("search",19)+'</span></div>'
  +(all.length?all.map(function(u){
     return '<button class="chatcard" data-xperson="'+esc(u.name)+'" data-xtype="'+u.type+'" data-xid="'+(u.id||"")+'">'
     +(u.icon?'<span class="avatar" style="width:54px;height:54px;background:'+u.grad+'">'+ic(u.icon,26)+'</span>':avatar(u.name,54,u.grad))
     +'<span class="grow"><span class="chatname">'+esc(u.name)+QGVerify.renderBadge(u)+'</span><span class="chatpreview" style="display:block">'+(u.type==="group"?esc(u.handle):'<span dir="ltr">'+esc(u.handle)+'</span>')+'</span></span>'
     +'<span class="chev" style="color:var(--muted)">'+ic("chevL",19)+'</span></button>';
    }).join(""):'<div class="empty"><div class="big">'+ic("users",34)+'</div><b style="color:var(--text)">لا توجد نتائج</b></div>')
  +'</main>';
 }
 var pinned=CHATS.filter(function(c){return c.pinned;}),rest=CHATS.filter(function(c){return !c.pinned;});
 return topbar(false)+'<main class="page"><div class="pagehead"><h1>المحادثات</h1><button class="headround" data-xact="chat-search-open" aria-label="بحث في المحادثات">'+ic("search",20)+'</button></div>'
 +pinned.map(chatRow).join("")
 +'<div class="sec">كل المحادثات</div>'+rest.map(chatRow).join("")
 +'</main><button class="chatfab" data-xact="chat-new-open" aria-label="محادثة جديدة">'+ic("pencil",25)+'</button>';
}
function messageHTML(c,m){
 var media="";
 if(m.img)media='<img src="'+m.img+'" alt="صورة مرسلة">';
 if(m.video)media='<video src="'+m.video+'" controls playsinline></video>';
 if(m.audio)media=voiceHTML(m.audio);
 if(m.file)media='<a href="'+m.file.src+'" download="'+esc(m.file.name)+'" style="color:inherit;font-weight:900;display:flex;gap:8px;align-items:center">'+ic("file",20)+esc(m.file.name)+'</a>';
 var reply=m.reply?'<div class="msgreply">'+esc(m.reply)+'</div>':"";
 var reacts=["❤️","👍","🔥"].map(function(r){
   var n=(m.reactions&&m.reactions[r])||0;
   return '<button class="msgtool'+(m.myReaction===r?" on":"")+'" data-xreact="'+m.id+'" data-xemoji="'+r+'" aria-label="ريأكشن '+r+'">'+r+(n?" "+arNum(n):"")+'</button>';
 }).join("");
 return '<div class="msgwrap '+m.from+'"><div class="msgbubble '+m.from+'">'
 +(m.sender&&m.from==="them"?'<div class="msgsender">'+esc(m.sender)+'</div>':"")
 +reply+media+(m.text?esc(m.text):"")
 +'</div>'+(c.type==="private"||c.type==="group"?'<div class="msgtools">'+reacts+'<button class="msgtool" data-xreply="'+m.id+'">رد</button></div>':"")+'</div>';
}
function replyQuoteHTML(){
 if(!S.replyTo)return "";
 return '<div class="card" style="display:flex;gap:10px;align-items:center;padding:10px 14px;margin:12px 0 0;border-color:rgba(29,155,240,.45)"><span style="flex:1;min-width:0"><b style="color:var(--blue);font-size:12.5px">بترد على</b><span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:800">'+esc(S.replyTo.text)+'</span></span><button class="iconbtn" data-xact="reply-cancel" aria-label="إلغاء الرد">'+ic("x",17)+'</button></div>';
}
function vChatThread(){
 var c=CHATS.filter(function(x){return x.id===S.chatWith;})[0];
 if(!c){S.chatWith=null;return vChatsNew();}
 var msgs=CHAT_MSGS[c.id]||[];
 if(c.type==="ai"){
  return topbar(false)+'<main class="page">'
  +'<div style="display:flex;align-items:center;gap:9px"><button class="chip" data-xact="ai-call">'+ic("phone",16)+'اتكلم</button><button class="chip" data-xact="ai-clear" aria-label="مسح المحادثة">'+ic("trash",16)+'مسح</button><span style="flex:1"></span><button class="headround" data-xact="back-chats" aria-label="رجوع للمحادثات">'+ic("chevR",20)+'</button></div>'
  +'<div class="aihero"><div class="aiavatar">'+ic("bot",48)+'</div><h1 style="font-size:21px;display:flex;align-items:center;justify-content:center;gap:6px">مساعد بنك الأسئلة الذكي '+QGVerify.verifiedForPub('abqarino')+'</h1><div class="sub">اسأل أي سؤال، أو ابعت صورة سؤال واقف معاك</div></div>'
  +'<div id="chatMsgs">'+msgs.map(function(m){return messageHTML(c,m);}).join("")+'</div>'
  +replyQuoteHTML()
  +(S.aiAttach?'<div style="margin-top:12px">'+attachPreviewHTML(S.aiAttach,"ai-attach-remove")+'</div>':"")
  +'<div class="aicomposer" style="margin-top:14px"><button class="aiattach" data-xact="ai-attach" aria-label="إرفاق صورة">'+ic("image",21)+'</button>'
  +'<textarea id="aiInput" placeholder="اسأل أي شيء…" aria-label="اسأل المساعد الذكي"></textarea>'
  +'<button class="aisend" data-xact="ai-send" aria-label="إرسال">'+ic("send",21)+'</button></div></main>';
 }
 var head='<div class="backrow"><button class="iconbtn" data-xact="back-chats" aria-label="رجوع للمحادثات">'+ic("chevR",20)+'</button>'
 +chatAvatar(c,48)
 +'<div style="flex:1;min-width:0"><h1 style="font-size:18px;display:flex;align-items:center;gap:5px">'+esc(c.name)+QGVerify.renderBadge(c)+'</h1><div class="sub">'+esc(c.handle)+'</div></div></div>';
 if(c.type==="channel"){
  return topbar(false)+'<main class="page">'+head+'<div id="chatMsgs">'+msgs.map(function(m){return messageHTML(c,m);}).join("")+'</div>'
  +'<div class="readonlybar">'+ic("eye",17)+' قناة للقراءة فقط</div></main>';
 }
 return topbar(false)+'<main class="page">'+head
 +'<div id="chatMsgs">'+msgs.map(function(m){return messageHTML(c,m);}).join("")+'</div>'
 +replyQuoteHTML()
 +(S.chatAttach?'<div style="margin-top:12px">'+attachPreviewHTML(S.chatAttach,"chat-attach-remove")+'</div>':"")
 +'<div class="chatbar"><button class="iconbtn" data-xact="chat-attach" aria-label="إرفاق صورة" style="color:var(--blue)">'+ic("image",22)+'</button>'
 +'<input class="input" id="chatInput" placeholder="اكتب رسالتك…">'
 +'<button class="iconbtn" data-xact="chat-voice" aria-label="رسالة صوتية" style="color:var(--blue)">'+ic("mic",22)+'</button>'
 +'<button class="sendbtn" data-xact="chat-send" aria-label="إرسال">'+ic("send",21)+'</button></div></main>';
}
function openChat(id){
 S.chatWith=id;S.chatMode="list";S.replyTo=null;S.aiAttach=null;S.chatAttach=null;
 CHATS.forEach(function(c){if(c.id===id)c.unread=0;});
 S.view="chats";render();
}
function pushChatMsg(id,m,preview){
 if(!CHAT_MSGS[id])CHAT_MSGS[id]=[];
 CHAT_MSGS[id].push(m);
 CHATS.forEach(function(c){if(c.id===id){c.last=preview||m.text||c.last;c.time="الآن";}});
}
function aiReplyFor(text,attach){
 if(attach&&attach.kind==="image")return "وصلتني الصورة. خلينا نحل السؤال اللي فيها خطوة خطوة: حدد المعطيات والمطلوب الأول، وبعدين اكتب القانون اللي بيربطهم، وعوّض بالأرقام واحدة واحدة. لو تبعتلي نص السؤال أو الأرقام اللي في الصورة هكمل معاك الحل للآخر.";
 if(/فيزياء|تيار|جهد|مقاومة/.test(text))return "في الفيزياء امشِ كده: اكتب المعطيات، وحدد المطلوب، وبعدين اختار القانون. في قانون أوم مثلًا I = V/R، فلو زاد الجهد للضعف والمقاومة ثابتة، التيار يزيد للضعف. ابعتلي أرقام سؤالك وأحله معاك خطوة خطوة.";
 if(/كيمياء|عنصر|تفاعل/.test(text))return "خلينا نفك سؤال الكيمياء: حدد العناصر أو المركبات، واكتب المعادلة موزونة، وبعدين اربطها بالمطلوب. ابعتلي السؤال كامل وهشرحهولك ببساطة.";
 if(/أحياء|خلية|هرمون/.test(text))return "في الأحياء اربط الوظيفة بالتركيب: كل جزء موجود لسبب. مثلًا كريات الدم الحمراء مفيهاش نواة عشان تفسح مكان أكبر للهيموجلوبين وتحمل أكسجين أكتر. ابعتلي الدرس اللي واقف معاك وألخصهولك.";
 return "سؤال جميل. خلينا نمشي خطوة خطوة: حدد المعطيات الأول، واكتب القانون أو الفكرة اللي بتربطها بالمطلوب، وبعدين طبّق واحدة واحدة. لو تبعتلي السؤال كامل أو صورة منه هحله معاك للآخر.";
}
function sendAi(){
 var inp=document.getElementById("aiInput"),txt=inp?inp.value.trim():"";
 if(!txt&&!S.aiAttach){toast("اكتب سؤالك أو ارفق صورة الأول");return;}
 var attach=S.aiAttach,extra={};
 if(attach&&attach.kind==="image")extra.img=attach.src;
 if(S.replyTo)extra.reply=S.replyTo.text;
 pushChatMsg("ai",msg("me",txt,extra),txt||"صورة سؤال");
 S.aiAttach=null;S.replyTo=null;render(true);
 setTimeout(function(){
  pushChatMsg("ai",msg("them",aiReplyFor(txt,attach)),"اسأل أي سؤال…");
  if(S.view==="chats"&&S.chatWith==="ai")render(true);
 },850);
}
function sendPrivateChat(){
 var id=S.chatWith,inp=document.getElementById("chatInput"),txt=inp?inp.value.trim():"";
 if(!txt&&!S.chatAttach){toast("اكتب رسالة أو ارفق صورة الأول");return;}
 var extra={};
 if(S.chatAttach){
  if(S.chatAttach.kind==="image")extra.img=S.chatAttach.src;
  else if(S.chatAttach.kind==="video")extra.video=S.chatAttach.src;
  else if(S.chatAttach.kind==="audio")extra.audio=S.chatAttach;
  else extra.file=S.chatAttach;
 }
 if(S.replyTo)extra.reply=S.replyTo.text;
 pushChatMsg(id,msg("me",txt,extra),txt||(extra.img?"صورة":extra.audio?"رسالة صوتية":"مرفق"));
 S.chatAttach=null;S.replyTo=null;render(true);
 var c=CHATS.filter(function(x){return x.id===id;})[0];
 setTimeout(function(){
  var reply=c&&c.type==="group"
   ?msg("them","تمام، متفقين. مين هيبدأ أول تحدي؟",{sender:"طالب"})
   :msg("them","تمام، وصلتني رسالتك. هرد عليك بالتفصيل قريب إن شاء الله.");
  pushChatMsg(id,reply,reply.text);
  if(S.view==="chats"&&S.chatWith===id)render(true);
 },950);
}
function openCall(){
 S.callSeconds=0;
 overlay.innerHTML='<div class="callwrap" role="dialog" aria-modal="true" aria-label="مكالمة صوتية مع المساعد الذكي">'
 +'<div style="font-weight:900;opacity:.85">مكالمة صوتية</div>'
 +'<div class="callavatar">'+ic("bot",66)+'</div>'
 +'<h1 style="display:flex;align-items:center;gap:7px">مساعد بنك الأسئلة الذكي '+QGVerify.verifiedForPub('abqarino')+'</h1>'
 +'<div id="callStatus" style="margin-top:8px;font-weight:800;opacity:.85">بيتصل…</div>'
 +'<p style="max-width:340px;opacity:.78;font-weight:700">اتكلم واسأل أي سؤال، والمساعد هيرد عليك صوتيًا خطوة خطوة.</p>'
 +'<button class="endcall" data-xact="call-end" aria-label="إنهاء المكالمة">'+ic("phone",31)+'</button></div>';
 clearInterval(S.callTimer);
 S.callTimer=setInterval(function(){
  S.callSeconds++;
  var el=document.getElementById("callStatus");
  if(el)el.textContent="متصل • "+fmtDur(S.callSeconds);
  if(S.callSeconds===1&&window.speechSynthesis){
   try{var u=new SpeechSynthesisUtterance("أهلا بيك، أنا مساعد بنك الأسئلة الذكي. اسألني في أي سؤال.");u.lang="ar-EG";speechSynthesis.speak(u);}catch(e){}
  }
 },1000);
}

/* ================= test cards / challenges / quiz ================= */
function makeTest(subject,chapter,i){
 var authors=HEROES[i%HEROES.length];
 return {title:"اختبار "+(i+1)+" — "+chapter,subject:subject.name,chapter:chapter,questions:10,minutes:10,author:authors.name,authorGrad:authors.grad,points:10+i*5,views:320+i*137};
}
function testCardHTML(t){
 return '<article class="testcard"><h3>'+esc(t.title)+'</h3>'
 +'<div class="testmeta">'+esc(t.subject)+' • '+esc(t.chapter)+'</div>'
 +'<div class="testmeta">'+arNum(t.questions)+' أسئلة • '+arNum(t.minutes)+' دقائق</div>'
 +'<div class="testfoot">'+avatar(t.author,28,t.authorGrad)+'<span>'+esc(t.author)+'</span><span>•</span><span style="color:var(--gold)">'+arNum(t.points)+' نقطة</span><span>•</span><span>'+arNum(t.views)+' مشاهدة</span></div>'
 +'<button class="teststart" data-xact="start-test" data-xsubject="'+esc(t.subject)+'" data-xchapter="'+esc(t.chapter)+'">ابدأ الاختبار</button></article>';
}
vChapters=function(){
 var s=S.subject||ALL_SUBJECTS[0];
 var h=topbar(false)+'<main class="page">'+backHead(s.name,num(s.tests)+" اختبار","subjects");
 if(S.chapter==null){
  h+='<div class="sec">فصول المادة</div>'+s.chapters.map(function(c,i){
   var n=Math.max(3,Math.round(s.tests/s.chapters.length)-i*7);
   return '<button class="row" data-chapter="'+i+'"><span class="squircle" style="background:'+s.bg+';color:'+s.color+'"><b style="font-size:16px">'+(i+1)+'</b></span><span class="grow"><span class="name">'+esc(c)+'</span><br><span class="meta">'+num(n)+' اختبار</span></span><span class="chev">'+ic("chevL",19)+'</span></button>';
  }).join("");
 }else{
  var c=s.chapters[S.chapter];
  h+='<div class="sec">'+esc(c)+'</div>';
  for(var i=0;i<6;i++)h+=testCardHTML(makeTest(s,c,i));
  h+='<button class="btn ghost block" data-act="backchapters" style="margin-top:6px">رجوع لفصول '+esc(s.name)+'</button>';
 }
 return h+'</main>';
};
function opponentByName(name){
 var u=findUser(name),on=null;
 ONLINE.forEach(function(x){if(x.name===name)on=x;});
 return {name:name,handle:u.handle,grad:u.grad,ver:u.ver,lvl:on?on.lvl:"مستوى "+(1+Math.floor(u.pts/900)),pts:u.pts};
}
function openChallengeSetup(name){
 S.challengeSetup={opp:opponentByName(name),test:null,time:"الافتراضي",points:20};
 S.view="challengeSetup";closeDrawer();closeModal();render();
}
vChallenges=function(){
 var q=(S.oppSearch||"").trim();
 var list=ONLINE.filter(function(u){return !q||u.name.indexOf(q)>-1;});
 return topbar(false)+'<main class="page">'
 +'<div class="pagehead"><h1>التحديات</h1><button class="headround" data-xact="challenge-help" aria-label="مساعدة التحديات">'+ic("question",21)+'</button></div>'
 +'<button class="challenge-start" data-xact="challenge-start-now">'+ic("swords",23)+'ابدأ تحديًا الآن</button>'
 +'<div class="sec">المتاحون الآن</div>'
 +'<div class="sub" style="margin:-4px 2px 12px;font-weight:900">اختر خصمك</div>'
 +'<div class="searchbox" style="margin-bottom:14px"><input class="input" id="oppSearch" placeholder="ابحث عن مستخدم…" value="'+esc(S.oppSearch||"")+'"><span>'+ic("search",19)+'</span></div>'
 +(list.length?list.map(function(u){
   return '<div class="row"><span style="position:relative">'+avatar(u.name,50,u.grad,true)+'</span><span class="grow"><button class="name" data-profile="'+esc(u.name)+'" style="display:flex;align-items:center;gap:5px;color:var(--text);padding:0;min-height:0;text-align:right">'+esc(u.name)+QGVerify.renderBadge(u)+'</button><span class="meta">'+esc(u.lvl)+' • متاح الآن</span></span><button class="btn pink" data-duel="'+esc(u.name)+'" style="min-height:42px;padding:8px 18px;font-size:13.5px">تحدَّ</button></div>';
  }).join(""):'<div class="empty"><div class="big">'+ic("search",34)+'</div><b style="color:var(--text)">لا يوجد مستخدم بهذا الاسم</b></div>')
 +'<div class="sec">سجلي</div><div class="card"><div class="stats" style="margin:0">'
 +'<div><b>'+arNum(S.duelWins||0)+'</b><span>فوز</span></div><div><b>'+arNum(S.duelLosses||0)+'</b><span>خسارة</span></div><div><b>'+arNum(S.points)+'</b><span>نقطة</span></div><div><b>'+(S.premium?"مميز":"زائر")+'</b><span>الحساب</span></div>'
 +'</div></div></main>';
};
function vChallengeSetup(){
 var st=S.challengeSetup||{opp:opponentByName(ONLINE[0].name),test:null,time:"الافتراضي",points:20};
 S.challengeSetup=st;
 var testLabel=st.test?st.test.title:"اختر اختبارًا";
 return topbar(false)+'<main class="page">'
 +'<div class="backrow"><button class="iconbtn" data-go="challenges" aria-label="رجوع للتحديات">'+ic("chevR",20)+'</button><div><h1 style="font-size:20px">إنشاء تحدي</h1><div class="sub">ظبط التحدي وابعه لخصمك</div></div></div>'
 +'<div style="text-align:center;padding:10px 0 16px"><div style="display:grid;place-items:center">'+avatar(st.opp.name,92,st.opp.grad,true)+'</div>'
 +'<h1 style="font-size:22px;display:flex;align-items:center;justify-content:center;gap:6px;margin-top:10px">'+esc(st.opp.name)+QGVerify.renderBadge(st.opp)+'</h1>'
 +'<div class="sub">'+esc(st.opp.lvl)+' • '+arNum(st.opp.pts)+' نقطة</div></div>'
 +'<div class="setupcard"><div class="stats" style="margin:0"><div><b style="color:var(--blue)">'+arNum(st.points)+' نقطة</b><span>دخول التحدي</span></div><div><b style="color:var(--gold)">'+arNum(st.points*2)+' نقطة</b><span>الفائز ياخد</span></div></div></div>'
 +'<button class="challenge-start" data-xact="challenge-choose-test" style="margin-bottom:12px">'+ic("quiz",22)+esc(testLabel)+'</button>'
 +'<div class="setupcard" style="padding:4px 16px">'
 +'<button class="setuprow" data-xact="challenge-time"><span class="squircle" style="background:rgba(29,155,240,.14);color:var(--blue)">'+ic("clock",22)+'</span><span class="grow"><b>وقت السؤال</b><span>'+(st.time==="الافتراضي"?"الافتراضي":arNum(st.time)+" ثانية")+'</span></span><span class="chev" style="color:var(--muted)">'+ic("chevL",19)+'</span></button>'
 +'<button class="setuprow" data-xact="challenge-points"><span class="squircle" style="background:rgba(245,179,1,.15);color:var(--gold)">'+ic("star",22)+'</span><span class="grow"><b>نقاط التحدي</b><span>الدخول '+arNum(st.points)+' • الفائز '+arNum(st.points*2)+'</span></span><span class="chev" style="color:var(--muted)">'+ic("chevL",19)+'</span></button>'
 +'</div>'
 +'<button class="btn block" data-xact="challenge-send" style="min-height:58px;font-size:17px">'+ic("send",20)+'إرسال التحدي</button>'
 +'<p class="sub" style="text-align:center;margin-top:12px;font-weight:800">ينتهي التحدي بعد 15 دقيقة لو خصمك ما قبلش.</p>'
 +'</main>';
}
function chooseTestSheet(){
 var tests=[];
 ALL_SUBJECTS.slice(0,8).forEach(function(s,i){tests.push(makeTest(s,s.chapters[0],i));});
 sheet('<h2 style="margin:2px 2px 14px">اختر اختبارًا</h2>'
 +tests.map(function(t,i){
   return '<button class="sheetitem" data-xtest="'+i+'" data-xsubject="'+esc(t.subject)+'" data-xchapter="'+esc(t.chapter)+'" data-xtitle="'+esc(t.title)+'"><span class="sq">'+ic("quiz",20)+'</span><span style="flex:1"><b style="display:block">'+esc(t.title)+'</b><span class="sub">'+esc(t.subject)+' • '+arNum(t.questions)+' أسئلة • '+arNum(t.minutes)+' دقائق</span></span></button>';
  }).join(""));
}
function wheelSheet(kind){
 var values=kind==="time"?["الافتراضي",10,15,20,30,45,60,90,120,180,240,300]:Array.from({length:50},function(_,i){return (i+1)*10;});
 var current=kind==="time"?S.challengeSetup.time:S.challengeSetup.points;
 sheet('<h2 style="text-align:center;margin:2px 0 4px">'+(kind==="time"?"وقت السؤال":"نقاط التحدي")+'</h2>'
 +'<p class="sub" style="text-align:center;margin:0 0 14px">'+(kind==="time"?"الافتراضي أو من 10 إلى 300 ثانية":"من 10 إلى 500 نقطة")+'</p>'
 +'<div class="wheel" id="wheelList">'+values.map(function(v){
   var label=kind==="time"?(v==="الافتراضي"?"الافتراضي":arNum(v)+" ثانية"):arNum(v)+" نقطة";
   return '<button data-xwheel="'+kind+'" data-xvalue="'+v+'" class="'+(String(v)===String(current)?"on":"")+'">'+label+'</button>';
  }).join("")+'</div>'
 +'<button class="wheeldone" data-xact="wheel-done">تم</button>');
 setTimeout(function(){
  var on=document.querySelector("#wheelList button.on");
  if(on)on.scrollIntoView({block:"center"});
 },30);
}
startQuiz=function(duel,config){
 config=config||{};
 var pool=QUESTIONS.slice();
 if(config.subject){
  pool.sort(function(a,b){return (b.subject===config.subject?1:0)-(a.subject===config.subject?1:0);});
 }else pool.sort(function(){return Math.random()-.5;});
 S.quiz={qs:pool.slice(0,5),i:0,score:0,picked:null,done:false,duel:!!duel,opp:0,oppAnswered:0,
  oppName:config.oppName||"خصمك",oppGrad:config.oppGrad||GRADS[0],points:config.points||20,
  timeLimit:config.timeLimit||30,timeLeft:config.timeLimit||30,subject:config.subject||"",awarded:false};
 S.view="quiz";closeModal();render();
};
vQuiz=function(){
 var q=S.quiz,h=topbar(false)+'<main class="page">';
 if(!q)return h+backHead("اختبار","","home")+'<div class="empty">لا يوجد اختبار جارٍ</div></main>';
 if(q.done){
  var pct=Math.round(q.score/q.qs.length*100),win=q.duel&&q.score>q.opp,draw=q.duel&&q.score===q.opp;
  h+=backHead(q.duel?"نتيجة التحدي":"نتيجة الاختبار","","home")
  +'<div class="card" style="text-align:center;padding:30px 20px">'
  +'<span class="squircle" style="width:78px;height:78px;border-radius:26px;margin:0 auto 12px;background:rgba(245,179,1,.16);color:var(--gold)">'+ic("trophy",38)+'</span>'
  +(q.duel?'<h1 style="color:'+(win?"var(--green)":draw?"var(--gold)":"var(--red)")+'">'+(win?"كسبت التحدي":draw?"تعادل":"خسرت التحدي")+'</h1>':"")
  +'<h1>'+arNum(q.score)+' من '+arNum(q.qs.length)+'</h1>'
  +(q.duel?'<p style="font-weight:900">'+esc(q.oppName)+' جاب '+arNum(q.opp)+' من '+arNum(q.qs.length)+(win?' • كسبت '+arNum(q.points*2)+' نقطة':"")+'</p>':"")
  +'<p class="sub" style="margin:6px 0 4px">'+(pct>=80?"ممتاز يا بطل، مستواك يفرح":pct>=50?"كويس، كمّل وهتوصل للأوائل":"متزعلش، راجع وحاول تاني وهتتحسن")+'</p>'
  +'<div class="progress" style="margin:16px 0"><i style="width:'+pct+'%"></i></div>'
  +'<button class="btn block" data-act="startquiz" style="margin-bottom:10px">اختبار جديد</button>'
  +'<button class="btn ghost block" data-go="'+(q.duel?"challenges":"subjects")+'">'+(q.duel?"رجوع للتحديات":"رجوع للمواد")+'</button></div>';
  return h+'</main>';
 }
 var cur=q.qs[q.i],letters=["أ","ب","ج","د"];
 h+=backHead(q.duel?"تحدي ضد "+q.oppName:"اختبار","سؤال "+arNum(q.i+1)+" من "+arNum(q.qs.length)+" • النتيجة "+arNum(q.score),"home")
 +'<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><div class="progress" style="flex:1"><i style="width:'+(q.i/q.qs.length*100)+'%"></i></div>'
 +'<span class="badge '+(q.timeLeft<=5?"pink":"blue")+'">'+ic("clock",13)+' '+arNum(q.timeLeft)+' ث</span></div>';
 if(q.duel){
  var oppPct=Math.round(q.oppAnswered/q.qs.length*100),myPct=Math.round(((q.i+(q.picked!=null?1:0))/q.qs.length)*100);
  h+='<div class="card" style="padding:14px 16px;margin-bottom:14px">'
  +'<div style="display:flex;justify-content:space-between;font-weight:900;font-size:13px"><span style="color:var(--blue)">أنت: '+arNum(q.score)+'</span><span style="color:#F472B6">'+esc(q.oppName)+': '+arNum(q.opp)+'</span></div>'
  +'<div class="sub" style="font-weight:800;margin-top:8px">تقدمك '+arNum(myPct)+'٪</div><div class="progress"><i style="width:'+myPct+'%"></i></div>'
  +'<div class="sub" style="font-weight:800;margin-top:8px">تقدم الخصم '+arNum(oppPct)+'٪</div><div class="progress"><i style="width:'+oppPct+'%;background:linear-gradient(90deg,#E91E63,#F472B6)"></i></div></div>';
 }
 h+='<div class="card" style="margin-bottom:14px"><h2 style="font-size:17.5px;line-height:1.75">'+esc(cur.q)+'</h2></div>'
 +cur.o.map(function(o,i){
   var cls="opt";
   if(q.picked!=null){if(i===cur.a)cls+=" right";else if(i===q.picked)cls+=" wrong";}
   return '<button class="'+cls+'" data-answer="'+i+'" '+(q.picked!=null?"disabled":"")+'><span class="letter">'+letters[i]+'</span>'+esc(o)+'</button>';
 }).join("");
 if(q.picked!=null){
  h+='<div class="card" style="border-color:'+(q.picked===cur.a?"rgba(34,197,94,.5)":"rgba(239,68,68,.5)")+';margin:4px 0 14px"><b style="color:'+(q.picked===cur.a?"var(--green)":"var(--red)")+'">'+(q.picked===-1?"خلص الوقت، الصح: "+esc(cur.o[cur.a]):q.picked===cur.a?"إجابة صحيحة، برافو عليك":"إجابة غلط، الصح: "+esc(cur.o[cur.a]))+'</b><div class="sub" style="margin-top:3px">'+esc(cur.why)+'</div></div>'
  +'<button class="btn block" data-act="nextq">'+(q.i+1>=q.qs.length?"عرض النتيجة":"السؤال اللي بعده")+'</button>';
 }
 return h+'</main>';
};
function heroStats(u){
 var seed=u.name.length;
 return {wins:18+seed*3,challenges:26+seed*4,points:u.pts};
}
vHeroes=function(){
 var top=HEROES.slice(0,3),rest=HEROES.slice(3);
 var order=[top[1],top[0],top[2]],heights=[86,118,66],cols=["linear-gradient(180deg,#94A3B8,#64748B)","linear-gradient(180deg,#FFC93C,#D97706)","linear-gradient(180deg,#D97706,#92400E)"],ranks=[2,1,3],sizes=[58,72,54];
 var h=topbar(false)+'<main class="page"><div style="text-align:center;margin-top:4px"><span class="squircle" style="width:60px;height:60px;border-radius:20px;margin:0 auto 8px;background:rgba(245,179,1,.16);color:var(--gold)">'+ic("trophy",30)+'</span><h1>الأبطال</h1><div class="sub">أعلى الطلاب نقاطًا هذا الأسبوع</div></div>'
 +'<div class="podium">'+order.map(function(u,i){
   return '<div class="pod">'+avatar(u.name,sizes[i],u.grad)
   +'<button class="pname" data-xhero="'+esc(u.name)+'" style="margin:7px auto 0;color:var(--text)">'+esc(u.name)+QGVerify.renderBadge(u)+'</button>'
   +'<div class="ppts">'+arNum(u.pts)+' نقطة</div>'
   +'<div class="stand" style="height:'+heights[i]+'px;background:'+cols[i]+'"><span style="position:relative">'+ranks[i]+'</span></div></div>';
 }).join("")+'</div>';
 var openHero=HEROES.filter(function(u){return u.name===S.heroOpen;})[0];
 if(openHero&&top.indexOf(openHero)>-1){
  var st=heroStats(openHero);
  h+='<div class="heroexpand" style="border-top:1px solid var(--line);border-radius:18px"><div class="stats" style="margin:0"><div><b>'+arNum(st.wins)+'</b><span>فوز</span></div><div><b>'+arNum(st.challenges)+'</b><span>تحدي</span></div><div><b>'+arNum(st.points)+'</b><span>نقطة</span></div></div><button class="btn block" data-profile="'+esc(openHero.name)+'" style="margin-top:12px">عرض البروفايل</button></div>';
 }
 h+=rest.map(function(u,i){
  var st=heroStats(u),open=S.heroOpen===u.name;
  return '<div><button class="row" data-xhero="'+esc(u.name)+'" style="margin-bottom:'+(open?"0":"10px")+'"><span class="ranknum">'+arNum(i+4)+'</span>'+avatar(u.name,46,u.grad)
  +'<span class="grow"><span class="name" style="display:flex;align-items:center;gap:5px">'+esc(u.name)+QGVerify.renderBadge(u)+'</span>'
  +'<span class="progress" style="display:block;margin-top:6px"><i style="width:'+Math.round(u.pts/HEROES[0].pts*100)+'%"></i></span></span>'
  +'<b style="color:var(--blue)">'+arNum(u.pts)+'</b><span class="chev" style="color:var(--muted)">'+ic(open?"chevR":"chevL",18)+'</span></button>'
  +(open?'<div class="heroexpand"><div class="stats" style="margin:0"><div><b>'+arNum(st.wins)+'</b><span>فوز</span></div><div><b>'+arNum(st.challenges)+'</b><span>تحدي</span></div><div><b>'+arNum(st.points)+'</b><span>نقطة</span></div></div><button class="btn block" data-profile="'+esc(u.name)+'" style="margin-top:12px">عرض البروفايل</button></div>':"")
  +'</div>';
 }).join("");
 h+='<div class="card" style="display:flex;align-items:center;gap:13px;margin-top:4px">'+userAvatar(48)
 +'<span class="grow"><b>أنت — زائر</b><br><span class="sub">'+arNum(S.points)+' نقطة • حل اختبارات واكسب نقاط عشان تطلع في الترتيب</span></span>'
 +'<button class="btn" data-act="startquiz" style="min-height:42px;padding:8px 18px;font-size:13.5px">العب الآن</button></div></main>';
 return h;
};

/* ================= posts / composer ================= */
function postMediaHTML(p){
 var a=p.attach;
 if(a){
  if(a.kind==="image")return '<div class="postmedia"><img src="'+a.src+'" alt="'+esc(a.name||"صورة المنشور")+'"></div>';
  if(a.kind==="video")return '<div class="postmedia"><video src="'+a.src+'" controls playsinline></video></div>';
  if(a.kind==="audio")return '<div class="postmedia"><div class="attachfile">'+ic("mic",24)+voiceHTML(a)+'</div></div>';
  if(a.kind==="file")return '<div class="postmedia"><a class="attachfile" href="'+a.src+'" download="'+esc(a.name)+'" style="color:var(--text)">'+ic("file",24)+'<span>'+esc(a.name)+'</span></a></div>';
  if(a.kind==="gif")return '<div class="postmedia"><div class="gifbox" style="background-image:'+a.bg+'">GIF</div></div>';
  if(a.kind==="poll"){
   var voted=S.postPollVoted[p.id],total=a.options.reduce(function(s,o){return s+o.votes;},0)+(voted!=null?1:0);
   return '<div class="postmedia"><div class="pollbox"><b>'+esc(a.question)+'</b>'
   +a.options.map(function(o,i){
     var votes=o.votes+(voted===i?1:0),pct=total?Math.round(votes/total*100):0;
     return '<button class="pollopt" data-xpoll="'+p.id+'" data-xindex="'+i+'"><i style="width:'+(voted!=null?pct:0)+'%"></i><span><span>'+esc(o.text)+'</span>'+(voted!=null?'<b>'+arNum(pct)+'٪</b>':"")+'</span></button>';
   }).join("")+'<div class="sub" style="margin-top:9px">'+arNum(total)+' صوت</div></div></div>';
  }
  if(a.kind==="quiz"){
   var picked=S.postQuizAnswered[p.id];
   return '<div class="postmedia"><div class="quizbox"><b>'+esc(a.question)+'</b>'
   +a.options.map(function(o,i){
     var cls="quizopt";if(picked!=null){if(i===a.answer)cls+=" right";else if(i===picked)cls+=" wrong";}
     return '<button class="'+cls+'" data-xquizopt="'+p.id+'" data-xindex="'+i+'">'+esc(o)+'</button>';
   }).join("")+(picked!=null?'<div class="sub" style="margin-top:9px;font-weight:900;color:'+(picked===a.answer?"var(--green)":"var(--red)")+'">'+(picked===a.answer?"إجابة صحيحة":"إجابة غلط، الصح: "+esc(a.options[a.answer]))+'</div>':"")+'</div></div>';
  }
 }
 if(p.img)return '<div class="pimg" style="background:'+p.img[0]+'"><span style="position:relative">'+esc(p.img[1])+'</span></div>';
 return "";
}
postCard=function(p){
 if(S.blockedAuthors[p.name]||S.mutedAuthors[p.name])return "";
 var liked=!!S.liked[p.id],rep=!!S.reposted[p.id],saved=!!S.savedPosts[p.id];
 var av=p.mine?userAvatar(44):avatar(p.name,44,p.grad);
 return '<article class="post" data-xpost="'+p.id+'"><div class="phead">'+av
 +'<div style="flex:1;min-width:0"><button class="pname" data-profile="'+esc(p.name)+'">'+esc(p.name)+QGVerify.renderBadge(p)+(S.pinnedPostId===p.id?' <span class="badge blue">'+ic("pin",11)+'مثبت</span>':"")+'</button>'
 +'<div class="phandle"><span dir="ltr">'+esc(p.handle)+'</span> · '+esc(p.time)+(p.edited?' · <span class="pedited">اتعدّل</span>':"")+'</div></div>'
 +'<button class="iconbtn" data-xact="post-menu" data-xid="'+p.id+'" aria-label="خيارات المنشور" style="color:var(--muted)">'+ic("dots",22)+'</button></div>'
 +(p.text?'<p class="ptext">'+esc(p.text)+'</p>':"")
 +(p.temp?'<span class="ptemp">'+ic("clock",14)+'منشور مؤقت · يختفي بعد ٢٤ ساعة</span>':"")
 +postMediaHTML(p)
 +'<div class="pactions">'
 +'<button class="pact'+(liked?" liked":"")+'" data-like="'+p.id+'" aria-label="إعجاب">'+ic("heart",22)+arNum(p.likes+(liked?1:0))+'</button>'
 +(p.noComments
   ?'<button class="pact" data-act="commentsclosed" aria-label="الردود مغلقة">'+ic("comment",22)+arNum(p.comments.length)+'</button>'
   :'<button class="pact" data-comment="'+p.id+'" aria-label="تعليق">'+ic("comment",22)+arNum(p.comments.length)+'</button>')
 +'<button class="pact'+(rep?" reposted":"")+'" data-repost="'+p.id+'" aria-label="إعادة نشر">'+ic("repost",22)+arNum(p.reposts+(rep?1:0))+'</button>'
 +'<button class="pact" data-xact="post-share" data-xid="'+p.id+'" aria-label="مشاركة">'+ic("send",22)+'</button>'
 +'<button class="pact'+(saved?" saved":"")+'" data-save="'+p.id+'" aria-label="حفظ">'+ic("bookmark",22)+'</button>'
 +likersHTML(p)
 +'</div></article>';
};
vPosts=function(){
 var posts=POSTS.slice();
 if(S.pinnedPostId)posts.sort(function(a,b){return (b.id===S.pinnedPostId?1:0)-(a.id===S.pinnedPostId?1:0);});
 return topbar(false)+'<main class="page">'
 +'<div class="topcomposer">'+userAvatar(46)+'<button class="what" data-act="compose">إيه الجديد؟</button>'
 +'<button class="topfeather" data-act="compose" aria-label="منشور جديد">'+ic("feather",24)+'</button></div>'
 +'<div style="height:18px"></div>'
 +posts.map(postCard).join("")
 +'</main>';
};
function sortedComments(p){
 var list=p.comments.slice();
 if(S.commentTab==="top")list.sort(function(a,b){return (b.likes||0)-(a.likes||0);});
 if(S.commentTab==="new")list.reverse();
 if(S.commentTab==="following")list=list.filter(function(c){return c.following||S.following["@"+c.name];});
 return list;
}
function vPostDetail(){
 var p=POSTS.filter(function(x){return x.id===S.postDetailId;})[0]||POSTS[0];
 S.postDetailId=p.id;
 var comments=sortedComments(p);
 return topbar(false)+'<main class="page">'+backHead("المنشور","","posts")
 +postCard(p)
 +'<div class="tabs" style="border-bottom:1px solid var(--line);margin-top:8px">'
 +[["top","الأبرز"],["new","الأحدث"],["following","المتابَعون"]].map(function(t){
   return '<button class="tab'+(S.commentTab===t[0]?" on":"")+'" data-xcommenttab="'+t[0]+'">'+t[1]+'</button>';}).join("")
 +'</div>'
 +(comments.length?comments.map(function(c){
   return '<div class="commentrow">'+avatar(c.name,38,GRADS[c.name.length%8])
   +'<div style="flex:1;min-width:0"><b style="font-size:14px">'+esc(c.name)+'</b> <span class="sub">· '+esc(c.time||"الآن")+'</span>'
   +'<div style="font-weight:650">'+esc(c.text)+'</div>'
   +(c.img?'<img src="'+c.img+'" alt="صورة الرد" style="display:block;max-width:100%;width:280px;border-radius:14px;margin-top:8px">':"")
   +(c.gifBg?'<div class="gifbox" style="height:130px;border-radius:14px;margin-top:8px;background-image:'+c.gifBg+'">GIF</div>':"")
   +(c.audio?'<div style="margin-top:8px">'+voiceHTML(c.audio)+'</div>':"")
   +'<button class="msgtool" data-xact="comment-like" data-xname="'+esc(c.name)+'" style="margin-top:7px">❤️ '+arNum(c.likes||0)+'</button></div></div>';
 }).join(""):'<div class="empty" style="padding:34px 16px"><div class="big">'+ic("comment",34)+'</div><b style="color:var(--text)">لا توجد تعليقات هنا بعد</b><div>اكتب أول رد</div></div>')
 +(S.replyAttach?'<div style="margin-top:14px">'+attachPreviewHTML(S.replyAttach,"reply-attach-remove")+'</div>':"")
 +(p.noComments?'<div class="readonlybar">الردود مغلقة على هذا المنشور</div>'
  :'<div class="replybar">'+userAvatar(40)
   +'<input class="input" id="replyInput" placeholder="اكتب ردك…" aria-label="اكتب ردك">'
   +'<button class="iconbtn" data-xact="reply-image" aria-label="صورة">'+ic("image",21)+'</button>'
   +'<button class="iconbtn" data-xact="reply-camera" aria-label="كاميرا">'+ic("camera",21)+'</button>'
   +'<button class="iconbtn" data-xact="reply-gif" aria-label="GIF" style="font-weight:900;font-size:11px">GIF</button>'
   +'<button class="voiceblue" data-xact="reply-voice" aria-label="رد صوتي">'+ic("mic",20)+'</button></div>')
 +'</main>';
}
function postMenuSheet(id){
 var p=POSTS.filter(function(x){return x.id===id;})[0];if(!p)return;
 sheet('<h2 style="margin:2px 2px 12px">خيارات المنشور</h2>'
 +sheetItem("post-history","history","سجل التعديلات","شوف تعديلات المنشور","","data-xid='"+id+"'")
 +sheetItem("post-pin","pin","تثبيت في البروفايل","يظهر أول منشور في بروفايلك","","data-xid='"+id+"'")
 +sheetItem("post-share","share","مشاركة","انسخ نص المنشور","","data-xid='"+id+"'")
 +sheetItem("post-embed","code","تضمين","انسخ كود تضمين المنشور","","data-xid='"+id+"'")
 +sheetItem("post-analytics","analytics","تحليلات المنشور","المشاهدات والتفاعل","","data-xid='"+id+"'")
 +sheetItem("post-mute","mute","كتم "+p.name,"مش هتشوف منشوراته","","data-xid='"+id+"'")
 +sheetItem("post-block","ban","حظر "+p.name,"منعه من التفاعل معاك",true,"data-xid='"+id+"'")
 +sheetItem("post-report","flag","الإبلاغ","بلغ عن محتوى مخالف",true,"data-xid='"+id+"'")
 +sheetItem("post-join","join","انضم في…","انضم لتحدي أو جروب من المنشور","","data-xid='"+id+"'"));
}
composerHTML=function(){
 var canPublish=!!(S.comp.text.trim()||S.comp.attach);
 return '<div class="composerwrap" role="dialog" aria-modal="true" aria-label="منشور جديد"><div class="composerin">'
 +'<div class="composerhead"><button class="cancel" data-act="cancelcompose">إلغاء</button><span style="flex:1"></span>'
 +'<button class="pub" id="composerPub" data-act="publishpost" '+(canPublish?"":"disabled")+'>نشر</button></div>'
 +'<div class="composerbody">'+userAvatar(46)
 +'<textarea id="composerText" placeholder="إيه الجديد؟" maxlength="500" aria-label="نص المنشور">'+esc(S.comp.text)+'</textarea></div>'
 +(S.comp.attach?attachPreviewHTML(S.comp.attach,"comp-attach-remove"):"")
 +(S.composerTemp?'<div class="tempnotice">'+ic("clock",18)+'سيختفي هذا المنشور بعد 24 ساعة'+(S.comp.attach&&S.comp.attach.kind==="image"?" — الصورة هتظهر كحالة مؤقتة":"")+'</div>':"")
 +(S.composerNoComments?'<div class="tempnotice" style="background:rgba(239,68,68,.12);border-color:rgba(239,68,68,.45);color:#FCA5A5">'+ic("comment",18)+'التعليقات مقفولة على هذا المنشور</div>':"")
 +(S.composerOpts?'<div class="optsheet">'
   +'<button class="optrow" data-act="toggletemp"><span class="sq" style="background:rgba(245,179,1,.16);color:#FBBF24">'+ic("clock",21)+'</span><span style="flex:1"><b style="display:block;font-size:15px">منشور مؤقت</b><span style="font-size:12.5px;color:#8B9BB4;font-weight:700">يختفي بعد 24 ساعة</span></span><span class="switch'+(S.composerTemp?" on":"")+'"></span></button>'
   +'<button class="optrow" data-act="togglenocomments"><span class="sq" style="background:rgba(239,68,68,.15);color:#F87171">'+ic("comment",21)+'</span><span style="flex:1"><b style="display:block;font-size:15px">منع التعليقات</b><span style="font-size:12.5px;color:#8B9BB4;font-weight:700">إغلاق الردود على هذا المنشور</span></span><span class="switch'+(S.composerNoComments?" on":"")+'"></span></button>'
   +'</div>':"")
 +'<div class="composertools">'
 +'<button class="iconbtn" data-tool="file" aria-label="ملف" title="ملف">'+ic("file",22)+'</button>'
 +'<button class="iconbtn" data-tool="image" aria-label="صورة" title="صورة">'+ic("image",22)+'</button>'
 +'<button class="iconbtn" data-tool="video" aria-label="فيديو" title="فيديو">'+ic("video",22)+'</button>'
 +'<button class="iconbtn" data-tool="camera" aria-label="كاميرا" title="كاميرا">'+ic("camera",22)+'</button>'
 +'<button class="iconbtn" data-tool="gif" aria-label="GIF" title="GIF" style="font-weight:900;font-size:11px">GIF</button>'
 +'<button class="iconbtn micblue" data-tool="mic" aria-label="صوت" title="صوت">'+ic("mic",21)+'</button>'
 +'<button class="iconbtn" data-tool="quiz" aria-label="كويز" title="كويز">'+ic("quiz",22)+'</button>'
 +'<button class="iconbtn" data-tool="poll" aria-label="استطلاع" title="استطلاع">'+ic("poll",22)+'</button>'
 +'<button class="iconbtn" data-act="composeropts" aria-label="خيارات إضافية" title="خيارات إضافية">'+ic("dots",22)+'</button>'
 +'</div></div></div>';
};
openComposer=function(){
 S.composerTemp=false;S.composerNoComments=false;S.composerOpts=false;S.comp={text:"",attach:null};
 overlay.innerHTML=composerHTML();bindComposer();
};
bindComposer=function(){
 var t=document.getElementById("composerText"),pub=document.getElementById("composerPub");
 if(t){
  t.addEventListener("input",function(){
   S.comp.text=t.value;
   if(pub)pub.disabled=!(t.value.trim()||S.comp.attach);
  });
 }
};
refreshComposer=function(){
 var t=document.getElementById("composerText");
 if(t)S.comp.text=t.value;
 overlay.innerHTML=composerHTML();bindComposer();
};
function gifSheet(returnTo){
 var gifs=[
  ["linear-gradient(120deg,#1D9BF0,#7C3AED,#E91E63)","احتفال"],
  ["linear-gradient(120deg,#F59E0B,#EF4444,#7C3AED)","حماس"],
  ["linear-gradient(120deg,#22C55E,#0D9488,#1D9BF0)","نجاح"],
  ["linear-gradient(120deg,#111827,#7C3AED,#F5B301)","برق"]
 ];
 sheet('<h2 style="margin:2px 2px 14px">اختر GIF</h2><div class="grid2">'
 +gifs.map(function(g,i){return '<button class="gifbox" data-xgif="'+i+'" data-xbg="'+g[0]+'" data-xreturn="'+returnTo+'" style="height:120px;border-radius:18px;background-image:'+g[0]+';font-size:24px" aria-label="GIF '+g[1]+'">GIF</button>';}).join("")
 +'</div><button class="btn ghost block" data-xact="gif-upload" data-xreturn="'+returnTo+'" style="margin-top:14px">ارفع GIF من جهازك</button>'
 +'<button class="btn block" data-xact="sheet-back" data-xreturn="'+returnTo+'" style="margin-top:10px">رجوع</button>');
}
function quizToolSheet(){
 sheet('<h2 style="margin:2px 2px 6px">كويز جديد</h2><p class="sub">اكتب سؤال واختيارين، والأول هو الصح.</p>'
 +'<label class="f">السؤال</label><input class="input" id="toolQuizQ" value="وحدة قياس شدة التيار هي…">'
 +'<label class="f">الإجابة الصحيحة</label><input class="input" id="toolQuizA" value="الأمبير">'
 +'<label class="f">اختيار غلط</label><input class="input" id="toolQuizB" value="الفولت">'
 +'<button class="btn block" data-xact="tool-quiz-save" style="margin-top:18px">إرفاق الكويز</button>'
 +'<button class="btn ghost block" data-xact="sheet-back" data-xreturn="composer" style="margin-top:10px">رجوع</button>');
}
function pollToolSheet(){
 sheet('<h2 style="margin:2px 2px 6px">استطلاع جديد</h2><p class="sub">اكتب سؤال واختيارين للتصويت.</p>'
 +'<label class="f">السؤال</label><input class="input" id="toolPollQ" value="أصعب مادة عندك إيه؟">'
 +'<label class="f">الاختيار الأول</label><input class="input" id="toolPollA" value="الفيزياء">'
 +'<label class="f">الاختيار التاني</label><input class="input" id="toolPollB" value="الكيمياء">'
 +'<button class="btn block" data-xact="tool-poll-save" style="margin-top:18px">إرفاق الاستطلاع</button>'
 +'<button class="btn ghost block" data-xact="sheet-back" data-xreturn="composer" style="margin-top:10px">رجوع</button>');
}
function publishComposerPost(){
 var t=document.getElementById("composerText");
 if(t)S.comp.text=t.value;
 var text=S.comp.text.trim();
 if(!text&&!S.comp.attach){toast("اكتب حاجة أو ارفق صورة الأول");return;}
 POSTS.unshift({id:Date.now(),name:"زائر",handle:"@guest",time:"الآن",grad:"linear-gradient(135deg,#E91E63,#F472B6)",ver:S.premium,
  text:text,likes:0,comments:[],reposts:0,mine:true,temp:S.composerTemp,noComments:S.composerNoComments,likers:[],attach:S.comp.attach});
 closeModal();S.view="posts";S.comp={text:"",attach:null};
 addPoints(5,S.composerTemp?"منشور مؤقت":"منشور جديد");render();
}
function sendReply(){
 var inp=document.getElementById("replyInput"),txt=inp?inp.value.trim():"";
 if(!txt&&!S.replyAttach){toast("اكتب ردك أو ارفق صورة الأول");return;}
 var p=POSTS.filter(function(x){return x.id===S.postDetailId;})[0];if(!p)return;
 var c={name:"زائر",text:txt,time:"الآن",likes:0,following:true};
 if(S.replyAttach){
  if(S.replyAttach.kind==="image")c.img=S.replyAttach.src||"";
  if(S.replyAttach.kind==="gif"){if(S.replyAttach.src)c.img=S.replyAttach.src;else c.gifBg=S.replyAttach.bg;}
  if(S.replyAttach.kind==="audio")c.audio=S.replyAttach;
 }
 p.comments.push(c);S.replyAttach=null;addPoints(2,"رد");render(true);
}

/* ================= account / appearance / settings ================= */
vAccount=function(){
 var lvl=1+Math.floor(S.points/200);
 var theme=S.premium?S.profileTheme:"default",frame=S.premium?S.profileFrame:"none";
 var cover=S.coverImg
  ?'<div class="coverfx"><img class="coverimg" src="'+S.coverImg+'" alt="صورة الغلاف">'+fxHTML(theme,false)+'<button class="covercam" data-xact="cover-photo" aria-label="تغيير صورة الغلاف">'+ic("camera",20)+'</button></div>'
  :'<div class="coverwrap">'+coverHTML(theme,!S.premium||theme==="default")+'<button class="covercam" data-xact="cover-photo" aria-label="تغيير صورة الغلاف">'+ic("camera",20)+'</button></div>';
 var h=topbar(false)+'<main class="page"><div class="coverwrap">'+cover+'</div>'
 +'<div style="display:flex;align-items:flex-end;gap:14px;margin:-38px 8px 0;position:relative">'
 +'<span class="avatarwrap">'+ringAvatar("زائر",76,"linear-gradient(135deg,#E91E63,#F472B6)",theme,frame)
 +'<button class="avatarcam" data-xact="profile-photo" aria-label="تغيير صورة البروفايل">'+ic("camera",15)+'</button></span>'
 +'</div>'
 +'<div style="margin:12px 8px 0"><h1 style="font-size:22px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">زائر'+(S.premium?""+' <span class="subpill">'+ic("crown",12)+'مشترك</span>':"")+'</h1>'
 +'<div class="sub" dir="ltr" style="text-align:right">@guest • '+(S.premium?"حساب مميز موثّق":"حساب زائر")+'</div></div>'
 +'<div class="profilepills"><button class="chip" data-go="appearance">'+ic("zap",16)+'المظهر</button><button class="chip" data-go="settings">'+ic("settings",16)+'الإعدادات</button></div>'
 +'<div class="stats"><div><b>'+arNum(S.points)+'</b><span>النقاط</span></div><div><b>'+arNum(lvl)+'</b><span>المستوى</span></div><div><b>٠</b><span>المتابَعون</span></div><div><b>٠</b><span>المتابِعون</span></div></div>'
 +(S.premium
   ?'<div class="premium" style="background:linear-gradient(120deg,#8A7A1F,#B8860B 60%,#D9A514);color:#FFF8E1"><span class="squircle" style="background:rgba(255,255,255,.22);border-radius:50%">'+ic("crown",20)+'</span><span style="flex:1"><b style="font-size:16px">اشتراكك المميز مفعّل</b><br><span style="font-size:12.5px;font-weight:800;opacity:.9">كل الأسئلة والمميزات مفتوحة ليك</span></span>'+""+'</div>'
   :'<button class="premium" data-go="subscribe" style="background:linear-gradient(120deg,#8A7A1F,#B8860B 60%,#D9A514);color:#FFF8E1"><span class="squircle" style="background:rgba(255,255,255,.22);border-radius:50%">'+ic("crown",20)+'</span><span style="flex:1"><b style="font-size:16px">الاشتراك المميز</b><br><span style="font-size:12.5px;font-weight:800;opacity:.9">افتح جميع الأسئلة والمميزات والتوثيق الذهبي</span></span><span class="chev">'+ic("chevL",20)+'</span></button>')
 +'<div class="tabs" style="margin-top:16px;border-bottom:1px solid var(--line)">'
 +[["challenges","التحديات"],["myposts","منشوراتي"],["gifts","الهدايا"]].map(function(t){
   return '<button class="tab'+(S.accountTab===t[0]?" on":"")+'" data-accounttab="'+t[0]+'">'+t[1]+'</button>';}).join("")
 +'</div><div style="padding-top:16px">';
 if(S.accountTab==="challenges"){
  h+='<div class="card" style="margin-bottom:12px"><div class="stats" style="margin:0"><div><b>'+arNum(S.duelWins||0)+'</b><span>فوز</span></div><div><b>'+arNum(S.duelLosses||0)+'</b><span>خسارة</span></div><div><b>'+arNum((S.duelWins||0)+(S.duelLosses||0))+'</b><span>تحدي</span></div><div><b>'+arNum(S.points)+'</b><span>نقطة</span></div></div></div>'
  +'<button class="challenge-start" data-go="challenges">'+ic("swords",22)+'ابدأ تحديًا الآن</button>'
  +'<div class="sec">روابط سريعة</div>'
  +[["wallet","#22C55E","rgba(34,197,94,.14)","المحفظة","رصيدك ونقاطك واشتراكك","wallet"],
    ["book","#A78BFA","rgba(167,139,250,.16)","مكتبة أسئلتك","اختباراتك وأسئلتك المحفوظة","library"],
    ["bookmark","#F5B301","rgba(245,179,1,.15)","المنشورات المحفوظة","كل اللي حفظته في مكان واحد","saved"]]
   .map(function(r){return '<button class="row" data-go="'+r[5]+'"><span class="squircle" style="background:'+r[2]+';color:'+r[1]+'">'+ic(r[0],23)+'</span><span class="grow"><span class="name">'+r[3]+'</span><br><span class="meta">'+r[4]+'</span></span><span class="chev">'+ic("chevL",19)+'</span></button>';}).join("");
 }else if(S.accountTab==="myposts"){
  var mine=POSTS.filter(function(p){return p.mine;});
  h+=mine.length?mine.map(postCard).join("")
   :'<div class="empty"><div class="big">'+ic("feather",34)+'</div><b style="color:var(--text)">لسه ما نشرت حاجة</b><div>شارك أول منشور ليك مع الطلاب</div><button class="btn" data-act="compose" style="margin-top:14px">اكتب منشور</button></div>';
 }else{
  h+='<div class="grid2">'
  +[["gift","هدية يومية","افتحها كل يوم","daily"],["star","نجمة ذهبية","٥٠ نقطة","star"],["zap","نقاط مضاعفة","لساعة واحدة","boost"],["shield","حماية التحدي","مرة واحدة","shield"]]
   .map(function(g){return '<button class="card" data-gift="'+g[3]+'" style="text-align:center;padding:20px 12px"><span class="squircle" style="width:56px;height:56px;border-radius:18px;margin:0 auto 9px;background:rgba(245,179,1,.15);color:var(--gold)">'+ic(g[0],27)+'</span><b style="display:block">'+g[1]+'</b><span class="sub">'+g[2]+'</span></button>';}).join("")
  +'</div>';
 }
 return h+'</div></main>';
};
function applyAppTheme(id){
 S.appTheme=id;
 var resolved=id;
 if(id==="auto")resolved=(window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches)?"light":"dark";
 S.theme=resolved==="light"?"light":"dark";
 document.documentElement.setAttribute("data-theme",resolved);
}
vAppearance=function(){
 var choices=[
  ["auto","تلقائي (تليجرام)",'background:linear-gradient(90deg,#0A101D 50%,#FFFFFF 50%);color:#1D9BF0'],
  ["black","أسود",'background:#000;color:#fff;border-color:#333'],
  ["dark","داكن",'background:#131E33;color:#F5B301'],
  ["light","فاتح",'background:#EEF3FA;color:#F59E0B']
 ];
 var h=topbar(false)+'<main class="page">'+backHead("المظهر","اختر شكل المنصة وبروفايلك","account")
 +'<div class="sec" style="margin-top:2px">ثيم التطبيق</div><div class="app-choices">'
 +choices.map(function(c){
   return '<button class="appchoice'+(S.appTheme===c[0]?" on":"")+'" data-xapptheme="'+c[0]+'"><span class="appcircle" style="'+c[2]+'">'+ic(c[0]==="light"?"sun":c[0]==="auto"?"sparkles":"moon",27)+'</span><span>'+c[1]+'</span></button>';
 }).join("")+'</div>'
 +'<div class="sec">ثيم البروفايل '+(S.premium?"":'<span class="badge gold">'+ic("crown",12)+' للمشتركين</span>')+'</div>'
 +'<div class="card" style="margin-bottom:14px;padding:14px"><div class="coverwrap">'
 +(S.coverImg?'<div class="coverfx"><img class="coverimg" src="'+S.coverImg+'" alt="صورة الغلاف">'+fxHTML(S.premium?S.profileTheme:"lightning",false)+'</div>':coverHTML(S.premium?S.profileTheme:"lightning",false))
 +'</div><div style="display:flex;align-items:flex-end;gap:12px;margin:-34px 8px 0;position:relative">'
 +ringAvatar("زائر",64,"linear-gradient(135deg,#E91E63,#F472B6)",S.premium?S.profileTheme:"lightning",S.premium?S.profileFrame:"none")
 +'<div style="padding-bottom:4px"><b style="font-size:16px;display:flex;align-items:center;gap:5px">زائر'+""+'</b>'
 +'<span class="sub">معاينة: '+(S.premium?themeById(S.profileTheme).name:"برق")+'</span></div></div></div>'
 +'<div class="tilegrid">'
 +PROFILE_THEMES.map(function(t){
   var on=S.premium&&S.profileTheme===t.id;
   return '<button class="themecell'+(on?" on":"")+'" data-profiletheme="'+t.id+'" aria-label="ثيم '+t.name+'">'
   +'<span class="themetile" style="background:'+t.bg+';color:'+t.color+'">'+ic(t.icon,26)
   +(t.id!=="default"?'<span class="crownmini">'+ic("lock",11)+'</span>':"")
   +'</span><span class="lbl">'+t.name+'</span></button>';
 }).join("")+'</div>'
 +'<div class="sec">إطار الأفاتار '+(S.premium?"":'<span class="badge gold">'+ic("crown",12)+' للمشتركين</span>')+'</div>'
 +'<div class="tilegrid">'
 +PROFILE_FRAMES.map(function(f){
   var on=S.premium&&S.profileFrame===f.id;
   return '<button class="themecell'+(on?" on":"")+'" data-profileframe="'+f.id+'" aria-label="إطار '+f.name+'">'
   +'<span class="themetile frametile'+(f.id==="gold"?" animated-ring":"")+'" style="background:linear-gradient(135deg,#E91E63,#F472B6);color:#fff;'+(f.id==="gold"?"box-shadow:0 0 16px rgba(245,179,1,.75);":"")+'"><b style="font-size:22px">ز</b>'
   +(f.id!=="none"?'<span class="crownmini">'+ic("lock",11)+'</span>':"")
   +'</span><span class="lbl">'+f.name+'</span></button>';
 }).join("")+'</div></main>';
 return h;
};
var SETTINGS_LIST=[
 ["account","user","حساب / بروفايل","الاسم والصورة وبيانات الحساب"],
 ["devices","devices","حسابات / أجهزة مرتبطة","الأجهزة اللي حسابك مفتوح عليها"],
 ["stats","analytics","إحصائيات","نقاطك واختباراتك وتحدياتك"],
 ["notifications","bell","إشعارات","تنبيهات التحديات والمنشورات"],
 ["storage","storage","بيانات / تخزين","الصور والملفات المحفوظة في الجلسة"],
 ["prayer","mosque","مواقيت صلاة","تنبيهات مواقيت الصلاة"],
 ["privacy","privacy","خصوصية","مين يقدر يشوف بروفايلك ويراسلك"],
 ["blocked","ban","محظورون","المستخدمون المحظورون والمكتومون"],
 ["language","lang","لغة / مظهر","لغة المنصة وثيم التطبيق"],
 ["help","help","مساعدة / حول","الدليل ومعلومات المنصة"]
];
vSettings=function(){
 return topbar(false)+'<main class="page">'+backHead("الإعدادات","","account")
 +'<div class="row">'+userAvatar(50)+'<span class="grow"><span class="name" style="display:flex;align-items:center;gap:5px">زائر'+""+'</span><span class="meta">'+(S.premium?"حساب مميز موثّق":"حساب زائر — اشترك للتوثيق")+'</span></span>'+(S.premium?"":'<button class="btn gold" data-go="subscribe" style="min-height:40px;padding:7px 16px;font-size:13px">اشترك</button>')+'</div>'
 +SETTINGS_LIST.map(function(r){
   return '<button class="row" data-xsetting="'+r[0]+'"><span class="squircle" style="background:rgba(29,155,240,.13);color:var(--blue)">'+ic(r[1],22)+'</span><span class="grow"><span class="name">'+r[2]+'</span><br><span class="meta">'+r[3]+'</span></span><span class="chev">'+ic("chevL",19)+'</span></button>';
 }).join("")
 +'<button class="settings-danger" data-xact="delete-account">'+ic("trash",18)+' حذف الحساب</button>'
 +'</main>';
};
function settingSheet(id){
 var item=SETTINGS_LIST.filter(function(x){return x[0]===id;})[0];if(!item)return;
 var body="";
 if(id==="account"){
  body='<div style="display:flex;align-items:center;gap:13px;margin-bottom:14px">'+userAvatar(58)+'<div><b style="font-size:17px">زائر'+""+'</b><div class="sub" dir="ltr" style="text-align:right">@guest</div></div></div>'
  +'<button class="btn block" data-xact="profile-photo" style="margin-bottom:10px">تغيير صورة البروفايل</button>'
  +'<button class="btn ghost block" data-xact="cover-photo">تغيير صورة الغلاف</button>';
 }else if(id==="devices"){
  body=[["phone","هذا الجهاز","متصل الآن"],["devices","جهاز آخر","آخر نشاط: أمس"]].map(function(d){
   return '<div class="row"><span class="squircle" style="background:rgba(29,155,240,.13);color:var(--blue)">'+ic(d[0],22)+'</span><span class="grow"><span class="name">'+d[1]+'</span><br><span class="meta">'+d[2]+'</span></span><span class="badge green">مرتبط</span></div>';
  }).join("");
 }else if(id==="stats"){
  body='<div class="stats"><div><b>'+arNum(S.points)+'</b><span>النقاط</span></div><div><b>'+arNum(S.duelWins||0)+'</b><span>فوز</span></div><div><b>'+arNum((S.duelWins||0)+(S.duelLosses||0))+'</b><span>تحدي</span></div><div><b>'+arNum(POSTS.filter(function(p){return p.mine;}).length)+'</b><span>منشور</span></div></div>';
 }else if(id==="notifications"||id==="privacy"||id==="prayer"){
  var rows=id==="notifications"
   ?[["notif","إشعارات التحديات"],["sound","أصوات التطبيق"]]
   :id==="privacy"
    ?[["public","الملف الشخصي عام"],["challenge","قبول التحديات"]]
    :[["notif","تنبيه مواقيت الصلاة"]];
  body=rows.map(function(r){
   return '<div class="row"><span class="grow"><span class="name">'+r[1]+'</span></span><button class="switch'+(S.settings[r[0]]?" on":"")+'" data-setting="'+r[0]+'" aria-label="'+r[1]+'"></button></div>';
  }).join("");
 }else if(id==="storage"){
  body='<p class="sub" style="font-weight:800">الصور والملفات اللي بترفعها بتظهر فورًا داخل جلستك الحالية في المنشورات والمحادثات والبروفايل.</p><button class="btn ghost block" data-xact="clear-session-media" style="margin-top:12px">مسح صور الجلسة</button>';
 }else if(id==="blocked"){
  var names=Object.keys(S.blockedAuthors).concat(Object.keys(S.mutedAuthors));
  body=names.length?names.map(function(n){return '<div class="row">'+avatar(n,44,GRADS[n.length%8])+'<span class="grow"><span class="name">'+esc(n)+'</span><br><span class="meta">'+(S.blockedAuthors[n]?"محظور":"مكتوم")+'</span></span><button class="chip" data-xact="unblock" data-xname="'+esc(n)+'">إلغاء</button></div>';}).join("")
   :'<div class="empty" style="padding:28px 12px"><div class="big">'+ic("ban",32)+'</div><b style="color:var(--text)">لا يوجد محظورون أو مكتومون</b></div>';
 }else if(id==="language"){
  body='<div class="chiprow" style="margin-bottom:14px"><button class="chip on">العربية</button><button class="chip" data-xact="language-soon">English</button></div><button class="btn block" data-go="appearance">فتح المظهر</button>';
 }else if(id==="help"){
  body='<p class="sub" style="font-weight:800">بنك الأسئلة: اختبارات وتحديات ومنشورات ومحادثات ومساعد ذكي في مكان واحد.</p><button class="btn block" data-go="guide" style="margin-top:12px">دليل المميزات</button>';
 }
 sheet('<h2 style="margin:2px 2px 14px">'+item[2]+'</h2>'+body+'<button class="btn ghost block" data-act="closemodal" style="margin-top:16px">إغلاق</button>');
}
vSearch=function(){
 var q=(S.searchQ||"").trim();
 var h=topbar(false)+'<main class="page">'+backHead("البحث","","home")
 +'<div class="searchbox"><input class="input" id="searchInput" placeholder="ابحث عن اختبار…" value="'+esc(S.searchQ||"")+'"><span>'+ic("search",19)+'</span></div>'
 +'<div class="chiprow" style="margin:14px 0 16px">'
 +[["tests","اختبارات"],["posts","منشورات"]].map(function(t){return '<button class="chip'+(S.searchTab===t[0]?" on":"")+'" data-searchtab="'+t[0]+'">'+t[1]+'</button>';}).join("")
 +'</div>';
 if(!q){
  h+='<div class="empty"><div class="big">'+ic("search",34)+'</div><b style="color:var(--text)">ابدأ الكتابة للبحث</b><div>ابحث عن اختبار أو مادة أو منشور</div></div>';
 }else if(S.searchTab==="tests"){
  var tests=[];
  ALL_SUBJECTS.forEach(function(s,si){
   s.chapters.forEach(function(c,ci){
    var t=makeTest(s,c,ci);
    if(t.title.indexOf(q)>-1||s.name.indexOf(q)>-1||c.indexOf(q)>-1)tests.push(t);
   });
  });
  h+=tests.length?tests.slice(0,12).map(testCardHTML).join("")
   :'<div class="empty"><div class="big">'+ic("search",34)+'</div><b style="color:var(--text)">لا توجد اختبارات مطابقة</b><div>جرّب كلمة تانية</div></div>';
 }else{
  var rp=POSTS.filter(function(p){return p.text.indexOf(q)>-1||p.name.indexOf(q)>-1;});
  h+=rp.length?rp.map(postCard).join("")
   :'<div class="empty"><div class="big">'+ic("search",34)+'</div><b style="color:var(--text)">لا توجد منشورات مطابقة</b><div>جرّب كلمة تانية</div></div>';
 }
 return h+'</main>';
};
vNotifications=function(){
 if(!S.premium){
  return topbar(false)+'<main class="page">'+backHead("الإشعارات","","home")
  +'<div class="empty" style="padding-top:70px"><div class="big">'+ic("bell",34)+'</div>'
  +'<b style="color:var(--text);font-size:18px">سجّل دخولك لعرض الإشعارات</b>'
  +'<div>إشعارات التحديات والمنشورات والاشتراك هتظهر هنا بعد تسجيل الدخول.</div>'
  +'<button class="btn gold" data-go="subscribe" style="margin-top:18px">'+ic("crown",18)+' اشترك وسجّل دخولك</button></div></main>';
 }
 return topbar(false)+'<main class="page">'+backHead("الإشعارات","","home")
 +NOTIFS.map(function(n){return '<div class="row"><span class="squircle" style="background:'+n.bg+';color:'+n.color+'">'+ic(n.icon,23)+'</span><span class="grow"><span class="name">'+n.title+'</span><br><span class="meta">'+n.body+'</span></span><span class="meta">'+n.time+'</span></div>';}).join("")
 +'</main>';
};

/* ================= router / events for deep layer ================= */
VIEWS.chats=vChatsNew;VIEWS.challenges=vChallenges;VIEWS.heroes=vHeroes;VIEWS.account=vAccount;
VIEWS.appearance=vAppearance;VIEWS.settings=vSettings;VIEWS.search=vSearch;VIEWS.notifications=vNotifications;
VIEWS.posts=vPosts;VIEWS.chapters=vChapters;VIEWS.quiz=vQuiz;VIEWS.challengeSetup=vChallengeSetup;VIEWS.postDetail=vPostDetail;
sendChat=sendPrivateChat;
var _go=go;
go=function(view){
 if(view==="chats"&&S.view!=="chats"){S.chatWith=null;S.chatMode="list";S.replyTo=null;}
 _go(view);
};
var _render=render;
render=function(keepScroll){
 _render(keepScroll);
 function bindSearch(id,key){
  var inp=document.getElementById(id);
  if(!inp)return;
  inp.addEventListener("input",function(){
   S[key]=inp.value;var pos=inp.selectionStart;render(true);
   var n=document.getElementById(id);if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}
  });
 }
 bindSearch("chatSearchInput","chatSearch");
 bindSearch("newChatSearchInput","newChatSearch");
 bindSearch("oppSearch","oppSearch");
 var ai=document.getElementById("aiInput");
 if(ai)ai.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendAi();}});
 var reply=document.getElementById("replyInput");
 if(reply)reply.addEventListener("keydown",function(e){if(e.key==="Enter")sendReply();});
 clearInterval(S.quizTimer);
 if(S.view==="quiz"&&S.quiz&&!S.quiz.done&&S.quiz.picked==null){
  S.quizTimer=setInterval(function(){
   var q=S.quiz;if(!q||q.done||q.picked!=null){clearInterval(S.quizTimer);return;}
   q.timeLeft--;
   if(q.duel&&q.oppAnswered<=q.i&&Math.random()<0.22){
    q.oppAnswered++;
    if(Math.random()<0.55)q.opp++;
   }
   if(q.timeLeft<=0){q.timeLeft=0;q.picked=-1;}
   if(S.view==="quiz")render(true);
  },1000);
 }
};
function copyText(text,msg){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(text).then(function(){toast(msg);}).catch(function(){toast(msg);});
 }else toast(msg);
}
function findPost(id){return POSTS.filter(function(p){return p.id===id;})[0];}
document.addEventListener("click",function(e){
 var el=e.target.closest("[data-xact],[data-xchat],[data-xperson],[data-xnewfilter],[data-xreact],[data-xreply],[data-xtest],[data-xwheel],[data-xpoll],[data-xquizopt],[data-xhero],[data-xsetting],[data-xapptheme],[data-xcommenttab],[data-xgif],[data-duel],[data-tool],[data-comment],[data-answer],[data-setting],[data-xpost],[data-act='nextq']");
 if(!el)return;
 if(el.hasAttribute("data-xpost")&&e.target.closest("button,input,textarea,select,a"))return;
 if(el.getAttribute("data-xact")==="sheet-scrim"&&e.target!==el&&e.target.closest("button,input,textarea,select,a"))return;
 var act=el.getAttribute("data-xact");
 var oldAct=el.getAttribute("data-act");
 var isNext=oldAct==="nextq";
 if(!act&&!el.hasAttribute("data-xchat")&&!el.hasAttribute("data-xperson")&&!el.hasAttribute("data-xnewfilter")&&!el.hasAttribute("data-xreact")&&!el.hasAttribute("data-xreply")&&!el.hasAttribute("data-xtest")&&!el.hasAttribute("data-xwheel")&&!el.hasAttribute("data-xpoll")&&!el.hasAttribute("data-xquizopt")&&!el.hasAttribute("data-xhero")&&!el.hasAttribute("data-xsetting")&&!el.hasAttribute("data-xapptheme")&&!el.hasAttribute("data-xcommenttab")&&!el.hasAttribute("data-xgif")&&!el.hasAttribute("data-duel")&&!el.hasAttribute("data-tool")&&!el.hasAttribute("data-comment")&&!el.hasAttribute("data-answer")&&!el.hasAttribute("data-setting")&&!el.hasAttribute("data-xpost")&&!isNext)return;
 e.stopPropagation();

 if(el.hasAttribute("data-xpost")){
  S.postDetailId=+el.getAttribute("data-xpost");S.commentTab="top";S.replyAttach=null;S.view="postDetail";render();return;
 }
 if(el.hasAttribute("data-comment")){
  S.postDetailId=+el.getAttribute("data-comment");S.commentTab="top";S.replyAttach=null;S.view="postDetail";render();return;
 }
 if(el.hasAttribute("data-duel")){openChallengeSetup(el.getAttribute("data-duel"));return;}
 if(el.hasAttribute("data-answer")){
  var q=S.quiz,i=+el.getAttribute("data-answer");
  if(!q||q.picked!=null)return;
  q.picked=i;
  if(i===q.qs[q.i].a){q.score++;S.points+=10;}
  if(q.duel&&q.oppAnswered<=q.i){q.oppAnswered++;if(Math.random()<0.55)q.opp++;}
  render(true);return;
 }
 if(isNext){
  var q2=S.quiz;if(!q2)return;
  q2.i++;q2.picked=null;q2.timeLeft=q2.timeLimit;
  if(q2.i>=q2.qs.length){
   q2.done=true;
   if(q2.duel&&!q2.awarded){
    q2.awarded=true;
    if(q2.score>q2.opp){S.duelWins=(S.duelWins||0)+1;S.points+=q2.points*2;}
    else if(q2.score<q2.opp)S.duelLosses=(S.duelLosses||0)+1;
   }
  }
  render();return;
 }
 if(el.hasAttribute("data-setting")){
  var key=el.getAttribute("data-setting");S.settings[key]=!S.settings[key];
  if(S.currentSetting)settingSheet(S.currentSetting);else render(true);
  return;
 }
 if(el.hasAttribute("data-xchat")){openChat(el.getAttribute("data-xchat"));return;}
 if(el.hasAttribute("data-xnewfilter")){S.newChatFilter=el.getAttribute("data-xnewfilter");render(true);return;}
 if(el.hasAttribute("data-xperson")){
  var name=el.getAttribute("data-xperson"),type=el.getAttribute("data-xtype"),gid=el.getAttribute("data-xid");
  if(type==="group"&&gid){openChat(gid);return;}
  var existing=CHATS.filter(function(c){return c.name===name&&c.type==="private";})[0];
  if(!existing){
   var u=findUser(name);
   existing={id:"p"+Date.now(),name:name,handle:u.handle,last:"ابدأ المحادثة",time:"الآن",unread:0,type:"private",grad:u.grad,ver:u.ver};
   CHATS.push(existing);CHAT_MSGS[existing.id]=[msg("them","أهلًا، عامل إيه في المذاكرة؟")];
  }
  openChat(existing.id);return;
 }
 if(el.hasAttribute("data-xreact")){
  var mid=+el.getAttribute("data-xreact"),emoji=el.getAttribute("data-xemoji");
  var m=(CHAT_MSGS[S.chatWith]||[]).filter(function(x){return x.id===mid;})[0];
  if(m){
   if(m.myReaction===emoji){m.reactions[emoji]=Math.max(0,(m.reactions[emoji]||1)-1);m.myReaction=null;}
   else{
    if(m.myReaction)m.reactions[m.myReaction]=Math.max(0,(m.reactions[m.myReaction]||1)-1);
    m.myReaction=emoji;m.reactions[emoji]=(m.reactions[emoji]||0)+1;
   }
   render(true);
  }
  return;
 }
 if(el.hasAttribute("data-xreply")){
  var rm=(CHAT_MSGS[S.chatWith]||[]).filter(function(x){return x.id===+el.getAttribute("data-xreply");})[0];
  if(rm){S.replyTo={id:rm.id,text:rm.text||(rm.img?"صورة":rm.audio?"رسالة صوتية":"رسالة")};render(true);}
  return;
 }
 if(el.hasAttribute("data-xtest")){
  S.challengeSetup.test={title:el.getAttribute("data-xtitle"),subject:el.getAttribute("data-xsubject"),chapter:el.getAttribute("data-xchapter")};
  closeModal();render(true);toast("اخترت: "+S.challengeSetup.test.title);return;
 }
 if(el.hasAttribute("data-xwheel")){
  var kind=el.getAttribute("data-xwheel"),val=el.getAttribute("data-xvalue");
  if(kind==="time")S.challengeSetup.time=val==="الافتراضي"?"الافتراضي":+val;
  else S.challengeSetup.points=+val;
  document.querySelectorAll("#wheelList button").forEach(function(b){b.classList.toggle("on",b===el);});
  return;
 }
 if(el.hasAttribute("data-xpoll")){
  var pid=+el.getAttribute("data-xpoll"),idx=+el.getAttribute("data-xindex");
  if(S.postPollVoted[pid]==null){S.postPollVoted[pid]=idx;toast("اتسجل صوتك");}
  render(true);return;
 }
 if(el.hasAttribute("data-xquizopt")){
  var qid=+el.getAttribute("data-xquizopt"),qi=+el.getAttribute("data-xindex");
  if(S.postQuizAnswered[qid]==null)S.postQuizAnswered[qid]=qi;
  render(true);return;
 }
 if(el.hasAttribute("data-xhero")){
  var hn=el.getAttribute("data-xhero");S.heroOpen=S.heroOpen===hn?null:hn;render(true);return;
 }
 if(el.hasAttribute("data-xsetting")){S.currentSetting=el.getAttribute("data-xsetting");settingSheet(S.currentSetting);return;}
 if(el.hasAttribute("data-xapptheme")){
  applyAppTheme(el.getAttribute("data-xapptheme"));
  toast("ثيم التطبيق: "+el.textContent.trim());render(true);return;
 }
 if(el.hasAttribute("data-xcommenttab")){S.commentTab=el.getAttribute("data-xcommenttab");render(true);return;}
 if(el.hasAttribute("data-xgif")){
  var ret=el.getAttribute("data-xreturn"),bg=el.getAttribute("data-xbg");
  if(ret==="composer"){S.comp.attach={kind:"gif",bg:bg,name:"GIF"};refreshComposer();}
  else{S.replyAttach={kind:"gif",bg:bg,name:"GIF"};closeModal();render(true);}
  return;
 }
 if(el.hasAttribute("data-tool")){
  var tool=el.getAttribute("data-tool");
  var ct=document.getElementById("composerText");if(ct)S.comp.text=ct.value;
  if(tool==="file")pickFile("*/*",false,function(a){S.comp.attach=a;refreshComposer();});
  else if(tool==="image")pickFile("image/*",false,function(a){S.comp.attach=a;refreshComposer();toast("الصورة جاهزة للنشر");});
  else if(tool==="video")pickFile("video/*",false,function(a){S.comp.attach=a;refreshComposer();toast("الفيديو جاهز للنشر");});
  else if(tool==="camera")pickFile("image/*",true,function(a){S.comp.attach=a;refreshComposer();toast("الصورة جاهزة للنشر");});
  else if(tool==="gif")gifSheet("composer");
  else if(tool==="mic")toggleRecord(function(a){S.comp.attach=a;refreshComposer();toast("الرسالة الصوتية جاهزة للنشر");},el);
  else if(tool==="quiz")quizToolSheet();
  else if(tool==="poll")pollToolSheet();
  return;
 }

 /* data-xact actions */
 var id=el.getAttribute("data-xid")?+el.getAttribute("data-xid"):null;
 var post=id?findPost(id):null;
 if(act==="sheet-scrim"){if(e.target===el)closeModal();}
 else if(act==="play-voice"){
  var src=el.getAttribute("data-src");
  if(src){try{new Audio(src).play();}catch(err){toast("مش قادر أشغل الصوت دلوقتي");}}
  else if(window.speechSynthesis){var u=new SpeechSynthesisUtterance("رسالة صوتية");u.lang="ar-EG";speechSynthesis.speak(u);}
 }
 else if(act==="chat-search-open"){S.chatMode="search";render();}
 else if(act==="chat-search-cancel"){S.chatMode="list";S.chatSearch="";render();}
 else if(act==="chat-new-open"){S.chatMode="new";render();}
 else if(act==="chat-new-cancel"){S.chatMode="list";S.newChatSearch="";render();}
 else if(act==="back-chats"){S.chatWith=null;S.chatMode="list";S.replyTo=null;render();}
 else if(act==="reply-cancel"){S.replyTo=null;render(true);}
 else if(act==="ai-attach")pickFile("image/*",false,function(a){S.aiAttach=a;render(true);toast("الصورة اترفقت، اضغط إرسال");});
 else if(act==="ai-attach-remove"){S.aiAttach=null;render(true);}
 else if(act==="ai-send")sendAi();
 else if(act==="ai-clear"){CHAT_MSGS.ai=[msg("them","اتمسحت المحادثة. اسأل أي سؤال من جديد.")];S.aiAttach=null;S.replyTo=null;render(true);toast("اتمسحت محادثة المساعد");}
 else if(act==="ai-call")openCall();
 else if(act==="call-end"){
  clearInterval(S.callTimer);
  if(window.speechSynthesis)speechSynthesis.cancel();
  closeModal();toast("انتهت المكالمة • "+fmtDur(S.callSeconds));
 }
 else if(act==="chat-attach")pickFile("image/*,video/*",false,function(a){S.chatAttach=a;render(true);toast("المرفق جاهز، اضغط إرسال");});
 else if(act==="chat-attach-remove"){S.chatAttach=null;render(true);}
 else if(act==="chat-send")sendPrivateChat();
 else if(act==="chat-voice"){
  var chatId=S.chatWith;
  toggleRecord(function(a){
   var extra={audio:a};if(S.replyTo)extra.reply=S.replyTo.text;
   pushChatMsg(chatId,msg("me","",extra),"رسالة صوتية");
   S.replyTo=null;render(true);
   setTimeout(function(){
    pushChatMsg(chatId,msg("them","وصلتني الرسالة الصوتية، تمام."),"وصلتني الرسالة الصوتية، تمام.");
    if(S.view==="chats"&&S.chatWith===chatId)render(true);
   },900);
  },el);
 }
 else if(act==="challenge-help"){
  sheet('<h2 style="margin:2px 2px 10px">إزاي التحدي بيشتغل؟</h2><p class="sub" style="font-weight:800">اختر خصم متاح، وبعدين اختر الاختبار ووقت السؤال ونقاط الدخول. الفائز ياخد ضعف نقاط الدخول، والتحدي بينتهي بعد 15 دقيقة لو الخصم ما قبلش.</p><button class="btn block" data-act="closemodal" style="margin-top:16px">فهمت</button>');
 }
 else if(act==="challenge-start-now"){
  var opp=ONLINE[Math.floor(Math.random()*ONLINE.length)];
  openChallengeSetup(opp.name);toast("لقينا لك خصم متاح: "+opp.name);
 }
 else if(act==="challenge-choose-test")chooseTestSheet();
 else if(act==="challenge-time")wheelSheet("time");
 else if(act==="challenge-points")wheelSheet("points");
 else if(act==="wheel-done"){closeModal();render(true);}
 else if(act==="challenge-send"){
  var st=S.challengeSetup;
  if(!st.test){toast("اختر اختبارًا الأول");chooseTestSheet();return;}
  if(S.points>=st.points)S.points-=st.points;
  toast("اتبعت التحدي لـ "+st.opp.name+" • ينتهي بعد 15 دقيقة");
  startQuiz(true,{oppName:st.opp.name,oppGrad:st.opp.grad,points:st.points,
   timeLimit:st.time==="الافتراضي"?30:+st.time,subject:st.test.subject});
 }
 else if(act==="start-test"){
  S.subject=findSubject(el.getAttribute("data-xsubject"));
  S.chapter=Math.max(0,S.subject.chapters.indexOf(el.getAttribute("data-xchapter")));
  startQuiz(false,{subject:S.subject.name});
 }
 else if(act==="post-menu")postMenuSheet(id);
 else if(act==="post-history"){
  sheet('<h2 style="margin:2px 2px 12px">سجل التعديلات</h2>'
  +(post&&post.edited?'<div class="row"><span class="squircle" style="background:rgba(29,155,240,.13);color:var(--blue)">'+ic("history",22)+'</span><span class="grow"><span class="name">اتعدّل المنشور</span><br><span class="meta">'+esc(post.time)+'</span></span></div>'
    :'<div class="empty" style="padding:28px 12px"><div class="big">'+ic("history",32)+'</div><b style="color:var(--text)">لا توجد تعديلات على هذا المنشور</b></div>')
  +'<button class="btn ghost block" data-act="closemodal" style="margin-top:12px">إغلاق</button>');
 }
 else if(act==="post-pin"){S.pinnedPostId=id;closeModal();toast("اتثبت المنشور في البروفايل");render(true);}
 else if(act==="post-share"){closeModal();copyText(post?post.text:"","تم نسخ المنشور للمشاركة");}
 else if(act==="post-embed"){closeModal();copyText('<iframe src="bank-app/post/'+id+'" title="منشور بنك الأسئلة"></iframe>',"تم نسخ كود التضمين");}
 else if(act==="post-analytics"){
  var views=post?post.likes*7+post.comments.length*31+post.reposts*13:0;
  sheet('<h2 style="margin:2px 2px 14px">تحليلات المنشور</h2><div class="stats"><div><b>'+arNum(views)+'</b><span>مشاهدة</span></div><div><b>'+arNum(post?post.likes:0)+'</b><span>إعجاب</span></div><div><b>'+arNum(post?post.comments.length:0)+'</b><span>تعليق</span></div><div><b>'+arNum(post?post.reposts:0)+'</b><span>إعادة نشر</span></div></div><button class="btn ghost block" data-act="closemodal">إغلاق</button>');
 }
 else if(act==="post-mute"){if(post)S.mutedAuthors[post.name]=true;closeModal();toast("اتكتم "+(post?post.name:""));render(true);}
 else if(act==="post-block"){if(post)S.blockedAuthors[post.name]=true;closeModal();toast("اتحظر "+(post?post.name:""));render(true);}
 else if(act==="post-report"){
  sheet('<h2 style="margin:2px 2px 12px">الإبلاغ عن المنشور</h2>'
  +["محتوى مخالف","إزعاج أو سبام","معلومة غلط"].map(function(r){return sheetItem("report-send","flag",r,"");}).join(""));
 }
 else if(act==="report-send"){closeModal();toast("وصلنا بلاغك، هنراجعه");}
 else if(act==="post-join"){
  sheet('<h2 style="margin:2px 2px 12px">انضم في…</h2>'
  +sheetItem("join-challenge","swords","تحدي الليلة","تحدي مباشر بنقاط مضاعفة")
  +sheetItem("join-group","users","جروب تالتة ثانوي","نقاش وحل أسئلة مع الطلاب"));
 }
 else if(act==="join-challenge"){closeModal();go("challenges");}
 else if(act==="join-group"){closeModal();openChat("group1");}
 else if(act==="comment-like"){
  var cname=el.getAttribute("data-xname"),cp=findPost(S.postDetailId);
  if(cp){var cm=cp.comments.filter(function(c){return c.name===cname;})[0];
   if(cm){cm._liked=!cm._liked;cm.likes=(cm.likes||0)+(cm._liked?1:-1);render(true);}}
 }
 else if(act==="reply-image")pickFile("image/*",false,function(a){S.replyAttach=a;render(true);});
 else if(act==="reply-camera")pickFile("image/*",true,function(a){S.replyAttach=a;render(true);});
 else if(act==="reply-gif")gifSheet("reply");
 else if(act==="reply-voice")toggleRecord(function(a){
  var rp=findPost(S.postDetailId);
  if(rp){rp.comments.push({name:"زائر",text:"",time:"الآن",likes:0,following:true,audio:a});addPoints(2,"رد صوتي");render(true);}
 },el);
 else if(act==="reply-attach-remove"){S.replyAttach=null;render(true);}
 else if(act==="comp-attach-remove"){S.comp.attach=null;refreshComposer();}
 else if(act==="gif-upload"){
  var ret2=el.getAttribute("data-xreturn");
  pickFile("image/gif,image/*",false,function(a){
   if(ret2==="composer"){S.comp.attach=a;refreshComposer();}
   else{S.replyAttach=a;closeModal();render(true);}
  });
 }
 else if(act==="sheet-back"){
  if(el.getAttribute("data-xreturn")==="composer")refreshComposer();else closeModal();
 }
 else if(act==="tool-quiz-save"){
  var qq=document.getElementById("toolQuizQ").value.trim(),qa=document.getElementById("toolQuizA").value.trim(),qb=document.getElementById("toolQuizB").value.trim();
  if(!qq||!qa||!qb){toast("املأ السؤال والاختيارين");return;}
  S.comp.attach={kind:"quiz",question:qq,options:[qa,qb],answer:0};refreshComposer();
 }
 else if(act==="tool-poll-save"){
  var pq=document.getElementById("toolPollQ").value.trim(),pa=document.getElementById("toolPollA").value.trim(),pb=document.getElementById("toolPollB").value.trim();
  if(!pq||!pa||!pb){toast("املأ السؤال والاختيارين");return;}
  S.comp.attach={kind:"poll",question:pq,options:[{text:pa,votes:0},{text:pb,votes:0}]};refreshComposer();
 }
 else if(act==="profile-photo")pickFile("image/*",false,function(a){S.userAvatarImg=a.src;closeModal();toast("اتغيرت صورة البروفايل");render(true);});
 else if(act==="cover-photo")pickFile("image/*",false,function(a){S.coverImg=a.src;closeModal();toast("اتغيرت صورة الغلاف");render(true);});
 else if(act==="clear-session-media"){S.userAvatarImg=null;S.coverImg=null;S.aiAttach=null;S.chatAttach=null;closeModal();toast("اتمسحت صور الجلسة");render(true);}
 else if(act==="unblock"){
  var un=el.getAttribute("data-xname");delete S.blockedAuthors[un];delete S.mutedAuthors[un];
  settingSheet("blocked");toast("اتلغى الحظر/الكتم عن "+un);
 }
 else if(act==="language-soon")toast("اللغة الإنجليزية قريبًا، العربية هي لغة المنصة دلوقتي");
 else if(act==="delete-account"){
  sheet('<h2 style="margin:2px 2px 10px;color:#F87171">حذف الحساب؟</h2><p class="sub" style="font-weight:800">هيتمسح اشتراكك ونقاطك ومنشوراتك وصورك من الجلسة الحالية.</p>'
  +'<button class="settings-danger" data-xact="delete-account-confirm">'+ic("trash",18)+' أيوه، احذف حسابي</button>'
  +'<button class="btn ghost block" data-act="closemodal" style="margin-top:10px">إلغاء</button>');
 }
 else if(act==="delete-account-confirm"){
  S.premium=false;S.points=0;S.userAvatarImg=null;S.coverImg=null;
  for(var pi=POSTS.length-1;pi>=0;pi--)if(POSTS[pi].mine)POSTS.splice(pi,1);
  closeModal();go("home");toast("اتحذف الحساب من الجلسة");
 }
},true);
/* publish + reply submit are handled here so attachments work */
document.addEventListener("click",function(e){
 var pub=e.target.closest('[data-act="publishpost"]');
 if(pub){e.stopPropagation();publishComposerPost();}
},true);

/* ================= init + welcome ================= */
render();
modal('<div style="text-align:center">'
 +'<span class="squircle" style="width:76px;height:76px;border-radius:25px;margin:2px auto 13px;background:linear-gradient(135deg,#1D9BF0,#7C3AED);color:#fff">'+ic("book",37)+'</span>'
 +'<div class="sub" style="font-weight:900">حسابك الحالي</div>'
 +'<h2 style="font-size:21px;margin:3px 0">أنت مسجل كـ زائر</h2>'
 +'<p class="sub" style="margin:6px 4px 19px;font-size:14px">اشترك لفتح جميع الأسئلة والمميزات، واحصل على علامة التوثيق الذهبية ونقاط مضاعفة في التحديات.</p>'
 +'<button class="btn gold block" data-act="welcomesub">'+ic("crown",19)+' اشترك الآن</button>'
 +'<button class="btn ghost block" data-act="closemodal" style="margin-top:10px">لاحقًا</button></div>');
;
/* ===== segment: v5-layer (challenges/online/chats/story, codemod) ===== */
/* v5: challenges/online + chats/story matched to Seif's video.
   Everything else in v4 is frozen. Reference entry-fee shapes are shown
   at 0 points and never activated (QuizGiant rules). */
var _v5style=document.createElement("style");
_v5style.textContent=[
".v5livehead{display:flex;align-items:center;justify-content:space-between;margin:2px 2px 12px}",
".v5livehead b{font-size:16px}.v5livehead b i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#E91E63;margin-inline-start:7px}",
".v5all{color:var(--blue);font-weight:900;font-size:13.5px}",
".v5livecard{width:100%;text-align:right;border-radius:17px;padding:17px 18px;color:#fff;background:linear-gradient(90deg,#7C3AED,#C2188B 55%,#E91E63);display:flex;align-items:center;gap:14px;box-shadow:0 14px 34px rgba(233,30,99,.28)}",
".v5livecard .grow{flex:1}.v5livecard b{font-size:17px;display:block}.v5livecard span{font-size:12.5px;font-weight:700;opacity:.92}",
".v5play{width:42px;height:42px;border-radius:13px;background:rgba(255,255,255,.22);display:grid;place-items:center;flex:0 0 42px}",
".v5titleRow{display:flex;align-items:center;justify-content:space-between;margin:24px 2px 13px}",
".v5titleRow h1{font-size:25px}.v5balance{display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:99px;padding:5px 13px 5px 6px;font-weight:900;font-size:13px}",
".v5bigbtn{width:100%;min-height:58px;border-radius:99px;color:#fff;font-weight:900;font-size:17px;display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:12px}",
".v5join{background:linear-gradient(90deg,#7C3AED,#3B82F6 55%,#38BDF8);box-shadow:0 12px 30px rgba(59,130,246,.32)}",
".v5start{background:linear-gradient(90deg,#E91E63,#F43F7E);box-shadow:0 12px 30px rgba(233,30,99,.34)}",
".v5sec{display:flex;align-items:center;justify-content:space-between;margin:22px 2px 8px;font-weight:900;font-size:15.5px}",
".v5sec small{color:var(--muted);font-size:12px}",
".v5match{display:flex;align-items:center;gap:12px;padding:13px 2px;border-bottom:1px solid color-mix(in srgb,var(--line) 55%,transparent)}",
".v5match .grow{flex:1;min-width:0}.v5match b{display:block;font-size:15.5px}.v5match span{color:var(--muted);font-size:12.5px;font-weight:700}",
".v5state{color:var(--muted);background:var(--chip);border-radius:99px;padding:3px 11px;font-size:12px;font-weight:900;flex:0 0 auto}",
".v5online{display:flex;align-items:center;gap:12px;padding:10px 2px}",
".v5online .grow{flex:1;min-width:0}.v5online b{display:block;font-size:15.5px;line-height:1.35}.v5online span{color:var(--muted);font-size:12.5px;font-weight:700}",
".v5duelbtn{background:#2196F3;color:#fff;border-radius:99px;min-height:42px;padding:8px 24px;font-weight:900;font-size:14px;box-shadow:0 8px 20px rgba(33,150,243,.3)}",
".v5watch{width:100%;text-align:center;color:var(--blue);font-weight:900;padding:13px}",
".v5vsCard{background:linear-gradient(180deg,var(--card2),var(--card));border:1px solid var(--line);border-radius:20px;padding:17px 16px;margin-bottom:12px}",
".v5vsTop{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}.v5vsTop span{color:var(--muted);font-size:12.5px;font-weight:800}",
".v5vsRow{display:flex;align-items:center;justify-content:space-around;text-align:center}.v5vsRow b{display:block;margin-top:8px;font-size:15px}",
".v5vsBadge{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#7C3AED,#E91E63);color:#fff;display:grid;place-items:center;font-weight:900;flex:0 0 44px}",
".v5roomHead{display:flex;align-items:center;justify-content:space-between;margin:2px 0 20px}.v5roomHead h1{font-size:20px}",
".v5backPill{background:var(--chip);border:1px solid var(--line);border-radius:99px;padding:7px 18px;font-weight:900}",
".v5roomVs{display:flex;align-items:flex-start;justify-content:space-around;text-align:center;margin:8px 0 22px}",
".v5waitCircle{width:92px;height:92px;border-radius:50%;border:2px dashed var(--muted);display:grid;place-items:center;font-size:34px;color:var(--muted);margin:0 auto}",
".v5roomVs b{display:block;font-size:17px;margin-top:10px}.v5roomVs span{color:var(--muted);font-size:12.5px;font-weight:700;display:block;max-width:130px}",
".v5vsBig{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#F43F7E,#F97316);color:#fff;display:grid;place-items:center;font-weight:900;font-size:17px;margin-top:18px;box-shadow:0 12px 28px rgba(244,63,94,.4)}",
".v5roomInfo{text-align:center;margin:18px 0}.v5roomInfo h2{font-size:18px}.v5roomInfo p{color:var(--muted);font-weight:700;font-size:13.5px;margin:5px 0}",
".v5roomActions{display:flex;align-items:center;justify-content:center;gap:14px;margin:18px 0 8px}",
".v5choose{background:linear-gradient(90deg,#3B82F6,#7C3AED);color:#fff;border-radius:99px;padding:10px 24px;font-weight:900;min-height:46px}",
".v5timeLink{color:var(--blue);font-weight:900}",
".v5pointsLink{display:block;margin:8px auto 16px;color:var(--blue);font-weight:900}",
".v5cancel{width:100%;min-height:58px;border-radius:99px;background:linear-gradient(90deg,#E91E63,#F43F7E);color:#fff;font-weight:900;font-size:17px;box-shadow:0 12px 30px rgba(233,30,99,.32)}",
".v5linkRow{display:flex;gap:9px;margin:18px 0 12px}.v5linkRow .input{flex:1;direction:ltr;text-align:left;font-size:13px;border-radius:14px}",
".v5copy{background:#2196F3;color:#fff;border-radius:99px;padding:0 22px;font-weight:900}",
".v5share{display:block;margin:0 auto;background:var(--chip);border:1px solid var(--line);border-radius:99px;padding:9px 24px;font-weight:900}",
".v5roomNote{text-align:center;color:var(--muted);font-weight:700;font-size:13px;line-height:1.8;margin:18px 8px}",
".v5picker h2{text-align:center;margin-bottom:14px}.v5picker .searchbox{margin-bottom:12px}",
".v5chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;scrollbar-width:none}.v5chips::-webkit-scrollbar{display:none}",
".v5test{display:flex;align-items:center;gap:11px;width:100%;text-align:right;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 13px;margin-bottom:9px}",
".v5test .grow{flex:1;min-width:0}.v5test b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.v5test span{color:var(--muted);font-size:12px;font-weight:700}",
".v5pickBtn{background:#2196F3;color:#fff;border-radius:99px;padding:7px 20px;font-weight:900;min-height:38px}",
".v5subj{color:#4ADE80;background:rgba(34,197,94,.13);border-radius:7px;padding:1px 8px;font-size:11px;font-weight:900}",
".v5stories{display:flex;gap:15px;overflow-x:auto;padding:4px 2px 14px;scrollbar-width:none}.v5stories::-webkit-scrollbar{display:none}",
".v5story{flex:0 0 72px;width:72px;padding:0;text-align:center;font-size:11.5px;font-weight:800;color:var(--muted);max-width:72px}",
".v5ring{width:66px;height:66px;flex:0 0 66px;border-radius:50%;padding:3px;background:conic-gradient(from 210deg,#E91E63,#7C3AED,#38BDF8,#E91E63);margin:0 auto 5px}",
".v5ring>span{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;border:3px solid var(--bg);color:#fff;font-weight:900;font-size:20px;overflow:hidden}",
".v5chatRow{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:11px 2px}",
".v5chatRow .grow{flex:1;min-width:0}.v5chatRow b{display:flex;align-items:center;gap:5px;font-size:16px}.v5chatRow span{color:var(--muted);font-size:13px;font-weight:700;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
".v5chatTime{color:var(--muted);font-size:12px;font-weight:800;text-align:center}.v5unread{background:#2196F3;color:#fff;border-radius:50%;width:21px;height:21px;display:grid;place-items:center;font-size:11px;font-weight:900;margin:4px auto 0}",
".v5fab{position:fixed;bottom:calc(96px + max(env(safe-area-inset-bottom,0px),0px));inset-inline-start:max(18px,calc(50% - 262px));width:58px;height:58px;border-radius:50%;background:#2196F3;color:#fff;display:grid;place-items:center;box-shadow:0 14px 32px rgba(33,150,243,.45);z-index:45}",
".v5storyCam{min-height:72vh;background:#000;color:#fff;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px 22px;position:relative;overflow:hidden}",
".v5storyCam h2{font-size:19px;margin-bottom:10px}.v5storyCam p{color:#CBD5E1;font-weight:700;font-size:13.5px;line-height:1.8;max-width:330px}",
".v5galBtn{background:#2196F3;color:#fff;border-radius:13px;padding:12px 34px;font-weight:900;font-size:16px;margin-top:18px}",
".v5darkBtn{background:#26303B;color:#fff;border-radius:13px;padding:11px 30px;font-weight:900;margin-top:12px}",
".v5shutter{width:76px;height:76px;border-radius:50%;border:5px solid #334155;background:#111827;margin-top:54px}",
".v5storyPrev{min-height:72vh;border-radius:22px;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:30px;background:linear-gradient(160deg,#1E3A8A,#7C3AED 55%,#0F172A);font-size:24px;font-weight:900;line-height:1.9;white-space:pre-wrap}",
".v5storyFoot{display:flex;align-items:center;gap:10px;margin-top:13px}.v5storyFoot .input{flex:1;border-radius:99px}",
".v5publish{background:#2196F3;color:#fff;border-radius:99px;padding:11px 24px;font-weight:900;white-space:nowrap}"
].join("\n");
document.head.appendChild(_v5style);

S.qg5Tab=S.qg5Tab||"lobby";
S.qg5PickerQ="";S.qg5PickerSubject="الكل";
S.qg5StoryMode=null;S.qg5StoryText="";S.qg5StoryCaption="";

function v5OnlineUsers(){
 var seen={},out=[];
 ONLINE.concat(HEROES).concat(POSTS.map(function(p){return {name:p.name,grad:p.grad,ver:p.ver}})).forEach(function(u){
  if(u.name&&!seen[u.name]){seen[u.name]=1;out.push(u);}
 });
 return out;
}
function v5Lobby(){
 var users=v5OnlineUsers();
 var h=topbar(false)+'<main class="page">'
 +'<div class="v5livehead"><b>مباريات مباشرة<i></i></b><button class="v5all" data-qg5="live">عرض الكل</button></div>'
 +'<button class="v5livecard" data-qg5="live"><span class="v5play">'+ic("play",22)+'</span><span class="grow"><b>مباريات مباشرة</b><span>مفيش مباريات جارية دلوقتي — اضغط تشوف الجديدة</span></span></button>'
 +'<div class="v5titleRow"><h1>التحديات</h1><span class="v5balance">'+avatar("سيف",30,GRADS[1])+'رصيد التحدي: ٠</span></div>'
 +'<button class="v5bigbtn v5join" data-qg5="channel">'+ic("send",21)+'انضم لقناة تحدي</button>'
 +'<button class="v5bigbtn v5start" data-qg5="start">'+ic("swords",22)+'ابدأ تحدي</button>'
 +'<div class="v5sec"><span>منتهية</span><small>سجلي: '+arNum(S.duelWins||0)+' فوز • '+arNum(S.duelLosses||0)+' خسارة</small></div>'
 +'<div class="v5match">'+avatar("بانتظار خصم",50,GRADS[0])+'<span class="grow"><b>بانتظار خصم</b><span>اللغة العربية (204) • رسوم دخول ٠ نقطة</span></span><span class="v5state">ملغي</span></div>'
 +'<div class="v5sec"><span>متصلون الآن</span><small>'+arNum(users.length)+' متصل</small></div>'
 +users.map(function(u){
   return '<div class="v5online"><span style="position:relative">'+avatar(u.name,52,u.grad,true)+'</span>'
   +'<span class="grow"><b>'+esc(u.name)+QGVerify.renderBadge(u)+'</b><span>متصل الآن</span></span>'
   +'<button class="v5duelbtn" data-duel="'+esc(u.name)+'">تحدي</button></div>';
  }).join("")
 +'<button class="v5watch" data-qg5="live">شاهد التحديات والمتصلين</button>'
 +'</main>';
 return h;
}
function v5Live(){
 var users=v5OnlineUsers();
 return topbar(false)+'<main class="page">'
 +'<div class="v5roomHead"><button class="v5backPill" data-qg5="lobby">رجوع</button><h1>مباريات مباشرة</h1><span style="width:64px"></span></div>'
 +'<div class="v5sec"><span>مباشر الآن</span></div>'
 +'<p class="sub" style="text-align:center;padding:16px 0 8px;font-weight:800">لا تحديات مباشرة الآن</p>'
 +'<div class="v5sec"><span>جديدة</span></div>'
 +'<div class="v5vsCard"><div class="v5vsTop"><span class="v5state">بانتظار القبول</span><b>السجع والتورية وحسن التقسيم</b><span>رسوم دخول ٠ نقطة</span></div>'
 +'<div class="v5vsRow"><span>'+avatar(users[1].name,72,users[1].grad)+'<b>'+esc(users[1].name)+'</b></span><span class="v5vsBadge">VS</span><span>'+avatar(users[2].name,72,users[2].grad)+'<b>'+esc(users[2].name)+'</b></span></div></div>'
 +'<div class="v5sec"><span>متصلون الآن</span><small>'+arNum(users.length)+' متصل</small></div>'
 +users.map(function(u){
   return '<div class="v5online"><span style="position:relative">'+avatar(u.name,52,u.grad,true)+'</span>'
   +'<span class="grow"><b>'+esc(u.name)+QGVerify.renderBadge(u)+'</b><span>متصل الآن</span></span>'
   +'<button class="v5duelbtn" data-duel="'+esc(u.name)+'">تحدي</button></div>';
  }).join("")
 +'</main>';
}
VIEWS.challenges=function(){return S.qg5Tab==="live"?v5Live():v5Lobby();};

function v5Room(){
 var st=S.challengeSetup||{opp:opponentByName(ONLINE[0].name),test:null,time:"الافتراضي",points:0};
 S.challengeSetup=st;st.points=0;
 var test=st.test?st.test.title:"معلومات عامة (60)";
 var link="https://t.me/QuestionBank_1bot/Quiz?startapp=ch_preview";
 return topbar(false)+'<main class="page">'
 +'<div class="v5roomHead"><button class="iconbtn" data-qg5="mute" aria-label="كتم">'+ic("bell",21)+'</button><h1>غرفة التحدي</h1><button class="v5backPill" data-go="challenges">رجوع</button></div>'
 +'<div class="v5roomVs"><span><button class="v5waitCircle" data-qg5="accept" aria-label="محاكاة قبول الخصم">+</button><b>بانتظار الطرف الآخر</b><span>دوس لدعوة خصم من البحث</span></span>'
 +'<span class="v5vsBig">VS</span>'
 +'<span><span style="display:grid;place-items:center">'+avatar("سيف",92,GRADS[1],true)+'</span><b>سيف</b><span>رصيد التحدي: ٠</span></span></div>'
 +'<div class="v5roomInfo"><h2>'+esc(test)+'</h2><p>10 أسئلة • رسوم الدخول: ٠ نقطة</p>'
 +'<p>بانتظار انضمام خصم…</p><p>الدعوة تنتهي خلال 00:15:00</p></div>'
 +'<div class="v5roomActions"><button class="v5choose" data-qg5="picker">اختر اختبار</button><span>•</span><button class="v5timeLink" data-xact="challenge-time">وقت السؤال: '+(st.time==="الافتراضي"?"افتراضي":arNum(st.time)+" ثانية")+'</button></div>'
 +'<button class="v5pointsLink" data-xact="challenge-points">تعديل نقاط تحدي ⌄</button>'
 +'<button class="v5cancel" data-qg5="cancel">إلغاء التحدي</button>'
 +'<div class="v5linkRow"><button class="v5copy" data-qg5="copy">نسخ</button><input class="input" readonly value="'+link+'" aria-label="رابط التحدي"></div>'
 +'<button class="v5share" data-qg5="share">مشاركة عبر تيليجرام</button>'
 +'<p class="v5roomNote">التحدي مفتوح — أول من يفتح الرابط ويقبل ينضم كخصمك، وينتهي بعد 15 دقيقة لو محدش انضم.</p>'
 +'</main>';
}
VIEWS.challengeSetup=v5Room;

function v5Tests(){
 var tests=[];
 ALL_SUBJECTS.forEach(function(s,i){
  var lesson=(s.lessons&&s.lessons[0])||{name:s.chapters[0],count:10};
  tests.push({title:s.name+" — "+lesson.name,subject:s.name,chapter:s.chapters[0],questions:10,seconds:50,icon:s.icon,color:s.color});
  if(s.lessons&&s.lessons[1])tests.push({title:s.name+" — "+s.lessons[1].name,subject:s.name,chapter:s.lessons[1].chapter,questions:10,seconds:60,icon:s.icon,color:s.color});
 });
 return tests;
}
function v5Picker(){
 var subjects=["الكل"].concat(ALL_SUBJECTS.slice(0,10).map(function(s){return s.name}));
 var q=S.qg5PickerQ.trim();
 var tests=v5Tests().filter(function(t){
  return (S.qg5PickerSubject==="الكل"||t.subject===S.qg5PickerSubject)&&(!q||t.title.indexOf(q)>-1||t.subject.indexOf(q)>-1);
 });
 sheet('<div class="v5picker"><h2>اختر الاختبار</h2>'
 +'<div class="searchbox"><input class="input" id="qg5PickerSearch" placeholder="ابحث في الاختبارات…" value="'+esc(q)+'"><span>'+ic("search",19)+'</span></div>'
 +'<div class="v5chips">'+subjects.map(function(s){return '<button class="chip'+(S.qg5PickerSubject===s?" on":"")+'" data-qg5subject="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div>'
 +'<p class="sub" style="font-weight:800;margin:4px 2px 12px">تشكيلة متنوعة • '+arNum(tests.length)+' اختبار</p>'
 +(tests.length?tests.slice(0,30).map(function(t){
   return '<div class="v5test"><span class="squircle" style="background:rgba(29,155,240,.13);color:'+t.color+'">'+ic(t.icon,22)+'</span>'
   +'<span class="grow"><b>'+esc(t.title)+'</b><span>'+arNum(t.questions)+' سؤال • '+arNum(t.seconds)+' ث/سؤال</span></span>'
   +'<span class="v5subj">'+esc(t.subject)+'</span>'
   +'<button class="v5pickBtn" data-qg5test="'+esc(t.title)+'" data-qg5tsubject="'+esc(t.subject)+'" data-qg5tchapter="'+esc(t.chapter)+'">اختر</button></div>';
  }).join(""):'<div class="empty"><b style="color:var(--text)">لا توجد اختبارات مطابقة</b></div>')
 +'</div>');
 var inp=document.getElementById("qg5PickerSearch");
 if(inp)inp.addEventListener("input",function(){
  S.qg5PickerQ=inp.value;var pos=inp.selectionStart;v5Picker();
  var n=document.getElementById("qg5PickerSearch");
  if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}
 });
}
chooseTestSheet=v5Picker;

/* Chats + story rings from the video; thread itself stays v4/original. */
var _vChatsNew=vChatsNew;
vChatsNew=function(){
 if(S.chatWith||S.chatMode==="search"||S.chatMode==="new")return _vChatsNew();
 if(S.qg5StoryMode)return v5Story();
 var users=v5OnlineUsers().slice(0,8);
 var rows=[
  {id:"abqarino",name:"مساعد ذكي",last:"اسألني أي سؤال عن المذاكرة",time:"الآن",unread:1,grad:GRADS[1],ver:true,icon:"bot"},
  {id:"official",name:"QuizGiant الرسمي",last:"تعال هنا في تحديات مهمة، انضم لقناة تحديات",time:"٩:١٢ م",unread:1,grad:"linear-gradient(135deg,#2196F3,#38BDF8)",icon:"send"}
 ];
 var suggested=users.slice(2,5);
 return topbar(false)+'<main class="page"><div class="pagehead"><h1>المحادثات</h1><button class="headround" data-xact="chat-search-open" aria-label="بحث في المحادثات">'+ic("search",20)+'</button></div>'
 +'<div class="v5stories"><button class="v5story" data-qg5="story-new"><span class="v5ring"><span style="background:var(--chip);color:var(--blue);font-size:30px">+</span></span>حالتك</button>'
 +users.map(function(u){return '<button class="v5story" data-qg5="story-view"><span class="v5ring"><span style="background:'+u.grad+'">'+esc(u.name.trim().charAt(0))+'</span></span>'+esc(u.name.split(" ")[0])+'</button>'}).join("")
 +'</div>'
 +rows.map(function(c){
   return '<button class="v5chatRow" data-qg5chat="'+c.id+'"><span class="avatar" style="width:56px;height:56px;background:'+c.grad+'">'+ic(c.icon,27)+'</span>'
   +'<span class="grow"><b>'+esc(c.name)+QGVerify.renderBadge(c)+'</b><span>'+esc(c.last)+'</span></span>'
   +'<span class="v5chatTime">'+c.time+'<span class="v5unread">'+arNum(c.unread)+'</span></span></button>';
  }).join("")
 +'<div class="sec">مقترح</div>'
 +suggested.map(function(u){
   return '<div class="v5chatRow">'+avatar(u.name,56,u.grad)+'<span class="grow"><b>'+esc(u.name)+QGVerify.renderBadge(u)+'</b><span>من بنك الأسئلة</span></span>'
   +'<button class="v5state" data-qg5="suggest" data-qg5name="'+esc(u.name)+'">دردشة</button></div>';
  }).join("")
 +'</main><button class="v5fab" data-xact="chat-new-open" aria-label="محادثة جديدة">'+ic("send",25)+'</button>';
};
VIEWS.chats=vChatsNew;

function v5Story(){
 if(S.qg5StoryMode==="preview"){
  return topbar(false)+'<main class="page"><div class="v5roomHead"><button class="iconbtn" data-qg5="story-close" aria-label="إغلاق">'+ic("x",21)+'</button><h1>حالتك</h1><span style="width:40px"></span></div>'
  +'<div class="v5storyPrev">'+esc(S.qg5StoryText||"حالة جديدة")+'</div>'
  +'<div class="v5storyFoot"><input class="input" id="qg5Caption" placeholder="أضف تعليقًا…" value="'+esc(S.qg5StoryCaption)+'"><button class="v5publish" data-qg5="story-publish">نشر الحالة</button></div>'
  +'<p class="sub" style="text-align:center;margin-top:10px;font-weight:800">تظهر 24 ساعة ثم تختفي تلقائيًا</p></main>';
 }
 return topbar(false)+'<main class="page"><div class="v5storyCam">'
 +'<h2>تعذّر فتح الكاميرا</h2><p>متصفح تيليجرام قد يمنع الكاميرا المباشرة — يمكنك اختيار صورة أو فيديو من المعرض أو كتابة حالة نصية.</p>'
 +'<label class="v5galBtn">اختر من المعرض<input type="file" id="qg5Gallery" accept="image/*,video/*" hidden></label>'
 +'<button class="v5darkBtn" data-qg5="story-text">حالة نصية</button>'
 +'<button class="v5darkBtn" data-qg5="story-close">إلغاء</button>'
 +'<div class="v5shutter" aria-hidden="true"></div>'
 +'<div style="display:flex;gap:34px;margin-top:18px;color:#94A3B8;font-weight:900"><span>مقطع مرئي</span><span style="color:#fff">صورة</span><span>بث مباشر</span></div>'
 +'</div></main>';
}

document.addEventListener("click",function(e){
 var el=e.target.closest("[data-qg5],[data-qg5subject],[data-qg5test],[data-qg5chat]");
 if(!el)return;
 e.preventDefault();e.stopPropagation();
 if(el.hasAttribute("data-qg5subject")){S.qg5PickerSubject=el.getAttribute("data-qg5subject");v5Picker();return;}
 if(el.hasAttribute("data-qg5test")){
  S.challengeSetup.test={title:el.getAttribute("data-qg5test"),subject:el.getAttribute("data-qg5tsubject"),chapter:el.getAttribute("data-qg5tchapter")};
  closeModal();render(true);toast("اخترت: "+S.challengeSetup.test.title);return;
 }
 if(el.hasAttribute("data-qg5chat")){
  var id=el.getAttribute("data-qg5chat");
  if(id==="abqarino"){S.view="chats";openChat(ensureAssistantChat("abqarino"));}
  else if(CHATS.some(function(c){return c.id==="official"}))openChat("official");
  else toast("قناة QuizGiant الرسمية");
  return;
 }
 var act=el.getAttribute("data-qg5");
 if(act==="live"){S.qg5Tab="live";render();}
 else if(act==="lobby"){S.qg5Tab="lobby";render();}
 else if(act==="channel")toast("قناة التحديات");
 else if(act==="start"){
  S.challengeSetup={opp:opponentByName("عبقرينو"),test:null,time:"الافتراضي",points:0};
  S.view="challengeSetup";render();
 }
 else if(act==="cancel"){S.view="challenges";S.qg5Tab="lobby";toast("اتلغى التحدي");render();}
 else if(act==="copy")copyText("https://t.me/QuestionBank_1bot/Quiz?startapp=ch_preview","تم نسخ رابط التحدي");
 else if(act==="share")toast("مشاركة عبر تيليجرام");
 else if(act==="mute")toast("اتكتم صوت الغرفة");
 else if(act==="picker")v5Picker();
 else if(act==="accept"){
  var st=S.challengeSetup;
  if(!st.test){toast("اختر اختبارًا الأول");v5Picker();return;}
  sheet('<h2 style="margin:2px 2px 10px">رسالة تعريف واحدة</h2>'
   +'<p class="sub" style="font-weight:800">دي الرسالة الوحيدة قبل موافقة '+esc(st.opp.name)+'، لحد ٣٠٠ حرف. الرفض أو الإلغاء بيستهلكها ويمسح نصها.</p>'
   +'<textarea class="input" id="qgIntro" maxlength="300" rows="3" placeholder="أهلًا، تحب نتحدى؟" style="margin:12px 0"></textarea>'
   +'<button class="btn block" data-qgsend="1">إرسال التحدي</button>'
   +'<button class="btn ghost block" data-act="closemodal" style="margin-top:10px">إلغاء</button>');
 }
 else if(act==="suggest")toast("ابدأ دردشة مع "+el.getAttribute("data-qg5name"));
 else if(act==="story-new"||act==="story-view"){S.qg5StoryMode="camera";render();}
 else if(act==="story-text"){
  sheet('<h2 style="margin:2px 2px 12px">حالة نصية</h2><textarea class="input" id="qg5StoryInput" rows="4" placeholder="اكتب حالتك…"></textarea>'
   +'<button class="btn block" data-qg5="story-preview" style="margin-top:14px">معاينة الحالة</button>');
 }
 else if(act==="story-preview"){
  S.qg5StoryText=(document.getElementById("qg5StoryInput")||{}).value||"حالة جديدة";
  closeModal();S.qg5StoryMode="preview";render();
 }
 else if(act==="story-publish"){
  S.qg5StoryCaption=(document.getElementById("qg5Caption")||{}).value||"";
  S.qg5StoryMode=null;toast("اتنشرت الحالة لمدة 24 ساعة");render();
 }
 else if(act==="story-close"){S.qg5StoryMode=null;render();}
},true);

document.addEventListener("change",function(e){
 if(e.target.id==="qg5Gallery"&&e.target.files&&e.target.files[0]){
  S.qg5StoryText=e.target.files[0].name;S.qg5StoryMode="preview";render();
 }
},true);
;
/* ===== segment: core adapter (questions/indexes/challenges, codemod) ===== */
/* QuizGiant v5 live core adapter — questions / indexes / challenges only.
   Binds the v5 screens (supplied design + v5-layer shapes, unchanged) to the
   real li APIs. No sample data: subjects, lessons, counts, questions, online
   players and rooms all come from the server at runtime.
   Load order: supplied-design script -> v5-layer.js -> this file, then
   QGCore.installV5Core(window). Do NOT load the preview adapter.js sample
   binding (QG_DATA) in production; this file replaces its core parts.
   Rules enforced here and relied on from the server: no entry fee / betting /
   winner points (points always 0), one intro message <=300 chars before
   consent, tie vs Abqarino is always a student win, withdrawal is a loss,
   opponent absence >2 minutes ends the match (server tick), third-secondary
   general/Azhar only. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.QGCore = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  var EXPECTED = { bank: 88397, subjects: 25, lessons: 549, packSize: 20 };
  var GROUPS = ['عام', 'لغات', 'أزهر شرعي', 'أزهر عربي'];
  var DIFFICULTIES = ['easy', 'med', 'hard'];
  var DIFF_LABEL = { easy: 'سهل', med: 'متوسط', hard: 'صعب' };
  var CHALLENGE_COUNTS = [5, 10, 15, 20];
  var PER_QUESTION_SECS = [10, 15, 20, 30, 45, 60];
  var INTRO_MAX = 300;
  var ABSENCE_LIMIT_MS = 120000;

  /* v5 subject tile style per li subject code (icon names exist in v5). */
  var SUBJECT_STYLE = {
    arabic: ['book', '#F59E0B', 'rgba(245,158,11,.16)'],
    eng: ['lang', '#38BDF8', 'rgba(56,189,248,.16)'],
    french: ['lang', '#818CF8', 'rgba(129,140,248,.16)'],
    german: ['lang', '#A78BFA', 'rgba(167,139,250,.16)'],
    phys: ['atom', '#38BDF8', 'rgba(56,189,248,.16)'],
    chem: ['flask', '#4ADE80', 'rgba(74,222,128,.15)'],
    bio: ['dna', '#F472B6', 'rgba(244,114,182,.15)'],
    math_gen: ['sigma', '#A78BFA', 'rgba(167,139,250,.16)'],
    hist: ['landmark', '#FBBF24', 'rgba(251,191,36,.15)'],
    geo: ['globe', '#34D399', 'rgba(52,211,153,.15)'],
    stat_lit: ['chart', '#FBBF24', 'rgba(251,191,36,.15)'],
    az_quran: ['mosque', '#2DD4BF', 'rgba(45,212,191,.15)'],
    az_tafseer: ['book', '#2DD4BF', 'rgba(45,212,191,.15)'],
    az_hadith: ['book', '#38BDF8', 'rgba(56,189,248,.16)'],
    az_tawheed: ['mosque', '#A78BFA', 'rgba(167,139,250,.16)'],
    az_fiqh_hanafi: ['book', '#4ADE80', 'rgba(74,222,128,.15)'],
    az_fiqh_shafii: ['book', '#34D399', 'rgba(52,211,153,.15)'],
    az_fiqh_maliki: ['book', '#FBBF24', 'rgba(251,191,36,.15)'],
    az_mawareeth: ['sigma', '#F472B6', 'rgba(244,114,182,.15)'],
    az_logic: ['brain', '#C084FC', 'rgba(192,132,252,.16)'],
    az_nahw: ['book', '#F59E0B', 'rgba(245,158,11,.16)'],
    az_sarf: ['book', '#FB7185', 'rgba(251,113,133,.15)'],
    az_balagha: ['heart', '#F472B6', 'rgba(244,114,182,.15)'],
    az_adab: ['book', '#38BDF8', 'rgba(56,189,248,.16)'],
    az_glimpse: ['lang', '#2DD4BF', 'rgba(45,212,191,.15)']
  };

  function clampInt(v, lo, hi, dflt) {
    var n = parseInt(v, 10);
    if (!isFinite(n)) return dflt;
    return Math.max(lo, Math.min(hi, n));
  }
  function nearest(list, v, dflt) {
    var n = +v;
    return list.indexOf(n) > -1 ? n : dflt;
  }

  /* ---- subjects / indexes / lessons -------------------------------------
     li GET /api/subjects -> { total, groups:[..], subjects:{ code:
       {code,name,group,branch,count,paths:{path:count},
        difficulties:{easy,med,hard},
        chapters:[{name,lessons:[{name,path,count}]}]} } }
     Mapped to the exact v5 SUBJECTS shape the preview adapter produced. */
  function mapSubjects(payload) {
    var subjects = (payload && payload.subjects) || {};
    var groupNames = ((payload && payload.groups) || GROUPS)
      .filter(function (g) { return GROUPS.indexOf(g) > -1; });
    if (!groupNames.length) groupNames = GROUPS.slice();
    var all = [], lessonTotal = 0;
    var groups = groupNames.map(function (g) { return { g: g, items: [] }; });
    var byGroup = {};
    groups.forEach(function (g) { byGroup[g.g] = g; });
    Object.keys(subjects).forEach(function (code) {
      var s = subjects[code] || {};
      if (GROUPS.indexOf(s.group) < 0) return; /* third-secondary only */
      var style = SUBJECT_STYLE[code] || ['book', '#38BDF8', 'rgba(56,189,248,.16)'];
      var chapters = Array.isArray(s.chapters) ? s.chapters : [];
      var lessons = [];
      chapters.forEach(function (ch) {
        (ch.lessons || []).forEach(function (l) {
          lessons.push({ name: l.name, path: String(l.path), chapter: ch.name,
            count: +l.count || 0 });
        });
      });
      lessonTotal += lessons.length;
      var item = {
        code: code, name: s.name, group: s.group, branch: s.branch || '',
        tests: +s.count || 0, count: +s.count || 0,
        icon: style[0], color: style[1], bg: style[2],
        chapters: chapters.map(function (c) { return c.name; }),
        chapterMeta: chapters, lessons: lessons,
        paths: s.paths || {}, difficulties: s.difficulties || {}
      };
      byGroup[s.group].items.push(item);
      all.push(item);
    });
    var counts = {
      bank: +(payload && payload.total) || 0,
      subjects: all.length,
      lessons: lessonTotal
    };
    var warnings = [];
    ['bank', 'subjects', 'lessons'].forEach(function (k) {
      if (counts[k] !== EXPECTED[k])
        warnings.push(k + ': server=' + counts[k] + ' expected=' + EXPECTED[k]);
    });
    return { groups: groups.filter(function (g) { return g.items.length; }),
      all: all, counts: counts, warnings: warnings };
  }

  /* li fullQ: {qid?,p,d,t,q,o,c,e,figure?} -> v5 {q,o,a,why,...} */
  function mapQuestion(q, subjectName, subjectCode) {
    q = q || {};
    return {
      q: q.q || '', o: Array.isArray(q.o) ? q.o : [],
      a: Number.isInteger(q.c) ? q.c : -1,
      why: q.e || '', subject: subjectName || '', subjectCode: subjectCode || '',
      path: q.p != null ? String(q.p) : '', difficulty: q.d || '',
      qid: q.qid || null, figure: q.figure || null, type: q.t || 'mcq'
    };
  }

  /* Challenge picker tests: every real lesson of every subject (549),
     searchable; no invented tests. */
  function buildPickerTests(allSubjects, opts) {
    opts = opts || {};
    var query = String(opts.query || '').trim();
    var subjectName = opts.subjectName || 'الكل';
    var out = [];
    (allSubjects || []).forEach(function (s) {
      if (subjectName !== 'الكل' && s.name !== subjectName) return;
      (s.lessons || []).forEach(function (l) {
        var title = s.name + ' — ' + l.name;
        if (query && title.indexOf(query) < 0 && s.name.indexOf(query) < 0 &&
            l.chapter.indexOf(query) < 0) return;
        out.push({ title: title, subject: s.name, subjectCode: s.code,
          chapter: l.chapter, path: l.path, lessonCount: l.count,
          questions: nearest(CHALLENGE_COUNTS, opts.count, 10),
          seconds: nearest(PER_QUESTION_SECS, opts.perQuestionSec, 20),
          icon: s.icon, color: s.color });
      });
    });
    return out;
  }

  /* ---- challenge rules (pure) ------------------------------------------- */
  function challengeOutcome(o) {
    o = o || {};
    if (o.withdrawn) return 'loss';
    if (o.endedBy === 'absence') return 'win';
    if (o.result && o.mePubId) {
      if (o.result.winnerPubId) return o.result.winnerPubId === o.mePubId ? 'win' : 'loss';
      if (o.result.draw) return o.vsAbqarino ? 'win' : 'draw';
    }
    var my = +o.myScore || 0, opp = +o.oppScore || 0;
    if (my > opp) return 'win';
    if (my < opp) return 'loss';
    return o.vsAbqarino ? 'win' : 'draw'; /* tie vs Abqarino: student wins */
  }
  function validateIntro(text) {
    var t = String(text == null ? '' : text).trim();
    if (!t) return { ok: false, error: 'اكتب رسالتك التعريفية الأول' };
    if (t.length > INTRO_MAX)
      return { ok: false, error: 'رسالة التعريف لحد ٣٠٠ حرف بس' };
    return { ok: true, text: t };
  }
  function isAbsentTooLong(awaySince, now) {
    return !!awaySince && (now - awaySince) > ABSENCE_LIMIT_MS;
  }
  /* Strip every money/points field; the server has no such fields and the
     client must never send them. */
  function sanitizeChallengeBody(body) {
    body = body || {};
    var paths = Array.isArray(body.paths) ? body.paths.map(String)
      : (body.path ? [String(body.path)] : []);
    var out = {
      subject: body.subject,
      paths: paths, path: paths[0] || null,
      count: nearest(CHALLENGE_COUNTS, body.count, 10),
      perQuestionSec: nearest(PER_QUESTION_SECS, body.perQuestionSec, 20)
    };
    if (body.vsAbqarino) {
      out.vsAbqarino = true;
      out.aiLevel = ['easy', 'med', 'hard'].indexOf(body.aiLevel) > -1
        ? body.aiLevel : 'hard';
    } else if (body.targetPubId) {
      out.targetPubId = String(body.targetPubId).slice(0, 32);
    } else {
      out.isPublic = !!body.isPublic;
      if (out.isPublic) out.announce = body.announce !== false;
    }
    if (body.forceCancelExisting === true) out.forceCancelExisting = true;
    return out;
  }

  /* ---- mistakes (بنك أخطائي: one subject only, never mixed) ------------- */
  function mistakeRecord(subjectName, q, picked, at) {
    return { subject: subjectName || q.subject || 'عام', q: q.q,
      o: q.o || [], c: q.a, e: q.why || '', figure: q.figure || null,
      mine: picked == null ? null : picked, at: at || Date.now() };
  }
  function groupMistakes(list) {
    var groups = {}, order = [];
    (list || []).forEach(function (m) {
      if (!m || !m.q) return;
      var name = m.subject || 'عام';
      if (!groups[name]) { groups[name] = []; order.push(name); }
      groups[name].push(m);
    });
    return { names: order, groups: groups };
  }
  function mistakeId(m) {
    return String((m && m.q) || '').slice(0, 120) + '|' + (+(m && m.at) || 0);
  }

  /* Online players: name + photo only. Drop anything else the payload might
     carry (username / telegram id must never reach the v5 list). */
  function mapOnline(list) {
    return (list || []).map(function (u) {
      return { pubId: u.pubId || null, name: u.name || 'طالب',
        photo: u.photo || '', status: u.status || 'online',
        ver: !!(u.verification && (u.verification.badgeType &&
          u.verification.badgeType !== 'none' || u.verification.owner)),
        verification: u.verification || null,
        isAbqarino: !!u.isAbqarino || u.name === 'عبقرينو' };
    });
  }

  function parseStartParam(param) {
    var p = String(param || '');
    var m = /^c_([A-Za-z0-9]{4,16})$/.exec(p);
    if (m) return { kind: 'challenge', code: m[1].toUpperCase() };
    m = /^s_([A-Za-z0-9]{4,16})$/.exec(p);
    if (m) return { kind: 'spectate', code: m[1].toUpperCase() };
    if (/^(challenges|duel|live)$/i.test(p)) return { kind: 'lobby' };
    return null;
  }

  /* ---- API client ---------------------------------------------------------
     Same session contract as li public/app.js: POST /api/session with
     Telegram initData issues a signed token stored as qbank_sessionToken;
     every call sends x-qbank-session + x-qbank-device; a 401 on content /
     challenge refreshes the session once and retries. */
  function memoryStorage() {
    var m = {};
    return { getItem: function (k) { return k in m ? m[k] : null; },
      setItem: function (k, v) { m[k] = String(v); },
      removeItem: function (k) { delete m[k]; } };
  }
  function storeGet(storage, key, dflt) {
    try {
      var v = storage.getItem('qbank_' + key);
      return v ? JSON.parse(v) : dflt;
    } catch (e) { return dflt; }
  }
  function storeSet(storage, key, value) {
    try { storage.setItem('qbank_' + key, JSON.stringify(value)); } catch (e) {}
  }

  function QGCoreClient(opts) {
    opts = opts || {};
    this.fetch = opts.fetch || (typeof fetch !== 'undefined' ? fetch : null);
    this.storage = opts.storage ||
      (typeof localStorage !== 'undefined' ? localStorage : memoryStorage());
    this.telegram = opts.telegram || null;
    this.baseUrl = opts.baseUrl || '';
    this.sessionData = null;
    this._sessionPromise = null;
    var deviceId = opts.deviceId || storeGet(this.storage, 'deviceId', '');
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(deviceId || '')) {
      deviceId = (Math.random().toString(36).slice(2) +
        Math.random().toString(36).slice(2) + Date.now().toString(36))
        .replace(/[^A-Za-z0-9_-]/g, '').slice(0, 48);
      storeSet(this.storage, 'deviceId', deviceId);
    }
    this.deviceId = deviceId;
  }
  QGCoreClient.prototype.token = function () {
    return storeGet(this.storage, 'sessionToken', '') || '';
  };
  QGCoreClient.prototype.request = function (path, opts, retried) {
    var self = this;
    opts = opts || {};
    var headers = { 'x-qbank-device': this.deviceId };
    var tok = this.token();
    if (tok) headers['x-qbank-session'] = tok;
    var init = { method: opts.method || 'GET', headers: headers };
    if (opts.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opts.body || {});
    }
    return this.fetch(this.baseUrl + path, init).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (data) {
        if (r.status === 401 && !retried &&
            /^\/api\/(questions|challenge|progress)/.test(path)) {
          return self.session(false).then(function () {
            return self.request(path, opts, true);
          });
        }
        if (!r.ok) {
          var err = new Error((data && data.error) || 'حصلت مشكلة، حاول تاني');
          err.status = r.status; err.data = data;
          throw err;
        }
        return data;
      });
    });
  };
  QGCoreClient.prototype.get = function (path) { return this.request(path); };
  QGCoreClient.prototype.post = function (path, body) {
    return this.request(path, { method: 'POST', body: body || {} });
  };
  QGCoreClient.prototype.session = function (heartbeat) {
    var self = this;
    if (this._sessionPromise && heartbeat) return this._sessionPromise;
    var tg = this.telegram || {};
    var u = (tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
    var anon = storeGet(this.storage, 'anon', '');
    if (!u.id && !anon) {
      anon = 'anon-' + Math.random().toString(36).slice(2, 12);
      storeSet(this.storage, 'anon', anon);
    }
    var body = {
      tg_id: u.id ? String(u.id) : '', anon_id: anon || '',
      name: [u.first_name, u.last_name].filter(Boolean).join(' ') || 'طالب',
      username: u.username || '', initData: tg.initData || '',
      heartbeat: !!heartbeat
    };
    this._sessionPromise = this.post('/api/session', body).then(function (d) {
      self.sessionData = d;
      if (d && d.session) storeSet(self.storage, 'sessionToken', d.session);
      return d;
    }).finally(function () { self._sessionPromise = null; });
    return this._sessionPromise;
  };
  QGCoreClient.prototype.requireSession = function () {
    var self = this;
    return this.session(true).then(function (d) {
      if (!self.token())
        throw new Error('افتح المنصة من بوت تيليجرام عشان تلعب التحدي بهويتك وصورتك');
      return d;
    });
  };
  QGCoreClient.prototype.health = function () { return this.get('/api/health'); };
  QGCoreClient.prototype.subjects = function () { return this.get('/api/subjects'); };

  QGCoreClient.prototype.packsMeta = function (subject, path, difficulty) {
    var qs = new URLSearchParams({ subject: subject, path: path,
      difficulty: difficulty });
    return this.get('/api/questions/packs?' + qs);
  };
  QGCoreClient.prototype.pack = function (subject, path, difficulty, pack) {
    var qs = new URLSearchParams({ subject: subject, path: path,
      difficulty: difficulty, pack: pack });
    return this.get('/api/questions/pack?' + qs);
  };
  QGCoreClient.prototype.freeQuestions = function (o) {
    o = o || {};
    var qs = new URLSearchParams({ subject: o.subject,
      count: clampInt(o.count, 1, 50, 10) });
    var paths = Array.isArray(o.paths) ? o.paths : (o.path ? [o.path] : []);
    if (paths.length) qs.set('paths', paths.join(','));
    if (DIFFICULTIES.indexOf(o.difficulty) > -1) qs.set('difficulty', o.difficulty);
    return this.get('/api/questions?' + qs);
  };
  QGCoreClient.prototype.markSolved = function (subject, paths, qids) {
    return this.post('/api/questions/solved',
      { subject: subject, paths: paths || [], qids: qids || [] });
  };
  QGCoreClient.prototype.packResult = function (o) {
    return this.post('/api/questions/packs/result', {
      subject: o.subject, path: o.path, difficulty: o.difficulty,
      pack: o.pack, score: o.score, total: o.total });
  };
  QGCoreClient.prototype.activity = function (action, score) {
    return this.post('/api/activity', { action: action, score: score });
  };

  /* Mistakes live in cross-device progress (no dedicated endpoint in li):
     GET/POST /api/progress with mistakes + mistakesRemoved, mirrored to the
     same local keys li uses (qbank_mistakes / qbank_mistakesRemoved). */
  QGCoreClient.prototype.progress = function () { return this.get('/api/progress'); };
  QGCoreClient.prototype.pushProgress = function (progress) {
    return this.post('/api/progress', { progress: progress });
  };
  QGCoreClient.prototype.loadMistakes = function () {
    var self = this;
    var local = storeGet(this.storage, 'mistakes', []);
    return this.progress().then(function (d) {
      var remote = d && d.progress && d.progress.mistakes &&
        Array.isArray(d.progress.mistakes.v) ? d.progress.mistakes.v : [];
      var removed = {};
      var removedList = (d && d.progress && d.progress.mistakesRemoved &&
        d.progress.mistakesRemoved.v) || storeGet(self.storage, 'mistakesRemoved', []);
      (removedList || []).forEach(function (r) { if (r && r.id) removed[r.id] = r.at || 0; });
      var seen = {}, merged = [];
      (local || []).concat(remote).forEach(function (m) {
        if (!m || !m.q) return;
        var id = mistakeId(m);
        if ((removed[id] || 0) >= (+m.at || 0) || seen[id]) return;
        seen[id] = 1; merged.push(m);
      });
      merged.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
      merged = merged.slice(0, 500);
      storeSet(self.storage, 'mistakes', merged);
      return merged;
    }).catch(function () { return Array.isArray(local) ? local : []; });
  };
  QGCoreClient.prototype.saveMistakes = function (list) {
    var clean = (list || []).slice(0, 500);
    storeSet(this.storage, 'mistakes', clean);
    var meta = storeGet(this.storage, 'progressMeta', {});
    meta.mistakes = Date.now();
    storeSet(this.storage, 'progressMeta', meta);
    var progress = { mistakes: { v: clean, at: meta.mistakes } };
    var removed = storeGet(this.storage, 'mistakesRemoved', []);
    if (removed && removed.length)
      progress.mistakesRemoved = { v: removed, at: meta.mistakesRemoved || meta.mistakes };
    return this.pushProgress(progress).catch(function () { return null; });
  };

  /* Challenges */
  QGCoreClient.prototype.online = function () {
    return this.get('/api/challenge/online');
  };
  QGCoreClient.prototype.live = function () {
    return this.get('/api/challenge/live');
  };
  QGCoreClient.prototype.history = function () {
    return this.get('/api/challenge/history');
  };
  QGCoreClient.prototype.createChallenge = function (body) {
    return this.post('/api/challenge/create', sanitizeChallengeBody(body));
  };
  QGCoreClient.prototype.rematch = function (code, force) {
    var body = { code: code };
    if (force) body.forceCancelExisting = true;
    return this.post('/api/challenge/rematch', body);
  };
  QGCoreClient.prototype.room = function (code) {
    return this.get('/api/challenge/' + encodeURIComponent(code));
  };
  QGCoreClient.prototype.roomState = function (code) {
    return this.get('/api/challenge/' + encodeURIComponent(code) + '/state');
  };
  QGCoreClient.prototype.spectate = function (code) {
    return this.get('/api/challenge/' + encodeURIComponent(code) + '/spectate');
  };
  QGCoreClient.prototype.join = function (code, force) {
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/join',
      force ? { forceCancelExisting: true } : {});
  };
  QGCoreClient.prototype.decline = function (code) {
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/decline', {});
  };
  QGCoreClient.prototype.settings = function (code, body) {
    var b = sanitizeChallengeBody(body);
    delete b.targetPubId; delete b.vsAbqarino; delete b.aiLevel;
    delete b.isPublic; delete b.announce; delete b.forceCancelExisting;
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/settings', b);
  };
  QGCoreClient.prototype.ready = function (code, ready) {
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/ready',
      { ready: ready !== false });
  };
  QGCoreClient.prototype.answer = function (code, qIndex, choice) {
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/answer',
      { qIndex: qIndex, choice: choice });
  };
  QGCoreClient.prototype.confirm = function (code, qIndex) {
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/confirm',
      { qIndex: qIndex });
  };
  QGCoreClient.prototype.leave = function (code) {
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/leave', {});
  };
  QGCoreClient.prototype.cancel = function (code) {
    /* In a playing room this is the withdrawal (انسحاب = خسارة فورية);
       in an open room it cancels the invite. Server decides. */
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/cancel', {});
  };
  QGCoreClient.prototype.chat = function (code, body) {
    return this.post('/api/challenge/' + encodeURIComponent(code) + '/chat', body);
  };
  QGCoreClient.prototype.intro = function (code, text) {
    var v = validateIntro(text);
    if (!v.ok) return Promise.reject(new Error(v.error));
    return this.chat(code, { action: 'intro', text: v.text });
  };

  /* ---- v5 screen binding (shapes/classes copied from v5, data live) ---- */
  function installV5Core(win, opts) {
    opts = opts || {};
    var missing = ['S', 'VIEWS', 'render', 'sheet', 'toast', 'esc', 'avatar',
      'ic', 'verified', 'arNum', 'num', 'topbar', 'backHead', 'closeModal']
      .filter(function (k) { return typeof win[k] === 'undefined'; });
    if (missing.length)
      throw new Error('QGCore: v5 globals missing: ' + missing.join(', '));
    var S = win.S, VIEWS = win.VIEWS;
    var esc = win.esc, ic = win.ic, avatar = win.avatar, arNum = win.arNum;
    var num = win.num, toast = win.toast, sheet = win.sheet;
    var render = function (k) { win.render(k); };
    var tg = opts.telegram ||
      (win.Telegram && win.Telegram.WebApp) || null;
    var client = opts.client || new QGCoreClient({
      fetch: opts.fetch, storage: opts.storage, telegram: tg,
      baseUrl: opts.baseUrl || '' });
    var state = {
      client: client, counts: null, warnings: [], allSubjects: [],
      subjectByCode: {}, online: [], open: [], live: [], history: [],
      stats: { wins: 0, losses: 0, draws: 0 }, channelLink: '',
      room: null, roomCode: null, pollTimer: null, spectate: false,
      pickerQ: '', pickerSubject: 'الكل', ready: null
    };
    S.qgCore = state;
    S.qgMistakes = [];
    S.qg5Tab = S.qg5Tab || 'lobby';
    if (win.SCHED) win.SCHED.forEach(function (st) {
      st.opts = (st.opts || []).filter(function (o) {
        return o !== 'أولى ثانوي' && o !== 'تانية ثانوي';
      });
    });

    function gradFor(name) {
      var g = win.GRADS || ['linear-gradient(135deg,#1D9BF0,#7C3AED)'];
      var h = 0, s = String(name || '');
      for (var i = 0; i < s.length; i++) h += s.charCodeAt(i);
      return g[h % g.length];
    }
    function playerAvatar(p, size, online) {
      if (p && p.photo)
        return '<span class="avatar" style="width:' + size + 'px;height:' + size +
          'px;background-image:url(' + esc(p.photo) + ');background-size:cover;' +
          'background-position:center"></span>';
      return avatar((p && p.name) || 'طالب', size, gradFor(p && p.name), online);
    }
    function mePlayer(room) {
      return (room.players || []).filter(function (p) { return p.isMe; })[0] || null;
    }
    function oppPlayer(room) {
      return (room.players || []).filter(function (p) { return !p.isMe; })[0] || null;
    }

    /* Subjects / chapters / lessons */
    function vChaptersLive() {
      var s = S.subject || state.allSubjects[0];
      if (!s) return win.topbar(false) + '<main class="page">' +
        win.backHead('المواد', 'بنجهّز المواد…', 'subjects') + '</main>';
      if (S.chapter == null) {
        var h = win.topbar(false) + '<main class="page">' +
          win.backHead(s.name, num(s.tests) + ' سؤال', 'subjects');
        h += '<div class="sec">فهارس المادة</div>' + s.chapters.map(function (c, i) {
          var ls = s.lessons.filter(function (l) { return l.chapter === c; });
          var n = ls.reduce(function (a, l) { return a + l.count; }, 0);
          return '<button class="row" data-chapter="' + i + '">' +
            '<span class="squircle" style="background:' + s.bg + ';color:' + s.color +
            '"><b style="font-size:16px">' + (i + 1) + '</b></span>' +
            '<span class="grow"><span class="name">' + esc(c) + '</span><br>' +
            '<span class="meta">' + num(ls.length) + ' درس • ' + num(n) +
            ' سؤال</span></span><span class="chev">' + ic('chevL', 19) +
            '</span></button>';
        }).join('');
        return h + '</main>';
      }
      var c = s.chapters[S.chapter];
      var lessons = s.lessons.filter(function (l) { return l.chapter === c; });
      var h2 = win.topbar(false) + '<main class="page">' +
        win.backHead(s.name, num(s.tests) + ' سؤال', 'subjects');
      h2 += '<div class="sec">' + esc(c) + '</div>';
      h2 += lessons.map(function (l) {
        return '<article class="testcard"><h3>' + esc(l.name) + '</h3>' +
          '<div class="testmeta">' + esc(s.name) + ' • ' + esc(c) + '</div>' +
          '<div class="testmeta">' + arNum(l.count) +
          ' سؤال في الدرس • حزمة ٢٠</div>' +
          '<div class="testfoot">' + avatar('QuizGiant', 28, gradFor('QuizGiant')) +
          '<span>QuizGiant</span><span>•</span><span style="color:var(--gold)">' +
          arNum(l.count) + ' سؤال</span></div>' +
          '<button class="teststart" data-qglesson="' + esc(l.path) +
          '" data-qgsubject="' + esc(s.code) + '">ابدأ الاختبار</button></article>';
      }).join('');
      h2 += '<button class="btn ghost block" data-act="backchapters" ' +
        'style="margin-top:6px">رجوع لفهارس ' + esc(s.name) + '</button>';
      return h2 + '</main>';
    }
    VIEWS.chapters = vChaptersLive;

    /* Fixed-pack picker sheet for one lesson (difficulty + pack number),
       same sheet/testcard shapes as v5. */
    function openPackSheet(subject, lesson) {
      sheet('<h2 style="margin:2px 2px 10px">' + esc(lesson.name) + '</h2>' +
        '<p class="sub" style="font-weight:800">بنقسّم أسئلة الدرس اختبارات ثابتة، كل اختبار ٢٠ سؤال.</p>');
      Promise.all(DIFFICULTIES.map(function (d) {
        return client.packsMeta(subject.code, lesson.path, d)
          .catch(function () { return null; });
      })).then(function (metas) {
        var html = '<h2 style="margin:2px 2px 10px">' + esc(lesson.name) + '</h2>';
        var any = false;
        metas.forEach(function (meta, di) {
          if (!meta || !meta.packs || !meta.packs.length) return;
          any = true;
          html += '<div class="sec">' + DIFF_LABEL[DIFFICULTIES[di]] + ' • ' +
            arNum(meta.total) + ' سؤال</div>';
          html += meta.packs.map(function (p) {
            var status = p.status === 'done'
              ? 'تم • أفضل نتيجة ' + arNum(p.bestScore) + '/' + arNum(p.bestTotal)
              : (p.status === 'started' ? 'بدأته قبل كده' : 'لم يبدأ');
            return '<article class="testcard"><h3>الاختبار ' + arNum(p.number) +
              '</h3><div class="testmeta">' + esc(subject.name) + ' • ' +
              esc(lesson.name) + ' • ' + DIFF_LABEL[DIFFICULTIES[di]] + '</div>' +
              '<div class="testmeta">' + arNum(p.count) + ' سؤال • ' + status +
              '</div><button class="teststart" data-qgpack="' + p.number +
              '" data-qgdifficulty="' + DIFFICULTIES[di] +
              '" data-qglesson="' + esc(lesson.path) +
              '" data-qgsubject="' + esc(subject.code) + '">' +
              (p.status === 'done' ? 'إعادة الاختبار' : 'ابدأ الاختبار') +
              '</button></article>';
          }).join('');
        });
        if (!any)
          html += '<div class="empty"><b style="color:var(--text)">' +
            'مفيش أسئلة في الدرس ده لسه</b></div>';
        sheet(html);
      }).catch(function (e) { toast(e.message); });
    }

    /* Solo quiz: real pack or free questions, then result + solved +
       mistakes + activity exactly like li. */
    function finishSoloQuiz(q) {
      if (!q || q._qgSubmitted) return;
      q._qgSubmitted = true;
      var answers = q._answers || [];
      var subject = state.subjectByCode[q.subjectCode];
      var subjectName = subject ? subject.name : (q.subject || '');
      var wrong = [];
      q.qs.forEach(function (question, i) {
        if (answers[i] !== question.a)
          wrong.push(mistakeRecord(subjectName, question, answers[i]));
      });
      if (wrong.length) {
        S.qgMistakes = wrong.concat(S.qgMistakes).slice(0, 500);
        client.saveMistakes(S.qgMistakes);
      }
      var qids = q.qs.filter(function (question, i) {
        return answers[i] != null && question.qid;
      }).map(function (question) { return question.qid; });
      if (q.subjectCode && qids.length)
        client.markSolved(q.subjectCode,
          q.path ? [q.path] : (q.paths || []), qids).catch(function () {});
      if (q.packInfo)
        client.packResult({ subject: q.subjectCode, path: q.path,
          difficulty: q.packInfo.difficulty, pack: q.packInfo.pack,
          score: q.score, total: q.qs.length }).catch(function () {});
      if (q.subjectCode)
        client.activity('quiz:' + q.subjectCode, q.score).catch(function () {});
    }
    function startSoloQuiz(config) {
      config = config || {};
      var subject = state.subjectByCode[config.subjectCode] ||
        state.allSubjects.filter(function (s) {
          return s.name === config.subject;
        })[0];
      if (!subject) { toast('اختار مادة الأول'); return Promise.resolve(); }
      var load = config.pack
        ? client.pack(subject.code, config.path, config.difficulty, config.pack)
        : client.freeQuestions({ subject: subject.code,
            count: config.count || 20, paths: config.paths,
            path: config.path, difficulty: config.difficulty });
      return load.then(function (d) {
        var qs = (d.questions || []).map(function (q) {
          return mapQuestion(q, subject.name, subject.code);
        });
        if (!qs.length) { toast('لا توجد أسئلة مطابقة لاختيارك بعد'); return; }
        S.subject = subject;
        S.quiz = { qs: qs, i: 0, score: 0, picked: null, done: false,
          duel: false, opp: 0, oppAnswered: 0, oppName: '', points: 0,
          timeLimit: config.timeLimit || 0, timeLeft: config.timeLimit || 0,
          subject: subject.name, subjectCode: subject.code,
          path: config.path || '', paths: config.paths || [],
          packInfo: config.pack ? { pack: config.pack,
            difficulty: config.difficulty } : null,
          _answers: [], _qgSubmitted: false };
        S.view = 'quiz';
        if (win.closeModal) win.closeModal();
        render();
      }).catch(function (e) { toast(e.message); });
    }
    win.startQuiz = function (duel, config) {
      config = config || {};
      if (duel) return startChallengeFromSetup(config);
      return startSoloQuiz(config);
    };

    /* Mistakes view: one subject at a time, chips with counts. */
    VIEWS.mistakes = function () {
      var grouped = groupMistakes(S.qgMistakes);
      var names = grouped.names;
      var sel = names.indexOf(S.qgMistakeSubject) > -1
        ? S.qgMistakeSubject : names[0];
      var body;
      if (!names.length) {
        body = '<div class="empty"><div class="big">' + ic('target', 34) +
          '</div><b style="color:var(--text);font-size:17px">' +
          'لا توجد أخطاء محفوظة بعد</b><div>' +
          'أي سؤال تغلط فيه هيظهر هنا داخل مادته فقط.</div></div>';
      } else {
        body = '<div class="chiprow" style="margin-bottom:14px">' +
          names.map(function (n) {
            return '<button class="chip' + (n === sel ? ' on' : '') +
              '" data-qgmistake="' + esc(n) + '">' + esc(n) + ' • ' +
              arNum(grouped.groups[n].length) + '</button>';
          }).join('') + '</div>' +
          grouped.groups[sel].map(function (m) {
            return '<div class="card" style="margin-bottom:10px"><b>' +
              esc(m.q) + '</b><p class="sub" style="white-space:pre-wrap">' +
              esc(m.e || m.why || '') + '</p></div>';
          }).join('');
      }
      return win.topbar(false) + '<main class="page">' +
        win.backHead('بنك أخطائي', 'مادة واحدة فقط، من غير خلط', 'home') +
        body + '</main>';
    };

    /* Challenge lobby / live (v5 shapes, real rooms + online + history) */
    function onlineRows(users) {
      return users.map(function (u) {
        return '<div class="v5online"><span style="position:relative">' +
          playerAvatar(u, 52, true) + '</span>' +
          '<span class="grow"><b>' + esc(u.name) + QGVerify.renderBadge(u) +
          '</b><span>' + (u.status === 'playing' ? 'في مباراة دلوقتي'
            : u.status === 'waiting' ? 'منتظر تحدي' : 'متصل الآن') +
          '</span></span>' +
          '<button class="v5duelbtn" data-qgduel="' + esc(u.pubId || '') +
          '" data-qgduelname="' + esc(u.name) + '">تحدي</button></div>';
      }).join('');
    }
    function roomCard(room, spectate) {
      var a = (room.players || [])[0] || { name: 'بانتظار خصم' };
      var b = (room.players || [])[1] || { name: 'بانتظار خصم' };
      var title = (room.subjectName || '') +
        (room.lessonName ? ' — ' + room.lessonName : '');
      return '<div class="v5vsCard"><div class="v5vsTop">' +
        '<span class="v5state">' + (room.status === 'playing'
          ? 'مباشر الآن' : 'بانتظار القبول') + '</span><b>' + esc(title) +
        '</b><span>رسوم دخول ٠ نقطة</span></div>' +
        '<div class="v5vsRow"><span>' + playerAvatar(a, 72) + '<b>' +
        esc(a.name) + '</b></span><span class="v5vsBadge">VS</span><span>' +
        playerAvatar(b, 72) + '<b>' + esc(b.name) + '</b></span></div>' +
        (spectate
          ? '<button class="v5watch" data-qgspectate="' + esc(room.code) +
            '">شاهد المباراة</button>'
          : '<button class="v5watch" data-qgjoin="' + esc(room.code) +
            '">انضم للتحدي</button>') + '</div>';
    }
    function vLobby() {
      var users = state.online;
      var hist = state.history.slice(0, 10).map(function (e) {
        var opp = e.opponent || { name: 'بانتظار خصم' };
        var label = e.outcome === 'win' ? 'فوز'
          : e.outcome === 'loss' ? 'خسارة'
          : e.outcome === 'draw' ? 'تعادل' : 'ملغي';
        return '<div class="v5match">' + playerAvatar(opp, 50) +
          '<span class="grow"><b>' + esc(opp.name) + '</b><span>' +
          esc(e.subjectName || '') + ' • رسوم دخول ٠ نقطة</span></span>' +
          '<span class="v5state">' + label + '</span></div>';
      }).join('');
      return win.topbar(false) + '<main class="page">' +
        '<div class="v5livehead"><b>مباريات مباشرة<i></i></b>' +
        '<button class="v5all" data-qg5="live">عرض الكل</button></div>' +
        '<button class="v5livecard" data-qg5="live"><span class="v5play">' +
        ic('play', 22) + '</span><span class="grow"><b>مباريات مباشرة</b>' +
        '<span>' + (state.live.length
          ? arNum(state.live.length) + ' مباراة جارية دلوقتي'
          : 'مفيش مباريات جارية دلوقتي — اضغط تشوف الجديدة') +
        '</span></span></button>' +
        '<div class="v5titleRow"><h1>التحديات</h1><span class="v5balance">' +
        avatar((client.sessionData && client.sessionData.me &&
          client.sessionData.me.name) || 'طالب', 30, gradFor('me')) +
        'رصيد التحدي: ٠</span></div>' +
        '<button class="v5bigbtn v5join" data-qg5="channel">' + ic('send', 21) +
        'انضم لقناة تحدي</button>' +
        '<button class="v5bigbtn v5start" data-qg5="start">' + ic('swords', 22) +
        'ابدأ تحدي</button>' +
        '<div class="v5sec"><span>منتهية</span><small>سجلي: ' +
        arNum(state.stats.wins || 0) + ' فوز • ' +
        arNum(state.stats.losses || 0) + ' خسارة</small></div>' +
        (hist || '<p class="sub" style="text-align:center;padding:12px 0;' +
          'font-weight:800">لا تحديات منتهية بعد</p>') +
        '<div class="v5sec"><span>متصلون الآن</span><small>' +
        arNum(users.length) + ' متصل</small></div>' +
        onlineRows(users) +
        '<button class="v5watch" data-qg5="live">شاهد التحديات والمتصلين</button>' +
        '</main>';
    }
    function vLive() {
      var users = state.online;
      return win.topbar(false) + '<main class="page">' +
        '<div class="v5roomHead"><button class="v5backPill" data-qg5="lobby">' +
        'رجوع</button><h1>مباريات مباشرة</h1><span style="width:64px"></span></div>' +
        '<div class="v5sec"><span>مباشر الآن</span></div>' +
        (state.live.length
          ? state.live.map(function (r) { return roomCard(r, true); }).join('')
          : '<p class="sub" style="text-align:center;padding:16px 0 8px;' +
            'font-weight:800">لا تحديات مباشرة الآن</p>') +
        '<div class="v5sec"><span>جديدة</span></div>' +
        (state.open.length
          ? state.open.map(function (r) { return roomCard(r, false); }).join('')
          : '<p class="sub" style="text-align:center;padding:16px 0 8px;' +
            'font-weight:800">لا تحديات جديدة الآن</p>') +
        '<div class="v5sec"><span>متصلون الآن</span><small>' +
        arNum(users.length) + ' متصل</small></div>' +
        onlineRows(users) + '</main>';
    }
    VIEWS.challenges = function () {
      return S.qg5Tab === 'live' ? vLive() : vLobby();
    };

    /* Challenge room (v5 shape, real room) */
    function fmtCountdown(sec) {
      sec = Math.max(0, Math.round(sec || 0));
      var m = Math.floor(sec / 60), s = sec % 60;
      return '00:' + String(m).padStart(2, '0') + ':' +
        String(s).padStart(2, '0');
    }
    function vRoom() {
      var room = state.room;
      var st = S.challengeSetup || {};
      var me = room ? mePlayer(room) : null;
      var opp = room ? oppPlayer(room) : null;
      var test = st.test ? st.test.title
        : room ? (room.subjectName || '') +
            (room.lessonName ? ' — ' + room.lessonName : '')
        : 'اختر اختبارًا';
      var count = room && room.settings ? room.settings.count : 10;
      var perQ = room && room.settings ? room.settings.perQuestionSec : 20;
      var link = room && room.inviteLink ? room.inviteLink : '';
      var expires = room ? (room.expiresInSec != null ? room.expiresInSec
        : room.expiresAt ? (room.expiresAt - Date.now()) / 1000 : 900) : 900;
      var oppBlock = opp
        ? '<span><span style="display:grid;place-items:center">' +
          playerAvatar(opp, 92, true) + '</span><b>' + esc(opp.name) +
          QGVerify.renderBadge(opp) +
          '</b><span>' + (opp.ready ? 'جاهز' : 'بانتظار الجاهزية') +
          '</span></span>'
        : '<span><button class="v5waitCircle" data-qg5="accept" ' +
          'aria-label="دعوة خصم">+</button><b>بانتظار الطرف الآخر</b>' +
          '<span>دوس لدعوة خصم من البحث</span></span>';
      return win.topbar(false) + '<main class="page">' +
        '<div class="v5roomHead"><button class="iconbtn" data-qg5="mute" ' +
        'aria-label="كتم">' + ic('bell', 21) + '</button><h1>غرفة التحدي</h1>' +
        '<button class="v5backPill" data-go="challenges">رجوع</button></div>' +
        '<div class="v5roomVs">' + oppBlock +
        '<span class="v5vsBig">VS</span>' +
        '<span><span style="display:grid;place-items:center">' +
        playerAvatar(me || { name: 'أنا' }, 92, true) + '</span><b>' +
        esc((me && me.name) || 'أنا') + '</b><span>رصيد التحدي: ٠</span></span></div>' +
        '<div class="v5roomInfo"><h2>' + esc(test) + '</h2><p>' +
        arNum(count) + ' أسئلة • رسوم الدخول: ٠ نقطة</p>' +
        '<p>' + (opp ? 'الخصم انضم — اضغط جاهز لما تكون مستعد'
          : 'بانتظار انضمام خصم…') + '</p>' +
        '<p>الدعوة تنتهي خلال ' + fmtCountdown(expires) + '</p></div>' +
        '<div class="v5roomActions"><button class="v5choose" data-qg5="picker">' +
        'اختر اختبار</button><span>•</span>' +
        '<button class="v5timeLink" data-xact="challenge-time">وقت السؤال: ' +
        arNum(perQ) + ' ثانية</button></div>' +
        '<button class="v5pointsLink" data-xact="challenge-points">' +
        'تعديل نقاط تحدي ⌄</button>' +
        (opp && room && room.status !== 'playing'
          ? '<button class="v5bigbtn v5start" data-qgready="1">' +
            (me && me.ready ? 'إلغاء الجاهزية' : 'أنا جاهز') + '</button>'
          : '') +
        '<button class="v5cancel" data-qg5="cancel">إلغاء التحدي</button>' +
        '<div class="v5linkRow"><button class="v5copy" data-qg5="copy">نسخ</button>' +
        '<input class="input" readonly value="' + esc(link) +
        '" aria-label="رابط التحدي"></div>' +
        '<button class="v5share" data-qg5="share">مشاركة عبر تيليجرام</button>' +
        '<p class="v5roomNote">التحدي مفتوح — أول من يفتح الرابط ويقبل ينضم ' +
        'كخصمك، وينتهي بعد 15 دقيقة لو محدش انضم.</p></main>';
    }
    VIEWS.challengeSetup = vRoom;

    /* Picker sheet: all 549 lessons, search + subject chips (v5 shape) */
    function pickerSheet() {
      var subjects = ['الكل'].concat(state.allSubjects.map(function (s) {
        return s.name;
      }));
      var tests = buildPickerTests(state.allSubjects, {
        query: state.pickerQ, subjectName: state.pickerSubject,
        count: (S.challengeSetup && S.challengeSetup.count) || 10,
        perQuestionSec: (S.challengeSetup &&
          S.challengeSetup.perQuestionSec) || 20 });
      sheet('<div class="v5picker"><h2>اختر الاختبار</h2>' +
        '<div class="searchbox"><input class="input" id="qg5PickerSearch" ' +
        'placeholder="ابحث في الاختبارات…" value="' + esc(state.pickerQ) +
        '"><span>' + ic('search', 19) + '</span></div>' +
        '<div class="v5chips">' + subjects.map(function (s) {
          return '<button class="chip' + (state.pickerSubject === s ? ' on' : '') +
            '" data-qg5subject="' + esc(s) + '">' + esc(s) + '</button>';
        }).join('') + '</div>' +
        '<p class="sub" style="font-weight:800;margin:4px 2px 12px">' +
        'تشكيلة متنوعة • ' + arNum(tests.length) + ' اختبار</p>' +
        (tests.length ? tests.slice(0, 60).map(function (t) {
          return '<div class="v5test"><span class="squircle" ' +
            'style="background:rgba(29,155,240,.13);color:' + t.color + '">' +
            ic(t.icon, 22) + '</span><span class="grow"><b>' + esc(t.title) +
            '</b><span>' + arNum(t.questions) + ' سؤال • ' + arNum(t.seconds) +
            ' ث/سؤال • ' + arNum(t.lessonCount) + ' سؤال في الدرس</span></span>' +
            '<span class="v5subj">' + esc(t.subject) + '</span>' +
            '<button class="v5pickBtn" data-qg5test="' + esc(t.title) +
            '" data-qg5tsubject="' + esc(t.subject) +
            '" data-qg5tsubjectcode="' + esc(t.subjectCode) +
            '" data-qg5tchapter="' + esc(t.chapter) +
            '" data-qg5tpath="' + esc(t.path) + '">اختر</button></div>';
        }).join('')
          : '<div class="empty"><b style="color:var(--text)">' +
            'لا توجد اختبارات مطابقة</b></div>') + '</div>');
      var inp = win.document.getElementById('qg5PickerSearch');
      if (inp) inp.addEventListener('input', function () {
        state.pickerQ = inp.value;
        var pos = inp.selectionStart;
        pickerSheet();
        var n = win.document.getElementById('qg5PickerSearch');
        if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
    win.chooseTestSheet = pickerSheet;

    /* Room lifecycle + polling mapped into S.quiz (v5 quiz shape) */
    function stopPolling() {
      if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
    }
    function applyRoom(room) {
      state.room = room;
      if (!room) return;
      state.roomCode = room.code;
      var me = mePlayer(room), opp = oppPlayer(room);
      if (room.status === 'playing' || room.status === 'finished') {
        var qs = [];
        var count = (room.settings && room.settings.count) || 10;
        for (var i = 0; i < count; i++)
          qs.push({ q: '', o: [], a: -1, why: '' });
        if (room.reviewQuestions)
          room.reviewQuestions.forEach(function (q, i) {
            qs[i] = mapQuestion(q, room.subjectName, room.settings.subject);
          });
        if (room.question && room.qIndex != null) {
          var cur = qs[room.qIndex] || { q: '', o: [], a: -1, why: '' };
          cur.q = room.question.q; cur.o = room.question.o || [];
          cur.figure = room.question.figure || null;
          cur.path = room.question.p || '';
          if (room.revealing && room.reveal) {
            cur.a = room.reveal.correctIndex;
            cur.why = room.reveal.explanation || '';
          }
          qs[room.qIndex] = cur;
        }
        var myChoice = null;
        if (room.revealing && room.reveal && me) {
          var mine = (room.reveal.choices || []).filter(function (c) {
            return c.pubId === me.pubId;
          })[0];
          myChoice = mine ? mine.choice : -1;
        } else if (me && me.answeredCurrent) {
          myChoice = me.currentChoice != null ? me.currentChoice : -1;
        }
        var offset = (room.serverNow || Date.now()) - Date.now();
        var timeLeft = room.questionDeadline
          ? Math.max(0, Math.ceil((room.questionDeadline -
              (Date.now() + offset)) / 1000))
          : (room.settings ? room.settings.perQuestionSec : 20);
        S.quiz = {
          qs: qs, i: room.qIndex || 0,
          score: me ? me.score || 0 : 0, opp: opp ? opp.score || 0 : 0,
          picked: myChoice, done: room.status === 'finished', duel: true,
          oppAnswered: (room.qIndex || 0) + 1, /* disable v5 random opponent */
          oppName: opp ? opp.name : 'خصمك', oppGrad: gradFor(opp && opp.name),
          points: 0, timeLimit: room.settings
            ? room.settings.perQuestionSec : 20, timeLeft: timeLeft,
          subject: room.subjectName || '',
          subjectCode: room.settings ? room.settings.subject : '',
          vsAbqarino: !!room.vsAbqarino,
          withdrawn: room.finishReason === 'forfeit' && me &&
            room.forfeitedByPubId === me.pubId,
          endedBy: room.finishReason === 'abandoned' ? 'absence' : '',
          outcome: challengeOutcome({
            myScore: me ? me.score : 0, oppScore: opp ? opp.score : 0,
            vsAbqarino: !!room.vsAbqarino,
            withdrawn: room.finishReason === 'forfeit' && me &&
              room.forfeitedByPubId === me.pubId,
            endedBy: room.finishReason === 'abandoned' ? 'absence' : '',
            result: room.result, mePubId: me && me.pubId }),
          awarded: true, _answers: [], _qgSubmitted: true
        };
        if (S.view !== 'quiz') S.view = 'quiz';
      } else if (S.view === 'quiz' && S.quiz && S.quiz.duel) {
        S.view = 'challengeSetup';
      }
      if (['finished', 'cancelled', 'expired'].indexOf(room.status) > -1)
        stopPolling();
    }
    function pollRoom() {
      if (!state.roomCode) return Promise.resolve();
      var call = state.spectate
        ? client.spectate(state.roomCode) : client.roomState(state.roomCode);
      return call.then(function (d) {
        applyRoom(d.room);
        if (S.view === 'challengeSetup' || S.view === 'quiz') render(true);
      }).catch(function () {});
    }
    function startPolling() {
      stopPolling();
      state.pollTimer = setInterval(pollRoom, 1200);
    }
    function enterRoom(room, spectate) {
      state.spectate = !!spectate;
      applyRoom(room);
      if (!room || room.status !== 'playing') S.view = 'challengeSetup';
      render();
      startPolling();
    }
    function createAndEnter(body, introTargetName) {
      return client.requireSession()
        .then(function () { return client.createChallenge(body); })
        .catch(function (e) {
          if (e.status === 409 && e.data && e.data.canForce) {
            return new Promise(function (resolve, reject) {
              sheet('<h2 style="margin:2px 2px 10px">عندك مباراة شغالة</h2>' +
                '<p class="sub" style="font-weight:800">' + esc(e.message) +
                '</p><button class="btn block" data-qgforce="1" ' +
                'style="margin-top:16px">إلغاء الحالي وابدأ الجديد</button>' +
                '<button class="btn ghost block" data-act="closemodal" ' +
                'style="margin-top:10px">خلي الحالي</button>');
              state._forceRetry = function () {
                client.createChallenge(Object.assign({}, body,
                  { forceCancelExisting: true })).then(resolve, reject);
              };
            });
          }
          throw e;
        })
        .then(function (d) {
          enterRoom(d.room, false);
          if (introTargetName) introSheet(introTargetName);
          return d;
        })
        .catch(function (e) { toast(e.message); });
    }
    function introSheet(oppName) {
      sheet('<h2 style="margin:2px 2px 10px">رسالة تعريف واحدة</h2>' +
        '<p class="sub" style="font-weight:800">دي الرسالة الوحيدة قبل موافقة ' +
        esc(oppName) + '، لحد ٣٠٠ حرف. الرفض أو الإلغاء بيستهلكها ويمسح نصها.</p>' +
        '<textarea class="input" id="qgIntro" maxlength="300" rows="3" ' +
        'placeholder="أهلًا، تحب نتحدى؟" style="margin:12px 0"></textarea>' +
        '<button class="btn block" data-qgsend="1">إرسال التحدي</button>' +
        '<button class="btn ghost block" data-act="closemodal" ' +
        'style="margin-top:10px">من غير رسالة</button>');
    }
    function defaultTest() {
      var s = state.allSubjects[0];
      var l = s && s.lessons[0];
      return s && l ? { title: s.name + ' — ' + l.name, subject: s.name,
        subjectCode: s.code, chapter: l.chapter, path: l.path } : null;
    }
    function setupBody(extra) {
      var st = S.challengeSetup || {};
      var test = st.test || defaultTest() || {};
      return Object.assign({
        subject: test.subjectCode, paths: test.path ? [test.path] : [],
        count: st.count || 10, perQuestionSec: st.perQuestionSec || 20
      }, extra || {});
    }
    function startChallengeFromSetup(config) {
      var st = S.challengeSetup || {};
      var extra = st.vsAbqarino || (st.opp && st.opp.name === 'عبقرينو')
        ? { vsAbqarino: true, aiLevel: st.aiLevel || 'hard' }
        : st.targetPubId ? { targetPubId: st.targetPubId }
        : { isPublic: true, announce: true };
      return createAndEnter(setupBody(extra),
        extra.targetPubId && st.opp ? st.opp.name : null);
    }
    win.openChallengeSetup = function (name, pubId) {
      var vsAbqarino = name === 'عبقرينو';
      S.challengeSetup = {
        opp: { name: name || 'عبقرينو', pubId: pubId || null },
        targetPubId: vsAbqarino ? null : (pubId || null),
        vsAbqarino: vsAbqarino, test: defaultTest(), time: 'الافتراضي',
        count: 10, perQuestionSec: 20, points: 0
      };
      return startChallengeFromSetup({});
    };

    function refreshLobby() {
      return client.requireSession().then(function () {
        return Promise.all([
          client.online().catch(function () { return null; }),
          client.live().catch(function () { return null; }),
          client.history().catch(function () { return null; })
        ]);
      }).then(function (res) {
        var on = res[0], live = res[1], hist = res[2];
        if (on) {
          state.online = mapOnline(on.online);
          state.open = on.open || [];
        }
        if (live) {
          state.live = live.live || [];
          if (live.open && live.open.length) state.open = live.open;
          if (live.online) state.online = mapOnline(live.online);
          state.channelLink = live.channelLink || state.channelLink;
        }
        if (hist) {
          state.history = hist.history || [];
          state.stats = hist.stats || state.stats;
        }
        if (S.view === 'challenges') render(true);
      }).catch(function (e) { toast(e.message); });
    }

    /* Capture-phase interception: live behaviour wins over the preview's
       simulated opponent / points / sample flows, shapes untouched. */
    win.addEventListener('click', function (e) {
      var el = e.target.closest(
        '[data-qglesson],[data-qgpack],[data-qgmistake],[data-qgduel],' +
        '[data-qgjoin],[data-qgspectate],[data-qgready],[data-qgforce],' +
        '[data-qgsend],[data-qgwithdraw],[data-qg5],[data-qg5subject],' +
        '[data-qg5test],[data-answer],[data-act="nextq"],[data-xact]');
      if (!el) return;
      var stop = function () { e.preventDefault(); e.stopPropagation(); };

      if (el.hasAttribute('data-qgpack')) {
        stop();
        var subj = state.subjectByCode[el.getAttribute('data-qgsubject')];
        var lessonPath = el.getAttribute('data-qglesson');
        var lesson = subj && subj.lessons.filter(function (l) {
          return l.path === lessonPath;
        })[0];
        startSoloQuiz({ subjectCode: subj && subj.code, path: lessonPath,
          difficulty: el.getAttribute('data-qgdifficulty'),
          pack: +el.getAttribute('data-qgpack'),
          subject: subj && subj.name });
        return;
      }
      if (el.hasAttribute('data-qglesson')) {
        stop();
        var s2 = state.subjectByCode[el.getAttribute('data-qgsubject')] ||
          S.subject;
        var l2 = s2 && s2.lessons.filter(function (l) {
          return l.path === el.getAttribute('data-qglesson');
        })[0];
        if (s2 && l2) openPackSheet(s2, l2);
        return;
      }
      if (el.hasAttribute('data-qgmistake')) {
        stop(); S.qgMistakeSubject = el.getAttribute('data-qgmistake');
        render(true); return;
      }
      if (el.hasAttribute('data-qgforce')) {
        stop(); if (win.closeModal) win.closeModal();
        if (state._forceRetry) state._forceRetry();
        return;
      }
      if (el.hasAttribute('data-qgduel')) {
        stop();
        win.openChallengeSetup(el.getAttribute('data-qgduelname'),
          el.getAttribute('data-qgduel') || null);
        return;
      }
      if (el.hasAttribute('data-qgjoin')) {
        stop();
        client.requireSession()
          .then(function () { return client.join(el.getAttribute('data-qgjoin')); })
          .then(function (d) { enterRoom(d.room, false); })
          .catch(function (err) { toast(err.message); });
        return;
      }
      if (el.hasAttribute('data-qgspectate')) {
        stop();
        client.requireSession()
          .then(function () {
            return client.spectate(el.getAttribute('data-qgspectate'));
          })
          .then(function (d) { enterRoom(d.room, true); })
          .catch(function (err) { toast(err.message); });
        return;
      }
      if (el.hasAttribute('data-qgready')) {
        stop();
        var me = state.room && mePlayer(state.room);
        client.ready(state.roomCode, !(me && me.ready))
          .then(function (d) { applyRoom(d.room); render(true); })
          .catch(function (err) { toast(err.message); });
        return;
      }
      if (el.hasAttribute('data-qgsend')) {
        stop();
        var introEl = win.document.getElementById('qgIntro');
        var text = introEl ? introEl.value : '';
        if (win.closeModal) win.closeModal();
        if (text.trim() && state.roomCode)
          client.intro(state.roomCode, text)
            .then(function (d) { applyRoom(d.room); render(true); })
            .catch(function (err) { toast(err.message); });
        return;
      }
      if (el.hasAttribute('data-qgwithdraw')) {
        stop();
        if (win.closeModal) win.closeModal();
        if (state.roomCode)
          client.cancel(state.roomCode)
            .then(function (d) { applyRoom(d.room); render(true); })
            .catch(function (err) { toast(err.message); });
        return;
      }
      if (el.hasAttribute('data-qg5subject')) {
        stop(); state.pickerSubject = el.getAttribute('data-qg5subject');
        pickerSheet(); return;
      }
      if (el.hasAttribute('data-qg5test')) {
        stop();
        S.challengeSetup = S.challengeSetup || { points: 0 };
        S.challengeSetup.test = {
          title: el.getAttribute('data-qg5test'),
          subject: el.getAttribute('data-qg5tsubject'),
          subjectCode: el.getAttribute('data-qg5tsubjectcode'),
          chapter: el.getAttribute('data-qg5tchapter'),
          path: el.getAttribute('data-qg5tpath') };
        S.challengeSetup.points = 0;
        if (win.closeModal) win.closeModal();
        if (state.roomCode && state.room &&
            ['open', 'ready'].indexOf(state.room.status) > -1) {
          client.settings(state.roomCode, setupBody({}))
            .then(function (d) { applyRoom(d.room); render(true); })
            .catch(function (err) { toast(err.message); });
        } else render(true);
        toast('اخترت: ' + S.challengeSetup.test.title);
        return;
      }
      if (el.hasAttribute('data-qg5')) {
        var act = el.getAttribute('data-qg5');
        if (['live', 'lobby', 'channel', 'start', 'cancel', 'copy',
             'share', 'picker', 'accept'].indexOf(act) < 0) return;
        stop();
        if (act === 'live') { S.qg5Tab = 'live'; render(); refreshLobby(); }
        else if (act === 'lobby') { S.qg5Tab = 'lobby'; render(); refreshLobby(); }
        else if (act === 'channel') {
          if (state.channelLink) win.open(state.channelLink, '_blank');
          else toast('قناة التحديات');
        } else if (act === 'start') {
          win.openChallengeSetup('عبقرينو', null);
        } else if (act === 'cancel') {
          var wasPlaying = state.room && state.room.status === 'playing';
          var done = function () {
            stopPolling(); state.room = null; state.roomCode = null;
            S.view = 'challenges'; S.qg5Tab = 'lobby';
            toast(wasPlaying ? 'انسحبت من التحدي' : 'اتلغى التحدي');
            render(); refreshLobby();
          };
          if (state.roomCode)
            client.cancel(state.roomCode).then(done, done);
          else done();
        } else if (act === 'copy') {
          var link = state.room && state.room.inviteLink;
          if (link && win.copyText) win.copyText(link, 'تم نسخ رابط التحدي');
          else if (link) toast(link);
        } else if (act === 'share') {
          var link2 = state.room && state.room.inviteLink;
          if (link2)
            win.open('https://t.me/share/url?url=' +
              encodeURIComponent(link2), '_blank');
        } else if (act === 'picker') pickerSheet();
        else if (act === 'accept') {
          /* No simulated opponent: invite from the real online list. */
          refreshLobby().then(function () {
            sheet('<h2 style="margin:2px 2px 10px">متصلون الآن</h2>' +
              (state.online.length ? onlineRows(state.online)
                : '<p class="sub" style="font-weight:800">لا متصلين الآن — ' +
                  'شارك رابط التحدي.</p>'));
          });
        }
        return;
      }
      var xact = el.getAttribute('data-xact');
      if (xact === 'challenge-points' || xact === 'challenge-help') {
        stop();
        sheet('<h2 style="margin:2px 2px 10px">قواعد التحدي</h2>' +
          '<p class="sub" style="font-weight:800">١ ضد ١ من غير رسوم دخول ولا ' +
          'مراهنة ولا نقاط فائز. رسالة تعريف واحدة لحد ٣٠٠ حرف قبل الموافقة، ' +
          'والرفض أو الإلغاء بيستهلكها ويمسحها، ومفيش رسائل قبل القبول. ' +
          'الحظر والخصوصية يمنعوها، والمتفرجون برّه شات التحدي. الانسحاب ' +
          'خسارة فورية، وغياب الخصم أكتر من دقيقتين بينهي الماتش ورجوعه ' +
          'قبلها يكمل نفس السؤال. ضد عبقرينو التعادل فوز للطالب دايمًا حتى ' +
          'لو كان أسرع، وبين الطلاب السرعة تحسم.</p>' +
          '<button class="btn block" data-act="closemodal" ' +
          'style="margin-top:16px">فهمت</button>');
        return;
      }
      if (xact === 'challenge-time') {
        stop();
        sheet('<h2 style="margin:2px 2px 10px">وقت السؤال</h2>' +
          PER_QUESTION_SECS.map(function (sec) {
            return '<button class="row" data-qgtime="' + sec + '">' +
              '<span class="grow"><span class="name">' + arNum(sec) +
              ' ثانية</span></span></button>';
          }).join(''));
        return;
      }
      if (el.hasAttribute('data-qgtime')) { /* handled below via closest */ }
      if (el.hasAttribute('data-answer') && S.quiz && S.quiz.duel) {
        stop();
        if (state.spectate) { toast('أنت بتتفرج على المباراة'); return; }
        var q = S.quiz;
        if (q.picked != null || q.done || !state.roomCode) return;
        var choice = +el.getAttribute('data-answer');
        var qIndex = q.i;
        q.picked = choice; render(true);
        client.answer(state.roomCode, qIndex, choice)
          .then(function () { return client.confirm(state.roomCode, qIndex); })
          .then(function (d) { applyRoom(d.room); render(true); })
          .catch(function (err) {
            if (err.data && err.data.room) {
              applyRoom(err.data.room); render(true);
            } else { q.picked = null; render(true); toast(err.message); }
          });
        return;
      }
      if (el.getAttribute('data-act') === 'nextq' && S.quiz && S.quiz.duel) {
        stop(); pollRoom(); return;
      }
    }, true);
    win.addEventListener('click', function (e) {
      var t = e.target.closest('[data-qgtime]');
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      S.challengeSetup = S.challengeSetup || { points: 0 };
      S.challengeSetup.perQuestionSec = +t.getAttribute('data-qgtime');
      S.challengeSetup.time = S.challengeSetup.perQuestionSec;
      if (win.closeModal) win.closeModal();
      if (state.roomCode && state.room &&
          ['open', 'ready'].indexOf(state.room.status) > -1) {
        client.settings(state.roomCode, setupBody({}))
          .then(function (d) { applyRoom(d.room); render(true); })
          .catch(function (err) { toast(err.message); });
      } else render(true);
    }, true);

    /* Solo answer recording + finish submission (original v5 flow kept) */
    win.addEventListener('click', function (e) {
      var ans = e.target.closest('[data-answer]');
      if (ans && S.quiz && !S.quiz.duel && S.quiz.picked == null) {
        S.quiz._answers = S.quiz._answers || [];
        S.quiz._answers[S.quiz.i] = +ans.getAttribute('data-answer');
      }
    }, true);
    setInterval(function () {
      if (S.quiz && !S.quiz.duel && S.quiz.done) finishSoloQuiz(S.quiz);
      if (S.view === 'challenges' && !state._lobbyAt ||
          (S.view === 'challenges' && Date.now() - (state._lobbyAt || 0) > 30000)) {
        state._lobbyAt = Date.now();
        refreshLobby();
      }
    }, 1000);

    /* Result text correction: no winner points, Abqarino tie = win. */
    if (typeof win.vQuiz === 'function') {
      var origVQuiz = win.vQuiz;
      var wrapped = function () {
        var h = origVQuiz();
        var q = S.quiz;
        if (q && q.done && q.duel) {
          h = h.replace(/ • كسبت [٠-٩0-9]+ نقطة/g, '');
          var outcome = q.outcome || challengeOutcome({
            myScore: q.score, oppScore: q.opp, vsAbqarino: q.vsAbqarino,
            withdrawn: q.withdrawn, endedBy: q.endedBy });
          var title = outcome === 'win' ? 'كسبت التحدي'
            : outcome === 'draw' ? 'تعادل' : 'خسرت التحدي';
          var color = outcome === 'win' ? 'var(--green)'
            : outcome === 'draw' ? 'var(--gold)' : 'var(--red)';
          h = h.replace(
            /<h1 style="color:var\(--(?:green|gold|red)\)">(?:كسبت التحدي|تعادل|خسرت التحدي)<\/h1>/,
            '<h1 style="color:' + color + '">' + title + '</h1>');
        }
        return h;
      };
      win.vQuiz = wrapped;
      VIEWS.quiz = wrapped;
    }

    state.ready = client.session(false).catch(function () { return null; })
      .then(function () {
        return Promise.all([
          client.subjects(),
          client.loadMistakes().catch(function () { return []; })
        ]);
      }).then(function (res) {
        var mapped = mapSubjects(res[0]);
        state.counts = mapped.counts;
        state.warnings = mapped.warnings;
        state.allSubjects = mapped.all;
        mapped.all.forEach(function (s) { state.subjectByCode[s.code] = s; });
        win.SUBJECTS = mapped.groups;
        win.ALL_SUBJECTS = mapped.all;
        win.QUESTIONS = []; /* no sample questions in production */
        S.qgCounts = mapped.counts;
        S.qgMistakes = (res[1] || []).map(function (m) {
          return { subject: m.subject, q: m.q, o: m.o || [], c: m.c,
            e: m.e || '', why: m.e || '', figure: m.figure || null,
            mine: m.mine, at: m.at };
        });
        if (mapped.warnings.length && win.console)
          win.console.warn('[QGCore] count mismatch', mapped.warnings);
        render(true);
        var param = tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param;
        var start = parseStartParam(param);
        if (start && start.kind === 'challenge') {
          return client.requireSession()
            .then(function () { return client.join(start.code); })
            .then(function (d) { enterRoom(d.room, false); })
            .catch(function (e) { toast(e.message); });
        }
        if (start && start.kind === 'spectate') {
          return client.requireSession()
            .then(function () { return client.spectate(start.code); })
            .then(function (d) { enterRoom(d.room, true); })
            .catch(function (e) { toast(e.message); });
        }
        if (start && start.kind === 'lobby') {
          S.view = 'challenges'; render(); return refreshLobby();
        }
        return null;
      });
    state.refreshLobby = refreshLobby;
    state.enterRoom = enterRoom;
    state.stopPolling = stopPolling;
    return state;
  }

  return {
    EXPECTED: EXPECTED, GROUPS: GROUPS, DIFFICULTIES: DIFFICULTIES,
    DIFF_LABEL: DIFF_LABEL,
    CHALLENGE_COUNTS: CHALLENGE_COUNTS,
    PER_QUESTION_SECS: PER_QUESTION_SECS,
    INTRO_MAX: INTRO_MAX, ABSENCE_LIMIT_MS: ABSENCE_LIMIT_MS,
    mapSubjects: mapSubjects, mapQuestion: mapQuestion,
    buildPickerTests: buildPickerTests,
    challengeOutcome: challengeOutcome, validateIntro: validateIntro,
    isAbsentTooLong: isAbsentTooLong,
    sanitizeChallengeBody: sanitizeChallengeBody,
    mistakeRecord: mistakeRecord, groupMistakes: groupMistakes,
    mistakeId: mistakeId, mapOnline: mapOnline,
    parseStartParam: parseStartParam,
    QGCoreClient: QGCoreClient, installV5Core: installV5Core
  };
});
;
/* ===== segment: social adapter (account/posts/chats/assistants) ===== */
/* QuizGiant v5 live — social/account/chats/assistants adapter.
 *
 * Load order (integrator): v5 preview globals -> v5 adapter.js -> v5-layer.js
 * -> THIS FILE -> QGSocial.init({ me, getInitData }).then(...)
 * It only replaces data + intercepts actions; v5 markup/CSS/classes stay.
 * No server, secret, or provider detail is read or rendered here.
 * Students are shown by name + photo only: username / Telegram id are
 * whitelisted OUT of every mapper below (pubId is an opaque routing key,
 * never rendered as text).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.QGSocial = api;
  if (root.QG_SOCIAL_AUTOINIT === true && root.S && root.VIEWS) {
    root.addEventListener('DOMContentLoaded', function () { api.init(); });
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  /* ---------------- pure helpers / mappers (unit-tested) ---------------- */
  var GRADS_FALLBACK = [
    'linear-gradient(135deg,#F59E0B,#EF4444)', 'linear-gradient(135deg,#1D9BF0,#7C3AED)',
    'linear-gradient(135deg,#22C55E,#0D9488)', 'linear-gradient(135deg,#E91E63,#F59E0B)',
    'linear-gradient(135deg,#7C3AED,#E91E63)', 'linear-gradient(135deg,#0EA5E9,#22C55E)',
    'linear-gradient(135deg,#F43F5E,#7C3AED)', 'linear-gradient(135deg,#F5B301,#B45309)'];
  var BLUE_BADGES = { x: 1, facebook: 1, telegram: 1, linkedin: 1 };
  var BADGE_COLORS = { gold: '#F5B301', crown: '#F5B301', black: '#111827', x: '#1D9BF0',
    facebook: '#1877F2', instagram: '#E1306C', threads: '#111827', tiktok: '#111827',
    youtube: '#FF0000', telegram: '#229ED9', snapchat: '#EAB308', whatsapp: '#25D366',
    linkedin: '#0A66C2', twitch: '#9146FF' };

  function hash(s) { var h = 0; s = String(s || ''); for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function gradFor(key, grads) { var g = grads && grads.length ? grads : GRADS_FALLBACK; return g[hash(key) % g.length]; }
  function cleanHandle(v) {
    v = String(v || '').trim();
    if (!v || v.charAt(0) === '@' || /@\w/.test(v)) return ''; /* never a username */
    return v.slice(0, 60);
  }
  function verificationOf(p) {
    var v = p && p.verification;
    if (!v || typeof v !== 'object') return null;
    var bt = String(v.badgeType || v.type || '');
    if (!bt || bt === 'none') return null;
    return { type: v.type || null, badgeType: bt, label: String(v.label || 'حساب موثق'),
      official: !!v.official, owner: !!v.owner };
  }
  function badgeColor(v) { return (v && BADGE_COLORS[v.badgeType]) || '#F5B301'; }
  function isOwnerPerson(p) { var v = verificationOf(p); return !!(v && v.owner); }
  /* Cookie is Seif-only. Client gate mirrors server cookieCanUse(); the
     server remains the authority (403 / 404 for students). */
  function canShowCookie(me, hint) {
    if (!isOwnerPerson(me)) return false;
    if (hint === undefined) return true;
    return !!(hint && (hint.canChat || hint.cookieEnabled || hint.isCookie || hint.pubId === 'cookie'));
  }
  function relTime(at, now) {
    at = +at || 0; if (!at) return '';
    var d = Math.max(0, (now || Date.now()) - at), m = Math.floor(d / 60000);
    if (m < 1) return 'الآن';
    if (m < 60) return 'قبل ' + m + ' دقيقة';
    var h = Math.floor(m / 60); if (h < 24) return 'قبل ' + h + ' ساعة';
    var days = Math.floor(h / 24); if (days === 1) return 'أمس';
    if (days < 7) return 'قبل ' + days + ' أيام';
    return new Date(at).toLocaleDateString('ar-EG');
  }
  function clockTime(at) {
    if (!at) return '';
    try { return new Date(at).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' }); }
    catch (e) { return relTime(at); }
  }

  /* Whitelist mapper: username/id/tg_id in the payload can never leak. */
  function personToV5(p, grads) {
    if (!p) return null;
    var pub = String(p.pubId || p.id || '');
    var v = verificationOf(p);
    var handle = cleanHandle(p.title) || cleanHandle(p.branch) ||
      cleanHandle(p.track) || cleanHandle(p.headline) || '';
    return {
      id: pub, pubId: pub, name: String(p.name || 'طالب'), handle: handle,
      photo: String(p.photo || p.avatarUrl || ''), cover: String(p.cover || ''),
      grad: gradFor(pub || p.name, grads),
      ver: !!v, blueVer: !!(v && BLUE_BADGES[v.badgeType]), verification: v,
      nameEffect: p.nameEffect || null,
      online: !!p.online, lastSeenAt: +p.lastSeenAt || 0,
      lvl: p.online ? 'متصل الآن' : (p.lastSeenAt ? 'آخر ظهور ' + relTime(p.lastSeenAt) : ''),
      title: cleanHandle(p.title), branch: cleanHandle(p.branch), track: cleanHandle(p.track),
      canChat: p.canChat, isFriend: p.isFriend, isAbqarino: !!p.isAbqarino, isCookie: !!p.isCookie
    };
  }
  function sanitizeRaw(v) {
    if (Array.isArray(v)) return v.map(sanitizeRaw);
    if (v && typeof v === 'object') {
      var out = {};
      Object.keys(v).forEach(function (k) {
        if (k === 'username' || k === 'tg_id' || k === 'userId' || k === 'id' && v.pubId) return;
        out[k] = sanitizeRaw(v[k]);
      });
      return out;
    }
    return v;
  }
  function commentToV5(c, grads) {
    var a = personToV5(c.author || {}, grads) || {};
    var likes = 0, r = c.reactions || {};
    Object.keys(r).forEach(function (k) { likes += +r[k] || 0; });
    return { id: String(c.id), name: a.name, pubId: a.pubId, photo: a.photo, grad: a.grad,
      ver: a.ver, verification: a.verification, text: String(c.text || ''),
      time: relTime(c.at), at: c.at, likes: likes, following: !!c.authorFollowing,
      img: c.image || '', audio: c.audio ? { kind: 'audio', src: c.audio, dur: 0 } : null,
      mine: !!c.mine, myReaction: c.myReaction || '', replyTo: c.replyTo || null };
  }
  function postToV5(post, grads) {
    var a = personToV5(post.author || {}, grads) || {};
    var attach = null;
    if (post.poll && post.poll.options) {
      var isQuiz = post.poll.correct !== null && post.poll.correct !== undefined;
      attach = { kind: isQuiz ? 'quiz' : 'poll', question: '',
        options: post.poll.options.map(function (t, i) {
          return isQuiz ? t : { text: t, votes: (post.poll.counts || [])[i] || 0 };
        }),
        answer: isQuiz ? post.poll.correct : null, myVote: post.poll.myVote,
        total: post.poll.total || 0 };
    } else if (post.mediaList && post.mediaList.length) {
      attach = { kind: 'image', src: post.mediaList[0], name: 'صورة المنشور', list: post.mediaList.slice() };
    } else if (post.media && post.media.data) {
      attach = { kind: post.media.type || 'image', src: post.media.data, name: 'مرفق المنشور' };
    } else if (post.attachment && post.attachment.url) {
      attach = { kind: 'file', src: post.attachment.url, name: post.attachment.name || 'ملف PDF' };
    }
    return {
      id: String(post.id), pubId: a.pubId, name: a.name, handle: a.handle, photo: a.photo,
      grad: a.grad, ver: a.ver, blueVer: a.blueVer, verification: a.verification,
      time: relTime(post.at), at: post.at, edited: !!post.editedAt,
      text: String(post.text || ''), temp: !!(post.expiresAt && post.expiresAt > Date.now()),
      expiresAt: post.expiresAt || 0, topic: post.topic || '', kind: post.kind || 'text',
      replyPolicy: post.replyPolicy || 'anyone', noComments: post.replyPolicy === 'none',
      private: false, mine: !!post.mine, attach: attach, img: null,
      likes: +post.likes || 0, myLiked: !!post.myLiked, mySaved: !!post.mySaved,
      myReposted: !!post.myReposted, myReaction: post.myReaction || '',
      reactions: post.reactions || {}, views: +post.views || 0, saves: +post.saves || 0,
      reposts: +post.reposts || 0, quotes: +post.quotes || 0, quote: post.quote || null,
      repostedBy: post.repostedBy ? { name: post.repostedBy.name, mine: !!post.repostedBy.mine } : null,
      authorFollowing: !!post.authorFollowing,
      likers: [], /* li postView exposes no liker identities — do not invent */
      comments: (post.comments || []).map(function (c) { return commentToV5(c, grads); }),
      _raw: sanitizeRaw(post)
    };
  }
  function storyGroupToV5(g, grads) {
    var a = personToV5(g.author || {}, grads) || {};
    return { author: a, mine: !!g.mine, unseen: !!g.unseen,
      stories: (g.stories || []).map(function (s) {
        return { id: String(s.id), text: s.text || '', image: s.image || '', at: s.at,
          expiresAt: s.expiresAt, audienceType: s.audienceType || 'story', mine: !!s.mine,
          seen: !!s.seen, liked: !!s.liked, likes: +s.likes || 0,
          myReaction: s.myReaction || '', reactionsCount: +s.reactionsCount || 0,
          reactionSummary: s.reactionSummary || [], views: s.views,
          audience: s.audience, likers: s.likers, reactors: s.reactors };
      }) };
  }
  function messageToV5(m) {
    var extra = { id: String(m.id), at: m.at, read: !!m.read,
      reactions: m.reactions || {}, myReaction: m.myReaction || null,
      reply: m.replyTo ? (m.replyTo.text || '') : null, replyToId: m.replyTo ? m.replyTo.id : null };
    var att = m.attachment;
    if (att && att.data) {
      if (att.kind === 'image') extra.img = att.data;
      else if (att.kind === 'video') extra.video = att.data;
      else if (att.kind === 'voice') extra.audio = { kind: 'audio', src: att.data, dur: att.duration || 0 };
      else extra.file = { name: att.name || 'ملف', src: att.data };
    }
    extra.from = m.mine ? 'me' : 'them';
    extra.text = String(m.text || '');
    return extra;
  }
  function chatRowToV5(conv, grads) {
    var p = personToV5(conv.peer || {}, grads) || {};
    return { id: p.pubId, pubId: p.pubId, name: p.name, handle: p.online ? 'متصل الآن' : p.handle,
      photo: p.photo, grad: p.grad, ver: p.ver, blueVer: p.blueVer, verification: p.verification,
      online: p.online, type: 'private', pinned: false,
      last: (conv.lastMessage && conv.lastMessage.text) || '',
      time: clockTime(conv.updatedAt || (conv.lastMessage && conv.lastMessage.at)),
      unread: +conv.unread || 0, isFriend: !!conv.isFriend,
      blockedByMe: !!conv.blockedByMe, canChat: conv.canChat };
  }
  function notificationToV5(n) {
    var icon = 'bell', color = '#1D9BF0', bg = 'rgba(29,155,240,.14)';
    var t = String(n.type || '');
    if (/challenge|honor|certificate|win/.test(t)) { icon = 'trophy'; color = '#F5B301'; bg = 'rgba(245,179,1,.15)'; }
    else if (/post|story|follow|friend|chat/.test(t)) { icon = 'heart'; color = '#E91E63'; bg = 'rgba(233,30,99,.14)'; }
    else if (/content|section|broadcast/.test(t)) { icon = 'book'; }
    else if (/verification|points|gift/.test(t)) { icon = 'crown'; color = '#F5B301'; bg = 'rgba(245,179,1,.15)'; }
    return { id: String(n.id), type: t, icon: icon, color: color, bg: bg,
      title: String(n.title || ''), body: String(n.body || ''), time: relTime(n.at),
      at: n.at, read: !!n.read, link: n.link || null,
      actor: n.actor ? personToV5(n.actor) : null };
  }
  function heroToV5(u, grads) {
    var p = personToV5(u, grads) || {};
    return { id: p.pubId, pubId: p.pubId, name: p.name, handle: p.handle, photo: p.photo,
      grad: p.grad, ver: p.ver, blueVer: p.blueVer, verification: p.verification,
      pts: +u.points || 0, exams: +u.exams || 0, title: p.title, isMe: !!u.isMe,
      correctToday: +u.correctToday || 0, correctWeek: +u.correctWeek || 0,
      correctMonth: +u.correctMonth || 0 };
  }
  function profileToV5(prof, grads) {
    var p = personToV5(prof, grads) || {};
    var stats = prof.stats || {};
    return { pubId: p.pubId, name: p.name, handle: p.handle, photo: p.photo, cover: p.cover,
      grad: p.grad, ver: p.ver, blueVer: p.blueVer, verification: p.verification,
      private: !!prof.profileHidden, pointsHidden: !!prof.pointsHidden,
      pts: +(stats.points !== undefined ? stats.points : prof.points) || 0,
      theme: 'default', frame: 'none',
      followers: (prof.followers && prof.followers.count) || 0,
      following: (prof.following && prof.following.count) ||
        prof.followingCount || 0,
      followersPeople: ((prof.followers && prof.followers.people) || []).map(function (x) { return personToV5(x, grads); }),
      followingPeople: ((prof.following && prof.following.people) || []).map(function (x) { return personToV5(x, grads); }),
      isFollowing: !!prof.isFollowing, isMe: !!prof.isMe, isFriend: !!prof.isFriend,
      friendRequestIn: !!prof.friendRequestIn, friendRequestOut: !!prof.friendRequestOut,
      blockedByMe: !!prof.blockedByMe, canChat: !!prof.canChat,
      acceptMessages: !!prof.acceptMessages, bio: String(prof.bio || ''),
      branch: p.branch, track: p.track, title: p.title, joinedAt: prof.joinedAt || 0,
      stats: stats, titles: prof.titles || [], achievements: prof.achievements || [],
      rating: prof.rating || null, recentChallenges: prof.recentChallenges || [],
      challengeStats: prof.challengeStats || { wins: 0, losses: 0, draws: 0 },
      posts: (prof.posts || []).map(function (x) { return postToV5(x, grads); }),
      stories: (prof.stories || []), _raw: sanitizeRaw(prof) };
  }
  function dataUrlParts(dataUrl) {
    var m = /^data:([^;,]+)(?:;[^,]*)?;base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ''));
    return m ? { mimeType: m[1], data: m[2] } : null;
  }
  function parseSseChunk(buffer, onEvent) {
    var parts = String(buffer).split('\n'), rest = parts.pop();
    parts.forEach(function (line) {
      line = line.trim();
      if (line.indexOf('data:') !== 0) return;
      var raw = line.slice(5).trim();
      if (!raw || raw === '[DONE]') return;
      try { onEvent(JSON.parse(raw)); } catch (e) { /* partial line */ }
    });
    return rest;
  }

  /* ---------------- API client (mirrors li public/app.js) ---------------- */
  function memoryStorage() {
    var m = {};
    return { get: function (k, d) { return k in m ? m[k] : d; },
      set: function (k, v) { m[k] = v; } };
  }
  function browserStorage() {
    return {
      get: function (k, d) { try { var v = localStorage.getItem('qbank_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
      set: function (k, v) { try { localStorage.setItem('qbank_' + k, JSON.stringify(v)); } catch (e) {} }
    };
  }
  var CACHE_TTL = function (path) {
    return /^\/api\/(social\/posts|social\/stories|chat$|leaderboard|profile\?|notifications)/.test(path) ? 20000 : 0;
  };
  function createClient(opts) {
    opts = opts || {};
    var fetchFn = opts.fetch || (typeof fetch !== 'undefined' ? fetch.bind(globalThis) : null);
    var store = opts.storage || (typeof localStorage !== 'undefined' ? browserStorage() : memoryStorage());
    var cache = new Map(), inflight = new Map();
    var deviceId = opts.deviceId || store.get('deviceId', '');
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(deviceId || '')) {
      deviceId = 'qg-' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      store.set('deviceId', deviceId);
    }
    function headers(extra) {
      var h = { 'x-qbank-device': deviceId };
      var tok = store.get('sessionToken', '');
      if (tok) h['x-qbank-session'] = tok;
      return Object.assign(h, extra || {});
    }
    function apiOnce(path, o) {
      o = o || {};
      o.headers = headers(o.headers);
      return fetchFn(path, o).then(function (r) {
        return r.json().catch(function () { return null; }).then(function (data) {
          if (!r.ok) {
            var err = new Error((data && data.error) || 'حصلت مشكلة، حاول تاني');
            err.status = r.status; err.data = data; throw err;
          }
          return data;
        });
      });
    }
    function api(path, o) {
      o = o || {};
      var method = String(o.method || 'GET').toUpperCase();
      if (method !== 'GET') cache.clear();
      if (method === 'GET' && !o.body) {
        var ttl = CACHE_TTL(path), hit = ttl && cache.get(path);
        if (hit && Date.now() - hit.at < ttl) return Promise.resolve(hit.data);
        if (inflight.has(path)) return inflight.get(path);
        var p = apiOnce(path, o).then(function (data) {
          if (ttl) cache.set(path, { at: Date.now(), data: data });
          return data;
        }).finally(function () { inflight.delete(path); });
        inflight.set(path, p);
        return p;
      }
      return apiOnce(path, o);
    }
    function post(path, body) {
      return api(path, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {}) });
    }
    /* SSE for /api/ai-teacher/chat and /api/jesko/chat ({stream:true}).
       Events: {type:'status'|'delta',text} then {type:'final',reply,...}
       or {type:'error',error,...}. Falls back to plain JSON reply. */
    function stream(path, body, onEvent) {
      return fetchFn(path, { method: 'POST',
        headers: headers({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(Object.assign({}, body, { stream: true })) })
        .then(function (r) {
          var ct = (r.headers && r.headers.get && r.headers.get('content-type')) || '';
          if (!r.ok || ct.indexOf('text/event-stream') < 0 || !r.body || !r.body.getReader) {
            return r.json().catch(function () { return null; }).then(function (data) {
              if (!r.ok) { var e = new Error((data && data.error) || 'حصلت مشكلة'); e.status = r.status; e.data = data; throw e; }
              return data;
            });
          }
          var reader = r.body.getReader(), dec = new TextDecoder(), buf = '', final = null;
          function pump() {
            return reader.read().then(function (res) {
              if (res.done) return final;
              buf += dec.decode(res.value, { stream: true });
              buf = parseSseChunk(buf, function (ev) {
                if (ev.type === 'final') final = ev;
                if (ev.type === 'error') { var e = new Error(ev.error || 'حصلت مشكلة'); e.data = ev; throw e; }
                if (onEvent) onEvent(ev);
              });
              return pump();
            });
          }
          return pump();
        });
    }
    return { api: api, post: post, stream: stream, store: store,
      deviceId: deviceId, headers: headers, clearCache: function () { cache.clear(); } };
  }

  /* ---------------- adapter bound to v5 globals ---------------- */
  function createAdapter(opts) {
    opts = opts || {};
    var G = opts.globals || (typeof window !== 'undefined' ? window : globalThis);
    var client = opts.client || createClient(opts);
    var grads = function () { return G.GRADS || GRADS_FALLBACK; };
    var state = {
      me: null, session: null, profile: null, owner: false,
      people: {}, posts: {}, chats: {}, storyGroups: [], friends: null,
      notifications: [], announcements: null, honors: null, leaderboard: null,
      assistants: {}, loaded: {}, polling: null, heartbeat: null, busy: {}
    };
    function S() { return G.S; }
    function esc(s) { return G.esc ? G.esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function toast(m) { if (G.toast) G.toast(m); }
    function render(keep) { if (G.render) G.render(keep !== false); annotate(); }
    function fail(e) { toast((e && e.message) || 'حصلت مشكلة، حاول تاني'); return null; }
    function remember(person) {
      if (person && person.pubId) state.people[person.pubId] = person;
      return person;
    }
    function badgeHTML(person) {
      var v = person && (person.verification || verificationOf(person));
      if (!v) return '';
      if (typeof G.QG_VERIFIED_RENDERER === 'function') return G.QG_VERIFIED_RENDERER(person);
      return G.verified ? G.verified(badgeColor(v)) : '';
    }

    /* ----- session / account ----- */
    function initData() {
      if (typeof opts.getInitData === 'function') return opts.getInitData() || '';
      try { return (G.Telegram && G.Telegram.WebApp && G.Telegram.WebApp.initData) || ''; }
      catch (e) { return ''; }
    }
    function applyMe(me) {
      if (!me) return;
      state.me = personToV5(Object.assign({}, me, { pubId: me.pubId || (state.profile && state.profile.pubId) || 'me' }), grads());
      state.me.name = me.name || state.me.name;
      state.me.photo = me.photo || state.me.photo;
      state.me.verification = verificationOf(me);
      state.me.ver = !!state.me.verification;
      state.owner = isOwnerPerson(me);
      remember(state.me);
      var s = S();
      if (s) {
        s.qgMe = state.me;
        if (me.photo) s.userAvatarImg = me.photo;
        /* premium is a subscription flag only — it must never verify. */
        if (opts.premium !== undefined) s.premium = !!opts.premium;
      }
    }
    function loadSession(heartbeat) {
      var meIn = opts.me || {};
      var anon = client.store.get('anon', '');
      if (!meIn.id && !anon) { anon = 'anon-' + Math.random().toString(36).slice(2, 12); client.store.set('anon', anon); }
      return client.post('/api/session', {
        tg_id: meIn.id || '', anon_id: meIn.id ? '' : anon,
        name: meIn.name || '', username: meIn.username || '',
        initData: initData(), heartbeat: !!heartbeat
      }).then(function (d) {
        state.session = d;
        if (d && d.session) client.store.set('sessionToken', d.session);
        if (d && d.me) applyMe(d.me);
        if (S()) {
          S().qgNotificationsUnread = d.notificationsUnread || 0;
          S().qgChatUnread = d.chatUnread || 0;
          S().qgAcceptMessages = !!d.acceptMessages;
          S().qgNotifyBot = d.notifyBot !== false;
        }
        return d;
      });
    }
    function appLoginRequest(identifier) { return client.post('/api/app-login/request', { identifier: identifier }); }
    function appLoginVerify(identifier, code) {
      return client.post('/api/app-login/verify',
        { identifier: identifier, code: code, deviceId: client.deviceId })
        .then(function (d) {
          if (d.session) client.store.set('sessionToken', d.session);
          if (d.me) applyMe(d.me);
          return d;
        });
    }
    function appLogout() {
      return client.post('/api/app-login/logout', {}).then(function (d) {
        client.store.set('sessionToken', ''); client.store.set('appLogin', null);
        return d;
      });
    }
    function loadAccount() {
      return client.api('/api/profile').then(function (prof) {
        state.profile = prof;
        applyMe(Object.assign({}, prof, { pubId: prof.pubId }));
        var s = S();
        if (s) {
          s.points = +prof.points || 0;
          s.duelWins = (prof.challengeStats || {}).wins || 0;
          s.duelLosses = (prof.challengeStats || {}).losses || 0;
          if (prof.cover) s.coverImg = prof.cover;
          s.qgProfile = prof;
          s.qgBlocked = prof.blocked || [];
          (prof.blocked || []).forEach(function (b) {
            s.blockedAuthors = s.blockedAuthors || {}; s.blockedAuthors[b.name] = b.pubId;
          });
        }
        mergePosts((prof.posts || []).concat(prof.savedPosts || []));
        state.loaded.account = Date.now();
        return prof;
      });
    }
    function updateProfile(patch) {
      /* Whitelist: verification / points / username can never be sent. */
      var allowed = ['displayName', 'name', 'bio', 'branch', 'track', 'gender', 'photo',
        'cover', 'photoClear', 'coverClear', 'photoManual', 'useTelegramProfile',
        'acceptMessages', 'privacyPrefs', 'profileVideo'];
      var body = {};
      allowed.forEach(function (k) { if (patch && patch[k] !== undefined) body[k] = patch[k]; });
      if (body.nameEffect !== undefined) delete body.nameEffect;
      return client.post('/api/profile', body).then(function (d) {
        if (d.profile) applyMe(d.profile);
        return loadAccount().then(function () { return d; });
      });
    }

    /* ----- posts ----- */
    function mergePosts(rawList) {
      var mapped = (rawList || []).map(function (p) { return postToV5(p, grads()); });
      mapped.forEach(function (p) {
        state.posts[p.id] = p; remember(personToV5(p._raw.author || {}, grads()));
        var s = S();
        if (s) {
          s.liked = s.liked || {}; s.reposted = s.reposted || {}; s.savedPosts = s.savedPosts || {};
          s.liked[p.id] = p.myLiked; s.reposted[p.id] = p.myReposted; s.savedPosts[p.id] = p.mySaved;
        }
      });
      return mapped;
    }
    function setFeed(rawList) {
      var mapped = mergePosts(rawList);
      G.POSTS = mapped;
      return mapped;
    }
    function loadPosts(mode) {
      return client.api('/api/social/posts?mode=' + (mode === 'following' ? 'following' : 'all'))
        .then(function (d) { if (d.me) remember(personToV5(d.me, grads())); return setFeed(d.posts || []); });
    }
    function loadPost(id) {
      return client.api('/api/social/posts/' + encodeURIComponent(id)).then(function (d) {
        var p = mergePosts([d.post])[0];
        var i = (G.POSTS || []).findIndex(function (x) { return x.id === p.id; });
        if (i >= 0) G.POSTS[i] = p; else G.POSTS = [p].concat(G.POSTS || []);
        return p;
      });
    }
    function replacePost(raw) {
      var p = mergePosts([raw])[0];
      var i = (G.POSTS || []).findIndex(function (x) { return x.id === p.id; });
      if (i >= 0) G.POSTS[i] = p;
      if (S() && S().profileUser && S().profileUser.posts) {
        var j = S().profileUser.posts.findIndex(function (x) { return x.id === p.id; });
        if (j >= 0) S().profileUser.posts[j] = p;
      }
      return p;
    }
    function postAction(id, action, body) {
      return client.post('/api/social/posts/' + encodeURIComponent(id) + '/' + action, body || {})
        .then(function (d) { if (d.post) replacePost(d.post); render(true); return d; })
        .catch(fail);
    }
    function createPost(payload) {
      return client.post('/api/social/posts', payload).then(function (d) {
        var p = mergePosts([d.post])[0];
        G.POSTS = [p].concat((G.POSTS || []).filter(function (x) { return x.id !== p.id; }));
        return p;
      });
    }
    function commentOnPost(id, text, extra) {
      return client.post('/api/social/posts/' + encodeURIComponent(id) + '/comments',
        Object.assign({ text: text || '' }, extra || {}))
        .then(function (d) { if (d.post) replacePost(d.post); render(true); return d; })
        .catch(fail);
    }

    /* ----- stories ----- */
    function loadStories() {
      return client.api('/api/social/stories').then(function (d) {
        state.storyGroups = (d.groups || []).map(function (g) { return storyGroupToV5(g, grads()); });
        state.storyGroups.forEach(function (g) { remember(g.author); });
        return state.storyGroups;
      });
    }
    function createStory(text, imageDataUrl, audience) {
      return client.post('/api/social/stories',
        { text: String(text || '').slice(0, 180), image: imageDataUrl || '',
          audience: audience === 'close' ? 'close' : 'story' })
        .then(function (d) { return loadStories().then(function () { return d; }); });
    }
    function storyAction(id, action, body) {
      return client.post('/api/social/stories/' + encodeURIComponent(id) + '/' + action, body || {})
        .then(function (d) { return loadStories().then(function () { return d; }); })
        .catch(fail);
    }

    /* ----- heroes / honors ----- */
    function loadHeroes() {
      return Promise.all([
        client.api('/api/leaderboard'),
        client.api('/api/honors/today').catch(function () { return null; })
      ]).then(function (res) {
        state.leaderboard = res[0]; state.honors = res[1];
        G.HEROES = (res[0].top || []).map(function (u) { var h = heroToV5(u, grads()); remember(h); return h; });
        return G.HEROES;
      });
    }

    /* ----- profile / follow / gift ----- */
    function loadProfile(pub) {
      if (pub === 'cookie' && !state.owner) return Promise.reject(new Error('الملف الشخصي غير موجود'));
      return client.api('/api/profile?pub=' + encodeURIComponent(pub)).then(function (prof) {
        var mapped = profileToV5(prof, grads());
        remember(mapped);
        mergePosts(prof.posts || []);
        if (S()) {
          S().profileUser = mapped;
          S().following = S().following || {};
          S().following[mapped.pubId] = mapped.isFollowing;
          /* v5 keys follow by handle — keep both, handle is never a username */
          if (mapped.handle) S().following[mapped.handle] = mapped.isFollowing;
        }
        return mapped;
      });
    }
    function setFollow(pub, following) {
      if (pub === 'cookie' && !state.owner) return Promise.reject(new Error('الطالب ده مش موجود'));
      return client.post('/api/social/follow', { pubId: pub, following: !!following })
        .then(function (d) {
          if (S() && S().profileUser && S().profileUser.pubId === pub) {
            S().profileUser.isFollowing = d.isFollowing;
            if (d.followers) S().profileUser.followers = d.followers.count;
          }
          render(true); return d;
        }).catch(fail);
    }
    function loadFollowList(pub, kind) {
      return client.api('/api/social/follow-list?pub=' + encodeURIComponent(pub) +
        '&kind=' + (kind === 'following' ? 'following' : 'followers'))
        .then(function (d) {
          d.people = (d.people || []).map(function (p) { return remember(personToV5(p, grads())); });
          return d;
        });
    }
    function giftPoints(pub, amount) {
      return client.post('/api/social/gift', { pubId: pub, amount: amount })
        .then(function (d) { if (S()) S().points = d.points; toast('أهديت ' + amount + ' نقطة'); render(true); return d; })
        .catch(fail);
    }

    /* ----- friends ----- */
    function applyFriends(d) {
      state.friends = d;
      ['friends', 'requestsIn', 'requestsOut'].forEach(function (k) {
        (d[k] || []).forEach(function (p) { remember(personToV5(p, grads())); });
      });
      return d;
    }
    function loadFriends() { return client.api('/api/friends').then(applyFriends); }
    function friendAction(action, body) {
      return client.post('/api/friends/' + action, body || {})
        .then(function (d) { applyFriends(d); render(true); return d; }).catch(fail);
    }

    /* ----- notifications ----- */
    function loadNotifications(limit) {
      return client.api('/api/notifications?limit=' + (limit || 80)).then(function (d) {
        state.notifications = (d.notifications || []).map(notificationToV5);
        G.NOTIFS = state.notifications;
        if (S()) {
          S().qgNotificationsUnread = d.unread || 0;
          S().qgChatUnread = d.chatUnread || 0;
          S().qgNotifyBot = d.notifyBot !== false;
          S().qgAnnouncementsVerification = d.announcementsVerification || null;
        }
        return d;
      });
    }
    function markNotificationRead(id) {
      return client.post('/api/notifications/read', id ? { id: id } : { all: true })
        .then(function (d) {
          state.notifications.forEach(function (n) { if (!id || n.id === id) n.read = true; });
          if (S()) S().qgNotificationsUnread = d.unread || 0;
          return d;
        }).catch(fail);
    }

    /* ----- chats ----- */
    function assistantRow(id, name, handle, icon, grad, verification, last) {
      var v = verificationOf({ verification: verification });
      return { id: id, pubId: id, name: name, handle: handle, icon: icon, grad: grad,
        photo: '', ver: !!v, blueVer: !!(v && BLUE_BADGES[v.badgeType]), verification: v,
        type: 'private', pinned: true, last: last || handle, time: 'الآن', unread: 0,
        assistant: id };
    }
    function applyChatList(d) {
      state.announcements = d.announcements || null;
      if (d.me) applyMe(Object.assign({}, d.me, { pubId: d.me.pubId }));
      var rows = (d.conversations || []).map(function (c) { return chatRowToV5(c, grads()); })
        .filter(function (r) { return r.pubId !== 'cookie' || state.owner; });
      var seen = {};
      rows.forEach(function (r) { seen[r.pubId] = 1; remember(r); state.chats[r.pubId] = r; });
      var pinned = [];
      var ann = d.announcements;
      if (ann && (ann.total || ann.latest)) {
        pinned.push({ id: 'announcements', pubId: 'announcements', name: 'إعلانات QuizGiant',
          handle: 'إعلانات QuizGiant الرسمية وإشعاراتك', icon: 'send',
          grad: 'linear-gradient(135deg,#2196F3,#38BDF8)',
          ver: !!ann.verification, blueVer: true, verification: ann.verification,
          type: 'channel', pinned: true,
          last: (ann.latest && (ann.latest.title || ann.latest.body)) || 'إعلانات QuizGiant الرسمية',
          time: ann.latest ? clockTime(ann.latest.at) : '', unread: ann.unread || 0 });
      }
      var ab = state.assistants.abqarino;
      if (!seen.abqarino) pinned.push(assistantRow('abqarino',
        (ab && ab.name) || 'عبقرينو', 'مساعد QuizGiant — اسألني أو تحداني', 'bot',
        grads()[1], ab && ab.verification, 'اسألني أي سؤال عن المذاكرة'));
      if (state.owner && canShowCookie(state.me) && !seen.cookie) {
        var ck = state.assistants.cookie;
        pinned.push(assistantRow('cookie', (ck && ck.name) || 'كوكي',
          'خاصة بسيف فقط', 'sparkles', grads()[3], ck && ck.verification, 'كلميني يا سيف'));
      }
      var suggested = (d.suggested || []).map(function (p) { return personToV5(p, grads()); })
        .filter(function (p) {
          return p.pubId && !seen[p.pubId] && p.pubId !== 'abqarino' &&
            (p.pubId !== 'cookie' || state.owner);
        });
      suggested.forEach(remember);
      state.suggested = suggested;
      state.storyGroups = (d.storyGroups || []).map(function (g) { return storyGroupToV5(g, grads()); });
      G.CHATS = pinned.concat(rows);
      G.CHATS.forEach(function (r) { state.chats[r.pubId] = r; });
      /* ONLINE feeds v5 suggested/story rings; name+photo only. */
      G.ONLINE = suggested.concat((d.friends || []).map(function (p) { return personToV5(p, grads()); }))
        .filter(function (p, i, arr) { return p.pubId && arr.findIndex(function (x) { return x.pubId === p.pubId; }) === i; });
      if (S()) {
        S().qgChatUnread = d.unreadTotal || 0;
        S().qgAcceptMessages = !!d.acceptMessages;
      }
      return d;
    }
    function loadChats() { return client.api('/api/chat').then(applyChatList); }
    function loadThread(pub) {
      if (pub === 'cookie' && !state.owner) return Promise.reject(new Error('كوكي خاصة بسيف بس'));
      if (pub === 'announcements') {
        return loadNotifications(80).then(function () {
          var msgs = state.notifications
            .filter(function (n) { return n.type === 'broadcast' || /^content_/.test(n.type) || /^section_/.test(n.type); })
            .slice().reverse()
            .map(function (n) { return { id: n.id, from: 'them', text: (n.title + (n.body ? '\n' + n.body : '')), reactions: {}, myReaction: null, at: n.at }; });
          G.CHAT_MSGS = G.CHAT_MSGS || {}; G.CHAT_MSGS.announcements = msgs;
          return { messages: msgs };
        });
      }
      if (pub === 'abqarino' || pub === 'jesko') {
        G.CHAT_MSGS = G.CHAT_MSGS || {};
        if (!G.CHAT_MSGS[pub] || !G.CHAT_MSGS[pub].length) {
          G.CHAT_MSGS[pub] = [{ id: pub + '-hello', from: 'them', reactions: {}, myReaction: null,
            text: pub === 'jesko'
              ? 'أهلًا بيك، أنا Jesko Ai. ابعت السؤال نص أو صورة وهحله معاك خطوة خطوة.'
              : 'أهلًا بيك، أنا عبقرينو. اسألني في أي درس أو تحداني.' }];
        }
        return Promise.resolve({ messages: G.CHAT_MSGS[pub] });
      }
      return client.api('/api/chat/' + encodeURIComponent(pub)).then(function (d) {
        G.CHAT_MSGS = G.CHAT_MSGS || {};
        G.CHAT_MSGS[pub] = (d.messages || []).map(messageToV5);
        if (d.peer) remember(personToV5(d.peer, grads()));
        if (S()) S().qgThreadMeta = d;
        return d;
      });
    }
    function openThread(pub) {
      var row = state.chats[pub] || (G.CHATS || []).filter(function (c) { return c.id === pub; })[0];
      if (!row) {
        var p = state.people[pub];
        row = p ? { id: pub, pubId: pub, name: p.name, handle: p.handle, photo: p.photo,
          grad: p.grad, ver: p.ver, blueVer: p.blueVer, verification: p.verification,
          type: 'private', last: '', time: '', unread: 0 } : null;
        if (row) { G.CHATS = [row].concat(G.CHATS || []); state.chats[pub] = row; }
      }
      if (G.openChat) G.openChat(pub); else if (S()) { S().chatWith = pub; S().view = 'chats'; render(); }
      return loadThread(pub).then(function () { render(true); startThreadPolling(pub); })
        .catch(fail);
    }
    function startThreadPolling(pub) {
      stopThreadPolling();
      if (typeof setInterval === 'undefined' || opts.poll === false) return;
      state.polling = setInterval(function () {
        var s = S();
        if (!s || s.view !== 'chats' || s.chatWith !== pub) { stopThreadPolling(); return; }
        if (typeof document !== 'undefined' && document.hidden) return;
        if (pub === 'abqarino' || pub === 'jesko' || pub === 'announcements') return;
        loadThread(pub).then(function () { render(true); }).catch(function () {});
      }, opts.pollMs || 5000);
    }
    function stopThreadPolling() { if (state.polling) clearInterval(state.polling); state.polling = null; }

    /* ----- media helpers ----- */
    function blobToDataUrl(src) {
      if (!src) return Promise.resolve('');
      if (String(src).indexOf('data:') === 0) return Promise.resolve(src);
      return fetch(src).then(function (r) { return r.blob(); }).then(function (blob) {
        return new Promise(function (resolve, reject) {
          var fr = new FileReader();
          fr.onload = function () { resolve(fr.result); };
          fr.onerror = reject; fr.readAsDataURL(blob);
        });
      });
    }
    function compressImage(dataUrl, maxBytes) {
      if (!dataUrl || typeof document === 'undefined') return Promise.resolve(dataUrl || '');
      if (dataUrl.length * 0.75 <= maxBytes) return Promise.resolve(dataUrl);
      return new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, 1280 / Math.max(img.width, img.height, 1));
          var out = dataUrl;
          for (var i = 0; i < 6; i++) {
            var c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.width * scale));
            c.height = Math.max(1, Math.round(img.height * scale));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            out = c.toDataURL('image/jpeg', 0.82 - i * 0.08);
            if (out.length * 0.75 <= maxBytes) break;
            scale *= 0.75;
          }
          resolve(out);
        };
        img.onerror = function () { resolve(dataUrl); };
        img.src = dataUrl;
      });
    }
    function attachToChatAttachment(attach) {
      if (!attach) return Promise.resolve(null);
      return blobToDataUrl(attach.src).then(function (dataUrl) {
        if (!dataUrl) return null;
        var parts = dataUrlParts(dataUrl);
        var type = attach.type || (parts && parts.mimeType) ||
          (attach.kind === 'audio' ? 'audio/webm' : attach.kind === 'video' ? 'video/mp4' : 'image/jpeg');
        var prep = attach.kind === 'image' ? compressImage(dataUrl, 650 * 1024) : Promise.resolve(dataUrl);
        return prep.then(function (finalUrl) {
          return { name: attach.name || 'ملف', type: type, data: finalUrl,
            duration: attach.dur || attach.duration || 0 };
        });
      });
    }
    function pushLocal(pub, m) {
      G.CHAT_MSGS = G.CHAT_MSGS || {};
      G.CHAT_MSGS[pub] = G.CHAT_MSGS[pub] || [];
      G.CHAT_MSGS[pub].push(m);
      var row = state.chats[pub];
      if (row) { row.last = m.text || 'مرفق'; row.time = 'الآن'; }
      return m;
    }
    function sendChat(pub, text, attach, replyToId) {
      if (pub === 'cookie' && !state.owner) return Promise.reject(new Error('كوكي خاصة بسيف بس'));
      if (pub === 'announcements') { toast('دي قناة إعلانات للقراءة فقط'); return Promise.resolve(null); }
      if (pub === 'abqarino' || pub === 'jesko') return sendAssistant(pub, text, attach);
      return attachToChatAttachment(attach).then(function (attachment) {
        var optimistic = pushLocal(pub, { id: 'tmp-' + Date.now(), from: 'me', text: text || '',
          reactions: {}, myReaction: null, reply: null,
          img: attachment && /^image\//.test(attachment.type) ? attachment.data : null });
        render(true);
        return client.post('/api/chat/' + encodeURIComponent(pub) + '/send',
          { text: text || '', attachment: attachment, replyToId: replyToId || '' })
          .then(function (d) {
            var msgs = G.CHAT_MSGS[pub] || [];
            var i = msgs.indexOf(optimistic);
            if (i >= 0 && d.message) msgs[i] = messageToV5(d.message);
            if (pub === 'cookie') {
              /* Cookie replies asynchronously server-side; poll the thread. */
              setTimeout(function () { loadThread(pub).then(function () { render(true); }).catch(function () {}); }, 2500);
              setTimeout(function () { loadThread(pub).then(function () { render(true); }).catch(function () {}); }, 7000);
            }
            render(true); return d;
          })
          .catch(function (e) {
            var msgs = G.CHAT_MSGS[pub] || [];
            var i = msgs.indexOf(optimistic); if (i >= 0) msgs.splice(i, 1);
            render(true); throw e;
          });
      });
    }
    function chatAction(pub, action, body) {
      return client.post('/api/chat/' + encodeURIComponent(pub) + '/' + action, body || {})
        .then(function (d) { return loadThread(pub).then(function () { render(true); return d; }); })
        .catch(fail);
    }

    /* ----- assistants: عبقرينو / Jesko Ai / كوكي ----- */
    function loadAssistants() {
      var jobs = [
        client.api('/api/ai-teacher/status').then(function (d) {
          state.assistants.abqarino = { name: d.name || (d.profile && d.profile.name) || 'عبقرينو',
            photo: d.avatarUrl || '', verification: d.profile && d.profile.verification,
            configured: d.configured, remainingText: d.remainingText,
            remainingImage: d.remainingImage, subjects: d.subjects || [] };
        }).catch(function () {}),
        client.api('/api/jesko/status').then(function (d) {
          state.assistants.jesko = { name: 'Jesko Ai', configured: d.configured,
            verification: d.profile && d.profile.verification,
            remainingText: d.remainingText, remainingImage: d.remainingImage,
            subjects: d.subjects || [] };
        }).catch(function () {})
      ];
      if (state.owner) {
        jobs.push(client.api('/api/profile?pub=cookie').then(function (prof) {
          state.assistants.cookie = { name: prof.name || 'كوكي', photo: prof.photo || '',
            verification: prof.verification, canChat: !!prof.canChat,
            cookieEnabled: !!prof.cookieEnabled };
        }).catch(function () {}));
      }
      return Promise.all(jobs).then(function () { return state.assistants; });
    }
    function assistantImages(attach) {
      if (!attach || attach.kind !== 'image') return Promise.resolve([]);
      return blobToDataUrl(attach.src)
        .then(function (u) { return compressImage(u, 900 * 1024); })
        .then(function (u) { var p = dataUrlParts(u); return p ? [p] : []; });
    }
    function sendAssistant(id, text, attach) {
      var s = S() || {};
      var mode = s.qgAssistantMode || 'solve'; /* solve | summarize | vent (abqarino) */
      var subject = s.qgAssistantSubject || 'عام';
      return assistantImages(attach).then(function (images) {
        pushLocal(id, { id: 'tmp-' + Date.now(), from: 'me', text: text || '',
          img: attach && attach.kind === 'image' ? attach.src : null,
          reactions: {}, myReaction: null });
        var pending = pushLocal(id, { id: 'tmp-reply-' + Date.now(), from: 'them',
          text: '…', reactions: {}, myReaction: null });
        render(true);
        var path = id === 'jesko' ? '/api/jesko/chat' : '/api/ai-teacher/chat';
        var body = id === 'jesko'
          ? { message: text || '', subject: subject, images: images }
          : { message: text || '', mode: mode, subject: subject, images: images };
        var lastRender = 0;
        return client.stream(path, body, function (ev) {
          if (ev.type === 'delta' && ev.text) pending.text = ev.text;
          else if (ev.type === 'status' && ev.text && pending.text === '…') pending.text = ev.text;
          else return;
          if (Date.now() - lastRender > 350) { lastRender = Date.now(); render(true); }
        }).then(function (d) {
          pending.text = (d && d.reply) || pending.text;
          pending.id = id + '-' + Date.now();
          if (S()) S().qgAssistantRemaining = d;
          render(true); return d;
        }).catch(function (e) {
          pending.text = e.message || 'المساعد مش متاح دلوقتي، جرب تاني بعد لحظة.';
          render(true); throw e;
        });
      });
    }
    function assistantSession(id, reset) {
      var s = S() || {};
      if (id === 'jesko') return client.post('/api/jesko/session',
        { subject: s.qgAssistantSubject || 'عام', reset: !!reset });
      return client.post('/api/ai-teacher/session',
        { mode: s.qgAssistantMode || 'solve', subject: s.qgAssistantSubject || 'عام', reset: !!reset });
    }
    /* Owner-only controls (UI lives in the owner part; APIs mapped here). */
    function ownerBadge(target, type) {
      if (!state.owner) return Promise.reject(new Error('التوثيق يقدر يتحكم فيه صاحب المنصة بس'));
      var paths = { owner: '/api/owner/badge', cookie: '/api/owner/cookie-badge',
        abqarino: '/api/owner/abqarino-badge', announcements: '/api/owner/announcements-badge',
        jesko: '/api/owner/jesko-badge' };
      if (paths[target]) return client.post(paths[target], { type: type });
      return client.post('/api/owner/user-badge', { pubId: target, type: type });
    }
    function accountAction(action, body) {
      if (action === 'export') return client.api('/api/account/export');
      return client.post('/api/account/' + action, body || {});
    }

    /* ----- view wiring: same v5 markup, real data ----- */
    function avatarHTML(person, size, online) {
      if (person && person.photo) {
        return '<span class="avatar' + (online ? ' online' : '') + '" style="width:' + size +
          'px;height:' + size + 'px;background:' + (person.grad || grads()[1]) +
          '"><img src="' + esc(person.photo) + '" alt=""></span>';
      }
      return G.avatar ? G.avatar((person && person.name) || 'طالب', size,
        (person && person.grad) || grads()[1], online) : '';
    }
    function annotate() {
      if (typeof document === 'undefined') return;
      var s = S();
      /* unread dots in the v5 topbar */
      document.querySelectorAll('.topicons [data-go] .dotbadge').forEach(function (dot) {
        var go = dot.parentElement.getAttribute('data-go');
        var n = go === 'chats' ? (s && s.qgChatUnread) : go === 'notifications' ? (s && s.qgNotificationsUnread) : 0;
        dot.style.display = n ? '' : 'none';
      });
      /* exact author pubId for post profile buttons (names can repeat) */
      document.querySelectorAll('article.post[data-xpost]').forEach(function (art) {
        var post = state.posts[art.getAttribute('data-xpost')];
        if (!post) return;
        art.querySelectorAll('[data-profile]').forEach(function (b) { b.setAttribute('data-qgpub', post.pubId); });
        var av = art.querySelector('.phead .avatar');
        if (av && post.photo && !av.querySelector('img')) {
          av.innerHTML = '<img src="' + esc(post.photo) + '" alt="">';
        }
      });
    }
    function storyRingHTML(g, i) {
      var a = g.author;
      var inner = a.photo
        ? '<img src="' + esc(a.photo) + '" alt="" style="width:100%;height:100%;object-fit:cover">'
        : esc(String(a.name || 'ط').trim().charAt(0));
      return '<button class="v5story" data-qgstorygroup="' + i + '"><span class="v5ring" ' +
        (g.unseen ? '' : 'style="background:var(--chip)"') + '><span style="background:' + a.grad + '">' +
        inner + '</span></span>' + esc(String(a.name || '').split(' ')[0]) + '</button>';
    }
    function chatsListHTML() {
      var rows = G.CHATS || [];
      var pinned = rows.filter(function (c) { return c.pinned; });
      var rest = rows.filter(function (c) { return !c.pinned; });
      function row(c) {
        var av = c.photo ? avatarHTML(c, 56, c.online)
          : '<span class="avatar" style="width:56px;height:56px;background:' + c.grad + '">' +
            (G.ic ? G.ic(c.icon || 'bot', 27) : '') + '</span>';
        return '<button class="v5chatRow" data-qgchatrow="' + esc(c.id) + '">' + av +
          '<span class="grow"><b>' + esc(c.name) + badgeHTML(c) + '</b><span>' + esc(c.last || c.handle || '') +
          '</span></span><span class="v5chatTime">' + esc(c.time || '') +
          (c.unread ? '<span class="v5unread">' + (G.arNum ? G.arNum(c.unread) : c.unread) + '</span>' : '') +
          '</span></button>';
      }
      var h = (G.topbar ? G.topbar(false) : '') + '<main class="page"><div class="pagehead"><h1>المحادثات</h1>' +
        '<button class="headround" data-xact="chat-search-open" aria-label="بحث في المحادثات">' +
        (G.ic ? G.ic('search', 20) : '') + '</button></div>';
      h += '<div class="v5stories"><button class="v5story" data-qg5="story-new">' +
        '<span class="v5ring"><span style="background:var(--chip);color:var(--blue);font-size:30px">+</span></span>حالتك</button>' +
        state.storyGroups.map(storyRingHTML).join('') + '</div>';
      h += pinned.map(row).join('') + rest.map(row).join('');
      if (!rows.length) h += '<div class="empty"><b style="color:var(--text)">لا توجد محادثات بعد</b></div>';
      var suggested = (state.suggested || []).slice(0, 5);
      if (suggested.length) {
        h += '<div class="sec">مقترح</div>' + suggested.map(function (u) {
          return '<div class="v5chatRow">' + avatarHTML(u, 56, u.online) +
            '<span class="grow"><b>' + esc(u.name) + badgeHTML(u) + '</b><span>' +
            esc(u.handle || 'من بنك الأسئلة') + '</span></span>' +
            '<button class="v5state" data-qgsuggest="' + esc(u.pubId) + '">دردشة</button></div>';
        }).join('');
      }
      h += '</main><button class="v5fab" data-xact="chat-new-open" aria-label="محادثة جديدة">' +
        (G.ic ? G.ic('send', 25) : '') + '</button>';
      return h;
    }
    function friendsHTML() {
      var d = state.friends;
      var h = (G.topbar ? G.topbar(false) : '') + '<main class="page">' +
        (G.backHead ? G.backHead('الأصدقاء والمتابعة', 'طلبات بالموافقة', 'home') : '<h1>الأصدقاء</h1>');
      if (!d) return h + '<div class="empty"><b style="color:var(--text)">بنجهّز أصدقائك…</b></div></main>';
      function personRow(p, actions) {
        var v = personToV5(p, grads());
        return '<div class="row">' + avatarHTML(v, 50, v.online) +
          '<span class="grow"><span class="name" style="display:flex;align-items:center;gap:5px">' +
          esc(v.name) + badgeHTML(v) + '</span><span class="meta">' +
          esc(v.online ? 'متصل الآن' : (v.title || '')) + '</span></span>' + actions + '</div>';
      }
      h += '<div class="card" style="margin-bottom:12px"><b>كودك الشخصي: ' + esc(d.me.friendCode || '') +
        '</b><p class="sub">ابعت الكود أو رابط الأصدقاء لصاحبك. اللي بيظهر لصحابك: اسمك وصورتك بس.</p>' +
        '<div style="display:flex;gap:8px"><input class="input" id="qgFriendCode" placeholder="كود صاحبك أو رابطه" style="flex:1">' +
        '<button class="btn" data-qgfriendadd="1">إضافة</button></div></div>';
      if ((d.requestsIn || []).length) {
        h += '<div class="sec">طلبات واردة</div>' + d.requestsIn.map(function (p) {
          return personRow(p, '<button class="btn" data-qgfriendrespond="' + esc(p.pubId) + '" data-qgaccept="1">قبول</button>' +
            '<button class="btn ghost" data-qgfriendrespond="' + esc(p.pubId) + '" data-qgaccept="0">رفض</button>');
        }).join('');
      }
      if ((d.requestsOut || []).length) {
        h += '<div class="sec">طلبات مرسلة</div>' + d.requestsOut.map(function (p) {
          return personRow(p, '<button class="btn ghost" data-qgfriendcancel="' + esc(p.pubId) + '">إلغاء الطلب</button>');
        }).join('');
      }
      h += '<div class="sec">أصدقائي (' + (G.arNum ? G.arNum(d.count || 0) : d.count) + ')</div>';
      h += (d.friends || []).length ? d.friends.map(function (p) {
        return personRow(p, '<button class="btn" data-qgchatrow="' + esc(p.pubId) + '">دردشة</button>' +
          '<button class="btn ghost" data-qgfriendremove="' + esc(p.pubId) + '">إزالة</button>');
      }).join('') : '<div class="empty"><b style="color:var(--text)">لسه ما عندكش أصدقاء</b><div>ابعت كودك لصاحبك أو ضيفه بكوده.</div></div>';
      return h + '</main>';
    }
    function assistantsHTML() {
      var ab = state.assistants.abqarino || {}, je = state.assistants.jesko || {};
      function row(id, name, meta, icon, color, bg, verification) {
        return '<button class="row" data-qgchatrow="' + id + '"><span class="squircle" style="background:' +
          bg + ';color:' + color + '">' + (G.ic ? G.ic(icon, 23) : '') + '</span>' +
          '<span class="grow"><span class="name" style="display:flex;align-items:center;gap:5px">' +
          esc(name) + badgeHTML({ verification: verification }) + '</span>' +
          '<span class="meta">' + esc(meta) + '</span></span><span class="chev">' +
          (G.ic ? G.ic('chevL', 19) : '') + '</span></button>';
      }
      var h = (G.topbar ? G.topbar(false) : '') + '<main class="page">' +
        (G.backHead ? G.backHead('المساعدون', state.owner ? 'عبقرينو وJesko Ai وكوكي' : 'عبقرينو وJesko Ai', 'home') : '');
      h += row('abqarino', ab.name || 'عبقرينو',
        'شرح وحل وصور وفضفضة وتحدي • ٢٠ نص + ١٠ صور يوميًا', 'bot', '#1D9BF0',
        'rgba(29,155,240,.15)', ab.verification);
      h += row('jesko', 'Jesko Ai', 'متخصص حل الأسئلة نص وصورة', 'sparkles', '#C084FC',
        'rgba(192,132,252,.16)', je.verification);
      if (state.owner && canShowCookie(state.me)) {
        var ck = state.assistants.cookie || {};
        h += row('cookie', ck.name || 'كوكي', 'خاصة بسيف فقط', 'sparkles', '#F5B301',
          'rgba(245,179,1,.15)', ck.verification);
      }
      return h + '</main>';
    }
    function notificationsHTML() {
      var h = (G.topbar ? G.topbar(false) : '') + '<main class="page">' +
        (G.backHead ? G.backHead('الإشعارات', '', 'home') : '<h1>الإشعارات</h1>');
      if (!state.notifications.length) {
        return h + '<div class="empty"><div class="big">' + (G.ic ? G.ic('bell', 34) : '') +
          '</div><b style="color:var(--text)">لا توجد إشعارات بعد</b></div></main>';
      }
      h += state.notifications.map(function (n) {
        return '<button class="row" data-qgnotif="' + esc(n.id) + '" style="width:100%;text-align:right' +
          (n.read ? ';opacity:.72' : '') + '"><span class="squircle" style="background:' + n.bg +
          ';color:' + n.color + '">' + (G.ic ? G.ic(n.icon, 23) : '') + '</span>' +
          '<span class="grow"><span class="name">' + esc(n.title) + '</span><br><span class="meta">' +
          esc(n.body) + '</span></span><span class="meta">' + esc(n.time) + '</span></button>';
      }).join('');
      return h + '</main>';
    }
    /* Strip v5 mock identity / premium-verification copy without touching
       layout: real name, branch/track instead of @handle, real counts. */
    function fixAccountHTML(html) {
      var me = state.me || {}, prof = state.profile || {};
      html = html.replace(/>زائر/g, '>' + esc(me.name || 'طالب'));
      html = html.replace(/@guest • (حساب مميز موثّق|حساب زائر)/g,
        esc(me.handle || prof.branch || 'طالب QuizGiant'));
      html = html.replace(/حساب مميز موثّق/g, 'حساب مميز');
      html = html.replace(/حساب زائر — اشترك للتوثيق/g, 'حساب QuizGiant');
      html = html.replace(/افتح جميع الأسئلة والمميزات والتوثيق الذهبي/g, 'افتح جميع الأسئلة والمميزات');
      html = html.replace(/علامة التوثيق الذهبية جنب اسمك/g, 'مزايا الاشتراك حسب خطتك');
      if (prof.followers || prof.following) {
        var following = (prof.following && prof.following.count) || prof.followingCount || 0;
        var followers = (prof.followers && prof.followers.count) || 0;
        html = html.replace(/(<b>)٠(<\/b><span>المتابَعون<\/span>)/, '$1' + (G.arNum ? G.arNum(following) : following) + '$2');
        html = html.replace(/(<b>)٠(<\/b><span>المتابِعون<\/span>)/, '$1' + (G.arNum ? G.arNum(followers) : followers) + '$2');
      }
      if (prof.level && prof.level.level) {
        html = html.replace(/(<span>المستوى<\/span>)/, '$1');
        html = html.replace(/(<div><b>)[٠-٩0-9]+(<\/b><span>المستوى<\/span>)/,
          '$1' + (G.arNum ? G.arNum(prof.level.level) : prof.level.level) + '$2');
      }
      if (S() && S().accountTab === 'gifts' && Array.isArray(prof.giftTransactions)) {
        var gifts = prof.giftTransactions.length ? prof.giftTransactions.map(function (t) {
          var other = t.other ? personToV5(t.other, grads()) : null;
          return '<div class="row">' + avatarHTML(other, 46) +
            '<span class="grow"><span class="name">' + esc(other ? other.name : 'طالب') + '</span>' +
            '<span class="meta">' + (t.sent ? 'أهديت' : 'وصلك') + ' • ' + esc(relTime(t.at)) + '</span></span>' +
            '<b>' + (t.sent ? '−' : '+') + (G.arNum ? G.arNum(t.amount) : t.amount) + '</b></div>';
        }).join('') : '<div class="empty"><b style="color:var(--text)">لا توجد هدايا نقاط بعد</b></div>';
        html = html.replace(/<div class="grid2">[\s\S]*?<\/div>(?=<\/main>)/, gifts);
      }
      /* Premium must not render a verification badge next to the name. */
      if (!me.verification) {
        html = html.replace(/(<h1[^>]*>[^<]*)(<svg class="verified"[\s\S]*?<\/svg>)/, '$1');
      }
      return html;
    }
    function fixProfileHTML(html) {
      var u = S() && S().profileUser;
      if (!u) return html;
      html = html.replace(/<div class="sub" dir="ltr"[^>]*>@[^<]*<\/div>/g,
        u.handle ? '<div class="sub">' + esc(u.handle) + '</div>' : '');
      html = html.replace(/تابعه عشان تشوف منشوراته وتحدياته/g, 'الملف ده خاص حسب إعدادات صاحبه');
      if (!u.verification) html = html.replace(/(<h1[^>]*>[^<]*)(<svg class="verified"[\s\S]*?<\/svg>)/, '$1');
      if (u.followersPeople && u.followersPeople.length) {
        var likers = '<span class="likers" style="margin:0">' +
          u.followersPeople.slice(0, 3).map(function (p) { return avatarHTML(p, 26); }).join('') + '</span>';
        html = html.replace(/<span class="likers" style="margin:0">[\s\S]*?<\/span>/, likers);
      }
      if (S().profileTab === 'results' && u.stats) {
        html = html.replace(/(<div><b>)[٠-٩0-9]+(<\/b><span>اختبار محلول<\/span>)/,
          '$1' + (G.arNum ? G.arNum(u.stats.quizzes || 0) : u.stats.quizzes || 0) + '$2');
        html = html.replace(/(<div><b>)[٠-٩0-9]+(<\/b><span>فوز بالتحديات<\/span>)/,
          '$1' + (G.arNum ? G.arNum(u.stats.wins || 0) : u.stats.wins || 0) + '$2');
      }
      if (S().profileTab === 'rating') {
        var score = u.rating && u.rating.score !== null && u.rating.score !== undefined
          ? String(u.rating.score).replace('.', '٫') : '—';
        html = html.replace(/٤٫٨ من ٥/, (G.arNum ? G.arNum(score) : score) + ' من ٥');
      }
      if (S().profileTab === 'challenges' && u.recentChallenges && u.recentChallenges.length) {
        var rows = u.recentChallenges.map(function (c) {
          var opp = c.opponent || {};
          return '<div class="row">' + avatarHTML(personToV5(opp, grads()), 46) +
            '<span class="grow"><span class="name">' + esc(opp.name || 'خصم') + '</span>' +
            '<span class="meta">' + esc(c.subjectName || '') + ' • ' + esc(relTime(c.at)) + '</span></span>' +
            '<b>' + esc(c.outcome === 'win' ? 'فوز' : c.outcome === 'loss' ? 'خسارة' : 'تعادل') + '</b></div>';
        }).join('');
        html = html.replace(/<div class="empty">[\s\S]*?لا توجد تحديات بعد[\s\S]*?<\/div>/, rows);
      }
      return html;
    }
    function fixHeroesHTML(html) {
      html = html.replace(/أعلى الطلاب نقاطًا هذا الأسبوع/g, 'أعلى الطلاب نقاطًا');
      var me = state.me;
      if (me) html = html.replace(/أنت — زائر/g, 'أنت — ' + esc(me.name));
      return html;
    }

    /* ----- story viewer / post menu sheets (v5 sheet component) ----- */
    function openStoryGroup(index) {
      var g = state.storyGroups[index];
      if (!g || !g.stories.length) return;
      var story = g.stories[g.stories.length - 1];
      storyAction(story.id, 'view', {});
      var media = story.image
        ? '<img src="' + esc(story.image) + '" alt="" style="width:100%;border-radius:16px;max-height:52vh;object-fit:cover">'
        : '<div class="v5storyPrev" style="min-height:44vh">' + esc(story.text || 'حالة') + '</div>';
      var mineInfo = story.mine
        ? '<p class="sub" style="font-weight:800">المشاهدات: ' + (story.views || 0) +
          ' • الإعجاب: ' + (story.likes || 0) + '</p>' +
          ((story.audience || []).map(function (p) {
            return '<div class="row">' + avatarHTML(personToV5(p, grads()), 40) +
              '<span class="grow"><span class="name">' + esc(p.name) + '</span></span>' +
              '<span class="meta">' + esc(p.reaction || (p.liked ? '❤️' : '')) + '</span></div>';
          }).join(''))
        : '';
      if (G.sheet) G.sheet('<h2 style="margin:2px 2px 12px">' + esc(g.author.name) + badgeHTML(g.author) + '</h2>' +
        media + (story.image && story.text ? '<p style="font-weight:800;margin-top:10px">' + esc(story.text) + '</p>' : '') +
        mineInfo +
        '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">' +
        '<button class="chip' + (story.liked ? ' on' : '') + '" data-qgstorylike="' + esc(story.id) + '">❤️ ' + (story.likes || 0) + '</button>' +
        ['👍', '😂', '😮', '🔥'].map(function (e) {
          return '<button class="chip" data-qgstoryreact="' + esc(story.id) + '" data-qgemoji="' + e + '">' + e + '</button>';
        }).join('') +
        (story.mine
          ? '<button class="chip" data-qgstorydelete="' + esc(story.id) + '">حذف الحالة</button>'
          : '<button class="chip" data-qgstoryreport="' + esc(story.id) + '">إبلاغ</button>') +
        '</div>' +
        (story.mine ? '' : '<div style="display:flex;gap:8px;margin-top:12px"><input class="input" id="qgStoryReply" placeholder="رد على الحالة…" style="flex:1">' +
          '<button class="btn" data-qgstoryreply="' + esc(g.author.pubId) + '">إرسال</button></div>') +
        '<button class="btn ghost block" data-act="closemodal" style="margin-top:14px">إغلاق</button>');
    }
    function openPostMenu(id) {
      var p = state.posts[id];
      if (!p || !G.sheet) return;
      var item = G.sheetItem || function (act, icon, label, sub, danger, extra) {
        return '<button class="sheetitem" data-xact="' + act + '" ' + (extra || '') + '>' + label + '</button>';
      };
      var h = '<h2 style="margin:2px 2px 12px">خيارات المنشور</h2>';
      if (p.mine) {
        h += item('qg-post-edit', 'edit', 'تعديل المنشور', '', false, "data-qgpost='" + esc(id) + "'");
        h += item('qg-post-delete', 'trash', 'حذف المنشور', '', true, "data-qgpost='" + esc(id) + "'");
      }
      h += item('post-share', 'share', 'مشاركة', 'انسخ نص المنشور', '', "data-xid='" + esc(id) + "'");
      h += item('post-analytics', 'analytics', 'تحليلات المنشور', 'المشاهدات والتفاعل', '', "data-xid='" + esc(id) + "'");
      if (!p.mine) {
        h += item('qg-post-block', 'ban', 'حظر ' + p.name, 'منعه من التفاعل معاك', true, "data-qgpost='" + esc(id) + "'");
        h += item('qg-post-report', 'flag', 'الإبلاغ', 'بلغ عن محتوى مخالف', true, "data-qgpost='" + esc(id) + "'");
      }
      G.sheet(h);
    }

    /* ----- lazy loading per view ----- */
    var viewLoaders = {
      posts: function () { return loadPosts(S() && S().qgPostsMode); },
      saved: function () { return loadAccount(); },
      heroes: loadHeroes,
      account: loadAccount,
      settings: loadAccount,
      appearance: loadAccount,
      notifications: function () { return loadNotifications(80); },
      chats: function () { return Promise.all([loadAssistants(), loadChats()]); },
      friends: loadFriends,
      assistants: loadAssistants,
      search: function () { return loadPosts('all'); }
    };
    function ensureView(view) {
      var loader = viewLoaders[view];
      if (!loader || state.busy[view]) return Promise.resolve();
      state.busy[view] = true;
      return Promise.resolve().then(loader)
        .then(function () { if (S() && S().view === view) render(true); })
        .catch(function (e) { if (e.status === 401) toast('افتح المنصة من بوت تيليجرام عشان تستخدم القسم ده بهويتك'); else fail(e); })
        .finally(function () { state.busy[view] = false; });
    }

    function installViews() {
      if (!G.VIEWS) return;
      var origChats = G.VIEWS.chats;
      G.VIEWS.chats = function () {
        var s = S();
        if (s.chatWith || s.chatMode === 'search' || s.chatMode === 'new' || s.qg5StoryMode) {
          return origChats();
        }
        return chatsListHTML();
      };
      G.VIEWS.friends = friendsHTML;
      G.VIEWS.assistants = assistantsHTML;
      G.VIEWS.notifications = notificationsHTML;
      ['account', 'settings', 'appearance', 'subscribe'].forEach(function (view) {
        var orig = G.VIEWS[view];
        if (!orig) return;
        G.VIEWS[view] = function () { return fixAccountHTML(orig()); };
      });
      if (G.VIEWS.profile) {
        var origProfile = G.VIEWS.profile;
        G.VIEWS.profile = function () { return fixProfileHTML(origProfile()); };
      }
      if (G.VIEWS.heroes) {
        var origHeroes = G.VIEWS.heroes;
        G.VIEWS.heroes = function () { return fixHeroesHTML(origHeroes()); };
      }
      /* Drawer identity: real name/photo, badge only if server granted. */
      if (typeof G.renderDrawer === 'function') {
        var origDrawer = G.renderDrawer;
        G.renderDrawer = function () {
          origDrawer();
          if (typeof document === 'undefined' || !state.me) return;
          var head = document.querySelector('#drawer .dhead');
          if (!head) return;
          var b = head.querySelector('b');
          if (b) b.innerHTML = esc(state.me.name) + badgeHTML(state.me);
          var av = head.querySelector('.avatar');
          if (av && state.me.photo) av.innerHTML = '<img src="' + esc(state.me.photo) + '" alt="">';
        };
      }
      if (typeof G.go === 'function' && !G.go.__qgSocial) {
        var origGo = G.go;
        var wrapped = function (view) {
          origGo(view);
          ensureView(view);
          annotate();
        };
        wrapped.__qgSocial = true;
        G.go = wrapped;
      }
      if (typeof G.render === 'function' && !G.render.__qgSocial) {
        var origRender = G.render;
        var wrappedRender = function (keep) { var r = origRender(keep); annotate(); return r; };
        wrappedRender.__qgSocial = true;
        G.render = wrappedRender;
      }
    }

    /* ----- action interception (capture, before v5 mock handlers) ----- */
    function composerPayload() {
      var s = S();
      var textEl = typeof document !== 'undefined' && document.getElementById('composerText');
      var text = textEl ? textEl.value.trim() : ((s.comp && s.comp.text) || '').trim();
      var attach = s.comp && s.comp.attach;
      var payload = { text: text, temporary: !!s.composerTemp,
        replyPolicy: s.composerNoComments ? 'none' : 'anyone' };
      if (!attach) return Promise.resolve(payload);
      if (attach.kind === 'poll') {
        payload.poll = { kind: 'poll', options: attach.options.map(function (o) { return o.text || o; }) };
        if (!payload.text) payload.text = attach.question || '';
        return Promise.resolve(payload);
      }
      if (attach.kind === 'quiz') {
        payload.poll = { kind: 'question', options: attach.options.slice(), correct: attach.answer || 0 };
        if (!payload.text) payload.text = attach.question || '';
        return Promise.resolve(payload);
      }
      if (attach.kind === 'gif') return Promise.reject(new Error('الـGIF مش مدعوم في المنشورات لسه — اختار صورة'));
      return blobToDataUrl(attach.src).then(function (dataUrl) {
        if (attach.kind === 'image') {
          return compressImage(dataUrl, 880 * 1024).then(function (u) {
            payload.media = { type: 'image', data: u }; return payload;
          });
        }
        if (attach.kind === 'video' || attach.kind === 'audio') {
          payload.media = { type: attach.kind, data: dataUrl }; return payload;
        }
        return Promise.reject(new Error('الملف لازم يكون رابط PDF آمن https — الملفات المحلية مش مدعومة في المنشور'));
      });
    }
    function onClick(e) {
      var el = e.target.closest && e.target.closest(
        '[data-qgchatrow],[data-qgsuggest],[data-qgstorygroup],[data-qgstorylike],' +
        '[data-qgstoryreact],[data-qgstorydelete],[data-qgstoryreport],[data-qgstoryreply],' +
        '[data-qgfriendadd],[data-qgfriendrespond],[data-qgfriendcancel],[data-qgfriendremove],' +
        '[data-qgnotif],[data-like],[data-repost],[data-save],[data-comment],[data-xpost],' +
        '[data-sendcomment],[data-profile],[data-follow],[data-giftpoints],[data-gift],' +
        '[data-xpoll],[data-xquizopt],[data-xreact],[data-xperson],[data-qgchat],[data-qg5chat],' +
        '[data-act="publishpost"],[data-xact="post-menu"],[data-xact="chat-send"],' +
        '[data-xact="ai-send"],[data-xact="ai-call"],[data-xact="comment-like"],' +
        '[data-xact="profile-photo"],[data-xact="cover-photo"],[data-xact="delete-account-confirm"],' +
        '[data-xact="qg-post-edit"],[data-xact="qg-post-delete"],[data-xact="qg-post-block"],' +
        '[data-xact="qg-post-report"],[data-setting],[data-profiletheme],[data-profileframe],' +
        '[data-qg5="story-view"],[data-qg5="story-publish"],[data-qg5="suggest"]');
      if (!el) return;
      var s = S();
      function handled(promise) {
        e.preventDefault(); e.stopPropagation();
        if (promise && promise.catch) promise.catch(fail);
      }
      if (el.hasAttribute('data-qgchatrow')) return handled(openThread(el.getAttribute('data-qgchatrow')));
      if (el.hasAttribute('data-qgsuggest')) return handled(openThread(el.getAttribute('data-qgsuggest')));
      if (el.hasAttribute('data-qgchat')) {
        var aid = el.getAttribute('data-qgchat');
        if (aid === 'cookie' && !state.owner) return handled(Promise.reject(new Error('كوكي خاصة بسيف بس')));
        return handled(loadAssistants().then(function () { return loadChats(); }).then(function () { return openThread(aid); }));
      }
      if (el.hasAttribute('data-qgstorygroup')) { e.preventDefault(); e.stopPropagation(); return openStoryGroup(+el.getAttribute('data-qgstorygroup')); }
      if (el.hasAttribute('data-qgstorylike')) return handled(storyAction(el.getAttribute('data-qgstorylike'), 'like', {}).then(function () { if (G.closeModal) G.closeModal(); render(true); }));
      if (el.hasAttribute('data-qgstoryreact')) return handled(storyAction(el.getAttribute('data-qgstoryreact'), 'react', { emoji: el.getAttribute('data-qgemoji') }).then(function () { if (G.closeModal) G.closeModal(); render(true); }));
      if (el.hasAttribute('data-qgstorydelete')) return handled(storyAction(el.getAttribute('data-qgstorydelete'), 'delete', {}).then(function () { if (G.closeModal) G.closeModal(); render(true); }));
      if (el.hasAttribute('data-qgstoryreport')) return handled(storyAction(el.getAttribute('data-qgstoryreport'), 'report', { reason: '' }).then(function () { toast('وصلنا بلاغك، هنراجعه'); if (G.closeModal) G.closeModal(); }));
      if (el.hasAttribute('data-qgstoryreply')) {
        var input = document.getElementById('qgStoryReply');
        var pub = el.getAttribute('data-qgstoryreply');
        return handled(sendChat(pub, input ? input.value.trim() : '', null)
          .then(function () { toast('اتبعت الرد'); if (G.closeModal) G.closeModal(); }));
      }
      if (el.hasAttribute('data-qgfriendadd')) {
        var code = (document.getElementById('qgFriendCode') || {}).value || '';
        return handled(friendAction('add', { code: code.trim() }));
      }
      if (el.hasAttribute('data-qgfriendrespond')) return handled(friendAction('respond',
        { pubId: el.getAttribute('data-qgfriendrespond'), accept: el.getAttribute('data-qgaccept') === '1' }));
      if (el.hasAttribute('data-qgfriendcancel')) return handled(friendAction('cancel', { pubId: el.getAttribute('data-qgfriendcancel') }));
      if (el.hasAttribute('data-qgfriendremove')) return handled(friendAction('remove', { pubId: el.getAttribute('data-qgfriendremove') }));
      if (el.hasAttribute('data-qgnotif')) {
        var n = state.notifications.filter(function (x) { return x.id === el.getAttribute('data-qgnotif'); })[0];
        return handled(markNotificationRead(n && n.id).then(function () {
          render(true);
          if (!n || !n.link) return;
          var link = n.link;
          if (link.view === 'chat' && link.pubId) return openThread(link.pubId);
          if (link.view === 'pubprofile' && link.pubId) return loadProfile(link.pubId).then(function () { if (G.go) G.go('profile'); });
          if (typeof opts.onNavigate === 'function') opts.onNavigate(link);
          else if (G.go && G.VIEWS[link.view]) G.go(link.view);
        }));
      }
      if (el.hasAttribute('data-like')) return handled(postAction(el.getAttribute('data-like'), 'like', {}));
      if (el.hasAttribute('data-repost')) return handled(postAction(el.getAttribute('data-repost'), 'repost', {}));
      if (el.hasAttribute('data-save')) return handled(postAction(el.getAttribute('data-save'), 'save', {}));
      if (el.hasAttribute('data-comment') || el.hasAttribute('data-xpost')) {
        if (e.target.closest('button,input,textarea,select,a') && el.hasAttribute('data-xpost') &&
            !el.hasAttribute('data-comment')) return;
        var pid = el.getAttribute('data-comment') || el.getAttribute('data-xpost');
        e.preventDefault(); e.stopPropagation();
        s.postDetailId = String(pid); s.commentTab = 'top'; s.replyAttach = null; s.view = 'postDetail';
        render();
        return handled(loadPost(pid).then(function () { return postAction(pid, 'view', {}); }));
      }
      if (el.hasAttribute('data-sendcomment')) {
        var cid = el.getAttribute('data-sendcomment');
        var cinput = document.getElementById('cmt-' + cid);
        return handled(commentOnPost(cid, cinput ? cinput.value.trim() : ''));
      }
      if (el.hasAttribute('data-profile')) {
        var pub2 = el.getAttribute('data-qgpub');
        if (!pub2) {
          var byName = Object.values(state.people).filter(function (p) { return p.name === el.getAttribute('data-profile'); });
          pub2 = byName.length === 1 ? byName[0].pubId : null;
        }
        if (!pub2) return; /* ambiguous mock name: let v5 handle it */
        e.preventDefault(); e.stopPropagation();
        s.profileTab = 'challenges'; s.profileFilter = 'الكل';
        return handled(loadProfile(pub2).then(function () { if (G.go) G.go('profile'); render(); }));
      }
      if (el.hasAttribute('data-follow')) {
        var target = (s.profileUser && s.profileUser.pubId) || el.getAttribute('data-qgpub');
        if (!target) return;
        return handled(setFollow(target, !(s.profileUser && s.profileUser.isFollowing)));
      }
      if (el.hasAttribute('data-giftpoints')) {
        var gpub = s.profileUser && s.profileUser.pubId;
        if (!gpub) return;
        e.preventDefault(); e.stopPropagation();
        if (G.sheet) G.sheet('<h2 style="margin:2px 2px 12px">إهداء نقاط</h2>' +
          '<p class="sub" style="font-weight:800">من ١ ل١٠٠ نقطة، بحدود يومية من المنصة.</p>' +
          '<input class="input" id="qgGiftAmount" type="number" min="1" max="100" value="10" style="margin:12px 0">' +
          '<button class="btn block" data-qggiftsend="' + esc(gpub) + '">إهداء</button>');
        return;
      }
      if (el.hasAttribute('data-gift')) {
        return handled(Promise.reject(new Error('الهدايا دي مش مفعّلة في المنصة لسه')));
      }
      if (el.hasAttribute('data-xpoll') || el.hasAttribute('data-xquizopt')) {
        var voteId = el.getAttribute('data-xpoll') || el.getAttribute('data-xquizopt');
        return handled(postAction(voteId, 'vote', { index: +el.getAttribute('data-xindex') }));
      }
      if (el.hasAttribute('data-xreact')) {
        return handled(chatAction(s.chatWith, 'react',
          { messageId: el.getAttribute('data-xreact'), type: el.getAttribute('data-xemoji') }));
      }
      if (el.hasAttribute('data-xperson')) {
        var personPub = el.getAttribute('data-xid');
        if (!personPub) {
          var matches = Object.values(state.people).filter(function (p) { return p.name === el.getAttribute('data-xperson'); });
          personPub = matches.length === 1 ? matches[0].pubId : null;
        }
        if (!personPub) return handled(Promise.reject(new Error('الشخص ده مش متاح للمحادثة')));
        return handled(openThread(personPub));
      }
      var act = el.getAttribute('data-act'), xact = el.getAttribute('data-xact');
      if (act === 'publishpost') {
        return handled(composerPayload().then(function (payload) {
          return createPost(payload);
        }).then(function () {
          if (G.closeModal) G.closeModal();
          s.comp = { text: '', attach: null }; s.composerTemp = false; s.composerNoComments = false;
          toast('اتنشر المنشور'); render(true);
        }));
      }
      if (xact === 'post-menu') { e.preventDefault(); e.stopPropagation(); return openPostMenu(el.getAttribute('data-xid')); }
      if (xact === 'qg-post-delete') return handled(postAction(el.getAttribute('data-qgpost'), 'delete', {})
        .then(function () { G.POSTS = (G.POSTS || []).filter(function (p) { return p.id !== el.getAttribute('data-qgpost'); }); if (G.closeModal) G.closeModal(); render(true); }));
      if (xact === 'qg-post-edit') {
        var post = state.posts[el.getAttribute('data-qgpost')];
        e.preventDefault(); e.stopPropagation();
        if (G.sheet && post) G.sheet('<h2 style="margin:2px 2px 12px">تعديل المنشور</h2>' +
          '<textarea class="input" id="qgPostEdit" rows="4" maxlength="500">' + esc(post.text) + '</textarea>' +
          '<button class="btn block" data-qgpostedit="' + esc(post.id) + '" style="margin-top:12px">حفظ</button>');
        return;
      }
      if (xact === 'qg-post-block') {
        var bp = state.posts[el.getAttribute('data-qgpost')];
        return handled(client.post('/api/chat/' + encodeURIComponent(bp.pubId) + '/block', { blocked: true })
          .then(function () { toast('اتحظر ' + bp.name); if (G.closeModal) G.closeModal(); return loadPosts('all'); })
          .then(function () { render(true); }));
      }
      if (xact === 'qg-post-report') return handled(postAction(el.getAttribute('data-qgpost'), 'report', { reason: '' })
        .then(function () { toast('وصلنا بلاغك، هنراجعه'); if (G.closeModal) G.closeModal(); }));
      if (xact === 'chat-send' || xact === 'ai-send') {
        var input2 = document.getElementById(xact === 'ai-send' ? 'aiInput' : 'chatInput');
        var text = input2 ? input2.value.trim() : '';
        var attach = xact === 'ai-send' ? s.aiAttach : s.chatAttach;
        var replyId = s.replyTo && s.replyTo.id;
        if (!text && !attach) return handled(Promise.reject(new Error('اكتب رسالة الأول')));
        return handled(sendChat(s.chatWith, text, attach, replyId).then(function () {
          s.aiAttach = null; s.chatAttach = null; s.replyTo = null; render(true);
        }));
      }
      if (xact === 'ai-call') return handled(Promise.reject(new Error('المكالمات الصوتية مش متاحة في المنصة لسه')));
      if (xact === 'comment-like') {
        var cp = state.posts[s.postDetailId];
        var comment = cp && cp.comments.filter(function (c) { return c.name === el.getAttribute('data-xname'); })[0];
        if (!comment) return;
        return handled(client.post('/api/social/posts/' + encodeURIComponent(cp.id) +
          '/comments/' + encodeURIComponent(comment.id) + '/react', { type: '❤️' })
          .then(function (d) { if (d.post) replacePost(d.post); render(true); }));
      }
      if (xact === 'profile-photo' || xact === 'cover-photo') {
        e.preventDefault(); e.stopPropagation();
        if (!G.pickFile) return;
        var isCover = xact === 'cover-photo';
        G.pickFile('image/*', false, function (a) {
          blobToDataUrl(a.src)
            .then(function (u) { return compressImage(u, isCover ? 340 * 1024 : 160 * 1024); })
            .then(function (u) { return updateProfile(isCover ? { cover: u } : { photo: u, photoManual: true }); })
            .then(function () { toast(isCover ? 'اتغيرت صورة الغلاف' : 'اتغيرت صورة البروفايل'); if (G.closeModal) G.closeModal(); render(true); })
            .catch(fail);
        });
        return;
      }
      if (xact === 'delete-account-confirm') {
        return handled(accountAction('delete', { confirm: true }).then(function () {
          client.store.set('sessionToken', '');
          toast('اتحذف حسابك');
          if (typeof opts.onAccountDeleted === 'function') opts.onAccountDeleted();
        }));
      }
      if (el.hasAttribute('data-setting')) {
        var key = el.getAttribute('data-setting');
        e.preventDefault(); e.stopPropagation();
        s.settings[key] = !s.settings[key];
        var on = s.settings[key];
        var job = Promise.resolve();
        if (key === 'notif') job = client.post('/api/notifications/prefs', { notifyBot: on });
        else if (key === 'public') job = client.post('/api/chat/prefs',
          { privacyPrefs: { profile: on ? 'everyone' : 'friends' } });
        else if (key === 'challenge') job = client.post('/api/chat/prefs',
          { privacyPrefs: { challengeChat: on ? 'everyone' : 'none' } });
        /* sound / prayer: local-only in li, no server field */
        return handled(job.then(function () { render(true); })
          .catch(function (err) { s.settings[key] = !on; throw err; }));
      }
      if (el.hasAttribute('data-profiletheme') || el.hasAttribute('data-profileframe')) {
        return handled(Promise.reject(new Error('ثيم وإطار البروفايل مش مربوطين بالحساب لسه')));
      }
      if (el.getAttribute('data-qg5') === 'story-view') {
        e.preventDefault(); e.stopPropagation();
        return openStoryGroup(0);
      }
      if (el.getAttribute('data-qg5') === 'story-publish') {
        var caption = (document.getElementById('qg5Caption') || {}).value || '';
        var storyText = [s.qg5StoryText || '', caption].filter(Boolean).join('\n').slice(0, 180);
        var gallery = s.qg5StoryImage || '';
        return handled((gallery ? compressImage(gallery, 185 * 1024) : Promise.resolve(''))
          .then(function (img) { return createStory(storyText, img, s.qg5StoryAudience); })
          .then(function () {
            s.qg5StoryMode = null; s.qg5StoryText = ''; s.qg5StoryCaption = ''; s.qg5StoryImage = '';
            toast('اتنشرت الحالة لمدة 24 ساعة'); render(true);
          }));
      }
      if (el.getAttribute('data-qg5') === 'suggest') {
        var matches2 = (state.suggested || []).filter(function (p) { return p.name === el.getAttribute('data-qg5name'); });
        if (matches2.length === 1) return handled(openThread(matches2[0].pubId));
      }
      if (el.hasAttribute('data-qg5chat')) {
        var cid2 = el.getAttribute('data-qg5chat');
        if (cid2 === 'official') return handled(loadChats().then(function () { return openThread('announcements'); }));
        return handled(loadAssistants().then(function () { return loadChats(); }).then(function () { return openThread(cid2); }));
      }
    }
    function onClickLate(e) {
      /* Buttons created inside our sheets. */
      var gift = e.target.closest && e.target.closest('[data-qggiftsend]');
      if (gift) {
        e.preventDefault(); e.stopPropagation();
        var amount = +((document.getElementById('qgGiftAmount') || {}).value || 0);
        giftPoints(gift.getAttribute('data-qggiftsend'), amount)
          .then(function () { if (G.closeModal) G.closeModal(); });
        return;
      }
      var edit = e.target.closest && e.target.closest('[data-qgpostedit]');
      if (edit) {
        e.preventDefault(); e.stopPropagation();
        var text = (document.getElementById('qgPostEdit') || {}).value || '';
        postAction(edit.getAttribute('data-qgpostedit'), 'edit', { text: text })
          .then(function () { if (G.closeModal) G.closeModal(); });
      }
    }
    function onKeydown(e) {
      if (e.key !== 'Enter') return;
      var s = S();
      if (e.target.id === 'replyInput') {
        e.preventDefault(); e.stopPropagation();
        var text = e.target.value.trim();
        var attach = s.replyAttach;
        var extra = {};
        var job = Promise.resolve(extra);
        if (attach && attach.kind === 'image') {
          job = blobToDataUrl(attach.src).then(function (u) { return compressImage(u, 880 * 1024); })
            .then(function (u) { extra.image = u; return extra; });
        } else if (attach && attach.kind === 'audio') {
          job = blobToDataUrl(attach.src).then(function (u) { extra.audio = u; return extra; });
        } else if (attach) {
          toast('المرفق ده مش مدعوم في التعليقات'); return;
        }
        job.then(function () { return commentOnPost(s.postDetailId, text, extra); })
          .then(function () { s.replyAttach = null; render(true); }).catch(fail);
      } else if (e.target.id === 'chatInput' || e.target.id === 'aiInput') {
        if (e.target.id === 'aiInput' && e.shiftKey) return;
        e.preventDefault(); e.stopPropagation();
        var attach2 = e.target.id === 'aiInput' ? s.aiAttach : s.chatAttach;
        sendChat(s.chatWith, e.target.value.trim(), attach2, s.replyTo && s.replyTo.id)
          .then(function () { s.aiAttach = null; s.chatAttach = null; s.replyTo = null; render(true); })
          .catch(fail);
      }
    }
    function onChange(e) {
      if (e.target.id === 'qg5Gallery' && e.target.files && e.target.files[0]) {
        e.stopPropagation();
        var file = e.target.files[0];
        if (file.type.indexOf('image/') !== 0) {
          toast('حالة الفيديو مش مدعومة لسه — اختار صورة أو حالة نصية');
          if (S()) { S().qg5StoryMode = null; render(true); }
          return;
        }
        var fr = new FileReader();
        fr.onload = function () {
          if (S()) { S().qg5StoryImage = fr.result; S().qg5StoryText = ''; S().qg5StoryMode = 'preview'; render(true); }
        };
        fr.readAsDataURL(file);
      }
    }

    function init() {
      installViews();
      if (typeof document !== 'undefined' && !state.installed) {
        state.installed = true;
        document.addEventListener('click', onClick, true);
        document.addEventListener('click', onClickLate, true);
        document.addEventListener('keydown', onKeydown, true);
        document.addEventListener('change', onChange, true);
      }
      /* Clear v5 mock social data immediately; real data replaces it. */
      G.POSTS = []; G.HEROES = []; G.ONLINE = []; G.CHATS = []; G.CHAT_MSGS = {}; G.NOTIFS = [];
      if (S()) {
        S().liked = {}; S().reposted = {}; S().savedPosts = {}; S().following = {};
        S().blockedAuthors = {}; S().mutedAuthors = {};
      }
      return loadSession(false)
        .then(function () { return Promise.allSettled ? Promise.allSettled([loadAccount(), loadAssistants()]) : loadAccount(); })
        .then(function () { return ensureView((S() && S().view) || 'home'); })
        .then(function () {
          render(true);
          if (opts.heartbeat !== false && typeof setInterval !== 'undefined') {
            state.heartbeat = setInterval(function () {
              if (typeof document === 'undefined' || !document.hidden) loadSession(true).catch(function () {});
            }, 60000);
          }
          return state;
        });
    }
    return {
      init: init, state: state, client: client,
      loadSession: loadSession, appLoginRequest: appLoginRequest,
      appLoginVerify: appLoginVerify, appLogout: appLogout,
      loadAccount: loadAccount, updateProfile: updateProfile,
      loadPosts: loadPosts, loadPost: loadPost, createPost: createPost,
      postAction: postAction, commentOnPost: commentOnPost,
      loadStories: loadStories, createStory: createStory, storyAction: storyAction,
      loadHeroes: loadHeroes, loadProfile: loadProfile, setFollow: setFollow,
      loadFollowList: loadFollowList, giftPoints: giftPoints,
      loadFriends: loadFriends, friendAction: friendAction,
      loadNotifications: loadNotifications, markNotificationRead: markNotificationRead,
      loadChats: loadChats, loadThread: loadThread, openThread: openThread,
      sendChat: sendChat, chatAction: chatAction,
      loadAssistants: loadAssistants, sendAssistant: sendAssistant,
      assistantSession: assistantSession, ownerBadge: ownerBadge,
      accountAction: accountAction, ensureView: ensureView, badgeHTML: badgeHTML
    };
  }

  var singleton = null;
  return {
    createClient: createClient, createAdapter: createAdapter,
    personToV5: personToV5, postToV5: postToV5, storyGroupToV5: storyGroupToV5,
    messageToV5: messageToV5, chatRowToV5: chatRowToV5,
    notificationToV5: notificationToV5, heroToV5: heroToV5, profileToV5: profileToV5,
    verificationOf: verificationOf, badgeColor: badgeColor,
    canShowCookie: canShowCookie, cleanHandle: cleanHandle, relTime: relTime,
    dataUrlParts: dataUrlParts, parseSseChunk: parseSseChunk,
    init: function (opts) { singleton = createAdapter(opts); return singleton.init(); },
    get adapter() { return singleton; }
  };
});
;
/* ===== segment: sections adapter (books/summaries/models/past/worship/games/...) ===== */
/* QuizGiant v5-live — sections adapter (books/summaries/models/past/locked/
   aseer/worship/games/custom-exams/certificates/pomodoro/settings/owner).
   Binds the v5 screens to the live li APIs WITHOUT changing v5 markup,
   classes or texts: same row/card/empty/chip/btn shapes as preview v5,
   only real data replaces the preview sample.
   No server change is required: every endpoint below already exists in li
   (build/server.js). Aseer has no endpoint on purpose (locked shell).
   Host integration (core part):
     QG_SECTIONS.init({ api, meId, isOwner, adminHeaders,
                        startExam, openGame, openCustomExam,
                        downloadCertificate, openOwner, toast })
   Every dep is optional; defaults replicate li app.js api() auth headers
   (x-qbank-session from localStorage qbank_sessionToken, x-qbank-device). */
(function (global) {
  "use strict";

  var deps = {};
  var cache = {};      /* key -> {at, data} */
  var inflight = {};   /* key -> Promise */
  var TTL = 60000;

  /* ---------- small helpers (fall back to v5 globals when present) ---------- */
  function esc(s) {
    if (typeof global.esc === "function") return global.esc(String(s == null ? "" : s));
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function num(n) {
    if (typeof global.num === "function") return global.num(+n || 0);
    return (+n || 0).toLocaleString("en-US");
  }
  function arNum(n) {
    if (typeof global.arNum === "function") return global.arNum(+n || 0);
    return String(+n || 0).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; });
  }
  function ic(name, size) {
    return typeof global.ic === "function" ? global.ic(name, size || 23) : "";
  }
  function toast(msg) {
    if (typeof deps.toast === "function") return deps.toast(msg);
    if (typeof global.toast === "function") return global.toast(msg);
  }
  function S() { return global.S || (global.S = {}); }
  function state() {
    var s = S();
    if (!s.qgSec) s.qgSec = {};
    return s.qgSec;
  }
  function rerender(view) {
    if (S().view === view && typeof global.render === "function") global.render(true);
  }

  /* ---------- li-compatible api() ---------- */
  function storeGet(k, d) {
    try {
      var v = global.localStorage && global.localStorage.getItem("qbank_" + k);
      return v ? JSON.parse(v) : d;
    } catch (e) { return d; }
  }
  function defaultApi(path, opts) {
    opts = opts || {};
    var headers = Object.assign({}, opts.headers || {});
    var tok = storeGet("sessionToken", "");
    if (tok) headers["x-qbank-session"] = tok;
    var dev = storeGet("deviceId", "");
    if (dev) headers["x-qbank-device"] = dev;
    var init = { method: String(opts.method || "GET").toUpperCase(), headers: headers };
    if (opts.body != null) {
      headers["Content-Type"] = "application/json";
      init.body = typeof opts.body === "string" ? opts.body : JSON.stringify(opts.body);
    }
    return global.fetch(path, init).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (data) {
        if (!r.ok) {
          var err = new Error((data && data.error) || "حصلت مشكلة، حاول تاني");
          err.status = r.status; err.data = data;
          throw err;
        }
        return data;
      });
    });
  }
  function api(path, opts) {
    return (typeof deps.api === "function" ? deps.api : defaultApi)(path, opts);
  }
  function post(path, body, opts) {
    return api(path, Object.assign({}, opts || {}, { method: "POST", body: body || {} }));
  }
  function load(key, view, fetcher, force) {
    var hit = cache[key];
    if (!force && hit && Date.now() - hit.at < TTL) return Promise.resolve(hit.data);
    if (inflight[key]) return inflight[key];
    state()[key + "Loading"] = true;
    inflight[key] = Promise.resolve().then(fetcher).then(function (data) {
      cache[key] = { at: Date.now(), data: data };
      state()[key] = data; state()[key + "Error"] = null;
      return data;
    }).catch(function (err) {
      state()[key + "Error"] = err;
      throw err;
    }).finally(function () {
      delete inflight[key];
      state()[key + "Loading"] = false;
      if (view) rerender(view);
    });
    /* views render synchronously; swallow here, error lives in state */
    inflight[key].catch(function () {});
    return inflight[key];
  }
  function bust(prefix) {
    Object.keys(cache).forEach(function (k) { if (k.indexOf(prefix) === 0) delete cache[k]; });
  }

  /* ---------- v5 shapes, verbatim classes ---------- */
  function topbar() { return typeof global.topbar === "function" ? global.topbar(false) : ""; }
  function backHead(title, meta, back) {
    if (typeof global.backHead === "function") return global.backHead(title, meta, back);
    return '<div class="backrow"><button data-go="' + esc(back || "home") + '">رجوع</button>' +
      "<h1>" + esc(title) + "</h1><span>" + esc(meta || "") + "</span></div>";
  }
  function row(icon, color, bg, name, meta, attrs, badge) {
    return '<button class="row" ' + (attrs || "") + '><span class="squircle" style="background:' +
      bg + ";color:" + color + '">' + ic(icon, 23) + '</span><span class="grow"><span class="name">' +
      name + '</span><br><span class="meta">' + meta + "</span></span>" +
      (badge ? '<span class="badge gold">' + badge + "</span>"
             : '<span class="chev">' + ic("chevL", 19) + "</span>") + "</button>";
  }
  function empty(icon, title, body) {
    return '<div class="empty"><div class="big">' + ic(icon, 34) + '</div><b style="color:var(--text);font-size:17px">' +
      esc(title) + "</b><div>" + esc(body) + "</div></div>";
  }
  function lockedView(title, meta, icon) {
    return topbar() + '<main class="page">' + backHead(title, meta, "home") +
      '<div class="card" style="text-align:center;padding:34px 20px"><span class="squircle" style="width:76px;height:76px;border-radius:25px;margin:0 auto 12px;background:rgba(245,179,1,.16);color:var(--gold)">' +
      ic(icon || "lock", 36) + "</span><h2>القسم مقفول</h2>" +
      '<p class="sub">الفتح بمنح من سيف لكل طالب.</p></div></main>';
  }
  function loadingOrError(key, view, icon) {
    var st = state(), err = st[key + "Error"];
    if (err) {
      if (err.data && err.data.sectionLocked) return null; /* caller shows lockedView */
      var msg = err.status === 401 ? "سجّل دخولك من بوت تيليجرام الأول" : (err.message || "حصلت مشكلة، حاول تاني");
      return empty(icon || "lock", msg, "دوس إعادة المحاولة") +
        '<button class="btn ghost block" data-qgsec-retry="' + esc(key) + '" data-qgsec-view="' + esc(view) + '">إعادة المحاولة</button>';
    }
    return empty(icon || "clock", "بنحمّل…", "ثواني وتظهر البيانات الحقيقية.");
  }

  /* ---------- section locks (models/past/lamm/essay/quranmem/religion) ---------- */
  function sectionAccess(force) {
    return load("sectionAccess", null, function () { return api("/api/section-access"); }, force);
  }
  function accessible(section) {
    var d = state().sectionAccess;
    if (!d || !d.sectionAccess || !d.sectionAccess[section]) return null; /* unknown yet */
    return !!d.sectionAccess[section].accessible;
  }
  /* Returns locked HTML, "loading" HTML, or null when the section is open. */
  function lockGate(section, view, title, meta, icon) {
    var acc = accessible(section);
    if (acc === null) {
      sectionAccess().then(function () { rerender(view); }).catch(function () { rerender(view); });
      var err = state().sectionAccessError;
      if (err) return topbar() + '<main class="page">' + backHead(title, meta, "home") +
        loadingOrError("sectionAccess", view, icon) + "</main>";
      return topbar() + '<main class="page">' + backHead(title, meta, "home") +
        empty(icon || "clock", "بنحمّل…", "ثواني وتظهر البيانات الحقيقية.") + "</main>";
    }
    if (!acc) return lockedView(title, meta, icon);
    return null;
  }

  /* ---------- books: GET /api/books?meta=1 | ?q=&subject=&category=&system=&page=
     item: {i,t,s,c,y,z,size_mb,large,file_name,proxy_url,download_url:null}
     Only proxy_url is ever opened; the upstream URL never leaves li. ---------- */
  function booksMeta() { return load("booksMeta", "books", function () { return api("/api/books?meta=1"); }); }
  function booksSearch(q, subject, page) {
    var qs = "q=" + encodeURIComponent(q || "") + "&page=" + (page || 1) +
      (subject ? "&subject=" + encodeURIComponent(subject) : "");
    return load("booksList", "books", function () { return api("/api/books?" + qs); }, true);
  }
  function vBooks() {
    var st = state(), q = (S().qgBookQ || "").trim(), subj = st.bookSubject || "";
    if (!st.booksMeta && !st.booksMetaError) booksMeta();
    if ((q || subj) && !st.booksListLoading && st.booksListFor !== q + "|" + subj) {
      st.booksListFor = q + "|" + subj; booksSearch(q, subj, 1);
    }
    var total = st.booksMeta ? st.booksMeta.total : null;
    var h = topbar() + '<main class="page">' +
      backHead("الكتب", (total == null ? "" : num(total) + " كتاب • ") + "تنزيل مباشر من المنصة", "home") +
      '<div class="searchbox" style="margin-bottom:14px"><input class="input" id="qgBookSearch" placeholder="ابحث عن كتاب…" value="' +
      esc(q) + '"><span>' + ic("search", 19) + "</span></div>";
    if (q || subj) {
      var d = st.booksList;
      if (!d) h += loadingOrError("booksList", "books", "book") || "";
      else if (!d.items || !d.items.length) h += empty("book", "لا توجد نتائج مطابقة", "جرّب كلمة تانية");
      else h += d.items.map(function (b) {
        return row("book", "#F59E0B", "rgba(245,158,11,.16)", esc(b.t),
          esc([b.s, b.c, b.y, b.z ? b.z + " MB" : ""].filter(Boolean).join(" • ")),
          'data-qgsec-book="' + esc(b.proxy_url || "") + '"', b.large ? "كبير" : "");
      }).join("") +
        (d.pages > d.page ? '<button class="btn ghost block" data-qgsec-books-more="1">عرض المزيد (' +
          arNum(d.page) + " من " + arNum(d.pages) + ")</button>" : "");
    } else if (!st.booksMeta) {
      h += loadingOrError("booksMeta", "books", "book") || "";
    } else {
      var subjects = st.booksMeta.subjects || {};
      h += Object.keys(subjects).map(function (n) {
        var v = subjects[n], count = typeof v === "object" ? (v.count || 0) : v;
        return row("book", "#F59E0B", "rgba(245,158,11,.16)", esc(n), num(count) + " كتاب",
          'data-qgsec-booksubject="' + esc(n) + '"');
      }).join("");
    }
    return h + "</main>";
  }

  /* ---------- summaries: GET /api/summaries -> {total,groups:[{name,subjects:[{code,name,count}]}]}
     GET /api/summaries/:code -> {subject,pages:[...]} ---------- */
  function vSummaries() {
    var st = state();
    if (st.summaryCode) {
      var key = "summary:" + st.summaryCode;
      if (!st[key] && !st[key + "Error"]) {
        load(key, "summaries", function () {
          return api("/api/summaries/" + encodeURIComponent(st.summaryCode));
        });
      }
      var d = st[key], pages = (d && d.pages) || [];
      return topbar() + '<main class="page">' +
        backHead(st.summaryName || "الملخصات", arNum(pages.length) + " صفحة", "summaries") +
        (!d ? (loadingOrError(key, "summaries", "layers") || "")
            : pages.map(function (p, i) {
                var t = typeof p === "string" ? p : (p.title || p.name || p.lesson || ("صفحة " + (i + 1)));
                return row("layers", "#A78BFA", "rgba(167,139,250,.16)", esc(t), "",
                  'data-qgsec-summarypage="' + i + '"');
              }).join("")) + "</main>";
    }
    if (!st.summaries && !st.summariesError) {
      load("summaries", "summaries", function () { return api("/api/summaries"); });
    }
    var idx = st.summaries;
    var groups = idx && Array.isArray(idx.groups) ? idx.groups : [];
    var subjectCount = groups.reduce(function (a, g) { return a + ((g.subjects || []).length); }, 0);
    return topbar() + '<main class="page">' +
      backHead("الملخصات", (idx ? arNum(idx.total || 0) + " صفحة • " + arNum(subjectCount) + " مادة" : ""), "home") +
      (!idx ? (loadingOrError("summaries", "summaries", "layers") || "")
            : groups.map(function (g) {
                return '<div class="sec">' + esc(g.name) + "</div>" +
                  (g.subjects || []).map(function (s) {
                    return row("layers", "#A78BFA", "rgba(167,139,250,.16)", esc(s.name),
                      arNum(s.count) + " صفحة ملخص",
                      'data-qgsec-summary="' + esc(s.code) + '" data-qgsec-summaryname="' + esc(s.name) + '"');
                  }).join("");
              }).join("")) + "</main>";
  }

  /* ---------- models / past exams (locked sections, per-student grants) ----------
     GET /api/models -> {models:[{id,title,subject,subjectName,branch,modelNo,
       durationMinutes,count,essays,locked,lockNote,note}]}
     GET /api/models/:id -> full exam or {locked:true,questions:[]}
     GET /api/models/lessons?subject= , /by-lesson?subject=&chapter=&path=
     Past: same shape under /api/past-exams with {exams:[...year,round]}. */
  function examSection(kind) {
    var isModels = kind === "models";
    var view = isModels ? "models" : "past";
    var title = isModels ? "النماذج الاسترشادية" : "امتحانات السنوات السابقة";
    var icon = isModels ? "shield" : "calendar";
    var base = isModels ? "/api/models" : "/api/past-exams";
    return function () {
      var st = state(), key = view + "List";
      var meta = st[key] ? arNum((st[key][isModels ? "models" : "exams"] || []).length) +
        (isModels ? " نموذج" : " امتحان") : "";
      var gate = lockGate(view, view, title, meta, icon);
      if (gate) return gate;
      if (!st[key] && !st[key + "Error"]) {
        load(key, view, function () { return api(base); });
      }
      var d = st[key], items = d ? (d[isModels ? "models" : "exams"] || []) : null;
      if (d && d.sectionLocked) return lockedView(title, meta, icon);
      return topbar() + '<main class="page">' + backHead(title, meta, "home") +
        (!items ? (loadingOrError(key, view, icon) || lockedView(title, meta, icon))
          : !items.length ? empty(icon, "لا توجد عناصر بعد", "هتظهر هنا أول ما تتنشر.")
          : items.map(function (m) {
              var sub = [m.subjectName || m.subject, m.year, m.round,
                arNum(m.count || 0) + " سؤال",
                m.durationMinutes ? arNum(m.durationMinutes) + " دقيقة" : ""]
                .filter(Boolean).join(" • ");
              return row(icon, isModels ? "#F5B301" : "#22C55E",
                isModels ? "rgba(245,179,1,.15)" : "rgba(34,197,94,.14)",
                esc(m.title), esc(sub),
                'data-qgsec-exam="' + esc(m.id) + '" data-qgsec-examkind="' + kind + '"',
                m.locked ? "مقفول" : "");
            }).join("")) + "</main>";
    };
  }
  function openExam(kind, id) {
    var base = kind === "models" ? "/api/models/" : "/api/past-exams/";
    return api(base + encodeURIComponent(id)).then(function (m) {
      if (m.locked) { toast(m.lockNote || "إجاباته لسه مش متاحة"); return m; }
      if (typeof deps.startExam === "function") {
        deps.startExam({ title: m.title, questions: m.questions || [],
          passages: m.passages || [], essays: m.essays || [],
          minutes: m.durationMinutes || 180, kind: kind, id: m.id });
      } else toast("شاشة حل الامتحان من الجزء الأساسي لسه ما اتربطتش");
      return m;
    }).catch(function (e) {
      if (e.data && e.data.sectionLocked) toast("القسم ده مقفول حالياً");
      else toast(e.message);
      throw e;
    });
  }

  /* ---------- aseer: locked shell only, NO endpoint, questions never added ---------- */
  function vAseer() {
    return topbar() + '<main class="page">' + backHead("عصير الكتب", "قريبًا", "home") +
      row("book", "#F59E0B", "rgba(245,158,11,.16)", "اللغة العربية", "قريبًا", 'data-go="aseer"', "مقفول") +
      row("flask", "#4ADE80", "rgba(74,222,128,.15)", "الكيمياء", "قريبًا", 'data-go="aseer"', "مقفول") +
      "</main>";
  }

  /* ---------- worship & Quran ----------
     GET /api/quran-mem/state -> {ok,premium,dashboard:{plans,due,weak,streak,
       worship:{points,prayerPoints,prayers:[{id,label,done}],kahf:{open,done,points}}}}
     POST /api/quran-mem/worship {action:"prayer",prayer,done} | {action:"kahf"}
     POST /api/quran-mem/plan {track,surah,from,toSurah,to,days,perDay}
                               | {action:"delete|pause|resume",id}
     GET /api/quran-mem/text?surah=&from=&to= ; /training?...&count=9
     POST /api/quran-mem/grade {refs,typed} ; /complete {refs,score,review,weakWords}
     Religion: GET /api/religion/meta, POST /quiz, POST /submit.
     Recordings stay on the device: li has no upload endpoint for them. */
  var PRAYERS = [["fajr", "الفجر"], ["dhuhr", "الظهر"], ["asr", "العصر"],
                 ["maghrib", "المغرب"], ["isha", "العشاء"]];
  function vWorship() {
    var st = state();
    var gate = lockGate("quranmem", "worship", "العبادة وحفظ القرآن", "", "mosque");
    if (gate && accessible("quranmem") === false) return gate;
    if (!st.worship && !st.worshipError) {
      load("worship", "worship", function () { return api("/api/quran-mem/state"); });
    }
    var dash = st.worship && st.worship.dashboard;
    var w = dash && dash.worship;
    var pts = w ? (w.points || 0) : 0;
    var done = {};
    if (w) (w.prayers || []).forEach(function (p) { done[p.id] = !!p.done; });
    var kahf = w && w.kahf;
    return topbar() + '<main class="page">' +
      backHead("العبادة وحفظ القرآن", "نقاط العبادة " + arNum(pts), "home") +
      (!w ? (loadingOrError("worship", "worship", "mosque") || lockedView("العبادة وحفظ القرآن", "", "mosque"))
        : '<div class="sec">الصلوات الخمس — ١٠ نقاط لكل صلاة</div>' +
          PRAYERS.map(function (p) {
            return '<button class="row" data-qgsec-prayer="' + p[0] + '">' +
              '<span class="squircle" style="background:rgba(45,212,191,.15);color:#2DD4BF">' +
              ic(done[p[0]] ? "check" : "mosque", 23) + '</span><span class="grow"><span class="name">' +
              p[1] + '</span><br><span class="meta">' +
              (done[p[0]] ? "تمت • اضغط للإلغاء وخصم النقاط" : "١٠ نقاط") +
              "</span></span></button>";
          }).join("") +
          '<div class="sec">خطة مراجعة الحفظ</div><div class="card">' +
          '<label class="f">من سورة / آية</label><input class="input" id="qgSecPlanFrom" placeholder="مثال: يس / ١">' +
          '<label class="f">إلى سورة / آية</label><input class="input" id="qgSecPlanTo" placeholder="مثال: الناس / ٦">' +
          '<p class="sub">منتقي ١١٤ سورة، رقم الآية بعد الآية، والتسجيلات الخاصة على الجهاز فقط ومش بتترفع.</p>' +
          '<button class="btn block" data-qgsec-act="quran-plan">حفظ الخطة</button></div>' +
          row("book", "#2DD4BF", "rgba(45,212,191,.15)", "سورة الكهف",
            "من مغرب الخميس لمغرب الجمعة بتوقيت القاهرة • ٥٠ نقطة أسبوعيًا" +
            (kahf && kahf.done ? " • تمت" : kahf && kahf.open ? " • مفتوحة دلوقتي" : ""),
            'data-qgsec-act="kahf"', kahf && kahf.done ? "تمت" : "")) +
      "</main>";
  }
  function togglePrayer(id) {
    var st = state(), w = st.worship && st.worship.dashboard && st.worship.dashboard.worship;
    var cur = w && (w.prayers || []).filter(function (p) { return p.id === id; })[0];
    return post("/api/quran-mem/worship", { action: "prayer", prayer: id, done: !(cur && cur.done) })
      .then(function (d) {
        if (st.worship && st.worship.dashboard) st.worship.dashboard = d.dashboard || st.worship.dashboard;
        bust("worship"); cache.worship = { at: Date.now(), data: st.worship };
        rerender("worship"); return d;
      });
  }

  /* ---------- games ----------
     GET /api/games/lobby -> {open,mine,invites,online,access:{locked,unlocked,
       missions,canClaim,claimedToday,remainingSec,usage},gameStats}
     POST /api/games/unlock ; POST /api/games/usage {action:start|heartbeat|stop,game,sessionId}
     POST /api/games/create|rematch, GET /api/games/:code[/state],
     POST /api/games/:code/join|decline|move|resign|draw (room UI = host part).
     v5 rows are categories; they map to li GAME_IDS below, shape unchanged. */
  var GAME_ROWS = [
    ["تحدي السرعة", "جاوب قبل ما الوقت يخلص", "zap", "#F59E0B", "rgba(245,158,11,.16)", "reaction"],
    ["معلومات عامة", "٦٠٢ اختبار ذكاء ومعلومات", "brain", "#A78BFA", "rgba(167,139,250,.16)", "general"],
    ["أسئلة دينية", "اختبر معلوماتك الدينية", "mosque", "#2DD4BF", "rgba(45,212,191,.15)", "religion"],
    ["مين الأسرع؟", "تحدي مباشر ضد صديق", "swords", "#F472B6", "rgba(244,114,182,.15)", "xo"],
    ["ذاكرة الأبطال", "افتكر وطابق البطاقات", "layers", "#38BDF8", "rgba(56,189,248,.16)", "memory"]
  ];
  function vGames() {
    var st = state();
    if (!st.games && !st.gamesError) {
      load("games", "games", function () { return api("/api/games/lobby"); });
    }
    var access = st.games && st.games.access;
    var lockMeta = access && access.locked
      ? (access.canClaim ? "خلصت مهام النهارده — دوس تفتح ساعة لعب"
                         : "الألعاب بتفتح ساعة بعد مهام النهارده")
      : null;
    return topbar() + '<main class="page">' +
      backHead("الألعاب", "العب واكسب نقاط وانت بتتعلم", "home") +
      '<div class="carousel" style="height:128px"><div class="slide on" style="background:linear-gradient(120deg,#3B0764,#7C3AED 60%,#E91E63)"><h2>اختبارات معلومات وذكاء</h2><p>602 اختبار • دينية وذكاء وتحدي وسرعة</p><button class="cta" data-qgsec-game="general">العب الآن</button></div></div>' +
      (lockMeta ? '<div class="sec">' + esc(lockMeta) + "</div>" +
        (access.canClaim ? '<button class="btn block" data-qgsec-act="games-unlock">افتح الألعاب ساعة</button>' : "")
        : "") +
      '<div class="sec">كل الألعاب</div>' +
      GAME_ROWS.map(function (g) {
        var usage = access && access.usage && access.usage.games && access.usage.games[g[5]];
        var meta = usage && usage.exhausted ? "خلصت ساعة اللعبة دي النهارده" : g[1];
        return '<button class="row" data-qgsec-game="' + g[5] + '">' +
          '<span class="squircle" style="background:' + g[4] + ";color:" + g[3] + '">' + ic(g[2], 23) +
          '</span><span class="grow"><span class="name">' + esc(g[0]) + '</span><br><span class="meta">' +
          esc(meta) + '</span></span><span class="badge gold">+٥٠ نقطة</span></button>';
      }).join("") + "</main>";
  }

  /* ---------- custom (private) exams ----------
     GET /api/custom-exams -> {exams:[examPublicView],serverNow}
     GET /api/custom-exams/:id ; POST /api/custom-exams/:id/start
     POST /api/custom-exams/attempt/:id/autosave|submit {answers}
     GET  /api/custom-exams/attempt/:id/review
     Admin CRUD lives under /api/admin/custom-exams (owner studio). */
  function vCustomExams() {
    var st = state();
    if (!st.customExams && !st.customExamsError) {
      load("customExams", "customExams", function () { return api("/api/custom-exams"); });
    }
    var exams = st.customExams && st.customExams.exams;
    return topbar() + '<main class="page">' +
      backHead("امتحاناتي الخاصة", "محاولة واحدة ونتائج وشهادات", "home") +
      (!exams ? (loadingOrError("customExams", "customExams", "calendar") || "")
        : !exams.length ? empty("calendar", "لا توجد امتحانات خاصة مفتوحة الآن",
            "الامتحانات اللي سيف ينشرها هتظهر هنا.")
        : exams.map(function (e) {
            var meta = [arNum(e.questionCount || 0) + " سؤال",
              e.durationMinutes ? arNum(Math.round(e.durationMinutes / 60 * 10) / 10) + " ساعة" : "",
              e.phase === "open" ? "مفتوح دلوقتي" : e.phase === "upcoming" ? "لسه ما بدأش" : "قفل"]
              .filter(Boolean).join(" • ");
            return row("trophy", "#F5B301", "rgba(245,179,1,.15)", esc(e.title), esc(meta),
              'data-qgsec-customexam="' + esc(e.id) + '"');
          }).join("")) + "</main>";
  }

  /* ---------- certificates ----------
     GET /api/certificates/mine -> {certificates:[{id,name,title,variant,heading,
       grantText,highlightText,subject,lesson,statsText,scoreText,points,correct,
       date,createdAt,downloadedAt}],pending}
     POST /api/certificates/:id/downloaded (after the host renders/downloads).
     Certificate image rendering is client-side in li; host supplies it. */
  function vCertificates() {
    var st = state();
    if (!st.certificates && !st.certificatesError) {
      load("certificates", "certificates", function () { return api("/api/certificates/mine"); });
    }
    var certs = st.certificates && st.certificates.certificates;
    return topbar() + '<main class="page">' +
      backHead("شهاداتي", "شهادات الأبطال والامتحانات", "heroes") +
      (!certs ? (loadingOrError("certificates", "certificates", "trophy") || "")
        : !certs.length ? empty("trophy", "لا توجد شهادات بعد",
            "شهادات أول ٣ في الامتحانات والتحديات هتظهر هنا وتقدر تنزّلها.")
        : certs.map(function (c) {
            return row("trophy", "#F5B301", "rgba(245,179,1,.15)", esc(c.title || c.heading || "شهادة"),
              esc([c.subject, c.lesson, c.scoreText, c.date].filter(Boolean).join(" • ")),
              'data-qgsec-cert="' + esc(c.id) + '"', c.downloadedAt ? "" : "جديدة");
          }).join("")) + "</main>";
  }

  /* ---------- pomodoro + calculator (tools) ----------
     GET /api/pomo/me?id= ; GET /api/pomo/top -> {top:[{name,title,points,minutes}]}
     POST /api/pomo/complete {tg_id|anon_id,minutes,bet} — bet is FORCED to 0
     here: QuizGiant has no betting, even though li still exposes /bet + /shop.
     POST /api/pomo/group/create {study,rest} ; /group/join {code}. */
  function meId() {
    if (typeof deps.meId === "function") return deps.meId();
    var p = storeGet("profile", null);
    return (p && (p.id || p.tg_id)) || "";
  }
  function vTools() {
    var st = state();
    if (!st.pomo && !st.pomoError && meId()) {
      load("pomo", "tools", function () {
        return api("/api/pomo/me?id=" + encodeURIComponent(meId()));
      });
    }
    var pts = st.pomo && (st.pomo.points != null ? st.pomo.points : st.pomo.pomoPoints);
    return topbar() + '<main class="page">' +
      backHead("أدواتي", "بومودورو وآلة حاسبة", "home") +
      '<div class="grid2"><button class="bigcard" data-qgsec-act="pomo" style="background:linear-gradient(135deg,#831843,#E91E63)">' +
      ic("clock", 34) + "<b>البومودورو</b>" +
      '<span style="font-size:12.5px;opacity:.88;font-weight:700">جلسات تركيز ومعسكرات' +
      (pts != null ? " • " + arNum(pts) + " نقطة" : "") + "</span></button>" +
      '<button class="bigcard" data-qgsec-act="calc" style="background:linear-gradient(135deg,#0B2A4A,#1D9BF0)">' +
      ic("target", 34) + "<b>الآلة الحاسبة</b>" +
      '<span style="font-size:12.5px;opacity:.88;font-weight:700">حساب سريع داخل المنصة</span></button></div>' +
      '<div id="qgToolOut" style="margin-top:14px"></div></main>';
  }
  /* Safe arithmetic (same whitelist as v5, no Function/eval). */
  function calcExpr(v) {
    if (!/^[0-9+\-*/(). ]+$/.test(v)) return null;
    var i = 0;
    function peek() { while (v[i] === " ") i++; return v[i]; }
    function expr() {
      var x = term();
      while (peek() === "+" || peek() === "-") { var op = v[i++]; var y = term(); x = op === "+" ? x + y : x - y; }
      return x;
    }
    function term() {
      var x = factor();
      while (peek() === "*" || peek() === "/") { var op = v[i++]; var y = factor(); x = op === "*" ? x * y : x / y; }
      return x;
    }
    function factor() {
      if (peek() === "(") { i++; var x = expr(); if (peek() === ")") i++; return x; }
      if (peek() === "-") { i++; return -factor(); }
      var m = /^[0-9]*\.?[0-9]+/.exec(v.slice(i));
      if (!m) throw new Error("bad");
      i += m[0].length; return parseFloat(m[0]);
    }
    try {
      var out = expr();
      if (peek() !== undefined || !isFinite(out)) return null;
      return Math.round(out * 1e10) / 1e10;
    } catch (e) { return null; }
  }

  /* ---------- settings ----------
     notif  -> POST /api/notifications/prefs {notifyBot}
     public -> POST /api/profile {privacyPrefs:{profile,points:"everyone|friends"}}
     challenge -> POST /api/profile {privacyPrefs:{challengeChat},acceptMessages}
     sound  -> local only (li has no endpoint) — flagged in REPORT.
     Account: GET /api/account/export, POST /import {data}, /clear-progress
     {confirm:true}, /delete {confirm:true} — API only, no new buttons. */
  function syncSetting(key, on) {
    if (key === "notif") return post("/api/notifications/prefs", { notifyBot: !!on });
    if (key === "public") {
      return post("/api/profile", { privacyPrefs: {
        profile: on ? "everyone" : "friends", points: on ? "everyone" : "friends" } });
    }
    if (key === "challenge") {
      return post("/api/profile", { acceptMessages: !!on,
        privacyPrefs: { challengeChat: on ? "everyone" : "none" } });
    }
    return Promise.resolve({ ok: true, localOnly: true }); /* sound */
  }

  /* ---------- owner studio ----------
     Server-enforced owner/panel only; a student never gets data from these.
     GET /api/admin/overview?q= (panel headers from host) — response contains
     ids/usernames, so the adapter renders ONLY aggregate stats and strips
     every identifier before it touches the DOM.
     POST /api/admin/section-locks {section,locked}
     POST /api/admin/section-grants {id,section,granted,durationDays|expiresAt}
     POST /api/admin/verification, /maintenance {enabled,message},
          /broadcast, /announce-content, /certificate, /ban, /delete-user,
          /challenge-cancel, /chat-report-resolve, /social-moderation,
          /challenge-channel, /honors-post, /panel, /question-studio/*
     GET/POST /api/abqarino/control|inbox, /api/cookie/control|inbox,
              /api/jesko/control|inbox (owner session)
     POST /api/owner/badge|abqarino-badge|cookie-badge|announcements-badge|
          jesko-badge|user-badge {type} — Seif alone, 15 shapes, no student
          is ever verified by this adapter. */
  function isOwner() {
    if (typeof deps.isOwner === "function") return !!deps.isOwner();
    var p = storeGet("profile", null);
    return !!(p && (p.isOwner || p.owner));
  }
  function adminOpts() {
    return typeof deps.adminHeaders === "function" ? { headers: deps.adminHeaders() } : {};
  }
  function stripOwnerOverview(d) {
    if (!d || typeof d !== "object") return null;
    var s = d.stats || {};
    return {
      totalUsers: d.totalUsers != null ? d.totalUsers : s.totalUsers,
      todayUsers: d.todayUsers != null ? d.todayUsers : s.todayUsers,
      online: d.online != null ? d.online : s.online,
      quizzesToday: s.quizzesToday, challengeLive: s.challengeLive,
      challengeOpen: s.challengeOpen, chatReportsOpen: s.chatReportsOpen,
      maintenance: d.maintenance || null,
      sectionLocks: d.sectionLocks || null
    };
  }
  function vOwner() {
    if (!isOwner()) {
      return lockedView("استوديو المالك", "تحكم عبقرينو والتوثيق والأقسام — لسيف فقط", "shield");
    }
    var st = state();
    if (!st.owner && !st.ownerError) {
      load("owner", "owner", function () {
        return api("/api/admin/overview?q=", adminOpts()).then(stripOwnerOverview);
      });
    }
    var o = st.owner;
    var stats = o ? [
      ["users", "#4ADE80", "rgba(74,222,128,.15)", "الطلاب", num(o.totalUsers || 0) + " طالب • " + num(o.online || 0) + " متصل"],
      ["target", "#38BDF8", "rgba(56,189,248,.15)", "اختبارات النهارده", num(o.quizzesToday || 0)],
      ["swords", "#F472B6", "rgba(244,114,182,.15)", "تحديات مباشرة", num(o.challengeLive || 0) + " جارية • " + num(o.challengeOpen || 0) + " مفتوحة"]
    ].map(function (r) {
      return row(r[0], r[1], r[2], r[3], r[4], 'data-qgsec-owner="overview"');
    }).join("") : (loadingOrError("owner", "owner", "shield") || "");
    return topbar() + '<main class="page">' +
      backHead("استوديو المالك", "تحكم عبقرينو والتوثيق والأقسام — لسيف فقط", "home") +
      stats +
      row("bot", "#1D9BF0", "rgba(29,155,240,.15)", "تحكم عبقرينو", "الاسم والبيو والتوثيق والوارد", 'data-qgsec-owner="abqarino"') +
      row("sparkles", "#C084FC", "rgba(192,132,252,.16)", "تحكم Jesko Ai", "الاسم والبيو والتوثيق", 'data-qgsec-owner="jesko"') +
      row("lock", "#F5B301", "rgba(245,179,1,.15)", "تحكم كوكي", "خاصة بسيف فقط", 'data-qgsec-owner="cookie"') +
      row("shield", "#F5B301", "rgba(245,179,1,.15)", "الأقسام المقفولة والمنح", "النماذج والسابقة ولمّ المتراكم والمقالي والقرآن والدين", 'data-qgsec-owner="sections"') +
      row("calendar", "#C084FC", "rgba(192,132,252,.16)", "امتحاناتي الخاصة", "إنشاء ونشر ومتابعة ونتائج", 'data-qgsec-owner="customExams"') +
      "</main>";
  }

  /* ---------- public API surface (for host parts + tests) ---------- */
  var API = {
    sectionAccess: sectionAccess,
    booksMeta: function () { return api("/api/books?meta=1"); },
    booksSearch: function (q, subject, category, system, page) {
      var qs = "q=" + encodeURIComponent(q || "") + "&page=" + (page || 1) +
        (subject ? "&subject=" + encodeURIComponent(subject) : "") +
        (category ? "&category=" + encodeURIComponent(category) : "") +
        (system ? "&system=" + encodeURIComponent(system) : "");
      return api("/api/books?" + qs);
    },
    summaries: function () { return api("/api/summaries"); },
    summaryPages: function (code) { return api("/api/summaries/" + encodeURIComponent(code)); },
    models: function () { return api("/api/models"); },
    model: function (id) { return api("/api/models/" + encodeURIComponent(id)); },
    modelLessons: function (subject) { return api("/api/models/lessons?subject=" + encodeURIComponent(subject)); },
    modelByLesson: function (subject, chapter, path) {
      return api("/api/models/by-lesson?subject=" + encodeURIComponent(subject) +
        (chapter ? "&chapter=" + encodeURIComponent(chapter) : "") +
        (path ? "&path=" + encodeURIComponent(path) : ""));
    },
    pastExams: function () { return api("/api/past-exams"); },
    pastExam: function (id) { return api("/api/past-exams/" + encodeURIComponent(id)); },
    pastLessons: function (subject) { return api("/api/past-exams/lessons?subject=" + encodeURIComponent(subject)); },
    pastByLesson: function (subject, chapter, path) {
      return api("/api/past-exams/by-lesson?subject=" + encodeURIComponent(subject) +
        (chapter ? "&chapter=" + encodeURIComponent(chapter) : "") +
        (path ? "&path=" + encodeURIComponent(path) : ""));
    },
    essay: function () { return api("/api/essay"); },
    worshipState: function () { return api("/api/quran-mem/state"); },
    worship: function (body) { return post("/api/quran-mem/worship", body); },
    quranPlan: function (body) { return post("/api/quran-mem/plan", body); },
    quranText: function (surah, from, to) {
      return api("/api/quran-mem/text?surah=" + surah + "&from=" + from + "&to=" + to);
    },
    quranTraining: function (surah, from, to, count) {
      return api("/api/quran-mem/training?surah=" + surah + "&from=" + from + "&to=" + to +
        "&count=" + (count || 9));
    },
    quranGrade: function (refs, typed) { return post("/api/quran-mem/grade", { refs: refs, typed: typed }); },
    quranComplete: function (body) { return post("/api/quran-mem/complete", body); },
    religionMeta: function () { return api("/api/religion/meta"); },
    religionQuiz: function (body) { return post("/api/religion/quiz", body); },
    religionSubmit: function (answers) { return post("/api/religion/submit", { answers: answers }); },
    reciters: function () { return api("/api/quran/reciters"); },
    gamesLobby: function () { return api("/api/games/lobby"); },
    gamesUnlock: function () { return post("/api/games/unlock", {}); },
    gamesUsage: function (action, game, sessionId) {
      return post("/api/games/usage", { action: action, game: game, sessionId: sessionId });
    },
    gamesCreate: function (body) { return post("/api/games/create", body); },
    gameRoom: function (code) { return api("/api/games/" + encodeURIComponent(code)); },
    customExams: function () { return api("/api/custom-exams"); },
    customExam: function (id) { return api("/api/custom-exams/" + encodeURIComponent(id)); },
    customExamStart: function (id) { return post("/api/custom-exams/" + encodeURIComponent(id) + "/start", {}); },
    customAttempt: function (attemptId, action, answers) {
      var path = "/api/custom-exams/attempt/" + encodeURIComponent(attemptId) + "/" + action;
      return action === "review" ? api(path) : post(path, { answers: answers || {} });
    },
    certificates: function () { return api("/api/certificates/mine"); },
    certificateDownloaded: function (id) {
      return post("/api/certificates/" + encodeURIComponent(id) + "/downloaded", {});
    },
    pomoMe: function () { return api("/api/pomo/me?id=" + encodeURIComponent(meId())); },
    pomoTop: function () { return api("/api/pomo/top"); },
    pomoComplete: function (minutes) {
      /* bet forced 0: no betting in QuizGiant */
      return post("/api/pomo/complete", { tg_id: meId(), minutes: minutes, bet: 0 });
    },
    pomoGroupCreate: function (study, rest) {
      return post("/api/pomo/group/create", { tg_id: meId(), study: study || 25, rest: rest || 5 });
    },
    pomoGroupJoin: function (code) {
      return post("/api/pomo/group/join", { tg_id: meId(), code: code });
    },
    syncSetting: syncSetting,
    accountExport: function () { return api("/api/account/export"); },
    accountImport: function (data) { return post("/api/account/import", { data: data }); },
    accountClearProgress: function () { return post("/api/account/clear-progress", { confirm: true }); },
    accountDelete: function () { return post("/api/account/delete", { confirm: true }); },
    ownerOverview: function (q) {
      return api("/api/admin/overview?q=" + encodeURIComponent(q || ""), adminOpts());
    },
    ownerSectionLock: function (section, locked) {
      return post("/api/admin/section-locks", { section: section, locked: !!locked }, adminOpts());
    },
    ownerSectionGrant: function (id, section, granted, durationDays) {
      return post("/api/admin/section-grants",
        { id: id, section: section, granted: !!granted, durationDays: durationDays }, adminOpts());
    },
    ownerMaintenance: function (enabled, message) {
      return post("/api/admin/maintenance", { enabled: !!enabled, message: message || "" }, adminOpts());
    },
    assistantControl: function (who) { return api("/api/" + who + "/control"); },
    assistantControlSave: function (who, body) { return post("/api/" + who + "/control", body); },
    assistantInbox: function (who) { return api("/api/" + who + "/inbox"); },
    ownerBadge: function (which, type) {
      return post("/api/owner/" + which + "-badge", { type: type });
    }
  };

  /* ---------- events ---------- */
  function onClick(e) {
    var el = e.target.closest && e.target.closest(
      "[data-qgsec-retry],[data-qgsec-booksubject],[data-qgsec-book],[data-qgsec-books-more]," +
      "[data-qgsec-summary],[data-qgsec-exam],[data-qgsec-prayer],[data-qgsec-act]," +
      "[data-qgsec-game],[data-qgsec-customexam],[data-qgsec-cert],[data-qgsec-owner]");
    if (!el) return;
    var st = state();
    if (el.hasAttribute("data-qgsec-retry")) {
      var key = el.getAttribute("data-qgsec-retry");
      bust(key); delete st[key]; delete st[key + "Error"];
      if (key === "sectionAccess") delete st.sectionAccess;
      rerender(el.getAttribute("data-qgsec-view")); return;
    }
    if (el.hasAttribute("data-qgsec-booksubject")) {
      st.bookSubject = el.getAttribute("data-qgsec-booksubject");
      st.booksListFor = null; delete st.booksList; rerender("books"); return;
    }
    if (el.hasAttribute("data-qgsec-books-more")) {
      var d = st.booksList;
      booksSearch((S().qgBookQ || "").trim(), st.bookSubject || "", (d ? d.page : 1) + 1)
        .then(function (next) {
          if (d && next.items) { next.items = (d.items || []).concat(next.items); st.booksList = next; }
          rerender("books");
        }).catch(function (err) { toast(err.message); });
      return;
    }
    if (el.hasAttribute("data-qgsec-book")) {
      var url = el.getAttribute("data-qgsec-book");
      /* proxy_url only — never an upstream/download_url */
      if (/^\/api\/books\/[^/]+\/download(\?|$)/.test(url)) {
        if (typeof deps.openBook === "function") deps.openBook(url);
        else if (global.open) global.open(url, "_blank");
      }
      return;
    }
    if (el.hasAttribute("data-qgsec-summary")) {
      st.summaryCode = el.getAttribute("data-qgsec-summary");
      st.summaryName = el.getAttribute("data-qgsec-summaryname");
      rerender("summaries"); return;
    }
    if (el.hasAttribute("data-qgsec-exam")) {
      openExam(el.getAttribute("data-qgsec-examkind"), el.getAttribute("data-qgsec-exam"))
        .catch(function () {});
      return;
    }
    if (el.hasAttribute("data-qgsec-prayer")) {
      togglePrayer(el.getAttribute("data-qgsec-prayer"))
        .catch(function (err) { toast(err.message); });
      return;
    }
    if (el.hasAttribute("data-qgsec-game")) {
      var game = el.getAttribute("data-qgsec-game");
      var access = st.games && st.games.access;
      if (access && access.locked && !access.ownerBypass) {
        toast(access.canClaim ? "افتح الألعاب الأول من زرار الفتح" : "خلّص مهام النهارده الأول عشان تفتح الألعاب ساعة");
        return;
      }
      if (typeof deps.openGame === "function") deps.openGame(game);
      else toast("شاشة اللعبة من الجزء الأساسي لسه ما اتربطتش");
      return;
    }
    if (el.hasAttribute("data-qgsec-customexam")) {
      var examId = el.getAttribute("data-qgsec-customexam");
      if (typeof deps.openCustomExam === "function") deps.openCustomExam(examId);
      else API.customExam(examId).then(function (d) {
        toast(d.exam && d.exam.phase === "open" ? "الامتحان مفتوح" : "الامتحان لسه ما بدأش أو قفل");
      }).catch(function (err) { toast(err.message); });
      return;
    }
    if (el.hasAttribute("data-qgsec-cert")) {
      var certId = el.getAttribute("data-qgsec-cert");
      var cert = ((st.certificates || {}).certificates || [])
        .filter(function (c) { return String(c.id) === certId; })[0];
      if (typeof deps.downloadCertificate === "function") {
        Promise.resolve(deps.downloadCertificate(cert)).then(function () {
          return API.certificateDownloaded(certId);
        }).then(function () { bust("certificates"); delete st.certificates; rerender("certificates"); })
          .catch(function (err) { toast(err.message); });
      } else toast("تنزيل الشهادة من الجزء الأساسي لسه ما اتربطش");
      return;
    }
    if (el.hasAttribute("data-qgsec-owner")) {
      var which = el.getAttribute("data-qgsec-owner");
      if (typeof deps.openOwner === "function") deps.openOwner(which);
      else toast("استوديو المالك من الجزء الأساسي لسه ما اتربطش");
      return;
    }
    var act = el.getAttribute("data-qgsec-act");
    if (act === "kahf") {
      post("/api/quran-mem/worship", { action: "kahf" }).then(function (d) {
        if (st.worship && st.worship.dashboard) st.worship.dashboard = d.dashboard;
        toast("اتسجلت سورة الكهف • ٥٠ نقطة"); rerender("worship");
      }).catch(function (err) { toast(err.message); });
    } else if (act === "quran-plan") {
      var from = (global.document.getElementById("qgSecPlanFrom") || {}).value || "";
      var to = (global.document.getElementById("qgSecPlanTo") || {}).value || "";
      var parse = function (v) {
        var m = String(v).match(/(\d+)\s*\/\s*(\d+)/);
        return m ? { surah: +m[1], ayah: +m[2] } : null;
      };
      var a = parse(from), b = parse(to);
      if (!a || !b) { toast("اكتب الخطة برقم السورة / الآية، مثال: 36 / 1"); return; }
      API.quranPlan({ track: "review", surah: a.surah, from: a.ayah, toSurah: b.surah, to: b.ayah })
        .then(function () { bust("worship"); delete st.worship; toast("اتحفظت خطة المراجعة"); rerender("worship"); })
        .catch(function (err) { toast(err.message); });
    } else if (act === "games-unlock") {
      API.gamesUnlock().then(function () {
        bust("games"); delete st.games; toast("اتفتحت الألعاب ساعة"); rerender("games");
      }).catch(function (err) { toast(err.message); });
    } else if (act === "pomo") {
      var out = global.document.getElementById("qgToolOut");
      if (out) out.innerHTML = '<div class="card"><b>جلسة تركيز ٢٥ دقيقة</b>' +
        '<p class="sub">المعسكرات ما بتفتحش الجروب تلقائيًا بعد انتهاء المعسكر.</p>' +
        '<button class="btn block" data-qgsec-act="pomo-done">خلصت الجلسة</button></div>';
    } else if (act === "pomo-done") {
      API.pomoComplete(25).then(function () {
        bust("pomo"); delete st.pomo; toast("اتسجلت جلسة التركيز"); rerender("tools");
      }).catch(function (err) { toast(err.message); });
    } else if (act === "calc") {
      var out2 = global.document.getElementById("qgToolOut");
      if (out2) {
        out2.innerHTML = '<div class="card"><input class="input" id="qgCalc" placeholder="مثال: 12*8+4">' +
          '<button class="btn block" id="qgCalcBtn" style="margin-top:10px">احسب</button>' +
          '<h2 id="qgCalcOut" style="margin-top:10px"></h2></div>';
        global.document.getElementById("qgCalcBtn").onclick = function () {
          var v = global.document.getElementById("qgCalc").value;
          var r = calcExpr(v);
          global.document.getElementById("qgCalcOut").textContent =
            r == null ? "اكتب عملية حسابية صحيحة" : r;
        };
      }
    }
  }
  function onInput(e) {
    if (e.target.id === "qgBookSearch") {
      S().qgBookQ = e.target.value;
      state().bookSubject = ""; state().booksListFor = null; delete state().booksList;
      var pos = e.target.selectionStart;
      rerender("books");
      var n = global.document.getElementById("qgBookSearch");
      if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (err) {} }
    }
  }
  /* Settings toggles: v5 handler flips S.settings first (bubble order),
     then we persist; on failure we revert the switch. */
  function onSettingClick(e) {
    var el = e.target.closest && e.target.closest("[data-setting]");
    if (!el || S().view !== "settings") return;
    var key = el.getAttribute("data-setting");
    var on = !!(S().settings && S().settings[key]);
    syncSetting(key, on).catch(function (err) {
      if (S().settings) S().settings[key] = !on;
      toast(err.message || "ما اتحفظش الإعداد");
      rerender("settings");
    });
  }

  function init(newDeps) {
    deps = Object.assign({}, deps, newDeps || {});
    if (global.VIEWS) {
      global.VIEWS.books = vBooks;
      global.VIEWS.summaries = vSummaries;
      global.VIEWS.models = examSection("models");
      global.VIEWS.past = examSection("past");
      global.VIEWS.backlog = function () {
        var gate = lockGate("lamm", "backlog", "لمّ المتراكم", "خطة مراجعة", "clock");
        return gate || lockedView("لمّ المتراكم", "خطة مراجعة", "clock");
      };
      global.VIEWS.aseer = vAseer;
      global.VIEWS.worship = vWorship;
      global.VIEWS.games = vGames;
      global.VIEWS.customExams = vCustomExams;
      global.VIEWS.certificates = vCertificates;
      global.VIEWS.tools = vTools;
      global.VIEWS.owner = vOwner;
    }
    if (global.document && !init._bound) {
      init._bound = true;
      global.document.addEventListener("click", onClick, true);
      global.document.addEventListener("click", onSettingClick, false);
      global.document.addEventListener("input", onInput);
    }
    return QG_SECTIONS;
  }

  var QG_SECTIONS = {
    init: init, api: API, calcExpr: calcExpr,
    stripOwnerOverview: stripOwnerOverview,
    views: { books: vBooks, summaries: vSummaries, aseer: vAseer, worship: vWorship,
             games: vGames, customExams: vCustomExams, certificates: vCertificates,
             tools: vTools, owner: vOwner,
             models: examSection("models"), past: examSection("past") },
    _cache: cache, _state: state
  };
  global.QG_SECTIONS = QG_SECTIONS;
  if (typeof module !== "undefined" && module.exports) module.exports = QG_SECTIONS;
})(typeof window !== "undefined" ? window : globalThis);
;
/* ===== segment: games-cert-quran adapter (games/certificates/Quran/summaries hooks) ===== */
/* QuizGiant v5-live — games / certificates / Quran / summaries hooks.
   Fills the sections-adapter hooks (openGame, downloadCertificate) and adds
   the 114-surah picker, device-only private recording and the summary page
   viewer, in v5 shape only (page/card/row/chip/btn/quizopt/searchbox/input
   + v5 CSS vars; no new colours, no verification/badge drawing — names go
   through deps.nameHTML when the host supplies its exact renderer).
   Every endpoint already exists in li server.js; no server change, no
   secret. Gameplay engines (trivia data, 20 mini games, certificate canvas)
   are extracted verbatim from li public/app.js by build.py and re-classed
   to v5; room games (xo/chess) talk to the real li room APIs.
   Host integration (single app.js):
     QG_GCQ.init({ api, mount, go, toast, confirm, nameHTML, avatarHTML,
                   backHead, topbar, ic, shareText })
     QG_SECTIONS.init({ ..., openGame: QG_GCQ.openGame,
                        downloadCertificate: QG_GCQ.downloadCertificate })
   Call QG_GCQ.leave() whenever the host navigates away from games so the
   usage heartbeat / room poll stop (usage is settled server-side anyway). */
(function (global) {
  "use strict";
  var deps = {};
  var GAME_IDS = ["xo","chess","general","religion","flags","memory","connect4",
    "math","words","guess","rps","reaction","sequence","mines","game2048",
    "snake","simon","hangman","stroop","typing","whack","higherlower",
    "sliding","numbermemory","truefalse"];
  var ROOM_GAMES = { xo: "إكس أوه", chess: "الشطرنج" };
  var TRIVIA_GAMES = { general: 1, religion: 1, flags: 1 };
  var AI_LEVELS = [["easy","سهل"],["medium","متوسط"],["hard","صعب — بيحل صح"]];
  var CHESS_TCS = [["unlimited","من غير وقت"],["60+0","1 دقيقة"],["180+2","3+2"],
    ["300+3","5+3"],["600+5","10+5"],["900+10","15+10"],["1800+20","30+20"]];
  var SURAH_NAMES = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الإنفطار","المطففين","الإنشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
  var AYAH_COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];

  function esc(s) {
    if (typeof global.esc === "function") return global.esc(String(s == null ? "" : s));
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function arNum(n) {
    if (typeof global.arNum === "function") return global.arNum(+n || 0);
    return String(+n || 0).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; });
  }
  function ic(name, size) {
    if (typeof deps.ic === "function") return deps.ic(name, size || 23);
    return typeof global.ic === "function" ? global.ic(name, size || 23) : "";
  }
  function toast(msg) {
    if (typeof deps.toast === "function") return deps.toast(msg);
    if (typeof global.toast === "function") return global.toast(msg);
  }
  function doc() { return deps.document || global.document; }
  function timers() {
    return deps.timers || { setInterval: global.setInterval, clearInterval: global.clearInterval,
      setTimeout: global.setTimeout, clearTimeout: global.clearTimeout };
  }
  function api(path, opts) {
    if (typeof deps.api !== "function") return Promise.reject(new Error("api مش مربوطة"));
    return deps.api(path, opts);
  }
  function post(path, body) { return api(path, { method: "POST", body: body || {} }); }

  /* ---------- mount: v5 page into the host root ---------- */
  var screenToken = 0;
  function alive() { return screenToken === alive.token; }
  alive.token = 0;
  function rootEl() {
    if (deps.root) return typeof deps.root === "function" ? deps.root() : deps.root;
    var d = doc();
    return d && (d.querySelector("#app .page-slot") || d.querySelector("#app") ||
      d.querySelector("main") || d.body);
  }
  function mount(html) {
    ensureStyle();
    if (typeof deps.mount === "function") return deps.mount(html);
    var el = rootEl();
    if (el) el.innerHTML = html;
    return el;
  }
  function $q(sel, root) {
    var el = root || rootEl();
    return el && el.querySelector ? el.querySelector(sel) : null;
  }
  var main = {
    set innerHTML(html) { mount(html); },
    get innerHTML() { var el = rootEl(); return el ? el.innerHTML : ""; },
    querySelectorAll: function (sel) {
      var el = rootEl();
      return el && el.querySelectorAll ? el.querySelectorAll(sel) : [];
    },
    querySelector: function (sel) { return $q(sel); }
  };
  function headHTML(title, meta) {
    if (typeof deps.backHead === "function") return deps.backHead(title, meta || "", "games");
    if (typeof global.backHead === "function") return global.backHead(title, meta || "", "games");
    return '<div class="backrow"><button data-go="games">' + ic("chevR", 19) +
      '</button><h1>' + esc(title) + '</h1><span class="sub">' + esc(meta || "") + "</span></div>";
  }
  function topbarHTML() {
    if (typeof deps.topbar === "function") return deps.topbar(false);
    return typeof global.topbar === "function" ? global.topbar(false) : "";
  }
  function errHTML(e) {
    var msg = (e && e.status === 401)
      ? "افتح المنصة من بوت تيليجرام أو سجّل دخولك في التطبيق عشان تلعب بهويتك"
      : ((e && e.message) || "حصلت مشكلة، حاول تاني");
    return '<div class="card" style="text-align:center;padding:26px 18px"><b>' +
      esc(msg) + '</b></div>';
  }
  /* Scoped board/grid layout only, coloured exclusively with v5 vars. */
  function ensureStyle() {
    var d = doc();
    if (!d || !d.createElement || (d.getElementById && d.getElementById("qg-gcq-style"))) return;
    var st = d.createElement("style");
    st.id = "qg-gcq-style";
    st.textContent =
      ".qg-board{display:grid;gap:8px;max-width:340px;margin:14px auto;direction:ltr}" +
      ".qg-xo{grid-template-columns:repeat(3,1fr)}" +
      ".qg-cell{aspect-ratio:1;border-radius:16px;background:var(--chip);border:1px solid var(--line);font-size:34px;font-weight:900;color:var(--blue)}" +
      ".qg-cell.o{color:var(--pink)}.qg-cell.win{border-color:var(--gold);background:rgba(245,179,1,.16)}" +
      ".qg-chess{grid-template-columns:repeat(8,1fr);gap:0;max-width:400px;border-radius:16px;overflow:hidden;border:1px solid var(--line)}" +
      ".qg-sq{aspect-ratio:1;font-size:clamp(20px,7vw,34px);line-height:1;position:relative;padding:0}" +
      ".qg-sq.light{background:#EAF1FB;color:#0D1B2E}.qg-sq.dark{background:#7C9CC4;color:#0D1B2E}" +
      ".qg-sq.sel{outline:3px solid var(--gold);outline-offset:-3px}" +
      ".qg-sq.last{box-shadow:inset 0 0 0 3px rgba(245,179,1,.75)}" +
      ".qg-sq .dot{position:absolute;inset:38%;border-radius:50%;background:rgba(34,197,94,.75)}" +
      ".qg-sq .wp{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.55)}" +
      ".qg-sq .bp{color:#101828;text-shadow:0 1px 1px rgba(255,255,255,.35)}" +
      ".mini-grid{display:grid;gap:8px;max-width:380px;margin:14px auto;direction:ltr}" +
      ".memory-grid,.mines-grid{grid-template-columns:repeat(4,1fr)}" +
      ".mines-grid,.whack-grid,.sliding-grid{grid-template-columns:repeat(5,1fr)}" +
      ".whack-grid,.sliding-grid{grid-template-columns:repeat(3,1fr)}" +
      ".g2048-grid{grid-template-columns:repeat(4,1fr)}" +
      ".mini-card{aspect-ratio:1;border-radius:14px;background:var(--chip);border:1px solid var(--line);font-size:20px;font-weight:900;color:var(--text)}" +
      ".mini-card.open{border-color:var(--blue)}.mini-card.done{border-color:var(--green);background:rgba(34,197,94,.14)}" +
      ".c4-board{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;max-width:380px;margin:14px auto;direction:ltr}" +
      ".c4-cell{aspect-ratio:1;border-radius:50%;background:var(--chip);border:1px solid var(--line)}" +
      ".c4-cell.x{background:var(--pink)}.c4-cell.o{background:var(--gold)}" +
      ".snake-board{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;max-width:340px;margin:14px auto;direction:ltr}" +
      ".snake-board i{aspect-ratio:1;border-radius:4px;background:var(--chip)}" +
      ".snake-board i.head{background:var(--green)}.snake-board i.body{background:var(--teal)}" +
      ".snake-board i.food{background:var(--red)}" +
      ".game-pad{display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;margin:10px auto}" +
      ".game-pad button{min-height:52px;border-radius:14px;background:var(--chip);border:1px solid var(--line);font-size:20px;font-weight:900}" +
      ".simon-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:340px;margin:14px auto}" +
      ".simon-btn{min-height:96px;border-radius:18px;background:var(--simon);color:#fff;font-weight:900;font-size:18px;opacity:.55}" +
      ".simon-btn.on{opacity:1;transform:scale(1.03)}" +
      ".letter-grid{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px auto;max-width:400px}" +
      ".letter-grid .mini-card{aspect-ratio:auto;width:42px;height:42px}" +
      ".reaction-pad{display:block;width:100%;min-height:220px;border-radius:20px;margin:14px auto;font-size:22px;font-weight:900;background:var(--chip);color:var(--text);border:1px solid var(--line)}" +
      ".reaction-pad.ready{background:var(--green);color:#fff}" +
      ".trivia-opts{display:grid;gap:10px;margin:12px 0}" +
      ".trivia-q{text-align:center;font-size:18px;margin:12px 0}.trivia-q b{font-size:19px}" +
      ".flag-svg{width:100%;max-width:320px;border-radius:14px;border:1px solid var(--line)}" +
      ".big-card{font-size:44px}.qg-clock.low{color:var(--red)}" +
      ".qg-overlay{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}" +
      ".qg-sheet{background:var(--card);color:var(--text);width:100%;max-width:580px;max-height:88vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px))}" +
      ".qg-surah-list{overflow:auto;max-height:52vh;margin-top:10px}" +
      ".qg-cert-img{width:100%;border-radius:16px;border:1px solid var(--line)}";
    (d.head || d.body).appendChild(st);
  }

  /* ---------- usage heartbeat: POST /api/games/usage ----------
     start {game} -> {sessionId,usage}; heartbeat/stop {sessionId} every
     10s exactly like li (server settles elapsed, caps at 20s per beat and
     60min/game/day; 403 GAME_DAILY_LIMIT ends the session). */
  var usage = { sessionId: null, game: null, timer: null };
  function stopUsage() {
    var t = timers();
    if (usage.timer) { t.clearInterval(usage.timer); usage.timer = null; }
    var sid = usage.sessionId;
    usage.sessionId = null; usage.game = null;
    if (sid) post("/api/games/usage", { action: "stop", sessionId: sid }).catch(function () {});
  }
  function trackUsage(kind) {
    stopUsage();
    return post("/api/games/usage", { action: "start", game: kind }).then(function (d) {
      usage.sessionId = d.sessionId; usage.game = kind;
      var t = timers();
      usage.timer = t.setInterval(function () {
        if (!alive() || !usage.sessionId) { stopUsage(); return; }
        post("/api/games/usage", { action: "heartbeat", sessionId: usage.sessionId })
          .catch(function (e) {
            var sid = usage.sessionId;
            usage.sessionId = null; usage.game = null;
            if (usage.timer) { timers().clearInterval(usage.timer); usage.timer = null; }
            if (e && e.data && e.data.code === "GAME_DAILY_LIMIT") {
              toast("خلصت ساعة لعب اللعبة دي النهارده — ارجع بكرة يا بطل.");
              if (typeof deps.onDailyLimit === "function") deps.onDailyLimit(kind);
              else if (typeof deps.go === "function") deps.go("games");
            }
            return sid;
          });
      }, 10000);
      return d;
    });
  }
  function beginTrackedGame(kind, launch) {
    return trackUsage(kind).then(function () { launch(); }).catch(function (e) {
      if (e && e.data && e.data.code === "GAME_DAILY_LIMIT")
        toast("خلصت ساعة لعب اللعبة دي النهارده — ارجع بكرة يا بطل.");
      else toast((e && e.message) || "مش قادر أبدأ اللعبة دلوقتي.");
      if (typeof deps.go === "function") deps.go("games");
    });
  }

  /* ---------- room games (xo / chess) over li room APIs ----------
     POST /api/games/create {game,targetPubId,isPublic,vsAbqarino,aiLevel,
       timeControl} -> {code,room}; POST /api/games/rematch {code};
     GET /api/games/:code[/state] -> {room};
     POST /api/games/:code/join|decline|move|resign|draw.
     move xo {cell}; chess {from,to,promo}. Room view carries players
     (name/photo/side/isMe/online), state, turn, status, winner, reason,
     winLine, lastMove, moves, clocks, drawOfferBy, inviteLink. */
  var roomPoll = null, roomClock = null;
  function stopRoomTimers() {
    var t = timers();
    if (roomPoll) { t.clearInterval(roomPoll); roomPoll = null; }
    if (roomClock) { t.clearInterval(roomClock); roomClock = null; }
  }
  function leave() {
    alive.token = ++screenToken;
    stopRoomTimers();
    stopUsage();
    stopRecording(true);
  }
  function nameHTML(p, suffix) {
    if (typeof deps.nameHTML === "function") return deps.nameHTML(p, suffix || "");
    return esc((p && p.name) || "طالب") + esc(suffix || "");
  }
  function avatarHTML(p) {
    if (typeof deps.avatarHTML === "function") return deps.avatarHTML(p && p.photo, p && p.name);
    if (p && p.photo) return '<span class="avatar"><img alt="" src="' + esc(p.photo) + '"></span>';
    return '<span class="squircle" style="background:rgba(29,155,240,.16);color:var(--blue)"><b>' +
      esc(String((p && p.name) || "ط").charAt(0)) + "</b></span>";
  }
  function fmtClock(ms) {
    if (ms === null || ms === undefined) return "∞";
    var sec = Math.max(0, ms / 1000);
    if (sec < 20) return sec.toFixed(1);
    var m = Math.floor(sec / 60), ss = Math.floor(sec % 60);
    return m + ":" + String(ss).padStart(2, "0");
  }
  function roomResultText(room) {
    if (room.status === "open") return "مستنيين لاعب تاني يدخل… ابعت الكود أو الرابط لصاحبك";
    if (room.status === "cancelled")
      return room.reason === "declined" ? "الدعوة اترفضت"
        : room.reason === "expired" ? "الدعوة انتهت صلاحيتها" : "المباراة اتلغت";
    if (room.status === "finished") {
      if (room.winner === "draw") return "تعادل! مباراة قوية من الطرفين";
      var meP = room.players.find(function (p) { return p.isMe; });
      var winP = room.players.find(function (p) { return p.side === room.winner; });
      var reason = { timeout: "انتهى الوقت", checkmate: "كش مات", stalemate: "جمود",
        resign: "انسحاب", agreement: "اتفاق على التعادل", line: "ثلاثة على خط واحد",
        fifty: "قاعدة الخمسين نقلة", material: "قطع غير كافية للمات" }[room.reason] || "";
      return (meP && winP && meP.pubId === winP.pubId ? "كسبت يا بطل! "
        : winP ? "كسب " + winP.name + " " : "") + (reason ? "— " + reason : "");
    }
    var me = room.players.find(function (p) { return p.isMe; });
    if (!me) return "بتتفرج على المباراة";
    return room.turn === me.side
      ? (room.check ? "دورك — الملك في كش! حرّك بحكمة" : "دورك دلوقتي")
      : room.vsAbqarino ? "عبقرينو بيفكر…" : "دور خصمك…";
  }
  var CHESS_GLYPH = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
  function xoBoardHTML(board, winLine, interactive) {
    return '<div class="qg-board qg-xo">' + board.map(function (c, i) {
      return '<button type="button" class="qg-cell' + (c === "O" ? " o" : "") +
        (winLine && winLine.indexOf(i) >= 0 ? " win" : "") + '" data-cell="' + i + '"' +
        (interactive && !c ? "" : " disabled") + ">" + esc(c || "") + "</button>";
    }).join("") + "</div>";
  }
  function chessBoardHTML(state, mySide, selected, targets, lastMove, interactive) {
    var ranks = mySide === "b" ? [7,6,5,4,3,2,1,0] : [0,1,2,3,4,5,6,7];
    var files = mySide === "b" ? [7,6,5,4,3,2,1,0] : [0,1,2,3,4,5,6,7];
    var html = '<div class="qg-board qg-chess">';
    ranks.forEach(function (r) { files.forEach(function (f) {
      var i = r * 8 + f, p = state.board[i];
      var dark = (r + f) % 2 === 1;
      html += '<button type="button" class="qg-sq ' + (dark ? "dark" : "light") +
        (selected === i ? " sel" : "") +
        (lastMove && (lastMove.from === i || lastMove.to === i) ? " last" : "") +
        '" data-sq="' + i + '"' + (interactive ? "" : " disabled") + ">" +
        (targets && targets.indexOf(i) >= 0 ? '<i class="dot"></i>' : "") +
        (p ? '<span class="' + (p === p.toUpperCase() ? "wp" : "bp") + '">' +
          CHESS_GLYPH[p.toUpperCase()] + "</span>" : "") + "</button>";
    }); });
    return html + "</div>";
  }
  function openRoom(code, room) {
    leave(); alive.token = screenToken;
    var selected = null, promoPending = null, busy = false, roomAt = Date.now();
    if (room.players.some(function (p) { return p.isMe; }) &&
        (room.status === "open" || room.status === "playing")) {
      trackUsage(room.game).catch(function (e) {
        if (e && e.data && e.data.code === "GAME_DAILY_LIMIT") {
          toast("خلصت ساعة لعب اللعبة دي النهارده — ارجع بكرة يا بطل.");
          if (typeof deps.go === "function") deps.go("games");
        }
      });
    }
    function draw() {
      if (!alive()) { stopRoomTimers(); return; }
      var meP = room.players.find(function (p) { return p.isMe; });
      var oppP = room.players.find(function (p) { return !p.isMe; });
      var myTurn = room.status === "playing" && meP && room.turn === meP.side;
      var boardHTML;
      if (room.game === "xo") boardHTML = xoBoardHTML(room.state, room.winLine, myTurn);
      else {
        var G = global.QBankGames;
        var targets = (selected !== null && G && G.legalMoves)
          ? G.legalMoves(room.state, selected).map(function (m) { return m.to; }) : [];
        boardHTML = chessBoardHTML(room.state, meP ? meP.side : "w", selected,
          targets.filter(function (v, i, a) { return a.indexOf(v) === i; }),
          room.lastMove, room.status === "playing" && !!meP);
      }
      mount(topbarHTML() + '<main class="page">' +
        headHTML(ROOM_GAMES[room.game] || room.game,
          (room.timeControl && room.timeControl.label ? room.timeControl.label + " • " : "") +
          "كود المباراة " + room.code) +
        [oppP, meP].filter(Boolean).map(function (p) {
          return '<div class="row" style="cursor:default">' + avatarHTML(p) +
            '<span class="grow"><span class="name">' +
            nameHTML(p, p.isMe ? " (أنت)" : "") + '</span><br><span class="meta">' +
            (room.game === "xo" ? "بيلعب " + p.side : (p.side === "w" ? "الأبيض" : "الأسود")) +
            (p.online ? " • متصل" : "") +
            (room.status === "playing" && room.turn === p.side ? " • دوره دلوقتي" : "") +
            "</span></span>" +
            (room.game === "chess"
              ? '<b class="qg-clock" data-clock-side="' + p.side + '">' +
                fmtClock(room.clocks ? room.clocks[p.side] : null) + "</b>" : "") +
            "</div>";
        }).join("") +
        (!oppP ? '<div class="row" style="cursor:default"><span class="grow">' +
          '<span class="name">مستني خصم…</span><br><span class="meta">ابعت الرابط لصاحبك</span></span></div>' : "") +
        '<div class="card" style="text-align:center;margin:12px 0"><b>' +
          esc(roomResultText(room)) + "</b></div>" +
        boardHTML +
        (promoPending ? '<div class="card"><b>ترقّي البيدق لإيه؟</b><div class="chiprow" style="margin-top:10px">' +
          [["Q","وزير"],["R","رخ"],["B","فيل"],["N","حصان"]].map(function (x) {
            return '<button type="button" class="chip" data-promo="' + x[0] + '">' +
              CHESS_GLYPH[x[0]] + " " + x[1] + "</button>";
          }).join("") + "</div></div>" : "") +
        (room.drawOfferBy && meP && room.drawOfferBy !== meP.pubId && room.status === "playing"
          ? '<div class="card"><b>خصمك عارض التعادل</b><div class="chiprow" style="margin-top:10px">' +
            '<button type="button" class="btn" id="qgDrawAccept">اقبل التعادل</button>' +
            '<button type="button" class="btn ghost" id="qgDrawDecline">ارفض وكمل</button></div></div>' : "") +
        '<div class="chiprow" style="margin-top:14px">' +
        (room.status === "open" && meP
          ? '<button type="button" class="btn" id="qgShare">ابعت الدعوة لصاحبك</button>' : "") +
        (room.status === "open" && !meP
          ? '<button type="button" class="btn" id="qgJoin">ادخل المباراة</button>' +
            '<button type="button" class="btn ghost" id="qgDecline">ارفض الدعوة</button>' : "") +
        (room.status === "playing" && meP
          ? '<button type="button" class="btn ghost" id="qgDraw">اعرض تعادل</button>' +
            '<button type="button" class="btn pink" id="qgResign">انسحب</button>' : "") +
        (room.status === "open" && meP
          ? '<button type="button" class="btn pink" id="qgResign">إلغاء المباراة</button>' : "") +
        (room.status === "finished" && meP && room.players.length === 2
          ? '<button type="button" class="btn" id="qgRematch">العب تاني (تبديل ألوان)</button>' : "") +
        '<button type="button" class="btn ghost" data-go="games">كل الألعاب</button></div>' +
        (room.moves && room.moves.length
          ? '<div class="card" style="margin-top:12px"><b>النقلات</b><p class="sub">' +
            esc(room.game === "chess"
              ? room.moves.map(function (m, i) { return (i % 2 === 0 ? (i / 2 + 1) + ". " : "") + m; }).join(" ")
              : room.moves.join(" • ")) + "</p></div>" : "") +
        '<div id="qgRoomErr"></div></main>');
      wire();
    }
    function err(e) { var el = $q("#qgRoomErr"); if (el) el.innerHTML = errHTML(e); else toast(e.message); }
    function act(path, body) {
      if (busy) return Promise.resolve();
      busy = true;
      return post(path, body || {}).then(function (d) {
        room = d.room; roomAt = Date.now(); selected = null; promoPending = null; draw();
        return d;
      }).catch(err).then(function () { busy = false; });
    }
    function wire() {
      Array.prototype.forEach.call(main.querySelectorAll("[data-cell]"), function (b) {
        b.onclick = function () { act("/api/games/" + code + "/move", { cell: +b.dataset.cell }); };
      });
      Array.prototype.forEach.call(main.querySelectorAll("[data-sq]"), function (b) {
        b.onclick = function () {
          var sq = +b.dataset.sq;
          var meP = room.players.find(function (p) { return p.isMe; });
          if (!meP || room.status !== "playing" || room.turn !== meP.side) return;
          var G = global.QBankGames, piece = room.state.board[sq];
          if (selected !== null && G && G.legalMoves) {
            var moves = G.legalMoves(room.state, selected)
              .filter(function (m) { return m.to === sq; });
            if (moves.length) {
              if (moves[0].promo) { promoPending = { from: selected, to: sq }; draw(); return; }
              act("/api/games/" + code + "/move", { from: selected, to: sq });
              return;
            }
          }
          if (selected !== null && !G) { /* no games-core: server validates */
            act("/api/games/" + code + "/move", { from: selected, to: sq });
            return;
          }
          selected = (piece && G && G.colorOf && G.colorOf(piece) === meP.side) ||
            (piece && !G && ((meP.side === "w") === (piece === piece.toUpperCase())))
            ? sq : null;
          draw();
        };
      });
      Array.prototype.forEach.call(main.querySelectorAll("[data-promo]"), function (b) {
        b.onclick = function () {
          act("/api/games/" + code + "/move",
            { from: promoPending.from, to: promoPending.to, promo: b.dataset.promo });
        };
      });
      var share = $q("#qgShare");
      if (share) share.onclick = function () {
        var text = "تعالى العب معايا " + ROOM_GAMES[room.game] +
          " في QuizGiant — كود المباراة " + room.code;
        if (typeof deps.shareText === "function")
          return deps.shareText({ title: "QuizGiant", text: text, url: room.inviteLink });
        var nav = global.navigator;
        if (nav && nav.share) nav.share({ title: "QuizGiant", text: text, url: room.inviteLink }).catch(function () {});
        else if (nav && nav.clipboard) nav.clipboard.writeText(room.inviteLink || room.code)
          .then(function () { share.textContent = "اتنسخ رابط الدعوة"; });
      };
      var join = $q("#qgJoin");
      if (join) join.onclick = function () { act("/api/games/" + code + "/join", {}); };
      var decline = $q("#qgDecline");
      if (decline) decline.onclick = function () {
        act("/api/games/" + code + "/decline", {}).then(function () {
          if (typeof deps.go === "function") deps.go("games");
        });
      };
      var resign = $q("#qgResign");
      if (resign) resign.onclick = function () {
        var goResign = function () { act("/api/games/" + code + "/resign", {}); };
        if (room.status === "playing" && typeof deps.confirm === "function")
          deps.confirm("متأكد إنك عايز تنسحب؟ هتتحسب خسارة.").then(function (ok) { if (ok) goResign(); });
        else goResign();
      };
      var drawBtn = $q("#qgDraw");
      if (drawBtn) drawBtn.onclick = function () { act("/api/games/" + code + "/draw", {}); };
      var da = $q("#qgDrawAccept"), dd = $q("#qgDrawDecline");
      if (da) da.onclick = function () { act("/api/games/" + code + "/draw", { accept: true }); };
      if (dd) dd.onclick = function () { act("/api/games/" + code + "/draw", { decline: true }); };
      var rematch = $q("#qgRematch");
      if (rematch) rematch.onclick = function () {
        post("/api/games/rematch", { code: code }).then(function (d) {
          openRoom(d.code, d.room);
        }).catch(err);
      };
    }
    draw();
    var t = timers();
    roomClock = t.setInterval(function () {
      if (!alive()) { stopRoomTimers(); return; }
      if (!room.clocks || room.status !== "playing") return;
      Array.prototype.forEach.call(main.querySelectorAll("[data-clock-side]"), function (el) {
        var side = el.dataset.clockSide, ms = room.clocks[side];
        if (room.turn === side) ms -= (Date.now() - roomAt);
        el.textContent = fmtClock(ms);
        if (el.classList) el.classList.toggle("low", ms < 30000);
      });
    }, 200);
    roomPoll = t.setInterval(function () {
      if (!alive()) { stopRoomTimers(); return; }
      if (busy || promoPending) return;
      api("/api/games/" + code + "/state").then(function (d) {
        if (JSON.stringify(d.room) !== JSON.stringify(room)) {
          room = d.room; roomAt = Date.now(); draw();
        }
      }).catch(function () {});
    }, 1500);
    return { code: code, getRoom: function () { return room; }, act: act, draw: draw };
  }
  function createRoom(game, opts) {
    opts = opts || {};
    var body = { game: game, targetPubId: opts.targetPubId || null,
      isPublic: !!opts.isPublic, vsAbqarino: !!opts.vsAbqarino,
      aiLevel: opts.aiLevel || "hard" };
    if (game === "chess") body.timeControl = opts.timeControl || "600+5";
    return post("/api/games/create", body).then(function (r) {
      openRoom(r.code, r.room);
      return r;
    });
  }
  function joinRoom(code) {
    code = String(code || "").trim().toUpperCase().replace(/^G_/, "");
    return post("/api/games/" + code + "/join", {}).then(function (d) {
      openRoom(code, d.room); return d;
    }).catch(function (e) {
      return api("/api/games/" + code).then(function (d) {
        openRoom(code, d.room); return d;
      }, function () { throw e; });
    });
  }
  /* Room-game menu in v5 rows: vs عبقرينو / open room / private invite /
     join by code / lobby invites+mine+open+online (name+photo only). */
  function openRoomMenu(game) {
    leave(); alive.token = screenToken;
    var aiLevel = "hard", tc = "600+5";
    mount(topbarHTML() + '<main class="page">' + headHTML(ROOM_GAMES[game], "اتحدى صاحبك أو عبقرينو") +
      '<div class="card" style="text-align:center;padding:26px 18px"><b>بنجهّز اللوبي…</b></div></main>');
    return api("/api/games/lobby").then(function (d) {
      if (!alive()) return d;
      var access = d.access || {};
      if (access.locked) {
        mount(topbarHTML() + '<main class="page">' + headHTML(ROOM_GAMES[game], "مكافأة بعد مهام النهارده") +
          '<div class="empty"><b style="color:var(--text);font-size:17px">الألعاب مقفولة دلوقتي</b>' +
          "<div>" + (access.claimedToday
            ? "فتحت الألعاب النهارده ووقتها خلص — ارجع بكرة بعد مهام جديدة."
            : "خلّص مهام النهارده وافتح الألعاب ساعة.") + "</div></div>" +
          (access.canClaim
            ? '<button type="button" class="btn block" id="qgUnlock">افتح الألعاب ساعة</button>' : "") +
          "</main>");
        var ub = $q("#qgUnlock");
        if (ub) ub.onclick = function () {
          post("/api/games/unlock", {}).then(function () { openRoomMenu(game); })
            .catch(function (e) { toast(e.message); });
        };
        return d;
      }
      var roomRow = function (r, btn) {
        return '<div class="row" style="cursor:default"><span class="grow">' +
          '<span class="name">' + esc(ROOM_GAMES[r.game] || r.game) + '</span><br>' +
          '<span class="meta">' + r.players.map(function (p) {
            return esc(p.name) + (p.isMe ? " (أنت)" : "");
          }).join(" ضد ") + (r.status === "playing" ? " • شغالة دلوقتي" : " • مستنية لاعب") +
          '</span></span><button type="button" class="btn" data-qg-join="' +
          esc(r.code) + '">' + btn + "</button></div>";
      };
      mount(topbarHTML() + '<main class="page">' + headHTML(ROOM_GAMES[game], "اتحدى صاحبك أو عبقرينو") +
        ((d.invites || []).length
          ? '<div class="sec">دعوات جايالك</div>' + d.invites.map(function (r) { return roomRow(r, "العب"); }).join("") : "") +
        ((d.mine || []).length
          ? '<div class="sec">مبارياتك الشغالة</div>' + d.mine.map(function (r) { return roomRow(r, "كمّل"); }).join("") : "") +
        '<div class="card"><b>العب ضد عبقرينو</b><div class="chiprow" style="margin:10px 0">' +
        AI_LEVELS.map(function (x) {
          return '<button type="button" class="chip' + (x[0] === aiLevel ? " on" : "") +
            '" data-qg-ai="' + x[0] + '">' + x[1] + "</button>";
        }).join("") + '</div>' +
        (game === "chess"
          ? '<div class="chiprow" style="margin:10px 0">' + CHESS_TCS.map(function (x) {
              return '<button type="button" class="chip' + (x[0] === tc ? " on" : "") +
                '" data-qg-tc="' + x[0] + '">' + x[1] + "</button>";
            }).join("") + "</div>" : "") +
        '<button type="button" class="btn block" id="qgVsAi">اتحدى عبقرينو</button></div>' +
        '<div class="chiprow" style="margin-top:12px">' +
        '<button type="button" class="btn ghost" id="qgOpenRoom">غرفة مفتوحة لأي طالب</button>' +
        '<button type="button" class="btn ghost" id="qgInviteRoom">اتحدى صاحبك</button></div>' +
        '<div class="card" style="margin-top:12px"><b>عندك كود مباراة؟</b>' +
        '<div style="display:flex;gap:8px;margin-top:10px">' +
        '<input class="input" id="qgGameCode" dir="ltr" placeholder="CODE1234" maxlength="8">' +
        '<button type="button" class="btn" id="qgJoinCode">انضم</button></div></div>' +
        ((d.open || []).length
          ? '<div class="sec">غرف مفتوحة مستنية لاعب</div>' +
            d.open.map(function (r) { return roomRow(r, "ادخل"); }).join("")
          : '<p class="sub" style="text-align:center;margin-top:14px">مفيش غرف مفتوحة دلوقتي — اعمل واحدة وصحابك هيدخلوا.</p>') +
        ((d.online || []).length
          ? '<div class="sec">متصلون الآن — اتحدى حد</div>' + d.online.slice(0, 20).map(function (p) {
              return '<div class="row" style="cursor:default">' + avatarHTML(p) +
                '<span class="grow"><span class="name">' + nameHTML(p) + '</span><br>' +
                '<span class="meta">' + (p.status === "playing" ? "بيلعب تحدي دلوقتي" : "متصل الآن") +
                '</span></span><button type="button" class="chip" data-qg-challenge="' +
                esc(p.pubId) + '">اتحدى</button></div>';
            }).join("") : "") +
        '<div id="qgMenuErr"></div></main>');
      var err = function (e) { var el = $q("#qgMenuErr"); if (el) el.innerHTML = errHTML(e); };
      Array.prototype.forEach.call(main.querySelectorAll("[data-qg-ai]"), function (b) {
        b.onclick = function () {
          aiLevel = b.dataset.qgAi;
          Array.prototype.forEach.call(main.querySelectorAll("[data-qg-ai]"), function (x) {
            x.classList.toggle("on", x === b);
          });
        };
      });
      Array.prototype.forEach.call(main.querySelectorAll("[data-qg-tc]"), function (b) {
        b.onclick = function () {
          tc = b.dataset.qgTc;
          Array.prototype.forEach.call(main.querySelectorAll("[data-qg-tc]"), function (x) {
            x.classList.toggle("on", x === b);
          });
        };
      });
      $q("#qgVsAi").onclick = function () {
        createRoom(game, { vsAbqarino: true, aiLevel: aiLevel, timeControl: tc }).catch(err);
      };
      $q("#qgOpenRoom").onclick = function () {
        createRoom(game, { isPublic: true, timeControl: tc }).catch(err);
      };
      $q("#qgInviteRoom").onclick = function () {
        createRoom(game, { timeControl: tc }).catch(err);
      };
      $q("#qgJoinCode").onclick = function () {
        var code = ($q("#qgGameCode").value || "").trim();
        if (code) joinRoom(code).catch(err);
      };
      Array.prototype.forEach.call(main.querySelectorAll("[data-qg-join]"), function (b) {
        b.onclick = function () { joinRoom(b.dataset.qgJoin).catch(err); };
      });
      Array.prototype.forEach.call(main.querySelectorAll("[data-qg-challenge]"), function (b) {
        b.onclick = function () {
          createRoom(game, { targetPubId: b.dataset.qgChallenge, timeControl: tc }).catch(err);
        };
      });
      return d;
    }).catch(function (e) {
      if (alive()) mount(topbarHTML() + '<main class="page">' +
        headHTML(ROOM_GAMES[game], "") + errHTML(e) + "</main>");
      throw e;
    });
  }
  function miniShell(title, sub, body) {
    mount(topbarHTML() + '<main class="page">' + headHTML(title, sub) + body +
      '<button type="button" class="btn ghost block" data-go="games" style="margin-top:14px">كل الألعاب</button></main>');
  }
  /* sections hook: openGame(gameId) — every li game id is playable. */
  function openGame(game) {
    if (GAME_IDS.indexOf(game) < 0) { toast("لعبة غير معروفة"); return Promise.resolve(null); }
    if (ROOM_GAMES[game]) return openRoomMenu(game);
    leave(); alive.token = screenToken;
    return beginTrackedGame(game, function () {
      if (TRIVIA_GAMES[game]) gameTrivia(game);
      else gameMini(game);
    });
  }

  /* ---------- summaries page viewer ----------
     GET /api/summaries/:code -> {subject,pages:[{title,img,own?}]} (li
     viewer shape; text/body tolerated if a page carries them). */
  function summaryViewer(pages, start, title) {
    leave(); alive.token = screenToken;
    pages = Array.isArray(pages) ? pages : [];
    var i = Math.max(0, Math.min(pages.length - 1, start || 0)), zoom = 100;
    function pageTitle(p, idx) {
      return typeof p === "string" ? "صفحة " + arNum(idx + 1)
        : (p.title || p.name || p.lesson || ("صفحة " + arNum(idx + 1)));
    }
    function draw() {
      var p = pages[i] || {};
      var img = typeof p === "string" ? p : (p.img || p.image || p.url || "");
      var text = typeof p === "object" ? (p.text || p.body || "") : "";
      mount(topbarHTML() + '<main class="page">' +
        headHTML(title || "الملخصات", arNum(i + 1) + " / " + arNum(pages.length)) +
        '<div class="card"><b>' + esc(pageTitle(p, i)) + "</b>" +
        (img ? '<div style="overflow:auto;margin-top:12px"><img alt="' +
          esc(pageTitle(p, i)) + '" src="' + esc(img) +
          '" style="width:' + zoom + '%;max-width:none;border-radius:14px"></div>' : "") +
        (text ? '<p style="white-space:pre-wrap;margin-top:12px">' + esc(text) + "</p>" : "") +
        (!img && !text ? '<p class="sub" style="margin-top:12px">الصفحة دي من غير صورة أو نص.</p>' : "") +
        '</div><div class="chiprow" style="margin-top:12px">' +
        '<button type="button" class="chip" id="qgSumPrev"' + (i <= 0 ? " disabled" : "") + ">السابق</button>" +
        '<button type="button" class="chip" id="qgSumNext"' + (i >= pages.length - 1 ? " disabled" : "") + ">التالي</button>" +
        '<button type="button" class="chip" id="qgSumZoomOut">− تصغير</button>' +
        '<span class="chip">' + arNum(zoom) + "٪</span>" +
        '<button type="button" class="chip" id="qgSumZoomIn">+ تكبير</button>' +
        '<button type="button" class="btn ghost" data-go="summaries">كل الملخصات</button></div></main>');
      $q("#qgSumPrev").onclick = function () { if (i > 0) { i--; draw(); } };
      $q("#qgSumNext").onclick = function () { if (i < pages.length - 1) { i++; draw(); } };
      $q("#qgSumZoomIn").onclick = function () { zoom = Math.min(300, zoom + 25); draw(); };
      $q("#qgSumZoomOut").onclick = function () { zoom = Math.max(50, zoom - 25); draw(); };
    }
    if (!pages.length) {
      mount(topbarHTML() + '<main class="page">' + headHTML(title || "الملخصات", "") +
        '<div class="empty"><b style="color:var(--text);font-size:17px">لا توجد صفحات لهذه المادة بعد</b></div></main>');
      return { pages: pages };
    }
    draw();
    return { pages: pages, draw: draw,
      get index() { return i; }, get zoom() { return zoom; } };
  }
  function openSummary(code, name, start) {
    return api("/api/summaries/" + encodeURIComponent(code)).then(function (d) {
      return summaryViewer(d.pages || [], start || 0, name || d.subject || code);
    });
  }

  /* ---------- Quran: 114-surah picker + private recording ----------
     Picker data: GET /api/quran-mem/state -> surahs[{n,name,ayahs}]
     (embedded names/counts are the same li lists, used only offline).
     Plan: POST /api/quran-mem/plan {track,surah,from,toSurah,to,days,perDay}.
     Recordings: IndexedDB "quizgiant-private-recordings"/"recs" exactly
     like li — device-only, this section never calls api/fetch. */
  function surahList(fromApi) {
    if (Array.isArray(fromApi) && fromApi.length === 114) return fromApi;
    return SURAH_NAMES.map(function (name, i) {
      return { n: i + 1, name: name, ayahs: AYAH_COUNTS[i] };
    });
  }
  function filterSurahs(list, query) {
    var qv = String(query || "").trim()
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
    return list.filter(function (x) {
      return !qv || x.name.indexOf(qv) >= 0 || String(x.n) === qv;
    });
  }
  function surahPicker(opts) {
    opts = opts || {};
    ensureStyle();
    var list = surahList(opts.surahs), current = opts.current || 1;
    var d = doc();
    var wrap = d.createElement("div");
    wrap.className = "qg-overlay";
    wrap.innerHTML = '<div class="qg-sheet"><h2>' + esc(opts.title || "اختر السورة") + "</h2>" +
      '<div class="searchbox" style="margin-top:12px"><span>' + ic("search", 19) + "</span>" +
      '<input class="input qg-sp-search" type="search" placeholder="ابحث باسم السورة أو رقمها… يس، الناس، ٣٦"></div>' +
      '<div class="qg-surah-list"></div>' +
      '<button type="button" class="btn ghost block qg-sp-close" style="margin-top:12px">إلغاء</button></div>';
    d.body.appendChild(wrap);
    var search = wrap.querySelector(".qg-sp-search");
    var box = wrap.querySelector(".qg-surah-list");
    function paint() {
      var rows = filterSurahs(list, search.value);
      box.innerHTML = rows.length ? rows.map(function (x) {
        return '<button type="button" class="row" data-surah="' + x.n + '">' +
          '<span class="squircle" style="background:rgba(13,148,136,.15);color:var(--teal)"><b>' +
          arNum(x.n) + '</b></span><span class="grow"><span class="name">سورة ' +
          esc(x.name) + '</span><br><span class="meta">' + arNum(x.ayahs) + " آية</span></span>" +
          (x.n === current ? '<span class="badge gold">الحالية</span>' : "") + "</button>";
      }).join("") : '<div class="empty"><b style="color:var(--text)">مفيش سورة بالاسم ده</b></div>';
      Array.prototype.forEach.call(box.querySelectorAll("[data-surah]"), function (b) {
        b.onclick = function () {
          wrap.remove();
          if (typeof opts.onPick === "function") opts.onPick(+b.dataset.surah);
        };
      });
    }
    search.oninput = paint;
    wrap.querySelector(".qg-sp-close").onclick = function () { wrap.remove(); };
    wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.remove(); });
    paint();
    var cur = box.querySelector('[data-surah="' + current + '"]');
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "center" });
    return wrap;
  }
  function clampAyah(surah, ayah) {
    var max = AYAH_COUNTS[Math.max(1, Math.min(114, surah || 1)) - 1];
    return Math.max(1, Math.min(max, Math.floor(+ayah) || 1));
  }
  /* Free/review plan form in v5 card shape, picker-driven (no text surah). */
  function quranPlanForm(opts) {
    opts = opts || {};
    var surahs = surahList(opts.surahs);
    var from = { surah: 1, ayah: 1 }, to = { surah: 114, ayah: AYAH_COUNTS[113] };
    var label = function (s) {
      var x = surahs[s - 1];
      return arNum(s) + " — سورة " + (x ? x.name : "") + " (" + arNum(AYAH_COUNTS[s - 1]) + " آية)";
    };
    function draw(msg) {
      mount(topbarHTML() + '<main class="page">' +
        headHTML("حفظ حر / مراجعة المحفوظ القديم", "من أول ما حفظته لآخر سورة حفظتها") +
        '<div class="card"><label class="sub">النوع</label>' +
        '<select class="input" id="qgPlanTrack">' +
        '<option value="free">حفظ حر — أي سورة</option>' +
        '<option value="review">مراجعة المحفوظ القديم</option></select>' +
        '<div style="display:grid;grid-template-columns:1fr 110px;gap:10px;margin-top:12px">' +
        '<div><label class="sub">من سورة</label>' +
        '<button type="button" class="input" id="qgFromSurah" style="text-align:right;cursor:pointer">' +
        esc(label(from.surah)) + " ▾</button></div>" +
        '<div><label class="sub">من آية</label>' +
        '<input class="input" id="qgFromAyah" type="number" min="1" max="' +
        AYAH_COUNTS[from.surah - 1] + '" value="' + from.ayah + '"></div>' +
        '<div><label class="sub">إلى سورة (آخر ما حفظته)</label>' +
        '<button type="button" class="input" id="qgToSurah" style="text-align:right;cursor:pointer">' +
        esc(label(to.surah)) + " ▾</button></div>" +
        '<div><label class="sub">لآية</label>' +
        '<input class="input" id="qgToAyah" type="number" min="1" max="' +
        AYAH_COUNTS[to.surah - 1] + '" value="' + to.ayah + '"></div>' +
        '<div><label class="sub">أخلص في كام يوم؟</label>' +
        '<input class="input" id="qgPlanDays" type="number" min="1" max="365" value="7"></div>' +
        '<div><label class="sub">أو كام آية في اليوم؟</label>' +
        '<input class="input" id="qgPlanPer" type="number" min="1" max="100" placeholder="اختياري"></div></div>' +
        '<button type="button" class="btn gold block" id="qgPlanStart" style="margin-top:14px">ابدأ الخطة</button>' +
        (msg ? '<p class="sub" style="margin-top:10px">' + esc(msg) + "</p>" : "") +
        "</div></main>");
      $q("#qgFromSurah").onclick = function () {
        surahPicker({ title: "من سورة", surahs: surahs, current: from.surah,
          onPick: function (n) {
            from.surah = n; from.ayah = clampAyah(n, from.ayah); draw();
          } });
      };
      $q("#qgToSurah").onclick = function () {
        surahPicker({ title: "إلى سورة (آخر ما حفظته)", surahs: surahs, current: to.surah,
          onPick: function (n) {
            to.surah = n; to.ayah = AYAH_COUNTS[n - 1]; draw();
          } });
      };
      $q("#qgPlanStart").onclick = function () {
        from.ayah = clampAyah(from.surah, $q("#qgFromAyah").value);
        to.ayah = clampAyah(to.surah, $q("#qgToAyah").value);
        var body = { track: $q("#qgPlanTrack").value, surah: from.surah, from: from.ayah,
          toSurah: to.surah, to: to.ayah,
          days: Math.max(1, Math.min(365, +$q("#qgPlanDays").value || 7)) };
        var per = +$q("#qgPlanPer").value;
        if (per) body.perDay = Math.max(1, Math.min(100, per));
        post("/api/quran-mem/plan", body).then(function (r) {
          toast("اتحفظت الخطة");
          if (typeof opts.onSaved === "function") opts.onSaved(r);
          else if (typeof deps.go === "function") deps.go("worship");
        }).catch(function (e) { draw(e.message); });
      };
    }
    draw();
    return { draw: draw, getRange: function () { return { from: from, to: to }; } };
  }
  function openQuranPlan() {
    return api("/api/quran-mem/state").then(function (state) {
      if (state && state.sectionAccess && state.sectionAccess.quranmem &&
          state.sectionAccess.quranmem.accessible === false) {
        toast("قسم تحفيظ القرآن مقفول حالياً");
        return state;
      }
      return quranPlanForm({ surahs: state && state.surahs });
    });
  }
  /* Private recording — device-only IndexedDB, never uploaded. */
  var recState = { recorder: null, stream: null, chunks: [], timer: null, startedAt: 0 };
  function recDb() {
    return new Promise(function (resolve, reject) {
      var idb = deps.indexedDB || global.indexedDB;
      if (!idb) return reject(new Error("التسجيل الخاص مش مدعوم على الجهاز ده"));
      var rq = idb.open("quizgiant-private-recordings", 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore("recs", { keyPath: "id" }); };
      rq.onsuccess = function () { resolve(rq.result); };
      rq.onerror = function () { reject(new Error("تعذر فتح التسجيلات الخاصة")); };
    });
  }
  function recTx(mode, fn) {
    return recDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction("recs", mode);
        var rq = fn(tx.objectStore("recs"));
        tx.oncomplete = function () { resolve(rq && rq.result); };
        tx.onerror = function () { reject(new Error("تعذر حفظ التسجيل الخاص")); };
      });
    });
  }
  var recSave = function (rec) { return recTx("readwrite", function (st) { return st.put(rec); }); };
  var recAll = function () {
    return recTx("readonly", function (st) { return st.getAll(); }).then(function (list) {
      return (list || []).sort(function (x, y) { return y.at - x.at; });
    });
  };
  var recDelete = function (id) {
    return recTx("readwrite", function (st) { return st.delete(id); });
  };
  function stopRecording(silent) {
    if (recState.timer) { timers().clearInterval(recState.timer); recState.timer = null; }
    if (recState.recorder && recState.recorder.state === "recording") {
      if (silent) recState.discard = true;
      recState.recorder.stop();
    } else if (recState.stream) {
      recState.stream.getTracks().forEach(function (tr) { tr.stop(); });
      recState.stream = null;
    }
  }
  function startRecording(label, onState) {
    var nav = deps.navigator || global.navigator;
    var MR = deps.MediaRecorder || global.MediaRecorder;
    if (recState.recorder && recState.recorder.state === "recording") {
      stopRecording(false);
      return Promise.resolve(null);
    }
    if (!nav || !nav.mediaDevices || !nav.mediaDevices.getUserMedia || !MR)
      return Promise.reject(new Error("التسجيل مش مدعوم على الجهاز ده — جرّب من المتصفح."));
    return nav.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      recState.stream = stream; recState.chunks = []; recState.discard = false;
      var mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]
        .find(function (t) { try { return MR.isTypeSupported(t); } catch (e) { return false; } }) || "";
      var rec;
      try { rec = mime ? new MR(stream, { mimeType: mime }) : new MR(stream); }
      catch (e) {
        stream.getTracks().forEach(function (tr) { tr.stop(); });
        throw new Error("تعذر بدء التسجيل على الجهاز ده.");
      }
      recState.recorder = rec; recState.startedAt = Date.now();
      rec.ondataavailable = function (e) { if (e.data && e.data.size) recState.chunks.push(e.data); };
      rec.onstop = function () {
        if (recState.timer) { timers().clearInterval(recState.timer); recState.timer = null; }
        stream.getTracks().forEach(function (tr) { tr.stop(); });
        recState.stream = null; recState.recorder = null;
        var blob = new Blob(recState.chunks, { type: rec.mimeType || mime || "audio/webm" });
        recState.chunks = [];
        if (recState.discard) { if (onState) onState("discarded"); return; }
        if (!blob.size) { if (onState) onState("empty"); return; }
        var entry = { id: "rec-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
          at: Date.now(), label: label || "تسميع", blob: blob,
          seconds: Math.round((Date.now() - recState.startedAt) / 1000) };
        recSave(entry).then(function () {
          if (onState) onState("saved", entry);
        }).catch(function () { if (onState) onState("error"); });
      };
      rec.start();
      if (onState) onState("recording");
      recState.timer = timers().setInterval(function () {
        var sec = Math.floor((Date.now() - recState.startedAt) / 1000);
        if (onState) onState("tick", sec);
        if (sec >= 600 && rec.state === "recording") rec.stop();
      }, 1000);
      return rec;
    });
  }
  var recUrls = [];
  function paintRecordings(box) {
    if (!box) return Promise.resolve([]);
    recUrls.forEach(function (u) { try { global.URL.revokeObjectURL(u); } catch (e) {} });
    recUrls = [];
    return recAll().then(function (list) {
      if (!list.length) {
        box.innerHTML = '<p class="sub">لسه مفيش تسجيلات — سجّل تسميعك وهتلاقيه هنا ليك انت بس.</p>';
        return list;
      }
      box.innerHTML = list.slice(0, 20).map(function (r) {
        var url = global.URL.createObjectURL(r.blob);
        recUrls.push(url);
        return '<div class="row" style="cursor:default"><span class="grow">' +
          '<span class="name">' + esc(r.label || "تسميع") + '</span><br><span class="meta">' +
          esc(new Date(r.at).toLocaleString("ar-EG")) + "</span></span>" +
          '<audio controls preload="none" src="' + url +
          '" style="max-width:170px;height:36px"></audio>' +
          '<button type="button" class="btn ghost" data-rec-del="' + esc(r.id) + '">حذف</button></div>';
      }).join("");
      Array.prototype.forEach.call(box.querySelectorAll("[data-rec-del]"), function (b) {
        b.onclick = function () {
          recDelete(b.dataset.recDel).catch(function () {})
            .then(function () { paintRecordings(box); });
        };
      });
      return list;
    }).catch(function () {
      box.innerHTML = '<p class="sub">التسجيلات الخاصة مش متاحة على الجهاز ده.</p>';
      return [];
    });
  }
  function recordingsCardHTML() {
    return '<div class="card"><b>تسجيلاتي الخاصة</b>' +
      '<p class="sub">تسجيل تسميعك بيتحفظ على جهازك انت بس — مش بيتبعت للمنصة ومش بيظهر لحد.</p>' +
      '<div class="chiprow" style="margin:10px 0">' +
      '<button type="button" class="btn" id="qgRecBtn">● ابدأ التسجيل الخاص</button>' +
      '<span class="sub" id="qgRecState"></span></div>' +
      '<div id="qgRecordings"><p class="sub">بنحمّل تسجيلاتك…</p></div></div>';
  }
  function wireRecordings(label) {
    var btn = $q("#qgRecBtn"), state = $q("#qgRecState"), box = $q("#qgRecordings");
    if (!btn) return;
    paintRecordings(box);
    btn.onclick = function () {
      startRecording(label, function (phase, arg) {
        if (phase === "recording") {
          btn.textContent = "■ وقّف التسجيل";
          state.textContent = "بيسجّل… ٠ ثانية";
        } else if (phase === "tick") {
          state.textContent = "بيسجّل… " + arNum(arg) + " ثانية";
        } else if (phase === "saved") {
          btn.textContent = "● ابدأ التسجيل الخاص";
          state.textContent = "اتحفظ على جهازك بس ✓";
          paintRecordings(box);
        } else if (phase === "empty") {
          btn.textContent = "● ابدأ التسجيل الخاص";
          state.textContent = "التسجيل فاضي — جرّب تاني.";
        } else if (phase === "error" || phase === "discarded") {
          btn.textContent = "● ابدأ التسجيل الخاص";
          state.textContent = phase === "error" ? "تعذر حفظ التسجيل على الجهاز." : "";
        }
      }).catch(function (e) { state.textContent = e.message; });
    };
  }

  /* ===== extracted verbatim from li public/app.js, re-classed to v5 ===== */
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
  
  
  const titles = { general: 'معلومات عامة', religion: 'أسئلة دينية', flags: 'خمّن العلم' };
  const icons = { general: 'general-ir', religion: 'religion-ir', flags: 'flags' };
  let qs;
  if (kind === 'flags') qs = shuffleArr(TRIVIA.flags).slice(0, 10).map(([name, code, opts]) => {
    const o = shuffleArr(opts); return { q: 'علم أي دولة ده؟', flag: code, o, c: o.indexOf(name),
      e: 'ده علم ' + name + '.' }; });
  else qs = shuffleArr(TRIVIA[kind]).slice(0, 10).map(([q, opts, c, e]) => {
    const pairs = shuffleArr(opts.map((o, i) => [o, i === c]));
    return { q, o: pairs.map(x => x[0]), c: pairs.findIndex(x => x[1]), e }; });
  let i = 0, score = 0, picked = null, left = 20, timer = null;
  function draw() {
    if (!alive()) { clearInterval(timer); return; }
    if (i >= qs.length) {
      clearInterval(timer);
      main.innerHTML = '<div class="page">' +
        headHTML(titles[kind], 'خلصت اللعبة') +
        '<div class="card trivia-result">' +
        '<b>' + arNum(score) + ' من ' + arNum(qs.length) + '</b><small>' +
        (score >= 8 ? 'مستوى بطل! معلوماتك قوية.' : score >= 5 ? 'كويس جدًا، كمّل وهتبقى أقوى.' : 'بداية حلوة، العب تاني وهتتحسن.') +
        '</small><button type="button" class="btn" id="triviaAgain">العب تاني</button>' +
        '<button type="button" class="btn ghost" data-go="games">كل الألعاب</button></div></div>' + '';
      $q('#triviaAgain').onclick = () => beginTrackedGame(kind, () => gameTrivia(kind)); return;
    }
    const q = qs[i];
    main.innerHTML = '<div class="page">' +
      headHTML(titles[kind], 'السؤال ' + arNum(i + 1) + ' من ' + arNum(qs.length)) +
      '<div class="trivia-head"><span>نتيجتك: ' + arNum(score) + '</span>' +
      '<b class="chess-clock' + (left <= 5 ? ' low' : '') + '" id="triviaClock">' + arNum(left) + '</b></div>' +
      '<div class="card trivia-q">' + (q.flag ? flagSVG(q.flag) : '') +
      '<b>' + esc(q.q) + '</b></div>' +
      '<div class="quizopts">' + q.o.map((o, oi) =>
        '<button type="button" class="quizopt' +
        (picked !== null && oi === q.c ? ' right' : picked === oi ? ' wrong' : '') +
        '" data-trivia-opt="' + oi + '"' + (picked !== null ? ' disabled' : '') + '>' +
        esc(o) + (picked !== null && oi === q.c ? ' — صح' : picked === oi ? ' — غلط' : '') +
        '</button>').join('') + '</div>' +
      (picked !== null
        ? '<div class="card trivia-explain">' + esc(q.e) + '</div>' +
          '<button type="button" class="btn trivia-next" id="triviaNext">' +
          (i + 1 >= qs.length ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</button>' : '') +
      '</div>' + '';
    main.querySelectorAll('[data-trivia-opt]').forEach(b => b.onclick = () => answer(+b.dataset.triviaOpt));
    const nx = $q('#triviaNext'); if (nx) nx.onclick = () => { i++; picked = null; left = 20; draw(); arm(); };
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
      if (!alive()) { clearInterval(timer); return; }
      left--;
      const el = $q('#triviaClock');
      if (el) { el.textContent = arNum(Math.max(0, left)); el.classList.toggle('low', left <= 5); }
      if (left <= 0) answer(-1);
    }, 1000);
  }
  draw(); arm();
}
const MINI_GAMES = [
  ['memory','dna','لعبة الذاكرة','طابق البطاقات في أقل محاولات'],
  ['connect4','geometry','4 في صف','ضد عبقرينو — وصّل أربعة قبل ما يوصّل'],
  ['math','math-ir','سباق الحساب','10 عمليات سريعة ضد الوقت'],
  ['words','words-ir','رتّب الكلمة','حروف متلخبطة وانت ترتبها'],
  ['guess','target','خمّن الرقم','رقم من 1 لـ100 في 7 محاولات'],
  ['rps','rps-ir','حجر ورقة مقص','الأفضل من 5 جولات ضد عبقرينو'],
  ['reaction','trivia','سرعة رد الفعل','دوس أول ما اللون يبقى أخضر'],
  ['sequence','tubes','كمّل النمط','اكتشف الرقم اللي جاي في التسلسل'],
  ['mines','shield','حقل الألغام','افتح الخانات الآمنة ومتدوسش على لغم'],
  ['game2048','2048-ir','2048','ادمج الأرقام ووصل لأعلى رقم'],
  ['snake','snake-ir','الثعبان','كل واكبر من غير ما تخبط'],
  ['simon','simon-ir','سايمون','احفظ تسلسل الألوان وكرره'],
  ['hangman','hangman-ir','خمّن الكلمة','اختار الحروف قبل ما تخلص المحاولات'],
  ['stroop','stroop-ir','لون ولا كلمة','اختار لون الحبر مش الكلمة'],
  ['typing','typing-ir','سباق الكتابة','اكتب الجملة صح وبسرعة'],
  ['whack','whack-ir','صيد الهدف','دوس على الهدف قبل ما يتحرك'],
  ['higherlower','friends','أعلى ولا أقل','خمّن الرقم الجاي أعلى ولا أقل'],
  ['sliding','schedule','البازل المنزلق','رتّب الأرقام من 1 لـ8'],
  ['numbermemory','numbermemory-ir','ذاكرة الأرقام','احفظ الرقم واكتبه من ذاكرتك'],
  ['truefalse','truefalse-ir','صح ولا غلط','10 معلومات سريعة ضد الوقت'],
];
function gameMini(kind) {
   
  if (kind === 'memory') {
    const syms = shuffleArr(['أ','ب','ج','د','هـ','و','ز','ح'].flatMap(x=>[x,x]));
    let open=[], done=new Set(), tries=0, lock=false;
    const draw=()=>{ miniShell('لعبة الذاكرة','محاولات: '+arNum(tries),
      '<div class="mini-grid memory-grid">'+syms.map((s,i)=>'<button type="button" class="mini-card'+(done.has(i)?' done':open.includes(i)?' open':'')+'" data-mem="'+i+'">'+(done.has(i)||open.includes(i)?esc(s):'؟')+'</button>').join('')+'</div>'+
      (done.size===16?'<div class="card trivia-result"><b>كسبت في '+arNum(tries)+' محاولة</b><button type="button" class="btn" id="miniAgain">العب تاني</button></div>':''));
      main.querySelectorAll('[data-mem]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mem;if(lock||done.has(i)||open.includes(i))return;open.push(i);if(open.length===2){tries++;if(syms[open[0]]===syms[open[1]]){done.add(open[0]);done.add(open[1]);open=[];}else{lock=true;setTimeout(()=>{open=[];lock=false;draw();},650);}}draw();});
      const ag=$q('#miniAgain'); if(ag)ag.onclick=()=>beginTrackedGame('memory',()=>gameMini('memory')); };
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
      (over?'<button type="button" class="btn" id="miniAgain">العب تاني</button>':''));
      main.querySelectorAll('[data-c4]').forEach(b=>b.onclick=()=>{if(over)return;if(!drop(board,+b.dataset.c4,'X'))return;
        if(win(board,'X'))over='كسبت يا بطل!';else if(board.every(Boolean))over='تعادل!';else{cpu();if(win(board,'O'))over='عبقرينو كسب — الجاية بتاعتك';else if(board.every(Boolean))over='تعادل!';}draw();});
      const ag=$q('#miniAgain');if(ag)ag.onclick=()=>beginTrackedGame('connect4',()=>gameMini('connect4'));};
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
    const draw=()=>{if(i>=qs.length){clearInterval(timer);miniShell(titles[kind],'خلصت','<div class="card trivia-result"><b>'+arNum(score)+' من '+arNum(qs.length)+'</b><button type="button" class="btn" id="miniAgain">العب تاني</button></div>');
        $q('#miniAgain').onclick=()=>beginTrackedGame(kind,()=>gameMini(kind));return;}
      const q=qs[i];miniShell(titles[kind],'سؤال '+arNum(i+1)+' من '+arNum(qs.length)+' • نتيجتك '+arNum(score)+' • باقي '+arNum(left)+' ثانية',
        '<div class="card trivia-q"><b>'+esc(q.q)+'</b></div><div class="quizopts">'+q.o.map((o,oi)=>'<button type="button" class="quizopt'+(picked!==null&&oi===q.c?' right':picked===oi?' wrong':'')+'" data-mini-opt="'+oi+'"'+(picked!==null?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
        (picked!==null?'<button type="button" class="btn trivia-next" id="miniNext">'+(i+1>=qs.length?'شوف النتيجة':'اللي بعده')+'</button>':''));
      main.querySelectorAll('[data-mini-opt]').forEach(b=>b.onclick=()=>ans(+b.dataset.miniOpt));
      const nx=$q('#miniNext');if(nx)nx.onclick=()=>{i++;picked=null;left=15;draw();arm();};};
    const ans=v=>{if(picked!==null)return;picked=v;clearInterval(timer);if(v===qs[i].c)score++;draw();};
    const arm=()=>{clearInterval(timer);timer=setInterval(()=>{if(!alive()){clearInterval(timer);return;}left--;if(left<=0)ans(-1);else draw();},1000);};
    draw();arm();return;
  }
  if (kind === 'guess') {
    const target=1+Math.floor(Math.random()*100);let tries=0,msg='خمّن رقم من 1 لـ100 — عندك 7 محاولات',over=false;
    const draw=()=>{miniShell('خمّن الرقم',msg,'<div class="card game-join"><div class="row"><input class="in" id="guessIn" type="number" min="1" max="100" placeholder="اكتب الرقم"><button type="button" class="btn" id="guessBtn"'+(over?' disabled':'')+'>خمّن</button></div></div>'+(over?'<button type="button" class="btn" id="miniAgain">العب تاني</button>':''));
      const goGuess=()=>{const v=+($q('#guessIn').value||0);if(!v)return;tries++;if(v===target){msg='صح! الرقم '+target+' في '+tries+' محاولات';over=true;}
        else if(tries>=7){msg='خلصت المحاولات — الرقم كان '+target;over=true;}else msg=(v<target?'أكبر من كده':'أصغر من كده')+' — باقي '+(7-tries)+' محاولات';draw();};
      $q('#guessBtn').onclick=goGuess;$q('#guessIn').addEventListener('keydown',e=>{if(e.key==='Enter')goGuess();});
      const ag=$q('#miniAgain');if(ag)ag.onclick=()=>beginTrackedGame('guess',()=>gameMini('guess'));};
    return draw();
  }
  if (kind === 'rps') {
    let meS=0,cpuS=0,msg='اختار: حجر ولا ورقة ولا مقص؟ الأفضل من 5';
    const names={rock:'حجر',paper:'ورقة',scissors:'مقص'};
    const draw=()=>{const over=meS>=3||cpuS>=3;miniShell('حجر ورقة مقص',msg+' • أنت '+arNum(meS)+' — عبقرينو '+arNum(cpuS),
      '<div class="quizopts">'+Object.keys(names).map(k=>'<button type="button" class="quizopt" data-rps="'+k+'"'+(over?' disabled':'')+'>'+names[k]+'</button>').join('')+'</div>'+
      (over?'<div class="card trivia-result"><b>'+(meS>cpuS?'كسبت يا بطل!':'عبقرينو كسب — الجاية بتاعتك')+'</b><button type="button" class="btn" id="miniAgain">العب تاني</button></div>':''));
      main.querySelectorAll('[data-rps]').forEach(b=>b.onclick=()=>{const mine=b.dataset.rps,cpu=Object.keys(names)[Math.floor(Math.random()*3)];
        if(mine===cpu)msg='تعادل — انتوا الاتنين '+names[mine];
        else if((mine==='rock'&&cpu==='scissors')||(mine==='paper'&&cpu==='rock')||(mine==='scissors'&&cpu==='paper')){meS++;msg='كسبت الجولة: '+names[mine]+' يكسب '+names[cpu];}
        else{cpuS++;msg='خسرت الجولة: '+names[cpu]+' يكسب '+names[mine];}draw();});
      const ag=$q('#miniAgain');if(ag)ag.onclick=()=>beginTrackedGame('rps',()=>gameMini('rps'));};
    return draw();
  }
  if (kind === 'reaction') {
    let state='wait',t0=0,timer=null,msg='استنى اللون الأخضر…';
    const draw=()=>{miniShell('سرعة رد الفعل',msg,'<button type="button" class="reaction-pad '+state+'" id="reactPad">'+(state==='ready'?'دوس دلوقتي!':state==='done'?'العب تاني':'استنى…')+'</button>');
      $q('#reactPad').onclick=()=>{if(state==='wait'){clearTimeout(timer);msg='بدري أوي! استنى الأخضر';state='done';draw();}
        else if(state==='ready'){msg='رد فعلك '+Math.round(performance.now()-t0)+' مللي ثانية';state='done';draw();}
        else beginTrackedGame('reaction',()=>gameMini('reaction'));};};
    draw();timer=setTimeout(()=>{if(!alive())return;state='ready';t0=performance.now();msg='دلوقتي!';draw();},1200+Math.random()*2800);return;
  }
  const againHTML = '<button type="button" class="btn" id="miniAgain">العب تاني</button>';
  const wireAgain = () => { const ag=$q('#miniAgain');
    if (ag) ag.onclick=()=>beginTrackedGame(kind,()=>gameMini(kind)); };
  if (kind === 'mines') {
    const mines=new Set(shuffleArr([...Array(25).keys()]).slice(0,5));
    let open=new Set(), over='';
    const near=i=>{let n=0;for(let r=-1;r<2;r++)for(let c=-1;c<2;c++){
      const x=Math.floor(i/5)+r,y=i%5+c;if(x>=0&&x<5&&y>=0&&y<5&&mines.has(x*5+y))n++;}return n;};
    const draw=()=>{miniShell('حقل الألغام',over||('فتحت '+arNum(open.size)+' من 20 خانة آمنة'),
      '<div class="mini-grid mines-grid">'+[...Array(25).keys()].map(i=>
        '<button type="button" class="mini-card'+(open.has(i)?' done':'')+'" data-mine="'+i+'">'+
        (over&&mines.has(i)?'×':open.has(i)?arNum(near(i)):'؟')+'</button>').join('')+'</div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-mine]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mine;
        if(over||open.has(i))return;
        if(mines.has(i))over='دست على لغم! وصلت لـ'+arNum(open.size)+' خانة';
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
        else if(!board.includes(0))over='خلصت الحركات — نتيجتك '+arNum(score);}
      draw();};
    const draw=()=>{miniShell('2048',over||('نتيجتك '+arNum(score)+' — ادمج الأرقام المتشابهة'),
      '<div class="mini-grid g2048-grid">'+board.map(v=>
        '<div class="mini-card g2048-cell v'+v+'">'+(v?arNum(v):'')+'</div>').join('')+'</div>'+
      '<div class="game-pad"><span></span><button data-dir="up">↑</button><span></span>'+
      '<button data-dir="left">→</button><button data-dir="down">↓</button><button data-dir="right">←</button></div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>move(b.dataset.dir));};
    return draw();
  }
  if (kind === 'snake') {
    let snake=[44,45,46],dir=1,nextDir=1,food=55,score=0,over='',timer=null;
    const place=()=>{do{food=Math.floor(Math.random()*100);}while(snake.includes(food));};
    const draw=()=>{miniShell('الثعبان',over||('نتيجتك '+arNum(score)+' — كل النقطة الحمرا'),
      '<div class="snake-board">'+[...Array(100).keys()].map(i=>
        '<i class="'+(snake[0]===i?'head':snake.includes(i)?'body':food===i?'food':'')+'"></i>').join('')+'</div>'+
      '<div class="game-pad"><span></span><button data-sdir="-10">↑</button><span></span>'+
      '<button data-sdir="1">→</button><button data-sdir="10">↓</button><button data-sdir="-1">←</button></div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-sdir]').forEach(b=>b.onclick=()=>{const d=+b.dataset.sdir;
        if(d!==-dir)nextDir=d;});};
    timer=setInterval(()=>{if(!alive()||over){clearInterval(timer);return;}
      dir=nextDir;const head=snake[0],row=Math.floor(head/10),col=head%10;
      let nh=head+dir;
      if((dir===1&&col===9)||(dir===-1&&col===0)||nh<0||nh>99||snake.includes(nh)){
        over='خبطت! نتيجتك '+arNum(score);clearInterval(timer);draw();return;}
      snake.unshift(nh);
      if(nh===food){score+=10;place();}else snake.pop();
      draw();},240);
    draw();return;
  }
  if (kind === 'simon') {
    const colors=[['أحمر','#ef4444'],['أزرق','#3b82f6'],['أخضر','#22c55e'],['أصفر','#eab308']];
    let seq=[],input=[],level=0,playing=false,over='',active=-1;
    const draw=()=>{miniShell('سايمون',over||(playing?'ركّز في التسلسل…':'كرر التسلسل — المستوى '+arNum(level)),
      '<div class="simon-grid">'+colors.map((c,i)=>
        '<button type="button" class="simon-btn'+(active===i?' on':'')+'" data-simon="'+i+
        '" style="--simon:'+c[1]+'">'+c[0]+'</button>').join('')+'</div>'+
      (over?againHTML:'<button type="button" class="btn" id="simonStart">'+
        (level?'المستوى اللي بعده':'ابدأ')+'</button>'));wireAgain();
      const st=$q('#simonStart');if(st)st.onclick=next;
      main.querySelectorAll('[data-simon]').forEach(b=>b.onclick=()=>press(+b.dataset.simon));};
    const next=()=>{level++;seq.push(Math.floor(Math.random()*4));input=[];playing=true;draw();
      seq.forEach((v,i)=>{setTimeout(()=>{active=v;draw();
        setTimeout(()=>{active=-1;draw();if(i===seq.length-1)playing=false;},360);},550*(i+1));});};
    const press=i=>{if(playing||over||!seq.length)return;input.push(i);
      if(seq[input.length-1]!==i){over='غلط! وصلت للمستوى '+arNum(level);draw();return;}
      if(input.length===seq.length){seq=[];draw();}};
    draw();return;
  }
  if (kind === 'hangman') {
    const words=['مدرسة','فيزياء','كيمياء','هندسة','تاريخ','جغرافيا','أحياء','رياضيات','نجاح','تفوق'];
    const word=words[Math.floor(Math.random()*words.length)];
    const letters='ابتثجحخدذرزسشصضطظعغفقكلمنهوية'.split('');
    let guessed=new Set(),wrong=0,over='';
    const draw=()=>{const shown=word.split('').map(ch=>guessed.has(ch)?ch:'_').join(' ');
      miniShell('خمّن الكلمة',over||('غلطاتك '+arNum(wrong)+' من 6'),
      '<div class="card trivia-q hangman-word"><b>'+esc(shown)+'</b></div>'+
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
    const draw=()=>{miniShell('لون ولا كلمة',over||('اختار لون الحبر — جولة '+arNum(round+1)+' من 10 • نتيجتك '+arNum(score)),
      '<div class="card trivia-q"><b class="stroop-word" style="color:'+colors[ink][1]+'">'+colors[word][0]+'</b></div>'+
      '<div class="quizopts">'+colors.map((c,i)=>
        '<button type="button" class="quizopt" data-stroop="'+i+'"'+(over?' disabled':'')+'>'+c[0]+'</button>').join('')+'</div>'+
      (over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-stroop]').forEach(b=>b.onclick=()=>{
        if(+b.dataset.stroop===ink)score++;round++;
        if(round>=10)over='خلصت — نتيجتك '+arNum(score)+' من 10';else next();
        draw();});};
    return draw();
  }
  if (kind === 'typing') {
    const phrases=['المذاكرة اليومية تصنع التفوق','النجاح يحتاج صبرا وتنظيما','راجع أخطاءك وتعلم منها دائما','التركيز مفتاح الحل الصحيح'];
    const phrase=phrases[Math.floor(Math.random()*phrases.length)];
    let left=30,over='',timer=null,result='';
    const draw=()=>{miniShell('سباق الكتابة',over||('اكتب الجملة زي ما هي — باقي '+arNum(left)+' ثانية'),
      '<div class="card trivia-q"><b>'+esc(phrase)+'</b></div>'+
      '<div class="card game-join"><input class="in" id="typingIn" placeholder="اكتب هنا" '+(over?'disabled':'')+'>'+
      '<button type="button" class="btn" id="typingBtn"'+(over?' disabled':'')+'>خلصت</button></div>'+
      (result?'<p class="game-status">'+esc(result)+'</p>':'')+(over?againHTML:''));wireAgain();
      const inp=$q('#typingIn');if(inp&&!over)inp.focus();
      const finish=()=>{if(over)return;clearInterval(timer);
        const typed=(inp.value||'').trim();
        const ok=typed===phrase;
        over=ok?'كتبتها صح يا بطل!':'مش مطابقة للجملة';
        result='الوقت المستخدم: '+arNum(30-left)+' ثانية';draw();};
      const btn=$q('#typingBtn');if(btn)btn.onclick=finish;
      if(inp)inp.addEventListener('keydown',e=>{if(e.key==='Enter')finish();});};
    timer=setInterval(()=>{if(!alive()||over){clearInterval(timer);return;}
      left--;if(left<=0){over='خلص الوقت';clearInterval(timer);}draw();},1000);
    draw();return;
  }
  if (kind === 'whack') {
    let target=Math.floor(Math.random()*9),score=0,left=30,over='',timer=null;
    const draw=()=>{miniShell('صيد الهدف',over||('دوس على الهدف — نتيجتك '+arNum(score)+' • باقي '+arNum(left)+' ثانية'),
      '<div class="mini-grid whack-grid">'+[...Array(9).keys()].map(i=>
        '<button type="button" class="mini-card'+(i===target&&!over?' open':'')+'" data-whack="'+i+'">'+
        (i===target&&!over?'◎':'')+'</button>').join('')+'</div>'+(over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-whack]').forEach(b=>b.onclick=()=>{
        if(over||+b.dataset.whack!==target)return;score++;
        let n;do{n=Math.floor(Math.random()*9);}while(n===target);target=n;draw();});};
    timer=setInterval(()=>{if(!alive()||over){clearInterval(timer);return;}
      left--;target=Math.floor(Math.random()*9);
      if(left<=0){over='خلص الوقت — نتيجتك '+arNum(score);clearInterval(timer);}
      draw();},1000);
    draw();return;
  }
  if (kind === 'higherlower') {
    let card=2+Math.floor(Math.random()*11),streak=0,over='',msg='الرقم الجاي أعلى ولا أقل؟';
    const draw=()=>{miniShell('أعلى ولا أقل',over||(msg+' • سلسلتك '+arNum(streak)),
      '<div class="card trivia-q"><b class="big-card">'+arNum(card)+'</b></div>'+
      (over?againHTML:'<div class="row"><button type="button" class="btn" data-hl="higher">أعلى</button>'+
      '<button type="button" class="btn ghost" data-hl="lower">أقل</button></div>'));wireAgain();
      main.querySelectorAll('[data-hl]').forEach(b=>b.onclick=()=>{
        let next;do{next=1+Math.floor(Math.random()*13);}while(next===card);
        const ok=(b.dataset.hl==='higher')===(next>card);
        msg='طلع '+arNum(next);
        if(ok){streak++;card=next;if(streak>=10)over='10 صح ورا بعض يا بطل!';}
        else over='غلط — طلع '+arNum(next)+' وسلسلتك '+arNum(streak);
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
    const draw=()=>{miniShell('البازل المنزلق',over||('رتّب 1 لـ8 — حركاتك '+arNum(moves)),
      '<div class="mini-grid sliding-grid">'+board.map((v,i)=>
        '<button type="button" class="mini-card'+(v?' open':'')+'" data-slide="'+i+'">'+
        (v?arNum(v):'')+'</button>').join('')+'</div>'+(over?againHTML:''));wireAgain();
      main.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>{const i=+b.dataset.slide,z=board.indexOf(0);
        if(over||![z-1,z+1,z-3,z+3].includes(i))return;
        if(Math.abs(i-z)===1&&Math.floor(i/3)!==Math.floor(z/3))return;
        swap(i,z);moves++;
        if(board.join()=== '1,2,3,4,5,6,7,8,0')over='حلتها في '+arNum(moves)+' حركة يا بطل!';
        draw();});};
    return draw();
  }
  if (kind === 'numbermemory') {
    let level=3,seq='',phase='show',over='',msg='';
    const make=()=>{seq=Array.from({length:level},()=>Math.floor(Math.random()*10)).join('');phase='show';};
    make();
    const draw=()=>{miniShell('ذاكرة الأرقام',over||msg||(phase==='show'?'احفظ الرقم ده':'اكتب الرقم اللي شفته'),
      phase==='show'
        ? '<div class="card trivia-q"><b class="big-card" dir="ltr">'+seq+'</b></div>'+
          '<button type="button" class="btn" id="numHide">حفظته</button>'
        : '<div class="card game-join"><input class="in" id="numIn" inputmode="numeric" dir="ltr" placeholder="اكتب الرقم" '+(over?'disabled':'')+'>'+
          '<button type="button" class="btn" id="numBtn"'+(over?' disabled':'')+'>تأكيد</button></div>'+
          (over?againHTML:''));
      wireAgain();
      const hide=$q('#numHide');if(hide)hide.onclick=()=>{phase='input';msg='';draw();
        const inp=$q('#numIn');if(inp)inp.focus();};
      const btn=$q('#numBtn');if(btn)btn.onclick=()=>{
        const v=($q('#numIn').value||'').trim();
        if(v===seq){level++;msg='صح! المستوى اللي بعده '+arNum(level)+' أرقام';make();}
        else over='غلط — الرقم كان '+seq+' ووصلت لـ'+arNum(level-1)+' أرقام';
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
    const draw=()=>{miniShell('صح ولا غلط',over||('سؤال '+arNum(i+1)+' من 10 • نتيجتك '+arNum(score)),
      i<qs.length?'<div class="card trivia-q"><b>'+esc(qs[i][0])+'</b></div>'+
      '<div class="row"><button type="button" class="btn" data-tf="1">صح</button>'+
      '<button type="button" class="btn ghost" data-tf="0">غلط</button></div>':againHTML);
      wireAgain();
      main.querySelectorAll('[data-tf]').forEach(b=>b.onclick=()=>{
        if((b.dataset.tf==='1')===qs[i][1])score++;i++;
        if(i>=qs.length)over='خلصت — نتيجتك '+arNum(score)+' من 10';
        draw();});};
    return draw();
  }
}
  /* ===== certificate canvas, verbatim from li (approved design) ===== */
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
      doc().fonts.load('800 64px Cairo', 'بطل التحديات'),
      doc().fonts.load('600 38px Cairo', 'تُمنح هذه الشهادة'),
      doc().fonts.load('700 92px Amiri', 'شهادة تكريم اليوم'),
      doc().fonts.load('700 74px Amiri', 'أحمد محمد علي سيف'),
    ]);
  } catch {}
  const W = 1600, H = 1131;
  const canvas = doc().createElement('canvas');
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

  /* ---------- certificates: canvas render + download ----------
     Data from GET /api/certificates/mine (sections list). Rendering is the
     approved li canvas design verbatim (1600x1131 navy/gold); the sheet
     around it is v5 card/btn. Sections adapter marks
     POST /api/certificates/:id/downloaded after this resolves. */
  function downloadCertificate(cert, opts) {
    opts = opts || {};
    return renderCertificate(cert || {}).then(function (blob) {
      var url = global.URL.createObjectURL(blob);
      var download = function () {
        var d = doc(), a = d.createElement("a");
        a.href = url; a.download = "quizgiant-certificate.jpg";
        d.body.appendChild(a); a.click(); a.remove();
      };
      if (opts.autoDownload || opts.direct) download();
      if (opts.direct) {
        timers().setTimeout(function () { global.URL.revokeObjectURL(url); }, 1000);
        return blob;
      }
      ensureStyle();
      var d = doc(), old = d.getElementById && d.getElementById("qgCertOverlay");
      if (old) old.remove();
      var overlay = d.createElement("div");
      overlay.id = "qgCertOverlay";
      overlay.className = "qg-overlay";
      overlay.innerHTML = '<div class="qg-sheet"><h2>شهادة التكريم</h2>' +
        '<img class="qg-cert-img" alt="شهادة تكريم ' + esc((cert && cert.name) || "") +
        '" src="' + url + '" style="margin-top:12px">' +
        '<div class="chiprow" style="margin-top:12px">' +
        '<button type="button" class="btn gold" id="qgCertDownload">تنزيل الصورة</button>' +
        '<button type="button" class="btn" id="qgCertShare">مشاركة</button>' +
        '<button type="button" class="btn ghost" id="qgCertClose">إغلاق</button></div>' +
        '<p class="sub" id="qgCertMsg" style="margin-top:8px"></p></div>';
      d.body.appendChild(overlay);
      var close = function () {
        overlay.remove();
        timers().setTimeout(function () { global.URL.revokeObjectURL(url); }, 1000);
      };
      overlay.querySelector("#qgCertClose").onclick = close;
      overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
      overlay.querySelector("#qgCertDownload").onclick = download;
      if (opts.autoDownload) {
        var m = overlay.querySelector("#qgCertMsg");
        if (m) m.textContent = "نزّلنا شهادتك على جهازك تلقائياً — تقدر تنزلها تاني أو تشاركها من هنا.";
      }
      overlay.querySelector("#qgCertShare").onclick = function () {
        var msg = overlay.querySelector("#qgCertMsg");
        var nav = global.navigator;
        var file = null;
        try { file = new File([blob], "quizgiant-certificate.jpg", { type: "image/jpeg" }); }
        catch (e) {}
        if (file && nav && nav.canShare && nav.canShare({ files: [file] })) {
          nav.share({ files: [file], title: "شهادة تكريم QuizGiant",
            text: ((cert && cert.title) || "شهادة تكريم") + " — " +
              ((cert && cert.name) || "") + " في منصة QuizGiant" })
            .catch(function () {});
          return;
        }
        download();
        if (msg) msg.textContent = "نزّلنا صورة الشهادة على جهازك — ابعتها من معرضك.";
      };
      return blob;
    });
  }

  function init(options) {
    deps = Object.assign({}, deps, options || {});
    return api2;
  }
  var api2 = {
    init: init,
    leave: leave,
    /* sections hooks */
    openGame: openGame,
    downloadCertificate: downloadCertificate,
    renderCertificate: renderCertificate,
    /* games */
    GAME_IDS: GAME_IDS, MINI_GAMES: MINI_GAMES,
    openRoomMenu: openRoomMenu, openRoom: openRoom,
    createRoom: createRoom, joinRoom: joinRoom,
    trackUsage: trackUsage, stopUsage: stopUsage,
    beginTrackedGame: beginTrackedGame,
    gameTrivia: gameTrivia, gameMini: gameMini,
    roomResultText: roomResultText,
    /* summaries */
    openSummary: openSummary, summaryViewer: summaryViewer,
    /* quran */
    surahList: surahList, filterSurahs: filterSurahs, clampAyah: clampAyah,
    surahPicker: surahPicker, quranPlanForm: quranPlanForm,
    openQuranPlan: openQuranPlan,
    startRecording: startRecording, stopRecording: stopRecording,
    recAll: recAll, recDelete: recDelete, paintRecordings: paintRecordings,
    recordingsCardHTML: recordingsCardHTML, wireRecordings: wireRecordings,
    _deps: function () { return deps; }
  };
  global.QG_GCQ = api2;
  if (typeof module !== "undefined" && module.exports) module.exports = api2;
})(typeof window !== "undefined" ? window : globalThis);
;
/* ===== segment: owner-exams adapter (owner studio + exam solving/review) ===== */
/* QuizGiant v5-live — owner studio + exams adapter (parts2/owner-exams).
   Fills the sections-adapter hooks: openOwner / startExam /
   openCustomExam / downloadCertificate, in v5 shapes (row/card/opt/
   chip/input/btn/progress), bound to the real li APIs. No server change.
   Hard rules enforced here (server also enforces):
   - Owner screens render + fetch ONLY when deps.isOwner(); a student
     gets the v5 locked shell and ZERO owner/admin requests.
   - /api/admin/* needs the panel session: deps.adminHeaders() supplies
     x-admin-session (host owns panel login; no secret lives here).
   - Verification badges: owner/abqarino/jesko/cookie/announcements
     only, the exact 15 li shapes. NO student is ever verified here:
     /api/owner/user-badge and /api/admin/verification are never called.
   - كوكي is Seif-only: audience is stripped from every save (li forces
     audience:'owner' server-side too).
   - Students appear as name+photo only: ids/usernames from overview,
     inbox, live/attempts and grants are stripped before rendering
     (grant target id is kept in memory only, never in the DOM).
   Integration:
     QG_OWNER_EXAMS.init({ api, adminHeaders, isOwner, toast,
                           confirm, renderCertificate, onBadge })
     then pass QG_OWNER_EXAMS.hooks to QG_SECTIONS.init({...hooks}).
   Registers VIEWS.owner / VIEWS.examSolve / VIEWS.examReview /
   VIEWS.certificates (overrides sections' owner/certificates shells). */
(function (global) {
  "use strict";
  var deps = {};
  var BADGES = ["crown","facebook","x","instagram","threads","tiktok",
    "youtube","telegram","snapchat","whatsapp","linkedin","twitch",
    "black","gold","none"]; /* li OWNER_BADGE_TYPES, server.js:6815 */
  var BADGE_LABEL = { crown:"التاج", facebook:"Facebook", x:"X أزرق",
    instagram:"Instagram", threads:"Threads", tiktok:"TikTok",
    youtube:"YouTube", telegram:"Telegram", snapchat:"Snapchat",
    whatsapp:"WhatsApp", linkedin:"LinkedIn", twitch:"Twitch",
    black:"سودا", gold:"صفرا", none:"من غير علامة" };
  var BADGE_TARGETS = { owner:"علامتي", abqarino:"عبقرينو",
    jesko:"Jesko Ai", cookie:"كوكي", announcements:"الإعلانات" };
  var SECTIONS = { models:"النماذج الاسترشادية",
    past:"امتحانات السنوات السابقة", lamm:"لمّ المتراكم",
    essay:"المقالي", quranmem:"تحفيظ القرآن", religion:"أسئلة الدين" };
  var LETTERS = ["أ","ب","ج","د","هـ","و"];

  /* ---------- helpers (v5 globals when present) ---------- */
  function esc(s) {
    if (typeof global.esc === "function") return global.esc(String(s == null ? "" : s));
    return String(s == null ? "" : s).replace(/[&<>\"']/g, function (c) {
      return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]; });
  }
  function arNum(n) {
    if (typeof global.arNum === "function") return global.arNum(+n || 0);
    return String(+n || 0).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; });
  }
  function ic(n, s) { return typeof global.ic === "function" ? global.ic(n, s || 23) : ""; }
  function toast(m) {
    if (typeof deps.toast === "function") return deps.toast(m);
    if (typeof global.toast === "function") return global.toast(m);
  }
  function confirmBox(m) {
    if (typeof deps.confirm === "function") return Promise.resolve(deps.confirm(m));
    if (typeof global.confirm === "function") return Promise.resolve(global.confirm(m));
    return Promise.resolve(false); /* never assume yes */
  }
  function S() { return global.S || (global.S = {}); }
  function st() { var s = S(); if (!s.qgoe) s.qgoe = { screen:"home" }; return s.qgoe; }
  function go(view) {
    S().view = view;
    if (typeof deps.go === "function") return deps.go(view);
    if (typeof global.render === "function") global.render(true);
  }
  function rerender(view) {
    if (S().view === view && typeof global.render === "function") global.render(true);
  }
  function topbar() { return typeof global.topbar === "function" ? global.topbar(false) : ""; }
  function backHead(t, m, b) {
    if (typeof global.backHead === "function") return global.backHead(t, m, b);
    return '<div class="backrow"><h1>' + esc(t) + "</h1><span>" + esc(m || "") + "</span></div>";
  }
  function row(icon, color, bg, name, meta, attrs, badge) {
    return '<button class="row" ' + (attrs || "") + '><span class="squircle" style="background:' +
      bg + ";color:" + color + '">' + ic(icon, 23) + '</span><span class="grow"><span class="name">' +
      name + '</span><br><span class="meta">' + meta + "</span></span>" +
      (badge ? '<span class="badge gold">' + badge + "</span>"
             : '<span class="chev">' + ic("chevL", 19) + "</span>") + "</button>";
  }
  function empty(icon, title, body) {
    return '<div class="empty"><div class="big">' + ic(icon, 34) +
      '</div><b style="color:var(--text);font-size:17px">' + esc(title) +
      "</b><div>" + esc(body || "") + "</div></div>";
  }
  function lockedShell(title, meta) {
    return topbar() + '<main class="page">' + backHead(title, meta, "home") +
      '<div class="card" style="text-align:center;padding:34px 20px">' +
      '<span class="squircle" style="width:76px;height:76px;border-radius:25px;margin:0 auto 12px;background:rgba(245,179,1,.16);color:var(--gold)">' +
      ic("lock", 36) + '</span><h2>القسم مقفول</h2>' +
      '<p class="sub">ده لسيف بس.</p></div></main>';
  }
  function field(label, inner) {
    return '<label style="display:block;margin:0 0 12px"><span class="meta" style="display:block;margin-bottom:6px;font-weight:900">' +
      esc(label) + "</span>" + inner + "</label>";
  }
  function input(id, val, attrs) {
    return '<input class="input" id="' + id + '" value="' + esc(val == null ? "" : val) +
      '" ' + (attrs || "") + ">";
  }
  function textarea(id, val, rows, attrs) {
    return '<textarea class="input" id="' + id + '" rows="' + (rows || 3) + '" ' +
      (attrs || "") + ">" + esc(val == null ? "" : val) + "</textarea>";
  }
  function select(id, opts, val) {
    return '<select class="input" id="' + id + '">' + opts.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (String(val) === String(o[0]) ? " selected" : "") +
        ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
  }
  function val(id) {
    var el = global.document && global.document.getElementById(id);
    return el ? el.value : "";
  }
  function checked(id) {
    var el = global.document && global.document.getElementById(id);
    return !!(el && el.checked);
  }
  function fmtDate(ts) {
    if (!ts) return "";
    try { return new Date(ts).toLocaleString("ar-EG", { timeZone:"Africa/Cairo" }); }
    catch (e) { return new Date(ts).toLocaleString(); }
  }
  function clockText(sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  /* ---------- api (host api() preferred; li-compatible default) ---------- */
  function storeGet(k, d) {
    try {
      var v = global.localStorage && global.localStorage.getItem("qbank_" + k);
      return v ? JSON.parse(v) : d;
    } catch (e) { return d; }
  }
  function defaultApi(path, opts) {
    opts = opts || {};
    var headers = Object.assign({}, opts.headers || {});
    var tok = storeGet("sessionToken", "");
    if (tok) headers["x-qbank-session"] = tok;
    var dev = storeGet("deviceId", "");
    if (dev) headers["x-qbank-device"] = dev;
    var init = { method: String(opts.method || "GET").toUpperCase(), headers: headers };
    if (opts.body != null) {
      headers["Content-Type"] = "application/json";
      init.body = typeof opts.body === "string" ? opts.body : JSON.stringify(opts.body);
    }
    return global.fetch(path, init).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (data) {
        if (!r.ok) {
          var err = new Error((data && data.error) || "حصلت مشكلة، حاول تاني");
          err.status = r.status; err.data = data; throw err;
        }
        return data;
      });
    });
  }
  function api(path, opts) {
    return (typeof deps.api === "function" ? deps.api : defaultApi)(path, opts);
  }
  function post(path, body, opts) {
    return api(path, Object.assign({}, opts || {}, { method:"POST", body: body || {} }));
  }
  function adminOpts() {
    return typeof deps.adminHeaders === "function" ? { headers: deps.adminHeaders() } : {};
  }
  function isOwner() {
    if (typeof deps.isOwner === "function") return !!deps.isOwner();
    var p = storeGet("profile", null);
    return !!(p && (p.isOwner || p.owner));
  }
  function ownerGate() {
    if (!isOwner()) { var e = new Error("ده لسيف بس"); e.code = "NOT_OWNER"; throw e; }
  }
  function panelHint(err) {
    if (err && (err.status === 401 || (err.data && err.data.panelSessionExpired)))
      return "جلسة لوحة المطور مقفولة — افتح اللوحة الأول وبعدين ارجع هنا.";
    return (err && err.message) || "حصلت مشكلة، حاول تاني";
  }

  /* ---------- privacy stripping (name+photo only) ---------- */
  function stripPerson(p) {
    p = p || {};
    return { name: p.name || p.displayName || "طالب", photo: p.photo || "" };
  }
  function stripInbox(d) {
    var convs = (d && d.conversations) || null;
    if (convs) return { totalStudents: d.totalStudents || convs.length,
      totalMessages: d.totalMessages || 0,
      conversations: convs.map(function (c) {
        var p = stripPerson(c);
        return { name: p.name, photo: p.photo, lastAt: c.lastAt || 0,
          messages: (c.messages || []).map(function (m) {
            return { text: m.text || "", mode: m.mode || "", subject: m.subject || "",
              mine: !!m.mine, at: m.at || 0 }; }) }; }) };
    var rows = (d && d.rows) || []; /* jesko inbox: flat rows */
    return { totalStudents: new Set(rows.map(function (r) { return r.name; })).size,
      totalMessages: rows.length,
      conversations: rows.map(function (r) {
        var p = stripPerson(r);
        return { name: p.name, photo: "", lastAt: r.at || 0,
          messages: [{ text: r.text || "", subject: r.subject || "", at: r.at || 0 }] }; }) };
  }
  function stripOverview(d) {
    d = d || {}; var s = d.stats || {};
    return { totalUsers: d.totalUsers != null ? d.totalUsers : s.totalUsers,
      todayUsers: d.todayUsers, online: d.online,
      quizzesToday: s.quizzesToday, challengeLive: s.challengeLive,
      challengeOpen: s.challengeOpen, maintenance: d.maintenance || null,
      sectionLocks: d.sectionLocks || null,
      ownerBadgeType: d.ownerBadgeType || null,
      abqarinoBadgeType: d.abqarinoBadgeType || null,
      announcementsBadgeType: d.announcementsBadgeType || null,
      sectionGrants: (d.sectionGrants || []).map(function (g) {
        return { name: g.name || "طالب", section: g.section,
          sectionName: g.sectionName || SECTIONS[g.section] || g.section,
          active: !!g.active, expiresAt: g.expiresAt || null,
          _id: g.id }; /* memory only: revoke target, never rendered */
      }),
      users: (d.users || []).map(function (u) {
        var p = stripPerson(u);
        return { name: p.name, photo: p.photo, branch: u.branch || "",
          online: !!u.online, _id: u.id }; }) };
  }

  /* ---------- assistant control bodies (whitelisted fields) ---------- */
  function sanitizeAssistantBody(who, body) {
    body = body || {}; var out = {};
    var str = function (k, max) {
      if (body[k] !== undefined)
        out[k] = String(body[k] || "").replace(/[\u0000-\u001f\u007f]/g, " ")
          .replace(/\s+/g, " ").trim().slice(0, max);
    };
    if (who === "abqarino") { str("name", 60); str("bio", 300); str("title", 80);
      str("branch", 60); str("track", 60); }
    if (who === "jesko") { str("bio", 300); str("title", 80);
      if (body.enabled !== undefined) out.enabled = body.enabled !== false; }
    if (who === "cookie") { str("name", 60); str("bio", 300); str("title", 80);
      if (body.enabled !== undefined) out.enabled = body.enabled === true;
      /* audience NEVER sent: كوكي لسيف فقط (li forces it too) */ }
    if (body.badgeType !== undefined) {
      if (BADGES.indexOf(body.badgeType) < 0) throw new Error("علامة غير صحيحة");
      out.badgeType = body.badgeType;
    }
    ["avatar", "cover"].forEach(function (k) {
      if (body[k] === undefined) return;
      var img = String(body[k] || "");
      var max = k === "cover" ? 900000 : 170000;
      if (img && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(img) ||
          img.length > max)) throw new Error("الصورة غير صالحة أو كبيرة جداً");
      if (who === "jesko") return; /* li jesko control has no avatar field */
      out[k] = img;
    });
    return out;
  }

  /* ---------- owner API surface ---------- */
  var OwnerAPI = {
    overview: function (q) { ownerGate();
      return api("/api/admin/overview?q=" + encodeURIComponent(q || ""), adminOpts())
        .then(stripOverview); },
    assistantControl: function (who) { ownerGate();
      return api("/api/" + who + "/control"); },
    assistantSave: function (who, body) { ownerGate();
      return post("/api/" + who + "/control", sanitizeAssistantBody(who, body)); },
    assistantInbox: function (who) { ownerGate();
      return api("/api/" + who + "/inbox").then(stripInbox); },
    badge: function (target, type) { ownerGate();
      if (!BADGE_TARGETS[target]) throw new Error("التوثيق هنا لعبقرينو/Jesko/كوكي/الإعلانات وسيف بس — مفيش طالب يتوثق");
      if (BADGES.indexOf(type) < 0) throw new Error("علامة غير صحيحة");
      var path = target === "owner" ? "/api/owner/badge"
        : target === "jesko" ? "/api/owner/jesko-badge"
        : "/api/owner/" + target + "-badge";
      return post(path, { type: type }); },
    sectionLock: function (section, locked) { ownerGate();
      if (!SECTIONS[section]) throw new Error("قسم غير معروف");
      return post("/api/admin/section-locks",
        { section: section, locked: !!locked }, adminOpts()); },
    sectionGrant: function (id, section, granted, durationDays) { ownerGate();
      if (!SECTIONS[section]) throw new Error("قسم غير معروف");
      if (!id) throw new Error("اختار الطالب الأول");
      var body = { id: id, section: section, granted: !!granted };
      if (granted && +durationDays > 0) body.durationDays = Math.round(+durationDays);
      return post("/api/admin/section-grants", body, adminOpts()); },
    maintenance: function (enabled, message) { ownerGate();
      return post("/api/admin/maintenance",
        { enabled: !!enabled, message: String(message || "").slice(0, 500) }, adminOpts()); },
    customExams: function () { ownerGate();
      return api("/api/admin/custom-exams", adminOpts()); },
    customExamAction: function (body) { ownerGate();
      return post("/api/admin/custom-exams", body, adminOpts()); },
    customExamLive: function (examId) { ownerGate();
      return api("/api/admin/custom-exams/live?examId=" + encodeURIComponent(examId), adminOpts())
        .then(stripMonitor); },
    customExamAttempts: function (examId) { ownerGate();
      return api("/api/admin/custom-exams/attempts?examId=" + encodeURIComponent(examId), adminOpts())
        .then(stripMonitor); }
  };
  function stripMonitor(d) {
    d = d || {};
    return { exam: d.exam || null, serverNow: d.serverNow || Date.now(),
      summary: d.summary || null,
      attempts: (d.attempts || []).map(function (a) {
        return { name: a.name || "طالب", startedAt: a.startedAt,
          submittedAt: a.submittedAt || 0, answered: a.answered,
          totalQuestions: a.totalQuestions, deadlineAt: a.deadlineAt || 0,
          score: a.score, maxScore: a.maxScore, pct: a.pct,
          timeSec: a.timeSec, autoSubmitted: !!a.autoSubmitted,
          review: a.review || null }; }) };
  }
  function buildCustomExamPayload(f) {
    f = f || {};
    var questions = f.questions;
    if (typeof questions === "string") {
      try { questions = JSON.parse(questions || "[]"); }
      catch (e) { throw new Error("الأسئلة لازم تكون قائمة JSON سليمة"); }
    }
    if (!Array.isArray(questions)) throw new Error("الأسئلة لازم تكون قائمة");
    var exam = {
      title: String(f.title || "").trim().slice(0, 160),
      subject: String(f.subject || "").trim().slice(0, 80),
      track: ["all","amma","azhar"].indexOf(f.track) >= 0 ? f.track : "all",
      status: ["draft","scheduled","published","closed"].indexOf(f.status) >= 0 ? f.status : "draft",
      description: String(f.description || "").slice(0, 1000),
      startsAt: +f.startsAt || 0, endsAt: +f.endsAt || 0,
      durationMinutes: Math.min(600, Math.max(1, Math.round(+f.durationMinutes) || 30)),
      attemptsAllowed: Math.min(20, Math.max(1, Math.round(+f.attemptsAllowed) || 1)),
      answerTiming: ["after-submit","after-close","never"].indexOf(f.answerTiming) >= 0
        ? f.answerTiming : "after-submit",
      shuffleQuestions: !!f.shuffleQuestions, shuffleOptions: !!f.shuffleOptions,
      notifyOnPublish: f.notifyOnPublish !== false,
      notifyReminder: f.notifyReminder !== false,
      notifyBot: f.notifyBot !== false,
      questions: questions };
    if (!exam.title) throw new Error("اكتب عنوان الامتحان");
    return exam;
  }

  /* ---------- exam question normalisation + local grading ---------- */
  function normalizeQuestions(raw, essays) {
    var qs = (raw || []).map(function (q, i) {
      q = q || {};
      /* models/past fullQ {q,o,c,e,figure,passage?} ·
         custom studentQuestions {id,type,text,options,passage,image} */
      var type = q.type === "essay" || q.t === "essay" ? "essay" : "mcq";
      return { id: q.id != null ? String(q.id) : "q" + i, type: type,
        text: q.text != null ? q.text : (q.q || ""),
        options: q.options || q.o || [],
        correct: Number.isInteger(q.correct) ? q.correct
          : Number.isInteger(q.c) ? q.c : null,
        explanation: q.explanation || q.e || "",
        passage: q.passage && typeof q.passage === "object"
          ? (q.passage.text || "") : (q.passage || ""),
        figure: q.figure || q.image || null,
        modelAnswer: q.modelAnswer || "" };
    });
    (essays || []).forEach(function (q, i) {
      q = q || {};
      qs.push({ id: q.id != null ? String(q.id) : "essay" + i, type: "essay",
        text: q.text != null ? q.text : (q.q || ""), options: [],
        correct: null, explanation: q.explanation || q.e || "",
        passage: q.passage && typeof q.passage === "object"
          ? (q.passage.text || "") : (q.passage || ""),
        figure: q.figure || q.image || null,
        modelAnswer: q.modelAnswer || q.answer || q.e || "" });
    });
    return qs;
  }
  function gradeLocal(questions, answers) {
    var mcq = questions.filter(function (q) { return q.type !== "essay"; });
    var correct = 0;
    var review = questions.map(function (q) {
      var picked = answers ? answers[q.id] : undefined;
      var ok = q.type !== "essay" && Number.isInteger(picked) && picked === q.correct;
      if (ok) correct++;
      return { id: q.id, type: q.type, text: q.text, options: q.options,
        picked: picked == null ? -1 : picked, correctIndex: q.correct,
        ok: q.type === "essay" ? null : ok,
        explanation: q.explanation, essayAnswer: q.type === "essay" ? (picked || "") : "",
        modelAnswer: q.modelAnswer || q.explanation || "" };
    });
    return { score: correct, maxScore: mcq.length, correctCount: correct,
      mcqCount: mcq.length,
      pct: mcq.length ? Math.round(correct / mcq.length * 100) : 0, review: review };
  }

  /* local one-attempt record for models/past (li has no attempt
     endpoint for them — device-local only, see REPORT limits) */
  function attemptStore() {
    if (deps.storage) return deps.storage;
    try { return global.localStorage; } catch (e) { return null; }
  }
  function localAttemptKey(kind, id) { return "qbank_qgoe_attempt_" + kind + "_" + id; }
  function readLocalAttempt(kind, id) {
    var s = attemptStore(); if (!s) return null;
    try { var v = s.getItem(localAttemptKey(kind, id));
      return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }
  function writeLocalAttempt(kind, id, rec) {
    var s = attemptStore(); if (!s) return;
    try { s.setItem(localAttemptKey(kind, id), JSON.stringify(rec)); } catch (e) {}
  }

  /* ---------- solving session ---------- */
  var timer = null;
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function startTimer() {
    stopTimer();
    var setI = deps.setInterval || global.setInterval;
    if (typeof setI === "function") timer = setI(tick, 1000);
  }
  function nowMs() { return typeof deps.now === "function" ? deps.now() : Date.now(); }
  function tick() {
    var s = st(), ex = s.exam;
    if (!ex || ex.submitted) { stopTimer(); return; }
    if (ex.deadlineAt && nowMs() >= ex.deadlineAt) { submitExam(true); return; }
    var el = global.document && global.document.getElementById("qgoeClock");
    if (el) el.textContent = clockText((ex.deadlineAt - nowMs()) / 1000);
  }
  function answeredCount(ex) {
    return ex.questions.filter(function (q) {
      var a = ex.answers[q.id];
      return a !== undefined && a !== "" && a !== -1; }).length;
  }
  function autosave(ex) {
    if (ex.kind === "custom") {
      if (ex._saveT) clearTimeout(ex._saveT);
      var setT = deps.setTimeout || global.setTimeout;
      ex._saveT = setT(function () {
        post("/api/custom-exams/attempt/" + encodeURIComponent(ex.attemptId) + "/autosave",
          { answers: ex.answers }).catch(function () {});
      }, 600);
    } else {
      var rec = readLocalAttempt(ex.kind, ex.id) || {};
      rec.answers = ex.answers; rec.deadlineAt = ex.deadlineAt;
      rec.startedAt = rec.startedAt || ex.startedAt;
      writeLocalAttempt(ex.kind, ex.id, rec);
    }
  }
  /* hook: sections startExam({title,questions,passages,essays,minutes,kind,id}) */
  function startExam(payload) {
    payload = payload || {};
    var kind = payload.kind === "past" ? "past" : "models";
    var id = String(payload.id || payload.title || "");
    var prev = readLocalAttempt(kind, id);
    if (prev && prev.submittedAt) { /* one attempt: straight to review */
      st().exam = { kind: kind, id: id, title: payload.title || "",
        questions: normalizeQuestions(payload.questions, payload.essays),
        answers: prev.answers || {}, submitted: true, result: prev.result || null,
        deadlineAt: 0, startedAt: prev.startedAt || 0 };
      go("examReview"); return Promise.resolve({ alreadySubmitted: true });
    }
    var minutes = +payload.minutes || 180;
    var startedAt = prev && prev.startedAt ? prev.startedAt : nowMs();
    var deadlineAt = prev && prev.deadlineAt ? prev.deadlineAt
      : startedAt + minutes * 60000;
    st().exam = { kind: kind, id: id, title: payload.title || "",
      questions: normalizeQuestions(payload.questions, payload.essays),
      answers: (prev && prev.answers) || {}, i: 0, submitted: false,
      startedAt: startedAt, deadlineAt: deadlineAt };
    writeLocalAttempt(kind, id, { startedAt: startedAt, deadlineAt: deadlineAt,
      answers: st().exam.answers });
    go("examSolve"); startTimer();
    if (nowMs() >= deadlineAt) return submitExam(true);
    return Promise.resolve({ started: true, resumed: !!prev });
  }
  /* hook: sections openCustomExam(id) — detail first, then start */
  function openCustomExam(id) {
    return api("/api/custom-exams/" + encodeURIComponent(id)).then(function (d) {
      var e = d.exam || {};
      var last = (d.myAttempts || []).filter(function (a) { return a.submittedAt; })[0];
      st().customDetail = { exam: e, leaderboard: d.leaderboard || [],
        myAttempts: d.myAttempts || [] };
      if (last && (e.myAttempts || 0) >= (e.attemptsAllowed || 1) && !e.activeAttemptId) {
        st().exam = { kind: "custom", id: e.id, title: e.title, questions: [],
          answers: last.answers || {}, submitted: true,
          result: resultFromAttempt(last), leaderboard: d.leaderboard || [],
          deadlineAt: 0 };
        go("examReview");
        return { alreadySubmitted: true, exam: e };
      }
      st().screen = "customDetail"; go("examSolve");
      return { detail: true, exam: e };
    });
  }
  function resultFromAttempt(a) {
    if (!a) return null;
    if (a.resultsHidden) return { resultsHidden: true, resultsAt: a.resultsAt || 0,
      review: null };
    return { score: a.score, maxScore: a.maxScore, pct: a.pct,
      correctCount: a.correctCount, mcqCount: a.mcqCount,
      timeSec: a.timeSec, autoSubmitted: !!a.autoSubmitted,
      answersVisible: a.answersVisible !== false,
      review: a.review ? a.review.map(function (r) {
        return { type: r.type, text: r.text, options: r.options || [],
          picked: r.picked != null ? r.picked
            : r.yourIndex != null ? r.yourIndex : -1,
          correctIndex: r.correctIndex != null ? r.correctIndex : r.correct,
          ok: r.ok, explanation: r.explanation || "",
          essayAnswer: r.essayAnswer || "", modelAnswer: r.modelAnswer || "" };
      }) : null };
  }
  function beginCustom(id) {
    return post("/api/custom-exams/" + encodeURIComponent(id) + "/start", {})
      .then(function (r) {
        st().exam = { kind: "custom", id: r.exam.id, title: r.exam.title,
          attemptId: r.attempt.id,
          questions: normalizeQuestions(r.questions),
          answers: Object.assign({}, r.attempt.answers || {}), i: 0,
          submitted: false, startedAt: r.attempt.startedAt,
          deadlineAt: r.attempt.deadlineAt,
          serverSkew: (r.attempt.serverNow || nowMs()) - nowMs() };
        st().screen = "solve"; go("examSolve"); startTimer();
        return r;
      });
  }
  function submitExam(auto) {
    var ex = st().exam;
    if (!ex || ex.submitted) return Promise.resolve({ alreadySubmitted: true });
    var finish = function (result, leaderboard) {
      ex.submitted = true; ex.result = result;
      ex.leaderboard = leaderboard || ex.leaderboard || [];
      stopTimer(); go("examReview");
      return { submitted: true, result: result };
    };
    if (ex.kind === "custom") {
      return post("/api/custom-exams/attempt/" + encodeURIComponent(ex.attemptId) + "/submit",
        { answers: ex.answers }).then(function (r) {
          return finish(resultFromAttempt(r.attempt), r.leaderboard);
        }).catch(function (err) { toast(panelHint(err)); throw err; });
    }
    var result = gradeLocal(ex.questions, ex.answers);
    result.timeSec = Math.max(0, Math.round((nowMs() - ex.startedAt) / 1000));
    result.autoSubmitted = !!auto;
    var rec = readLocalAttempt(ex.kind, ex.id) || {};
    rec.answers = ex.answers; rec.submittedAt = nowMs(); rec.result = result;
    rec.startedAt = ex.startedAt; rec.deadlineAt = ex.deadlineAt;
    writeLocalAttempt(ex.kind, ex.id, rec);
    /* li stats contract: POST /api/activity {action:'model:id'|'past:id',score} */
    post("/api/activity", { action: (ex.kind === "past" ? "past:" : "model:") + ex.id,
      score: result.score }).catch(function () {});
    return Promise.resolve(finish(result));
  }

  /* ---------- exam views (v5 question shape) ---------- */
  function vExamSolve() {
    var s = st();
    if (s.screen === "customDetail" && s.customDetail) return vCustomDetail();
    var ex = s.exam;
    if (!ex || ex.submitted || !ex.questions.length)
      return topbar() + '<main class="page">' + backHead("امتحان", "", "home") +
        empty("calendar", "لا يوجد امتحان جارٍ", "") + "</main>";
    var q = ex.questions[Math.min(ex.i, ex.questions.length - 1)];
    var picked = ex.answers[q.id];
    var remain = Math.max(0, (ex.deadlineAt - nowMs()) / 1000);
    var h = topbar() + '<main class="page">' +
      backHead(esc(ex.title), "سؤال " + arNum(ex.i + 1) + " من " +
        arNum(ex.questions.length) + " • جاوبت " + arNum(answeredCount(ex)), "home") +
      '<div class="card" style="padding:12px 16px;margin-bottom:14px;display:flex;justify-content:space-between;font-weight:900">' +
      "<span>الوقت المتبقي</span><span id=\"qgoeClock\" dir=\"ltr\">" + clockText(remain) + "</span></div>" +
      '<div class="progress" style="margin-bottom:16px"><i style="width:' +
      Math.round(answeredCount(ex) / ex.questions.length * 100) + '%"></i></div>';
    if (q.passage) h += '<div class="card" style="margin-bottom:14px"><p style="line-height:1.9;font-weight:700">' +
      esc(q.passage) + "</p></div>";
    h += '<div class="card" style="margin-bottom:14px"><h2 style="font-size:17.5px;line-height:1.75">' +
      esc(q.text) + "</h2>" +
      (q.figure ? '<img alt="" style="max-width:100%;border-radius:14px;margin-top:10px" src="' +
        esc(q.figure) + '">' : "") + "</div>";
    if (q.type === "essay") {
      h += field("إجابتك المقالي", textarea("qgoeEssay", picked || "", 5,
        'data-qgoe-essay="1" placeholder="اكتب إجابتك هنا"'));
    } else {
      h += q.options.map(function (o, i) {
        var on = picked === i;
        return '<button class="opt" data-qgoe-answer="' + i + '"' +
          (on ? ' style="border-color:var(--blue);background:rgba(29,155,240,.12)"' : "") +
          '><span class="letter">' + (LETTERS[i] || i + 1) + "</span>" + esc(o) + "</button>";
      }).join("");
    }
    h += '<div style="display:flex;gap:8px;margin-top:6px">' +
      '<button class="btn ghost" style="flex:1" data-qgoe-nav="-1"' +
      (ex.i === 0 ? " disabled" : "") + ">اللي قبله</button>" +
      (ex.i + 1 < ex.questions.length
        ? '<button class="btn" style="flex:1" data-qgoe-nav="1">السؤال اللي بعده</button>'
        : '<button class="btn" style="flex:1" data-qgoe-submit="1">تسليم الامتحان</button>') +
      "</div>" +
      '<div class="chiprow" style="margin-top:14px">' + ex.questions.map(function (x, i) {
        var a = ex.answers[x.id];
        var done = a !== undefined && a !== "" && a !== -1;
        return '<button class="chip' + (i === ex.i ? " on" : "") +
          '" data-qgoe-jump="' + i + '">' + arNum(i + 1) + (done ? " ✓" : "") + "</button>";
      }).join("") + "</div>" +
      '<button class="btn ghost block" style="margin-top:16px" data-qgoe-submit="1">تسليم دلوقتي</button>' +
      "</main>";
    return h;
  }
  function vCustomDetail() {
    var d = st().customDetail, e = d.exam;
    var phase = e.phase === "live" ? "مفتوح دلوقتي"
      : e.phase === "upcoming" ? "لسه ما بدأش" : "قفل";
    var h = topbar() + '<main class="page">' +
      backHead(esc(e.title), phase, "customExams") +
      '<div class="card" style="margin-bottom:14px">' +
      (e.description ? '<p style="line-height:1.8;font-weight:700">' + esc(e.description) + "</p>" : "") +
      '<p class="sub">' + arNum(e.questionCount || 0) + " سؤال" +
      (e.essayCount ? " (منهم " + arNum(e.essayCount) + " مقالي)" : "") +
      " • " + arNum(e.durationMinutes || 0) + " دقيقة • محاولاتك " +
      arNum(e.myAttempts || 0) + " من " + arNum(e.attemptsAllowed || 1) + "</p>" +
      (e.startsAt ? '<p class="sub">البداية: ' + esc(fmtDate(e.startsAt)) + " بتوقيت القاهرة</p>" : "") +
      (e.resultsHidden ? '<p class="sub">النتيجة والإجابات هتظهر بعد قفل الامتحان.</p>' : "") +
      "</div>";
    if (e.activeAttemptId || e.phase === "live")
      h += '<button class="btn block" data-qgoe-begin="' + esc(e.id) + '">' +
        (e.activeAttemptId ? "كمّل الامتحان" : "ابدأ الامتحان") + "</button>";
    else if (e.phase === "upcoming")
      h += empty("clock", "الامتحان لسه ما بدأش", fmtDate(e.startsAt));
    else h += empty("calendar", "الامتحان قفل", "");
    h += leaderboardHTML(d.leaderboard) + "</main>";
    return h;
  }
  function leaderboardHTML(board) {
    if (!board || !board.length) return "";
    return '<div class="sec">الترتيب</div>' + board.map(function (r) {
      return row("trophy", "#F5B301", "rgba(245,179,1,.15)",
        arNum(r.rank) + ". " + esc(r.name || "طالب"),
        arNum(r.score) + " من " + arNum(r.maxScore) + " • " + arNum(r.pct) + "٪");
    }).join("");
  }
  function vExamReview() {
    var ex = st().exam;
    if (!ex || !ex.result)
      return topbar() + '<main class="page">' + backHead("النتيجة", "", "home") +
        empty("trophy", "لا توجد نتيجة بعد", "") + "</main>";
    var r = ex.result;
    var h = topbar() + '<main class="page">' + backHead(esc(ex.title), "النتيجة والمراجعة", "home");
    if (r.resultsHidden) {
      return h + '<div class="card" style="text-align:center;padding:30px 20px">' +
        "<h2>اتسلّم الامتحان ✓</h2>" +
        '<p class="sub">النتيجة والإجابات هتظهر بعد قفل الامتحان' +
        (r.resultsAt ? " (" + esc(fmtDate(r.resultsAt)) + ")" : "") + ".</p></div>" +
        '<button class="btn ghost block" style="margin-top:14px" data-go="customExams">رجوع لامتحاناتي الخاصة</button></main>';
    }
    var pct = r.pct != null ? r.pct
      : (r.maxScore ? Math.round(r.score / r.maxScore * 100) : 0);
    h += '<div class="card" style="text-align:center;padding:30px 20px">' +
      '<span class="squircle" style="width:78px;height:78px;border-radius:26px;margin:0 auto 12px;background:rgba(245,179,1,.16);color:var(--gold)">' +
      ic("trophy", 38) + "</span><h1>" + arNum(r.score) + " من " + arNum(r.maxScore) + "</h1>" +
      '<p class="sub">' + arNum(pct) + "٪" +
      (r.autoSubmitted ? " • اتسلّم تلقائيًا عند انتهاء الوقت" : "") + "</p>" +
      '<div class="progress" style="margin:16px 0"><i style="width:' + pct + '%"></i></div></div>';
    if (r.review && r.review.length) {
      h += '<div class="sec">مراجعة الإجابات</div>' + r.review.map(function (x, i) {
        var head = '<div class="card" style="margin-bottom:12px"><b>' + arNum(i + 1) + ". " +
          esc(x.text) + "</b>";
        if (x.type === "essay")
          return head + '<p class="sub" style="margin-top:8px"><b>إجابتك:</b> ' +
            esc(x.essayAnswer || "—") + "</p>" +
            (x.modelAnswer ? '<p class="sub"><b>الإجابة النموذجية:</b> ' +
              esc(x.modelAnswer) + "</p>" : "") + "</div>";
        return head + '<div style="margin-top:10px">' + (x.options || []).map(function (o, oi) {
          var cls = "opt";
          if (oi === x.correctIndex) cls += " right";
          else if (oi === x.picked) cls += " wrong";
          return '<button class="' + cls + '" disabled><span class="letter">' +
            (LETTERS[oi] || oi + 1) + "</span>" + esc(o) + "</button>";
        }).join("") + "</div>" +
          '<b style="color:' + (x.ok ? "var(--green)" : "var(--red)") + '">' +
          (x.ok ? "صح ✓" : x.picked == null || x.picked < 0 ? "ما جاوبتش" : "غلط ✗") + "</b>" +
          (x.explanation ? '<p class="sub" style="margin-top:4px">' + esc(x.explanation) + "</p>" : "") +
          "</div>";
      }).join("");
    } else if (r.answersVisible === false) {
      h += empty("lock", "الإجابات مش متاحة للمراجعة", "حسب إعداد الامتحان.");
    }
    h += leaderboardHTML(ex.leaderboard) +
      '<button class="btn ghost block" style="margin-top:14px" data-go="certificates">شهاداتي</button>' +
      "</main>";
    return h;
  }

  /* ---------- certificates: list + canvas download ---------- */
  function certClean(v, max) {
    return String(v || "").replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{20E3}]/gu, "")
      .replace(/\s+/g, " ").trim().slice(0, max || 120);
  }
  /* v5-shaped canvas (navy/gold/cyan, 1600×1131 like li). Host may
     inject deps.renderCertificate (li's exact approved renderer);
     that wins — see REPORT limits. */
  function renderCertificateCanvas(cert) {
    cert = cert || {};
    if (typeof deps.renderCertificate === "function")
      return Promise.resolve(deps.renderCertificate(cert));
    var doc = global.document;
    if (!doc || !doc.createElement) return Promise.reject(new Error("الكانفس مش متاح هنا"));
    var W = 1600, H = 1131;
    var canvas = doc.createElement("canvas");
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext("2d");
    var AR = '"Cairo","IBM Plex Sans Arabic",sans-serif';
    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0a1734"); bg.addColorStop(1, "#0a1430");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#f0b23e"; ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(240,178,62,.75)";
    ctx.strokeRect(52, 52, W - 104, H - 104);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    var fit = function (text, weight, px, maxW) {
      while (px > 18) { ctx.font = weight + " " + px + "px " + AR;
        if (ctx.measureText(text).width <= maxW) break; px -= 3; }
      return px;
    };
    ctx.direction = "ltr"; ctx.font = "800 64px " + AR; ctx.fillStyle = "#2dd4ee";
    ctx.fillText("QuizGiant", W / 2, 130);
    ctx.direction = "rtl";
    var heading = certClean(cert.heading, 60) || "شهادة تقدير وتفوق";
    fit(heading, "800", 84, W * 0.8); ctx.fillStyle = "#f7cf7d";
    ctx.fillText(heading, W / 2, 270);
    var title = certClean(cert.title, 60) || "المركز الأول";
    fit(title, "800", 44, W * 0.7); ctx.fillStyle = "#f0b23e";
    ctx.fillText(title, W / 2, 380);
    var name = certClean(cert.name, 60) || "طالب";
    fit(name, "800", 76, W * 0.75); ctx.fillStyle = "#f7e7bd";
    ctx.fillText(name, W / 2, 520);
    var grant = certClean(cert.grantText, 140) ||
      "تُمنح هذه الشهادة بكل فخر واعتزاز لتفوق الطالب في:";
    fit(grant, "600", 38, W * 0.86); ctx.fillStyle = "#f2f5ff";
    ctx.fillText(grant, W / 2, 640);
    var hi = certClean(cert.highlightText, 160) ||
      [certClean(cert.subject, 60), certClean(cert.lesson, 80)]
        .filter(Boolean).join(" - ");
    if (hi) { fit(hi, "800", 44, W * 0.86); ctx.fillStyle = "#7dd7f5";
      ctx.fillText(hi, W / 2, 720); }
    var score = certClean(cert.scoreText || cert.statsText, 180);
    if (score) { fit(score, "800", 40, W * 0.84); ctx.fillStyle = "#f0b23e";
      ctx.fillText(score, W / 2, 800); }
    ctx.font = "700 34px " + AR; ctx.fillStyle = "#f2f5ff";
    if (cert.date) ctx.fillText(certClean(cert.date, 40), W * 0.25, 985);
    ctx.fillStyle = "#f7cf7d"; ctx.fillText("سيف", W * 0.78, 985);
    return Promise.resolve(canvas);
  }
  function downloadCanvas(canvas, filename) {
    if (typeof deps.downloadCanvas === "function")
      return Promise.resolve(deps.downloadCanvas(canvas, filename));
    return new Promise(function (resolve, reject) {
      var done = function (href) {
        var a = global.document.createElement("a");
        a.href = href; a.download = filename;
        global.document.body.appendChild(a); a.click(); a.remove();
        resolve(true);
      };
      if (canvas.toBlob) canvas.toBlob(function (blob) {
        if (!blob) return reject(new Error("معرفناش نعمل صورة الشهادة"));
        done(global.URL.createObjectURL(blob));
      }, "image/png");
      else if (canvas.toDataURL) done(canvas.toDataURL("image/png"));
      else reject(new Error("معرفناش نعمل صورة الشهادة"));
    });
  }
  /* hook: sections downloadCertificate(cert) — render, download, THEN
     mark downloaded on the server (never before). */
  function downloadCertificate(cert) {
    if (!cert || !cert.id) return Promise.reject(new Error("الشهادة مش موجودة"));
    return renderCertificateCanvas(cert).then(function (canvas) {
      if (canvas && canvas.nodeType) /* real canvas */
        return downloadCanvas(canvas, "quizgiant-certificate-" + cert.id + ".png");
      return true; /* host renderer handled its own download */
    }).then(function () {
      return post("/api/certificates/" + encodeURIComponent(cert.id) + "/downloaded", {});
    });
  }
  function vCertificates() {
    var s = st();
    if (!s.certs && !s.certsLoading && !s.certsError) {
      s.certsLoading = true;
      api("/api/certificates/mine").then(function (d) { s.certs = d; })
        .catch(function (e) { s.certsError = e; })
        .finally(function () { s.certsLoading = false; rerender("certificates"); });
    }
    var certs = s.certs && s.certs.certificates;
    return topbar() + '<main class="page">' +
      backHead("شهاداتي", "شهادات الأبطال والامتحانات", "heroes") +
      (s.certsError ? empty("lock", s.certsError.status === 401
          ? "سجّل دخولك من بوت تيليجرام الأول" : s.certsError.message, "")
        : !certs ? empty("clock", "بنحمّل…", "ثواني وتظهر شهاداتك.")
        : !certs.length ? empty("trophy", "لا توجد شهادات بعد",
            "شهادات أول ٣ في الامتحانات والتحديات هتظهر هنا وتقدر تنزّلها.")
        : certs.map(function (c) {
            return row("trophy", "#F5B301", "rgba(245,179,1,.15)",
              esc(c.title || c.heading || "شهادة"),
              esc([c.subject, c.lesson, c.scoreText, c.date].filter(Boolean).join(" • ")),
              'data-qgoe-cert="' + esc(c.id) + '"', c.downloadedAt ? "" : "جديدة");
          }).join("")) + "</main>";
  }

  /* ---------- owner studio views ---------- */
  function loadOwner(key, fetcher) {
    var s = st();
    if (s[key] !== undefined || s[key + "Loading"]) return;
    s[key + "Loading"] = true;
    Promise.resolve().then(fetcher).then(function (d) {
      s[key] = d; s[key + "Error"] = null;
    }).catch(function (e) { s[key + "Error"] = panelHint(e); })
      .finally(function () { s[key + "Loading"] = false; rerender("owner"); });
  }
  function ownerHead(meta) {
    return topbar() + '<main class="page">' +
      backHead("استوديو المالك", meta || "تحكم عبقرينو والتوثيق والأقسام — لسيف فقط", "home");
  }
  function subHead(title, meta) {
    return topbar() + '<main class="page">' +
      backHead(title, meta || "", "owner") +
      '<button class="btn ghost block" style="margin-bottom:14px" data-qgoe-screen="home">رجوع للاستوديو</button>';
  }
  function errCard(key) {
    var s = st();
    if (s[key + "Error"]) return empty("lock", s[key + "Error"], "") +
      '<button class="btn ghost block" data-qgoe-retry="' + key + '">إعادة المحاولة</button>';
    return empty("clock", "بنحمّل…", "ثواني.");
  }
  function vOwner() {
    if (!isOwner()) return lockedShell("استوديو المالك",
      "تحكم عبقرينو والتوثيق والأقسام — لسيف فقط");
    var s = st();
    if (s.screen === "assistant") return vAssistant(s.assistant || "abqarino");
    if (s.screen === "sections") return vSections();
    if (s.screen === "exams") return vOwnerExams();
    if (s.screen === "badges") return vBadges();
    loadOwner("overview", function () { return OwnerAPI.overview(""); });
    var o = s.overview;
    var stats = o ? [
      row("users", "#4ADE80", "rgba(74,222,128,.15)", "الطلاب",
        arNum(o.totalUsers || 0) + " طالب • " + arNum(o.online || 0) + " متصل"),
      row("target", "#38BDF8", "rgba(56,189,248,.15)", "اختبارات النهارده",
        arNum(o.quizzesToday || 0)),
      row("swords", "#F472B6", "rgba(244,114,182,.15)", "تحديات مباشرة",
        arNum(o.challengeLive || 0) + " جارية • " + arNum(o.challengeOpen || 0) + " مفتوحة")
    ].join("") : errCard("overview");
    return ownerHead() + stats +
      '<div class="sec">التحكم</div>' +
      row("bot", "#1D9BF0", "rgba(29,155,240,.15)", "تحكم عبقرينو",
        "الاسم والبيو والتوثيق والوارد", 'data-qgoe-assistant="abqarino"') +
      row("sparkles", "#C084FC", "rgba(192,132,252,.16)", "تحكم Jesko Ai",
        "العنوان والبيو والتوثيق والوارد", 'data-qgoe-assistant="jesko"') +
      row("lock", "#F5B301", "rgba(245,179,1,.15)", "تحكم كوكي",
        "خاصة بسيف فقط", 'data-qgoe-assistant="cookie"') +
      row("shield", "#F5B301", "rgba(245,179,1,.15)", "علامات التوثيق",
        "١٥ شكل — سيف وعبقرينو وJesko وكوكي والإعلانات بس", 'data-qgoe-screen="badges"') +
      row("shield", "#F5B301", "rgba(245,179,1,.15)", "الأقسام المقفولة والمنح",
        "النماذج والسابقة ولمّ المتراكم والمقالي والقرآن والدين", 'data-qgoe-screen="sections"') +
      row("calendar", "#C084FC", "rgba(192,132,252,.16)", "امتحاناتي الخاصة",
        "إنشاء ونشر ومتابعة ونتائج", 'data-qgoe-screen="exams"') +
      '<div class="sec">الصيانة</div><div class="card">' +
      '<p class="sub">' + (o && o.maintenance && o.maintenance.enabled
        ? "الصيانة شغالة دلوقتي." : "الصيانة واقفة والمنصة مفتوحة.") + "</p>" +
      field("رسالة الصيانة", input("qgoeMaintMsg",
        (o && o.maintenance && o.maintenance.message) || "")) +
      '<button class="btn block" data-qgoe-maintenance="' +
      (o && o.maintenance && o.maintenance.enabled ? "0" : "1") + '">' +
      (o && o.maintenance && o.maintenance.enabled ? "اقفل الصيانة وافتح المنصة"
        : "شغّل الصيانة") + "</button></div></main>";
  }
  function badgeSelect(id, current) {
    return select(id, BADGES.map(function (b) { return [b, BADGE_LABEL[b]]; }),
      BADGES.indexOf(current) >= 0 ? current : "x");
  }
  function vAssistant(who) {
    var s = st(), key = "asst_" + who, inboxKey = "inbox_" + who;
    loadOwner(key, function () { return OwnerAPI.assistantControl(who); });
    loadOwner(inboxKey, function () { return OwnerAPI.assistantInbox(who); });
    var names = { abqarino:"عبقرينو", jesko:"Jesko Ai", cookie:"كوكي" };
    var d = s[key], p = (d && d.profile) || null;
    if (!p) return subHead("تحكم " + names[who], "تحكمك انت بس") + errCard(key) + "</main>";
    var h = subHead("تحكم " + names[who], "تحكمك انت بس") + '<div class="card">';
    if (who === "cookie")
      h += '<p class="sub" style="margin-bottom:12px">كوكي خاصة بيك انت بس يا سيف، ما بتردش على حد غيرك.</p>' +
        field("كوكي شغالة؟", select("qgoeEnabled",
          [["1","شغالة"],["0","واقفة"]], p.enabled ? "1" : "0"));
    if (who === "jesko")
      h += field("Jesko Ai مفتوح للطلاب؟", select("qgoeEnabled",
          [["1","مفتوح"],["0","مقفول"]], (d.enabled !== false) ? "1" : "0")) +
        '<p class="sub">' + (d.configured ? "الاتصال مفعّل." : "الاتصال لسه محتاج تفعيل من الإدارة.") + "</p>";
    if (who !== "jesko") h += field("الاسم", input("qgoeName", p.name || "", 'maxlength="60"'));
    h += field(who === "jesko" ? "العنوان" : "اللقب",
        input("qgoeTitle", p.title || "", 'maxlength="80"')) +
      field("البايو", textarea("qgoeBio", p.bio || "", 3, 'maxlength="300"'));
    if (who === "abqarino")
      h += field("الشعبة", input("qgoeBranch", p.branch || "", 'maxlength="60"')) +
        field("المسار", input("qgoeTrack", p.track || "", 'maxlength="60"'));
    h += field("علامة التوثيق", badgeSelect("qgoeBadge",
        p.badgeType || d.badgeType)) +
      '<button class="btn block" data-qgoe-save-assistant="' + who + '">حفظ ' +
      names[who] + "</button></div>";
    var inbox = s[inboxKey];
    h += '<div class="sec">الوارد</div>';
    if (!inbox) h += errCard(inboxKey);
    else if (!inbox.conversations.length)
      h += empty("chat", "لسه مفيش رسايل", "");
    else h += '<p class="sub">' + arNum(inbox.totalStudents) + " طالب • " +
      arNum(inbox.totalMessages) + " رسالة</p>" +
      inbox.conversations.slice(0, 50).map(function (c) {
        return '<div class="card" style="margin-bottom:10px"><b>' + esc(c.name) +
          '</b><span class="meta"> • ' + arNum(c.messages.length) + " رسالة</span>" +
          c.messages.slice(-20).map(function (m) {
            return '<p style="margin:8px 0;line-height:1.7"><span class="meta">' +
              esc([m.subject, m.at ? fmtDate(m.at) : ""].filter(Boolean).join(" • ")) +
              "</span><br>" + esc(m.text) + "</p>"; }).join("") + "</div>";
      }).join("");
    return h + "</main>";
  }
  function vBadges() {
    var s = st();
    loadOwner("overview", function () { return OwnerAPI.overview(""); });
    var o = s.overview || {};
    var current = { owner: o.ownerBadgeType, abqarino: o.abqarinoBadgeType,
      announcements: o.announcementsBadgeType,
      jesko: s.badge_jesko, cookie: s.badge_cookie };
    return subHead("علامات التوثيق", "١٥ شكل — ومفيش طالب يتوثق أبدًا") +
      Object.keys(BADGE_TARGETS).map(function (t) {
        return '<div class="card" style="margin-bottom:12px"><b>' + BADGE_TARGETS[t] +
          '</b><div class="chiprow" style="margin-top:10px">' +
          BADGES.map(function (b) {
            return '<button class="chip' + (current[t] === b ? " on" : "") +
              '" data-qgoe-badge="' + t + ":" + b + '">' + BADGE_LABEL[b] + "</button>";
          }).join("") + "</div></div>";
      }).join("") + "</main>";
  }
  function vSections() {
    var s = st();
    loadOwner("overview", function () { return OwnerAPI.overview(""); });
    var o = s.overview;
    if (!o) return subHead("الأقسام والمنح", "") + errCard("overview") + "</main>";
    var locks = o.sectionLocks || {};
    var h = subHead("الأقسام المقفولة والمنح", "المنح لكل طالب لوحده") +
      '<div class="sec">أقفال الأقسام</div>' +
      Object.keys(SECTIONS).map(function (k) {
        var locked = !!(locks[k] && locks[k].locked);
        return row("lock", locked ? "#F472B6" : "#4ADE80",
          locked ? "rgba(244,114,182,.15)" : "rgba(74,222,128,.15)",
          SECTIONS[k], locked ? "مقفول — بيفتح بمنح لكل طالب" : "مفتوح للكل",
          'data-qgoe-lock="' + k + ":" + (locked ? "0" : "1") + '"',
          locked ? "افتح" : "اقفل");
      }).join("") +
      '<div class="sec">منح قسم لطالب</div><div class="card">' +
      field("ابحث بالاسم", input("qgoeGrantQ", s.grantQ || "",
        'placeholder="اسم الطالب"')) +
      '<button class="btn ghost block" data-qgoe-grant-search="1" style="margin-bottom:12px">بحث</button>' +
      (s.grantUsers ? (s.grantUsers.length
        ? s.grantUsers.slice(0, 20).map(function (u, i) {
            return row("users", "#38BDF8", "rgba(56,189,248,.15)", esc(u.name),
              esc(u.branch || "") + (u.online ? " • متصل" : ""),
              'data-qgoe-grant-pick="' + i + '"',
              s.grantPick === i ? "مختار" : "");
          }).join("")
        : empty("users", "مفيش طالب بالاسم ده", "")) : "") +
      field("القسم", select("qgoeGrantSection",
        Object.keys(SECTIONS).map(function (k) { return [k, SECTIONS[k]]; }),
        s.grantSection || "models")) +
      field("المدة بالأيام (فاضي = على طول)", input("qgoeGrantDays", "",
        'type="number" min="1" max="3650" inputmode="numeric"')) +
      '<button class="btn block" data-qgoe-grant="1">امنح القسم</button></div>' +
      '<div class="sec">المنح الحالية</div>' +
      ((o.sectionGrants || []).length ? o.sectionGrants.map(function (g, i) {
        return row("shield", "#F5B301", "rgba(245,179,1,.15)", esc(g.name),
          esc(g.sectionName) + (g.active ? " • شغال" : " • خلص") +
          (g.expiresAt ? " • لحد " + esc(fmtDate(g.expiresAt)) : " • على طول"),
          'data-qgoe-revoke="' + i + '"', "اسحب");
      }).join("") : empty("shield", "لا توجد منح بعد", ""));
    return h + "</main>";
  }
  function examFormHTML(e) {
    e = e || {};
    var toLocal = function (ts) {
      if (!ts) return "";
      var d = new Date(ts - new Date(ts).getTimezoneOffset() * 60000);
      return d.toISOString().slice(0, 16);
    };
    return '<div class="card">' +
      field("العنوان", input("qgoeCeTitle", e.title || "")) +
      field("المادة", input("qgoeCeSubject", e.subject || "")) +
      field("النظام", select("qgoeCeTrack",
        [["all","الكل"],["amma","عام"],["azhar","أزهر"]], e.track || "all")) +
      field("الحالة", select("qgoeCeStatus",
        [["draft","مسودة"],["scheduled","مجدول"],["published","منشور"],["closed","مقفول"]],
        e.status || "draft")) +
      field("الوصف", textarea("qgoeCeDesc", e.description || "", 2)) +
      field("البداية", input("qgoeCeStart", toLocal(e.startsAt), 'type="datetime-local"')) +
      field("القفل", input("qgoeCeEnd", toLocal(e.endsAt), 'type="datetime-local"')) +
      field("مدة الحل بالدقايق", input("qgoeCeDuration", e.durationMinutes || 30,
        'type="number" min="1" max="600"')) +
      field("عدد المحاولات", input("qgoeCeAttempts", e.attemptsAllowed || 1,
        'type="number" min="1" max="20"')) +
      field("إظهار الإجابات", select("qgoeCeTiming",
        [["after-submit","بعد التسليم"],["after-close","بعد قفل الامتحان"],["never","أبداً"]],
        e.answerTiming || "after-submit")) +
      field("الأسئلة (JSON)", textarea("qgoeCeQuestions",
        JSON.stringify(e.questions || [], null, 2), 8, 'dir="ltr" style="text-align:left"')) +
      '<p class="sub">سؤال اختيار: {"type":"mcq","text":"…","options":["أ","ب","ج","د"],"correct":0,"explanation":"…"} — مقالي: {"type":"essay","text":"…","modelAnswer":"…"}</p>' +
      '<button class="btn block" data-qgoe-ce-save="0">' +
      (e.id ? "احفظ التعديل" : "اعمل الامتحان") + "</button>" +
      '<button class="btn ghost block" style="margin-top:8px" data-qgoe-ce-save="1">احفظ وابعت تنبيه دلوقتي</button>' +
      (e.id ? '<button class="btn ghost block" style="margin-top:8px" data-qgoe-ce-cancel="1">إلغاء التعديل</button>' : "") +
      "</div>" +
      '<div class="sec">استيراد سريع</div><div class="card">' +
      field("سؤال | اختيار1 | اختيار2 | اختيار3 | اختيار4 | رقم الصح | الشرح",
        textarea("qgoeCeImport", "", 5)) +
      '<button class="btn ghost block" data-qgoe-ce-import-preview="1">معاينة الاستيراد</button>' +
      '<button class="btn block" style="margin-top:8px" data-qgoe-ce-import="1">استيراد كامتحان جديد</button></div>';
  }
  function readExamForm() {
    var dt = function (id) { var v = val(id); return v ? Date.parse(v) : 0; };
    return buildCustomExamPayload({
      title: val("qgoeCeTitle"), subject: val("qgoeCeSubject"),
      track: val("qgoeCeTrack"), status: val("qgoeCeStatus"),
      description: val("qgoeCeDesc"), startsAt: dt("qgoeCeStart"),
      endsAt: dt("qgoeCeEnd"), durationMinutes: val("qgoeCeDuration"),
      attemptsAllowed: val("qgoeCeAttempts"), answerTiming: val("qgoeCeTiming"),
      questions: val("qgoeCeQuestions") });
  }
  function vOwnerExams() {
    var s = st();
    loadOwner("ownerExams", function () { return OwnerAPI.customExams(); });
    var d = s.ownerExams;
    if (!d) return subHead("امتحاناتي الخاصة", "إنشاء ونشر ومتابعة") +
      errCard("ownerExams") + "</main>";
    var statusLabel = { draft:"مسودة", scheduled:"مجدول",
      published:"منشور", closed:"مقفول" };
    var list = (d.exams || []).map(function (e) {
      return '<div class="card" style="margin-bottom:12px"><b>' + esc(e.title) +
        '</b><span class="badge blue" style="margin-inline-start:8px">' +
        (statusLabel[e.status] || e.status) + "</span>" +
        '<p class="sub">' + esc(e.subject || "") + " • " +
        arNum((e.questions || []).length) + " سؤال • " +
        arNum(e.durationMinutes || 0) + " دقيقة • بيحلوا دلوقتي " +
        arNum(e.activeAttempts || 0) + " • سلّموا " + arNum(e.attempts || 0) + "</p>" +
        '<div class="chiprow">' +
        '<button class="chip" data-qgoe-ce-edit="' + esc(e.id) + '">تعديل</button>' +
        '<button class="chip" data-qgoe-ce-live="' + esc(e.id) + '">متابعة لايف</button>' +
        '<button class="chip" data-qgoe-ce-attempts="' + esc(e.id) + '">المحاولات</button>' +
        '<button class="chip" data-qgoe-ce-status="' + esc(e.id) + ':published">انشر</button>' +
        '<button class="chip" data-qgoe-ce-status="' + esc(e.id) + ':closed">اقفل</button>' +
        '<button class="chip" data-qgoe-ce-duplicate="' + esc(e.id) + '">نسخة</button>' +
        '<button class="chip" data-qgoe-ce-notify="' + esc(e.id) + '">ابعت تنبيه</button>' +
        '<button class="chip" data-qgoe-ce-reveal="' + esc(e.id) + '">إظهار النتايج والشهادات</button>' +
        '<button class="chip" data-qgoe-ce-delete="' + esc(e.id) + '">حذف</button>' +
        "</div></div>";
    }).join("");
    var trash = (d.trash || []).length
      ? '<div class="sec">السلة</div>' + d.trash.map(function (e) {
          return row("calendar", "#F472B6", "rgba(244,114,182,.15)", esc(e.title),
            "محذوف", 'data-qgoe-ce-restore="' + esc(e.id) + '"', "استرجع");
        }).join("") : "";
    var monitor = "";
    if (s.monitor) {
      var m = s.monitor;
      monitor = '<div class="sec">المتابعة — ' + esc((m.exam || {}).title || "") + "</div>" +
        (m.summary ? '<p class="sub">بيحلوا: ' + arNum(m.summary.active) +
          " • سلّموا: " + arNum(m.summary.submitted) +
          " • الكل: " + arNum(m.summary.total) + "</p>" : "") +
        (m.attempts.length ? m.attempts.map(function (a) {
          return row("users", "#38BDF8", "rgba(56,189,248,.15)", esc(a.name),
            a.submittedAt
              ? "سلّم • " + arNum(a.score) + " من " + arNum(a.maxScore) +
                " (" + arNum(a.pct) + "٪)"
              : "بيحل • جاوب " + arNum(a.answered || 0) + " من " +
                arNum(a.totalQuestions || 0));
        }).join("") : empty("users", "لسه محدش دخل", ""));
    }
    return subHead("امتحاناتي الخاصة", "إنشاء ونشر ومتابعة ونتائج") +
      (list || empty("calendar", "لا توجد امتحانات خاصة بعد", "اعمل أول امتحان من تحت.")) +
      monitor + trash +
      '<div class="sec">' + (s.editingExam ? "تعديل الامتحان" : "امتحان جديد") + "</div>" +
      examFormHTML(s.editingExam || {}) + "</main>";
  }

  /* ---------- events ---------- */
  function refreshOwner(keys) {
    var s = st();
    keys.forEach(function (k) { delete s[k]; delete s[k + "Error"]; });
    rerender("owner");
  }
  function fail(err) { toast(panelHint(err)); }
  function onClick(e) {
    var el = e.target.closest && e.target.closest(
      "[data-qgoe-screen],[data-qgoe-assistant],[data-qgoe-retry]," +
      "[data-qgoe-save-assistant],[data-qgoe-badge],[data-qgoe-lock]," +
      "[data-qgoe-grant-search],[data-qgoe-grant-pick],[data-qgoe-grant]," +
      "[data-qgoe-revoke],[data-qgoe-maintenance],[data-qgoe-answer]," +
      "[data-qgoe-nav],[data-qgoe-jump],[data-qgoe-submit],[data-qgoe-begin]," +
      "[data-qgoe-cert],[data-qgoe-ce-save],[data-qgoe-ce-cancel]," +
      "[data-qgoe-ce-edit],[data-qgoe-ce-live],[data-qgoe-ce-attempts]," +
      "[data-qgoe-ce-status],[data-qgoe-ce-duplicate],[data-qgoe-ce-notify]," +
      "[data-qgoe-ce-reveal],[data-qgoe-ce-delete],[data-qgoe-ce-restore]," +
      "[data-qgoe-ce-import-preview],[data-qgoe-ce-import]");
    if (!el) return;
    var s = st(), ex = s.exam;
    var has = function (n) { return el.hasAttribute("data-qgoe-" + n); };
    var get = function (n) { return el.getAttribute("data-qgoe-" + n); };

    /* exam solving (any student) */
    if (has("answer") && ex && !ex.submitted) {
      var q = ex.questions[ex.i];
      ex.answers[q.id] = +get("answer"); autosave(ex); rerender("examSolve"); return;
    }
    if (has("nav") && ex) {
      ex.i = Math.min(ex.questions.length - 1, Math.max(0, ex.i + (+get("nav"))));
      rerender("examSolve"); return;
    }
    if (has("jump") && ex) { ex.i = +get("jump"); rerender("examSolve"); return; }
    if (has("submit") && ex && !ex.submitted) {
      var left = ex.questions.length - answeredCount(ex);
      confirmBox(left > 0
        ? "لسه " + left + " سؤال من غير إجابة. تسلّم كده؟ دي محاولتك الوحيدة."
        : "تسلّم الامتحان؟ دي محاولتك الوحيدة ومفيش تعديل بعد التسليم.")
        .then(function (ok) { if (ok) return submitExam(false); })
        .catch(fail);
      return;
    }
    if (has("begin")) { beginCustom(get("begin")).catch(fail); return; }
    if (has("cert")) {
      var cert = ((s.certs || {}).certificates || [])
        .filter(function (c) { return String(c.id) === get("cert"); })[0];
      if (cert) downloadCertificate(cert).then(function () {
        cert.downloadedAt = Date.now(); toast("نزلت الشهادة ✓");
        rerender("certificates");
      }).catch(fail);
      return;
    }

    /* owner-only below: a student click does nothing, fetches nothing */
    if (!isOwner()) return;
    if (has("screen")) { s.screen = get("screen"); rerender("owner"); return; }
    if (has("assistant")) {
      s.assistant = get("assistant"); s.screen = "assistant";
      rerender("owner"); return;
    }
    if (has("retry")) { refreshOwner([get("retry")]); return; }
    if (has("save-assistant")) {
      var who = get("save-assistant");
      var body = { title: val("qgoeTitle"), bio: val("qgoeBio"),
        badgeType: val("qgoeBadge") };
      if (who !== "jesko") body.name = val("qgoeName");
      if (who === "abqarino") { body.branch = val("qgoeBranch"); body.track = val("qgoeTrack"); }
      if (who === "cookie" || who === "jesko")
        body.enabled = val("qgoeEnabled") === "1";
      OwnerAPI.assistantSave(who, body).then(function () {
        toast("اتحفظ ✓"); refreshOwner(["asst_" + who, "overview"]);
      }).catch(fail);
      return;
    }
    if (has("badge")) {
      var parts = get("badge").split(":");
      OwnerAPI.badge(parts[0], parts[1]).then(function () {
        s["badge_" + parts[0]] = parts[1];
        if (typeof deps.onBadge === "function") deps.onBadge(parts[0], parts[1]);
        toast("اتغيرت العلامة ✓"); refreshOwner(["overview"]);
      }).catch(fail);
      return;
    }
    if (has("lock")) {
      var lp = get("lock").split(":");
      OwnerAPI.sectionLock(lp[0], lp[1] === "1").then(function () {
        toast(lp[1] === "1" ? "اتقفل القسم" : "اتفتح القسم");
        refreshOwner(["overview"]);
      }).catch(fail);
      return;
    }
    if (has("grant-search")) {
      s.grantQ = val("qgoeGrantQ");
      OwnerAPI.overview(s.grantQ).then(function (o) {
        s.grantUsers = o.users; s.grantPick = null; rerender("owner");
      }).catch(fail);
      return;
    }
    if (has("grant-pick")) { s.grantPick = +get("grant-pick"); rerender("owner"); return; }
    if (has("grant")) {
      var u = (s.grantUsers || [])[s.grantPick];
      if (!u) { toast("اختار الطالب الأول"); return; }
      OwnerAPI.sectionGrant(u._id, val("qgoeGrantSection"), true,
        val("qgoeGrantDays")).then(function () {
          toast("اتمنح القسم لـ" + u.name + " ✓"); refreshOwner(["overview"]);
        }).catch(fail);
      return;
    }
    if (has("revoke")) {
      var g = ((s.overview || {}).sectionGrants || [])[+get("revoke")];
      if (!g) return;
      confirmBox("تسحب قسم " + g.sectionName + " من " + g.name + "؟")
        .then(function (ok) {
          if (!ok) return;
          return OwnerAPI.sectionGrant(g._id, g.section, false)
            .then(function () { toast("اتسحب المنح"); refreshOwner(["overview"]); });
        }).catch(fail);
      return;
    }
    if (has("maintenance")) {
      var on = get("maintenance") === "1";
      confirmBox(on ? "تشغّل الصيانة؟ الطلاب هيتوقفوا لحد ما تقفلها."
                    : "تقفل الصيانة وتفتح المنصة؟")
        .then(function (ok) {
          if (!ok) return;
          return OwnerAPI.maintenance(on, val("qgoeMaintMsg"))
            .then(function () { toast("اتحفظ ✓"); refreshOwner(["overview"]); });
        }).catch(fail);
      return;
    }
    /* custom exams admin */
    var ceDone = function (msg) {
      return function () { toast(msg); s.editingExam = null; s.monitor = null;
        refreshOwner(["ownerExams"]); };
    };
    if (has("ce-save")) {
      var exam;
      try { exam = readExamForm(); } catch (err) { toast(err.message); return; }
      OwnerAPI.customExamAction({ action: s.editingExam ? "update" : "create",
        id: s.editingExam ? s.editingExam.id : undefined, exam: exam,
        notifyNow: get("ce-save") === "1" })
        .then(ceDone("اتحفظ الامتحان ✓")).catch(fail);
      return;
    }
    if (has("ce-cancel")) { s.editingExam = null; rerender("owner"); return; }
    if (has("ce-edit")) {
      s.editingExam = ((s.ownerExams || {}).exams || [])
        .filter(function (x) { return x.id === get("ce-edit"); })[0] || null;
      rerender("owner"); return;
    }
    if (has("ce-live") || has("ce-attempts")) {
      var fn = has("ce-live") ? OwnerAPI.customExamLive : OwnerAPI.customExamAttempts;
      fn(get(has("ce-live") ? "ce-live" : "ce-attempts")).then(function (m) {
        s.monitor = m; rerender("owner");
      }).catch(fail);
      return;
    }
    if (has("ce-status")) {
      var sp = get("ce-status").split(":");
      OwnerAPI.customExamAction({ action: "status", id: sp[0], status: sp[1] })
        .then(ceDone(sp[1] === "published" ? "اتنشر الامتحان ✓" : "اتقفل الامتحان"))
        .catch(fail);
      return;
    }
    if (has("ce-duplicate")) {
      OwnerAPI.customExamAction({ action: "duplicate", id: get("ce-duplicate") })
        .then(ceDone("اتعملت نسخة مسودة ✓")).catch(fail);
      return;
    }
    if (has("ce-notify")) {
      OwnerAPI.customExamAction({ action: "notify", id: get("ce-notify") })
        .then(function (r) {
          toast("التنبيه وصل جوه المنصة لـ" +
            arNum((r.notify || {}).recipients || 0) + " طالب");
        }).catch(fail);
      return;
    }
    if (has("ce-reveal")) {
      var reveal = function (force) {
        return OwnerAPI.customExamAction({ action: "reveal-results",
          id: get("ce-reveal"), force: !!force });
      };
      reveal(false).then(function (r) {
        toast("النتايج ظهرت ✓ — شهادات أول ٣: " +
          arNum((r.reveal || {}).certificates || 0));
        refreshOwner(["ownerExams"]);
      }).catch(function (err) {
        if (err.status === 409 && err.data && err.data.active)
          confirmBox("لسه " + err.data.active +
            " طالب بيحل. تظهر النتايج رغم كده؟")
            .then(function (ok) { if (ok) return reveal(true)
              .then(function () { toast("النتايج ظهرت ✓");
                refreshOwner(["ownerExams"]); }); })
            .catch(fail);
        else fail(err);
      });
      return;
    }
    if (has("ce-delete")) {
      confirmBox("تحذف الامتحان؟ هيروح السلة وتقدر تسترجعه.").then(function (ok) {
        if (!ok) return;
        return OwnerAPI.customExamAction({ action: "delete",
          id: get("ce-delete"), confirm: true }).then(ceDone("اتحذف وراح السلة"));
      }).catch(fail);
      return;
    }
    if (has("ce-restore")) {
      OwnerAPI.customExamAction({ action: "restore", id: get("ce-restore") })
        .then(ceDone("اتسترجع كمسودة ✓")).catch(fail);
      return;
    }
    if (has("ce-import-preview") || has("ce-import")) {
      var exam2;
      try { exam2 = readExamForm(); } catch (err2) { toast(err2.message); return; }
      OwnerAPI.customExamAction({
        action: has("ce-import") ? "import" : "import-preview",
        text: val("qgoeCeImport"), exam: exam2 }).then(function (r) {
          if (r.preview) toast("معاينة: " + arNum(r.preview.questionCount) +
            " سؤال جاهزين" + ((r.errors || []).length
              ? " • ملاحظات: " + r.errors.join(" — ") : ""));
          else { toast("اتستورد الامتحان ✓"); refreshOwner(["ownerExams"]); }
        }).catch(fail);
      return;
    }
  }
  function onInput(e) {
    if (e.target && e.target.hasAttribute &&
        e.target.hasAttribute("data-qgoe-essay")) {
      var ex = st().exam;
      if (ex && !ex.submitted) {
        ex.answers[ex.questions[ex.i].id] = e.target.value;
        autosave(ex);
      }
    }
  }

  function init(newDeps) {
    deps = Object.assign({}, deps, newDeps || {});
    if (global.VIEWS) {
      global.VIEWS.owner = vOwner;
      global.VIEWS.examSolve = vExamSolve;
      global.VIEWS.examReview = vExamReview;
      global.VIEWS.certificates = vCertificates;
    }
    if (global.document && !init._bound) {
      init._bound = true;
      global.document.addEventListener("click", onClick, true);
      global.document.addEventListener("input", onInput);
    }
    return QG_OWNER_EXAMS;
  }

  var QG_OWNER_EXAMS = {
    init: init, api: OwnerAPI,
    hooks: { openOwner: function (which) {
               st().screen = which === "customExams" ? "exams"
                 : which === "sections" ? "sections"
                 : ["abqarino","jesko","cookie"].indexOf(which) >= 0
                   ? (st().assistant = which, "assistant") : "home";
               go("owner"); },
             startExam: startExam, openCustomExam: openCustomExam,
             downloadCertificate: downloadCertificate },
    startExam: startExam, openCustomExam: openCustomExam,
    beginCustom: beginCustom, submitExam: submitExam,
    downloadCertificate: downloadCertificate,
    renderCertificateCanvas: renderCertificateCanvas,
    normalizeQuestions: normalizeQuestions, gradeLocal: gradeLocal,
    buildCustomExamPayload: buildCustomExamPayload,
    sanitizeAssistantBody: sanitizeAssistantBody,
    stripOverview: stripOverview, stripInbox: stripInbox,
    stripMonitor: stripMonitor, resultFromAttempt: resultFromAttempt,
    BADGES: BADGES, SECTIONS: SECTIONS,
    views: { owner: vOwner, examSolve: vExamSolve,
      examReview: vExamReview, certificates: vCertificates },
    _state: st, _tick: tick, _stopTimer: stopTimer
  };
  global.QG_OWNER_EXAMS = QG_OWNER_EXAMS;
  if (typeof module !== "undefined" && module.exports) module.exports = QG_OWNER_EXAMS;
})(typeof window !== "undefined" ? window : globalThis);
;
/* ===== segment: verify-sub adapter (15 exact badge shapes + subscribe/wallet) ===== */
/* QuizGiant v5 فوق li — جزء التوثيق (15 شكل li الدقيق) + اشتراك/محفظة.
 * محلي فقط، لا نشر. الشكل: renderer li حرفيًا (specs/paths/crown/check/shine)
 * مستخرج من rollback-li/public/app.js أسطر 201-309 و734-753، وCSS الفعّال
 * بعد تتابع overrides في rollback-li/public/styles.css (انظر REPORT.md).
 * القاعدة الصلبة: لا طالب موثق أبدًا — الشارة تظهر فقط لسيف (owner) أو
 * الحسابات الرسمية (عبقرينو/كوكي/إعلانات QuizGiant/Jesko Ai). أي verification
 * جاية من السيرفر لطالب (منح قديم/owner-granted) تُخفى في العرض، وطلب منح
 * شارة لطالب يُمنع في طبقة الطلب (fetch guard + ownerBadge guard).
 * الاشتراك/المحفظة بشكل v5 فقط: لا دفع داخل المنصة، لا منح premium محلي،
 * لا توثيق ذهبي؛ زر الاشتراك يفتح شات سيف على تيليجرام @S_v_i_f (من غير رقم).
 * الدمج: حمّل بعد v5 globals وsocial-adapter، ثم QGVerify.install({...}).
 * social-adapter يلتقط window.QG_VERIFIED_RENDERER تلقائيًا في badgeHTML.
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.QGVerify = api;
})(typeof window !== 'undefined' ? window : globalThis, function (G) {
  'use strict';
  var state = { ownerSelf: false, premium: false, points: 0, official: {}, installed: false };
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ===== li exact renderer (extracted verbatim; only esc/state wiring) ===== */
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
  /* jh: server only sends verification Seif granted (or owner/official),
     so a granted seal renders everywhere; stale/foreign shapes do not. */
  if (personOrType && typeof personOrType === 'object' && v &&
      !(v.owner || v.official || QG_OWNER_BADGE_TYPES.includes(qgBadgeType(v.badgeType)))) return '';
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
  if (state.ownerSelf && !plain)
    return '<span class="' + cls + ' owner-crown-button" data-owner-crown data-owner-badge-current="' +
      esc(badgeType) + '" role="button" tabindex="0" aria-label="غيّر علامة التوثيق" title="دوس على العلامة عشان تغيّرها">' + inner + '</span>';
  return '<span class="' + cls + '" role="img" aria-label="مؤسس QuizGiant" title="مؤسس QuizGiant">' + inner + '</span>';
}
function verifiedLabelHTML(person) {
  const v = person && person.verification;
  if (v && v.owner) {
    const bt = QG_OWNER_BADGE_TYPES.includes(qgBadgeType(v.badgeType)) ? qgBadgeType(v.badgeType) : 'crown';
    const marker = bt === 'crown' ? ownerCrownHTML(person)
      : QG_BADGE_TYPES.includes(bt) ? verifiedBadgeHTML(person) : '';
    const open = state.ownerSelf ? ' data-owner-badge-open="' + bt + '" title="دوس عشان تغيّر علامتك"' : '';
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

  /* ===== no-student gate (display layer) ===== */
  var OFFICIAL_PUBS = { abqarino: 1, cookie: 1, announcements: 1, jesko: 1 };
  var BADGE_TARGETS = { owner: 1, abqarino: 1, cookie: 1, announcements: 1, jesko: 1 };
  function badgeTypeOf(person) {
    var v = person && person.verification;
    if (!v || typeof v !== 'object') return '';
    return qgBadgeType(String(v.badgeType || v.type || ''));
  }
  function isAllowedBadgePerson(person) {
    if (!person || typeof person !== 'object') return false;
    var v = person.verification;
    if (!v || typeof v !== 'object') return false;
    if (v.owner === true) return true;
    var pub = String(person.pubId || person.id || '');
    if (OFFICIAL_PUBS[pub]) return true;
    if (v.abqarino === true || v.cookie === true ||
        v.announcements === true || v.jesko === true) return true;
    if (person.isAbqarino || person.isCookie ||
        person.isAnnouncements || person.isJesko) return true;
    return false; /* student — even if the server sent a granted badge */
  }
  /* Exact li badge for an allowed person; '' for students/none/invalid.
     Crown follows li nameBadgeHTML: crown badgeType renders the crown. */
  function renderBadge(person, extraClass) {
    var bt = badgeTypeOf(person);
    if (!bt || bt === 'none' || QG_OWNER_BADGE_TYPES.indexOf(bt) < 0) return '';
    if (!isAllowedBadgePerson(person)) return '';
    if (bt === 'crown') return ownerCrownHTML(person, extraClass || '', true);
    var v = person.verification;
    var p = v.type ? person
      : Object.assign({}, person, { verification: Object.assign({}, v, { type: bt }) });
    return verifiedBadgeHTML(p, extraClass);
  }
  /* Shape preview for Seif's own chooser only (li chooser parity).
     Never call this beside a student name. */
  function chooserShapeHTML(type) {
    var bt = qgBadgeType(String(type || ''));
    if (bt === 'crown') return ownerCrownHTML({ verification: { badgeType: 'crown', owner: true } }, '', true);
    if (bt === 'none' || !QG_BADGE_SPECS[bt]) return '';
    return verifiedBadgeHTML(bt);
  }
  function renderLabel(person) {
    if (!isAllowedBadgePerson(person)) return '';
    return verifiedLabelHTML(person);
  }
  function nameHTML(name, person, extraClass) {
    var badge = renderBadge(person, extraClass);
    var text = '<span class="verified-name-text">' + esc(name || 'طالب') + '</span>';
    if (!badge) return esc(name || 'طالب');
    var owner = !!(person && person.verification && person.verification.owner);
    return '<span class="verified-name' + (owner ? ' verified-name-owner' : '') + '">' +
      text + badge + '</span>';
  }
  /* Registry for template spots that know only the official pubId
     (assistant hero, announcements row): integrator feeds server data. */
  function setOfficial(map) {
    Object.keys(map || {}).forEach(function (pub) {
      if (OFFICIAL_PUBS[pub]) state.official[pub] = map[pub];
    });
  }
  function verifiedForPub(pub) {
    var person = state.official[String(pub || '')];
    return person ? renderBadge(person) : '';
  }
  /* Strip verification from any student-shaped object before it reaches
     v5 templates that key off u.ver / u.verification. Returns a copy. */
  function sanitizePerson(person) {
    if (!person || typeof person !== 'object') return person;
    var copy = Object.assign({}, person);
    if (!isAllowedBadgePerson(copy)) {
      copy.verification = null; copy.ver = false; copy.blueVer = false;
    } else {
      copy.ver = badgeTypeOf(copy) !== '' && badgeTypeOf(copy) !== 'none';
    }
    return copy;
  }
  function sanitizePeople(list) {
    return (Array.isArray(list) ? list : []).map(sanitizePerson);
  }

  /* ===== request layer: student badge grants are refused locally ===== */
  function badgeGrantError() {
    var e = new Error('التوثيق لسيف والحسابات الرسمية بس — الطلاب ما بيتمنحوش توثيق');
    e.status = 403; e.code = 'student-badge-forbidden';
    return e;
  }
  /* target: owner|abqarino|cookie|announcements|jesko, or a student pubId.
     Granting a student is refused; revoking ('none') stays allowed so old
     grants can be cleaned. */
  function assertBadgeTarget(target, type) {
    var bt = qgBadgeType(String(type || 'none'));
    if (QG_OWNER_BADGE_TYPES.indexOf(bt) < 0) throw new Error('علامة غير صالحة');
    if (!BADGE_TARGETS[String(target || '')] && bt !== 'none') throw badgeGrantError();
    return true;
  }
  function guardOwnerBadge(adapter) {
    if (!adapter || typeof adapter.ownerBadge !== 'function' || adapter.ownerBadge.__qgGuarded) return adapter;
    var orig = adapter.ownerBadge;
    var wrapped = function (target, type) {
      try { assertBadgeTarget(target, type); }
      catch (e) { return Promise.reject(e); }
      return orig.call(adapter, target, type);
    };
    wrapped.__qgGuarded = true;
    adapter.ownerBadge = wrapped;
    return adapter;
  }
  /* Returns a block reason string, or '' when the request may pass.
     /api/owner/user-badge grants a student by definition (owner target is
     rejected server-side), and /api/admin/verification in the v5 client is
     only ever a student grant — Seif changes his own mark via
     /api/owner/badge, which stays open. Revokes ('none') pass. */
  function badgeRequestBlock(url, method, body) {
    if (String(method || 'GET').toUpperCase() !== 'POST') return '';
    var path = String(url || '').split('?')[0];
    var type = 'none';
    try {
      var parsed = typeof body === 'string' ? JSON.parse(body || '{}') : (body || {});
      type = qgBadgeType(String(parsed.type || parsed.badgeType || 'none'));
    } catch (e) { return ''; }
    if (type === 'none') return '';
    if (/\/api\/owner\/user-badge$/.test(path)) return 'student-badge-forbidden';
    if (/\/api\/admin\/verification$/.test(path)) return 'student-badge-forbidden';
    return '';
  }
  function installFetchGuard(win) {
    win = win || G;
    if (!win || typeof win.fetch !== 'function' || win.fetch.__qgBadgeGuard) return false;
    var origFetch = win.fetch;
    var guarded = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var method = (init && init.method) || (input && input.method) || 'GET';
      var body = init && init.body;
      if (badgeRequestBlock(url, method, body)) {
        var payload = JSON.stringify({ error: 'التوثيق لسيف والحسابات الرسمية بس — الطلاب ما بيتمنحوش توثيق' });
        if (typeof Response !== 'undefined') {
          return Promise.resolve(new Response(payload,
            { status: 403, headers: { 'Content-Type': 'application/json' } }));
        }
        return Promise.reject(badgeGrantError());
      }
      return origFetch.apply(win, arguments);
    };
    guarded.__qgBadgeGuard = true;
    win.fetch = guarded;
    return true;
  }

  /* ===== effective li badge CSS (cascade-resolved; see REPORT.md) ===== */
  var BADGE_CSS = [
    '.verified-name{display:inline-flex;align-items:center;gap:3px;max-width:100%;vertical-align:middle;line-height:1.2}',
    '.verified-name-text{min-width:0;overflow-wrap:anywhere}',
    '.verified-name-ltr{direction:ltr}',
    '.verified-name-ltr .verified-name-text{unicode-bidi:plaintext}',
    '.verified-badge{display:inline-flex;align-items:center;justify-content:center;flex:none;width:.88em;height:.88em;min-width:13px;min-height:13px;max-width:19px;max-height:19px;margin:0;margin-inline-start:3px;vertical-align:-.1em;filter:drop-shadow(0 1.5px 2.5px rgba(0,0,0,.45)) drop-shadow(0 0 5px rgba(29,155,240,.35))}',
    '.verified-badge svg{display:block;width:100%;height:100%;overflow:visible;shape-rendering:geometricPrecision}',
    '.verified-badge .verified-seal{stroke:none;stroke-linejoin:round}',
    '.verified-black .verified-seal{stroke:rgba(255,255,255,.55);stroke-width:.7}',
    '.verified-black{filter:drop-shadow(0 1.5px 2.5px rgba(0,0,0,.5)) drop-shadow(0 0 4px rgba(255,255,255,.28))}',
    '.verified-tiktok{filter:drop-shadow(0 1.5px 2.5px rgba(0,0,0,.45)) drop-shadow(0 0 5px rgba(37,195,232,.35))}',
    '.verified-facebook{filter:drop-shadow(0 1.5px 2.5px rgba(0,0,0,.45)) drop-shadow(0 0 5px rgba(45,156,255,.35))}',
    '.verified-instagram{filter:drop-shadow(0 1.5px 2.5px rgba(0,0,0,.45)) drop-shadow(0 0 5px rgba(0,149,246,.35))}',
    '.verified-gold{filter:drop-shadow(0 1.5px 2.5px rgba(0,0,0,.45)) drop-shadow(0 0 6px rgba(245,197,66,.45))}',
    '.verified-badge .verified-shine{fill:rgba(255,255,255,.18);pointer-events:none}',
    '.verified-badge .verified-check{fill:none;stroke:#fff;stroke-width:3.05;stroke-linecap:round;stroke-linejoin:round;filter:none}',
    '.verified-gold .verified-seal{fill:#e8b923}',
    '.verified-threads stop{stop-color:#fff}',
    '.verified-threads .verified-check{stroke:#000}',
    'html[data-theme="light"] .verified-threads stop{stop-color:#000}',
    'html[data-theme="light"] .verified-threads .verified-check{stroke:#fff}',
    '.verified-youtube .verified-check-only{stroke:#AAAAAA;stroke-width:3.55}',
    'html[data-theme="light"] .verified-youtube .verified-check-only{stroke:#606060}',
    '.verified-linkedin .verified-check-shield{stroke-width:2.3}',
    '.verified-name-owner .verified-name-text{color:inherit;background:none;-webkit-text-fill-color:currentColor;filter:none;animation:none}',
    '.verified-label-owner .owner-crown-mini{width:18px;height:16px;min-width:18px;min-height:16px}',
    '.verified-lg{width:.88em;height:.88em;min-width:13px;min-height:13px;max-width:19px;max-height:19px}',
    '.verified-label{display:flex;align-items:center;gap:8px;width:min(100%,380px);margin-top:9px;padding:9px 12px;border:1px solid var(--line,#24334F);border-radius:999px;background:transparent;color:var(--text,#fff);box-shadow:none;font:inherit;font-size:13px;font-weight:900;line-height:1.35;text-align:right;cursor:pointer}',
    '.verified-label .verified-badge{width:19px;height:19px;min-width:19px;min-height:19px;max-width:19px;max-height:19px;margin:0;vertical-align:-4px}',
    '.owner-crown-mini{display:inline-flex;width:1.02em;height:.9em;flex:none;color:#ffc400;margin:0;vertical-align:-.18em;animation:qb-owner-crown-turn 3.2s ease-in-out infinite;filter:drop-shadow(0 0 5px rgba(255,193,7,.85)) drop-shadow(0 2px 2px rgba(120,53,15,.45))}',
    '.owner-crown-mini svg{display:block;width:100%;height:100%;overflow:visible;fill:none;stroke:none}',
    '.owner-crown-glow{fill:rgba(255,204,0,.34);transform-origin:16px 15px;animation:qb-owner-crown-light 1.8s ease-in-out infinite}',
    '.owner-crown-depth{fill:url(#qbCrownSide);stroke:#7c2d12;stroke-width:.8;stroke-linejoin:round;transform:translateY(1.4px)}',
    '.owner-crown-face{fill:url(#qbCrownGold);stroke:#92400e;stroke-width:.75;stroke-linejoin:round}',
    '.owner-crown-shine{fill:rgba(255,255,255,.48)}',
    '.owner-crown-band{fill:url(#qbCrownGold);stroke:#92400e;stroke-width:.7;stroke-linejoin:round}',
    '.owner-crown-band-light{stroke:rgba(255,255,255,.8);stroke-width:1;stroke-linecap:round}',
    '.owner-crown-tip{fill:#ffe45e;stroke:#b45309;stroke-width:.65}',
    '.owner-crown-gem{stroke:rgba(255,255,255,.9);stroke-width:.55}',
    '.gem-red{fill:#ef4444}.gem-blue{fill:#38bdf8}.gem-violet{fill:#a855f7}',
    '@keyframes qb-owner-crown-turn{0%,100%{transform:rotate(-7deg) scale(1)}50%{transform:rotate(7deg) scale(1.08)}}',
    '@keyframes qb-owner-crown-light{0%,100%{opacity:.45;transform:scale(.92)}50%{opacity:1;transform:scale(1.08)}}',
    '@media(prefers-reduced-motion:reduce){.owner-crown-mini,.owner-crown-glow{animation:none}}'
  ].join('\n');

  /* ===== subscription / wallet: v5 shape only, no invented payment ===== */
  var SUBSCRIBE_URL = 'https://t.me/S_v_i_f';
  var SUBSCRIBE_LABEL = 'اشترك من شات سيف على تيليجرام @S_v_i_f';
  function subscribeAnchor(cls, style, label) {
    return '<a class="' + cls + '" href="' + SUBSCRIBE_URL + '" target="_blank" rel="noopener" ' +
      'data-qgsubscribe="1" style="text-decoration:none' + (style ? ';' + style : '') + '">' +
      esc(label || SUBSCRIBE_LABEL).replace('@S_v_i_f', '<bdi dir="ltr">@S_v_i_f</bdi>') + '</a>';
  }
  /* Remove every gold-verification / premium-verification promise from
     static v5 copy. User content must not pass through here. */
  function sanitizeCopy(html) {
    return String(html || '')
      .replace(/افتح جميع الأسئلة والمميزات والتوثيق الذهبي/g, 'افتح جميع الأسئلة والمميزات')
      .replace(/واحصل على علامة التوثيق الذهبية ونقاط مضاعفة في التحديات/g, 'واستفيد من مزايا الاشتراك حسب خطتك')
      .replace(/يديك علامة التوثيق الذهبية جنب اسمك/g, 'بيفتحلك مزايا الاشتراك حسب خطتك')
      .replace(/علامة التوثيق الذهبية جنب اسمك/g, 'مزايا الاشتراك حسب خطتك')
      .replace(/وعلامة التوثيق الذهبية ظهرت جنب اسمك/g, '')
      .replace(/والهدايا والتوثيق الذهبي/g, 'والهدايا')
      .replace(/والمميزات والتوثيق الذهبي/g, 'والمميزات')
      .replace(/حساب مميز موثّق/g, 'حساب مميز')
      .replace(/حساب زائر — اشترك للتوثيق/g, 'حساب QuizGiant')
      .replace(/رصيدك ونقاطك واشتراكك/g, 'نقاطك واشتراكك')
      .replace(/الاشتراك والتوثيق/g, 'الاشتراك المميز');
  }
  /* v5 subscribe view, same markup/classes: the in-app "pay" button becomes
     a Telegram-chat anchor; the gold-verification feature row is dropped.
     Plan cards/prices stay exactly as designed — payment itself happens
     with Seif on Telegram, never inside the platform. */
  function subscribeHTML(html) {
    var out = sanitizeCopy(html);
    out = out.replace(/<div class="feat">(?:(?!<\/div>)[\s\S])*?مزايا الاشتراك حسب خطتك(?:(?!<\/div>)[\s\S])*?<\/div>/, '');
    out = out.replace(/<button class="btn gold block" data-act="dosubscribe"[^>]*>[\s\S]*?<\/button>/,
      subscribeAnchor('btn gold block', 'margin-top:6px'));
    return out;
  }
  /* v5 wallet view, same shape: li has no money balance, so the invented
     "0 جنيه" becomes the real points count; top-up becomes Seif's chat;
     the fake transaction derived from points is dropped. */
  function walletHTML(html, opts) {
    opts = opts || {};
    var points = Math.max(0, Math.floor(+opts.points || 0));
    var premium = !!opts.premium;
    var out = sanitizeCopy(html);
    out = out.replace('رصيد المحفظة', 'نقاطي');
    out = out.replace(/<div style="font-size:32px;font-weight:900;line-height:1.3">[^<]*<\/div>/,
      '<div style="font-size:32px;font-weight:900;line-height:1.3">' + points + ' نقطة</div>');
    out = out.replace(/<button class="btn" data-act="topup"[^>]*>[\s\S]*?<\/button>/,
      subscribeAnchor('btn', 'flex:1', 'كلّم سيف للاشتراك'));
    out = out.replace(/<b style="font-size:19px">(?:مميز|زائر)<\/b>/,
      '<b style="font-size:19px">' + (premium ? 'مشترك' : 'غير مشترك') + '</b>');
    if (!opts.hasRealTransactions) {
      out = out.replace(/<div class="row"><span class="squircle"[^>]*>[\s\S]*?نقاط من الحل والتحديات[\s\S]*?<\/div>/,
        '<div class="empty" style="padding:30px 16px"><b style="color:var(--text)">لا توجد عمليات بعد</b>' +
        '<div>حل اختبارات واكسب أول نقاط ليك</div></div>');
    }
    return out;
  }
  function openSubscribe(win) {
    win = win || G;
    var tg = win.Telegram && win.Telegram.WebApp;
    if (tg && typeof tg.openTelegramLink === 'function') { tg.openTelegramLink(SUBSCRIBE_URL); return 'telegram'; }
    if (typeof win.open === 'function') { win.open(SUBSCRIBE_URL, '_blank', 'noopener'); return 'window'; }
    return '';
  }

  /* ===== install into the v5 page ===== */
  function install(opts) {
    opts = opts || {};
    var win = opts.window || G;
    state.ownerSelf = !!opts.ownerSelf;
    state.premium = !!opts.premium; /* server/integrator flag only */
    state.points = Math.max(0, Math.floor(+opts.points || 0));
    if (opts.official) setOfficial(opts.official);
    /* social-adapter badgeHTML() picks this up automatically. */
    win.QG_VERIFIED_RENDERER = function (person) { return renderBadge(person); };
    win.QG_VERIFIED_FOR_PUB = verifiedForPub;
    /* v5 templates call verified() from a bare boolean (premium/mock ver):
       identity is unknowable there, so it renders nothing. Exact badges
       come from renderBadge/nameHTML/QG_VERIFIED_RENDERER, and the codemod
       in patch-v5-verified-calls.js rewires person-aware call sites. */
    if (typeof win.verified === 'function' && !win.verified.__qgSafe) {
      var safeVerified = function () { return ''; };
      safeVerified.__qgSafe = true;
      win.verified = safeVerified;
    }
    if (win.S && typeof win.S === 'object') win.S.premium = state.premium;
    if (win.document && !win.document.getElementById('qg-verify-css')) {
      var style = win.document.createElement('style');
      style.id = 'qg-verify-css';
      style.textContent = BADGE_CSS;
      (win.document.head || win.document.documentElement).appendChild(style);
    }
    if (win.VIEWS) {
      ['subscribe'].forEach(function (view) {
        var orig = win.VIEWS[view];
        if (orig && !orig.__qgSub) {
          var wrapped = function () { return subscribeHTML(orig.apply(this, arguments)); };
          wrapped.__qgSub = true; win.VIEWS[view] = wrapped;
        }
      });
      ['wallet'].forEach(function (view) {
        var orig = win.VIEWS[view];
        if (orig && !orig.__qgSub) {
          var wrapped = function () {
            return walletHTML(orig.apply(this, arguments),
              { points: state.points, premium: state.premium });
          };
          wrapped.__qgSub = true; win.VIEWS[view] = wrapped;
        }
      });
      ['account', 'settings', 'appearance', 'guide', 'article'].forEach(function (view) {
        var orig = win.VIEWS[view];
        if (orig && !orig.__qgCopy) {
          var wrapped = function () { return sanitizeCopy(orig.apply(this, arguments)); };
          wrapped.__qgCopy = true; win.VIEWS[view] = wrapped;
        }
      });
    }
    /* Capture-phase: v5's mock dosubscribe/topup handlers never run,
       so premium can never be granted locally. */
    if (win.document && !state.installed) {
      win.document.addEventListener('click', function (e) {
        var el = e.target && e.target.closest &&
          e.target.closest('[data-act="dosubscribe"],[data-act="topup"],[data-qgsubscribe]');
        if (!el) return;
        e.preventDefault(); e.stopPropagation();
        openSubscribe(win);
      }, true);
    }
    installFetchGuard(win);
    if (opts.socialAdapter) guardOwnerBadge(opts.socialAdapter);
    state.installed = true;
    return api;
  }
  function setPremiumFromServer(flag, points) {
    state.premium = !!flag;
    if (points !== undefined) state.points = Math.max(0, Math.floor(+points || 0));
    if (G.S && typeof G.S === 'object') G.S.premium = state.premium;
  }

  var api = {
    BADGE_TYPES: QG_OWNER_BADGE_TYPES.slice(),
    BADGE_SPECS: QG_BADGE_SPECS,
    BADGE_CSS: BADGE_CSS,
    SUBSCRIBE_URL: SUBSCRIBE_URL,
    renderBadge: renderBadge,
    renderLabel: renderLabel,
    nameHTML: nameHTML,
    chooserShapeHTML: chooserShapeHTML,
    verifiedForPub: verifiedForPub,
    setOfficial: setOfficial,
    isAllowedBadgePerson: isAllowedBadgePerson,
    sanitizePerson: sanitizePerson,
    sanitizePeople: sanitizePeople,
    assertBadgeTarget: assertBadgeTarget,
    guardOwnerBadge: guardOwnerBadge,
    badgeRequestBlock: badgeRequestBlock,
    installFetchGuard: installFetchGuard,
    sanitizeCopy: sanitizeCopy,
    subscribeHTML: subscribeHTML,
    walletHTML: walletHTML,
    subscribeAnchor: subscribeAnchor,
    openSubscribe: openSubscribe,
    setPremiumFromServer: setPremiumFromServer,
    install: install,
    _state: state
  };
  return api;
});
;
/* ===== segment: host glue (session/panel/hooks/navigation) ===== */
/* QuizGiant v5 live host glue — integration only, no design change.
   Wires the v5 screens + adapters to the real li session/APIs:
   panel session (adminHeaders, memory only, li contract), isOwner/meId
   from the signed session, every hook (openGame / downloadCertificate /
   openOwner / startExam / openCustomExam / openSummary / Quran picker /
   private recording / leave on screen change), Telegram WebApp, theme,
   deep links, app-login outside Telegram, maintenance/banned/onboarding.
   No sample data: mock arrays are cleared synchronously before first
   paint and every count/name comes from the server. */
(function () {
  'use strict';
  var ASSET_V = 'lj20261231v5design1';
  var EXPECTED_VERSION = 'quizgiant-20261231lj-v5-design';
  window.__QG_ASSET_V = ASSET_V;
  window.__QG_EXPECTED_VERSION = EXPECTED_VERSION;

  function storeGet(k, d) {
    try { var v = localStorage.getItem('qbank_' + k); return v ? JSON.parse(v) : d; }
    catch (e) { return d; }
  }
  function storeSet(k, v) {
    try { localStorage.setItem('qbank_' + k, JSON.stringify(v)); } catch (e) {}
  }
  var deviceId = storeGet('deviceId', '');
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(deviceId)) {
    deviceId = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID().replace(/-/g, '')
      : Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    storeSet('deviceId', deviceId);
  }

  /* ---------- Telegram WebApp (li contract) ---------- */
  var tg = window.Telegram && window.Telegram.WebApp;
  try {
    if (tg) {
      tg.ready(); tg.expand();
      try { if (tg.requestFullscreen) tg.requestFullscreen(); } catch (e) {}
      try { if (tg.disableVerticalSwipes) tg.disableVerticalSwipes(); } catch (e) {}
      var applyTgInsets = function () {
        try {
          var c = tg.contentSafeAreaInset || {}, a = tg.safeAreaInset || {};
          var clamp = function (v, max) { return Math.min(max, Math.max(0, Number(v || 0) || 0)); };
          var top = clamp(clamp(c.top, 120) + clamp(a.top, 64), 168);
          var bottom = clamp(clamp(c.bottom, 48) + clamp(a.bottom, 64), 88);
          document.documentElement.style.setProperty('--tg-safe-top', top + 'px');
          document.documentElement.style.setProperty('--bottom-padding', bottom + 'px');
        } catch (e) {}
      };
      applyTgInsets();
      try { tg.onEvent('fullscreenChanged', applyTgInsets); } catch (e) {}
      try { tg.onEvent('safeAreaChanged', applyTgInsets); } catch (e) {}
      try { tg.onEvent('contentSafeAreaChanged', applyTgInsets); } catch (e) {}
      setTimeout(applyTgInsets, 350); setTimeout(applyTgInsets, 1200);
    }
  } catch (e) {}
  var tgUser = null;
  try { tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user; } catch (e) {}
  var savedLogin = storeGet('appLogin', null);

  /* ---------- theme: saved li choice, persisted on change ---------- */
  var savedTheme = storeGet('theme', 'dark') === 'light' ? 'light' : 'dark';
  S.theme = savedTheme;
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('[data-theme-set]');
    if (el) setTimeout(function () {
      storeSet('theme',
        document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    }, 0);
  }, false);

  /* ---------- no demo data, ever (same task, before first paint) ---------- */
  SUBJECTS = []; ALL_SUBJECTS = []; QUESTIONS = [];
  POSTS = []; HEROES = []; ONLINE = []; CHATS = []; CHAT_MSGS = {}; NOTIFS = [];
  S.premium = false; S.points = 0;
  closeModal(); /* v5 welcome modal promises gold verification — never shown live */

  /* Drawer entries for the live sections (same list/order as v5 preview). */
  DRAWER.push(
    ['target', 'بنك أخطائي', 'mistakes', '#FB7185'],
    ['book', 'الكتب', 'books', '#F59E0B'],
    ['layers', 'الملخصات', 'summaries', '#C084FC'],
    ['shield', 'النماذج الاسترشادية', 'models', '#F5B301'],
    ['calendar', 'امتحانات سابقة', 'past', '#22C55E'],
    ['clock', 'لمّ المتراكم', 'backlog', '#38BDF8'],
    ['gem', 'عصير الكتب', 'aseer', '#2DD4BF'],
    ['bot', 'عبقرينو وJesko Ai', 'assistants', '#1D9BF0'],
    ['mosque', 'العبادة والقرآن', 'worship', '#2DD4BF'],
    ['users', 'الأصدقاء والمتابعة', 'friends', '#4ADE80'],
    ['trophy', 'شهاداتي', 'certificates', '#F5B301'],
    ['calendar', 'امتحاناتي الخاصة', 'customExams', '#C084FC'],
    ['zap', 'البومودورو والحاسبة', 'tools', '#FBBF24'],
    ['shield', 'استوديو المالك', 'owner', '#F5B301']
  );

  /* ---------- session identity (isOwner / meId from the signed session) ---------- */
  function socialState() {
    return (window.QGSocial && QGSocial.adapter && QGSocial.adapter.state) || null;
  }
  function coreSession() {
    var st = window.__qgCore;
    return (st && st.client && st.client.sessionData) || null;
  }
  function isOwner() {
    var ss = socialState();
    if (ss && ss.owner) return true;
    var cs = coreSession();
    if (cs && cs.me && cs.me.verification && cs.me.verification.owner) return true;
    return !!(panelActor && panelActor.owner);
  }
  function meId() {
    var ss = socialState();
    if (ss && ss.session && ss.session.me && ss.session.me.id) return String(ss.session.me.id);
    var cs = coreSession();
    if (cs && cs.me && cs.me.id) return String(cs.me.id);
    if (tgUser && tgUser.id) return String(tgUser.id);
    if (savedLogin && savedLogin.id) return String(savedLogin.id);
    return '';
  }

  /* ---------- developer-panel session (li contract, memory only) ---------- */
  var panelToken = '', panelExpiresAt = 0, panelActor = null;
  var panelIdleTimer = null, panelExpiryTimer = null;
  var PANEL_IDLE_MS = 5 * 60000;
  function panelActive() { return !!panelToken && panelExpiresAt > Date.now(); }
  function adminHeaders() {
    return panelActive() ? { 'x-admin-session': panelToken } : {};
  }
  function clearPanel() {
    panelToken = ''; panelExpiresAt = 0; panelActor = null;
    clearTimeout(panelIdleTimer); clearTimeout(panelExpiryTimer);
  }
  function lockPanel(reason) {
    var token = panelToken;
    clearPanel();
    if (token) {
      fetch('/api/admin/session/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-session': token,
          'x-qbank-device': deviceId,
          'x-qbank-session': storeGet('sessionToken', '') || '' },
        body: '{}'
      }).catch(function () {});
    }
    if (reason) toast(reason);
    if (S.view === 'owner') render(true);
  }
  function touchPanel() {
    if (!panelActive()) return;
    clearTimeout(panelIdleTimer);
    panelIdleTimer = setTimeout(function () {
      lockPanel('اتقفلت لوحة المطور لعدم الاستخدام');
    }, PANEL_IDLE_MS);
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, touchPanel, { passive: true });
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && panelToken && !panelActive())
      lockPanel('خلصت جلسة لوحة المطور واتقفلت');
  });

  /* ---------- host api(): li headers + panel injection + 401 refresh ---------- */
  function apiOnce(path, opts) {
    opts = opts || {};
    var headers = Object.assign({}, opts.headers || {});
    if (panelActive() &&
        /^\/api\/(admin\/|models|past-exams|profile|quran-mem|religion|custom-exams|section-access)/.test(path))
      headers['x-admin-session'] = panelToken;
    var tok = storeGet('sessionToken', '');
    if (tok && !headers['x-qbank-session']) headers['x-qbank-session'] = tok;
    headers['x-qbank-device'] = deviceId;
    var init = { method: String(opts.method || 'GET').toUpperCase(), headers: headers };
    if (opts.body != null) {
      headers['Content-Type'] = 'application/json';
      init.body = typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body);
    }
    return fetch(path, init).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (data) {
        if (!r.ok) {
          if (data && data.panelSessionExpired && path !== '/api/admin/session') clearPanel();
          var err = new Error((data && data.error) || 'حصلت مشكلة، حاول تاني');
          err.status = r.status; err.data = data;
          throw err;
        }
        return data;
      });
    });
  }
  var sessionRefreshing = null;
  function refreshSession() {
    if (sessionRefreshing) return sessionRefreshing;
    var ad = window.QGSocial && QGSocial.adapter;
    if (!ad || !ad.loadSession) return Promise.resolve(null);
    sessionRefreshing = ad.loadSession(false)
      .catch(function () { return null; })
      .finally(function () { sessionRefreshing = null; });
    return sessionRefreshing;
  }
  function api(path, opts) {
    return apiOnce(path, opts).catch(function (err) {
      if (err && err.status === 401 &&
          /^\/api\/(questions|models|past-exams|summaries|religion|duel|custom-exams|certificates|games|quran-mem|books)/.test(path) &&
          storeGet('sessionToken', '') !== '__qg_refreshed__') {
        return refreshSession().then(function () { return apiOnce(path, opts); });
      }
      throw err;
    });
  }
  function post(path, body, headers) {
    return api(path, { method: 'POST', body: body || {}, headers: headers || {} });
  }

  /* ---------- panel gate sheet (owner only; students never see it) ---------- */
  function panelGateHTML(error) {
    return '<h2 style="margin:2px 2px 10px">لوحة المطور</h2>' +
      '<p class="sub" style="font-weight:800">لصاحب المنصة فقط. حتى لو كلمة المرور اتعرفت، اللوحة مش هتفتح غير من حسابك انت.</p>' +
      '<label class="f">كلمة مرور المطور</label>' +
      '<input class="input" id="qgPanelPin" type="password" autocomplete="off" ' +
      'autocapitalize="off" spellcheck="false" placeholder="كلمة المرور">' +
      (error ? '<p class="sub" style="color:var(--red);font-weight:800;margin-top:8px">' +
        esc(error) + '</p>' : '') +
      '<button class="btn block" id="qgPanelOpen" style="margin-top:14px">فتح اللوحة</button>' +
      '<button class="btn ghost block" data-act="closemodal" style="margin-top:10px">إلغاء</button>';
  }
  function tryPanelUnlock(pin, fromSheet) {
    return post('/api/admin/session', { pin: pin || '' }).then(function (d) {
      panelToken = d.token || '';
      panelExpiresAt = +d.expiresAt || (Date.now() + 15 * 60000);
      panelActor = d.actor || null;
      clearTimeout(panelExpiryTimer);
      panelExpiryTimer = setTimeout(function () {
        lockPanel('خلصت جلسة لوحة المطور واتقفلت');
      }, Math.max(0, panelExpiresAt - Date.now()));
      touchPanel();
      closeModal();
      toast('اتفتحت لوحة المطور');
      if (S.view === 'owner') {
        render();
        var retry = document.querySelector('[data-qgoe-retry="overview"]');
        if (retry) retry.click();
      }
      return d;
    }).catch(function (err) {
      if (err && err.data && err.data.pinRequired) {
        sheet(panelGateHTML(pin ? (err.message || 'كلمة المرور غلط') : ''));
        wirePanelGate();
        return null;
      }
      if (fromSheet) { sheet(panelGateHTML(err.message || 'اللوحة مقفولة')); wirePanelGate(); }
      else toast(err.message || 'اللوحة مقفولة');
      return null;
    });
  }
  function wirePanelGate() {
    var btn = document.getElementById('qgPanelOpen');
    var input = document.getElementById('qgPanelPin');
    if (!btn || !input) return;
    var submit = function () {
      var pin = input.value; input.value = '';
      tryPanelUnlock(pin, true);
    };
    btn.onclick = submit;
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 50);
  }

  /* ---------- confirm / share (v5 sheet shape) ---------- */
  function qgConfirm(message) {
    return new Promise(function (resolve) {
      sheet('<h2 style="margin:2px 2px 10px">تأكيد</h2>' +
        '<p class="sub" style="font-weight:800">' + esc(message) + '</p>' +
        '<button class="btn block" id="qgConfirmYes" style="margin-top:14px">أيوه، كمّل</button>' +
        '<button class="btn ghost block" id="qgConfirmNo" style="margin-top:10px">إلغاء</button>');
      document.getElementById('qgConfirmYes').onclick = function () { closeModal(); resolve(true); };
      document.getElementById('qgConfirmNo').onclick = function () { closeModal(); resolve(false); };
    });
  }
  function shareText(text, url) {
    var full = url ? text + '\n' + url : text;
    if (navigator.share) {
      return navigator.share({ text: text, url: url || undefined }).catch(function () {});
    }
    if (tg && tg.openTelegramLink && url) {
      tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url) +
        '&text=' + encodeURIComponent(text));
      return Promise.resolve();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(full)
        .then(function () { toast('اتنسخ الرابط'); })
        .catch(function () { toast(full); });
    }
    toast(full);
    return Promise.resolve();
  }

  /* ---------- home / subjects with real counts (v5 markup verbatim) ---------- */
  function groupStats(names) {
    var subjects = 0, questions = 0;
    (SUBJECTS || []).forEach(function (g) {
      if (names.indexOf(g.g) < 0) return;
      (g.items || []).forEach(function (s) { subjects++; questions += +s.tests || 0; });
    });
    return { subjects: subjects, questions: questions };
  }
  function countsMeta(stats) {
    if (!ALL_SUBJECTS.length) return 'بنحمّل المواد…';
    return num(stats.subjects) + ' مادة دراسية • ' + num(stats.questions) + ' سؤال';
  }
  VIEWS.home = function () {
    var h = topbar(true) + '<main class="page">';
    if (S.homeTab === 'curricula') {
      var general = groupStats(['عام', 'لغات']);
      var azhar = groupStats(['أزهر شرعي', 'أزهر عربي']);
      var counts = S.qgCounts || {};
      h += '<div class="carousel" id="carousel">' + carouselHTML() + '</div>';
      h += '<div style="margin:20px 2px 4px"><h1>بنك الأسئلة</h1><div class="sub">' +
        (counts.bank ? num(counts.bank) + ' سؤال • ' + num(counts.subjects || ALL_SUBJECTS.length) +
          ' مادة دراسية • ' + num(counts.lessons || 0) + ' درس' : 'بنحمّل بنك الأسئلة…') +
        '</div></div>';
      h += '<div class="sec">تالتة ثانوي — جديد</div>' +
        gradeCard('g-navy', '3', 'الثالث الثانوي (جديد)', countsMeta(general), false, 'subjects');
      h += '<div class="sec">تالتة ثانوي أزهر — نظام جديد</div>' +
        gradeCard('g-green', 'أ', 'الثالث الثانوي الأزهري (نظام جديد)', countsMeta(azhar), false, 'subjects');
      h += '<div class="sec">الصفوف الدراسية</div>' +
        gradeCard('g-red', '3', 'الثالث الثانوي', countsMeta(general), false, 'subjects');
      h += '<div class="sec">أقسام الأزهر</div>' +
        gradeCard('g-azhar3', 'أ3', 'الأزهر - الثالث الثانوي', countsMeta(azhar), false, 'subjects');
      h += '<div class="sec">أقسام إضافية</div>' +
        gradeCard('g-violet', ic('brain', 24), 'اختبارات معلومات وذكاء',
          '٢٥ لعبة • ساعة لعب كل يوم', false, 'games');
    } else if (S.homeTab === 'latest') {
      h += '<h1 style="margin:4px 2px 14px">الأحدث</h1>' +
        (ALL_SUBJECTS.length
          ? ALL_SUBJECTS.slice(0, 8).map(function (s) {
              return subjectRow(s, num(s.tests) + ' سؤال بالحل والشرح');
            }).join('')
          : '<div class="empty"><div class="big">' + ic('clock', 34) +
            '</div><b style="color:var(--text)">بنحمّل المواد…</b></div>');
    } else {
      h += '<h1 style="margin:4px 2px 14px">التحديثات</h1>' +
        '<div class="empty"><div class="big">' + ic('bell', 34) +
        '</div><b style="color:var(--text)">لا توجد تحديثات معروضة بعد</b>' +
        '<div>إعلانات QuizGiant بتوصلك في المحادثات والإشعارات.</div></div>';
    }
    return QGVerify.sanitizeCopy(h + '</main>');
  };
  VIEWS.subjects = function () {
    var counts = S.qgCounts || {};
    var h = topbar(false) + '<main class="page">' +
      backHead('الثالث الثانوي (جديد)',
        counts.bank ? num(counts.subjects || ALL_SUBJECTS.length) + ' مادة دراسية • ' +
          num(counts.bank) + ' سؤال' : 'بنحمّل المواد…', 'home');
    if (!SUBJECTS.length) {
      h += '<div class="empty"><div class="big">' + ic('clock', 34) +
        '</div><b style="color:var(--text)">بنحمّل المواد والفهارس…</b></div>';
    }
    SUBJECTS.forEach(function (g) {
      h += '<div class="sec">' + esc(g.g) + '</div>' +
        g.items.map(function (s) { return subjectRow(s); }).join('');
    });
    return h + '</main>';
  };
  /* Contributors / library carried invented people and tests in v5 —
     empty v5 states instead; real entry points stay. */
  VIEWS.contributors = function () {
    return topbar(false) + '<main class="page">' +
      backHead('المساهمون', 'الطلاب اللي بيبنوا بنك الأسئلة معانا', 'home') +
      '<div class="empty"><div class="big">' + ic('users', 34) +
      '</div><b style="color:var(--text)">لا يوجد مساهمون معروضون بعد</b>' +
      '<div>أبطال المنصة الحقيقيون في قسم الأبطال.</div>' +
      '<button class="btn block" data-go="heroes" style="margin-top:14px">شوف الأبطال</button></div></main>';
  };
  VIEWS.library = function () {
    return topbar(false) + '<main class="page">' +
      backHead('مكتبة أسئلتك', 'اعمل اختباراتك ونظّم أسئلتك', 'home') +
      '<div class="grid2">' +
      '<button class="bigcard" data-act="startquiz" style="background:linear-gradient(135deg,#2E1065,#7C3AED)">' +
      ic('sparkles', 34) + '<b style="font-size:16px">اختبار بالذكاء</b>' +
      '<span style="font-size:12.5px;opacity:.88;font-weight:700">أسئلة على مقاس مستواك</span></button>' +
      '<button class="bigcard" data-act="manualtest" style="background:linear-gradient(135deg,#0B2A4A,#1D9BF0)">' +
      ic('edit', 34) + '<b style="font-size:16px">اختبار يدوي</b>' +
      '<span style="font-size:12.5px;opacity:.88;font-weight:700">اختار المادة والفصل بنفسك</span></button>' +
      '</div><div class="sec">أخطائي</div>' +
      '<button class="row" data-go="mistakes"><span class="squircle" style="background:rgba(251,113,133,.16);color:#FB7185">' +
      ic('target', 23) + '</span><span class="grow"><span class="name">بنك أخطائي</span><br>' +
      '<span class="meta">راجع الأسئلة اللي غلطت فيها بمادة واحدة</span></span>' +
      '<span class="chev">' + ic('chevL', 19) + '</span></button>' +
      '<div class="sec">أسئلة محفوظة</div><div class="empty" style="padding:28px 16px">' +
      '<div class="big">' + ic('bookmark', 34) + '</div>' +
      '<b style="color:var(--text)">لا توجد أسئلة محفوظة بعد</b>' +
      '<div>احفظ أي سؤال وانت بتحل وهتلاقيه هنا</div></div></main>';
  };

  /* Mock actions that must never run live: startquiz invented a quiz from
     the sample, dopublish faked an activated auto-publish. */
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest &&
      e.target.closest('[data-act="startquiz"],[data-act="dopublish"]');
    if (!el) return;
    e.preventDefault(); e.stopPropagation();
    if (el.getAttribute('data-act') === 'startquiz') {
      go('subjects');
      toast('اختار المادة والدرس وابدأ اختبارك');
    } else {
      toast('النشر التلقائي مش مفعّل في المنصة دلوقتي');
    }
  }, true);

  /* ---------- adapters init (hooks all connected) ---------- */
  QGVerify.install({ ownerSelf: false, premium: false, points: 0 });
  window.__qgCore = QGCore.installV5Core(window);

  function mount(html) {
    /* GCQ screen timers can outlive leave(); never let a stale game
       screen repaint over the current v5 view. */
    if (['games', 'worship', 'summaries', 'certificates'].indexOf(S.view) < 0)
      return;
    document.getElementById('app').innerHTML = html;
    renderNav();
    window.scrollTo(0, 0);
  }
  QG_GCQ.init({
    api: api, mount: mount,
    go: function (view) { go(view); },
    toast: toast, confirm: qgConfirm,
    nameHTML: function (p, suffix) {
      return QGVerify.nameHTML(p && p.name, p) + esc(suffix || '');
    },
    avatarHTML: function (photo, name) {
      if (photo) return '<span class="avatar" style="width:48px;height:48px;background-image:url(' +
        esc(photo) + ');background-size:cover;background-position:center"></span>';
      return avatar(name || 'طالب', 48, GRADS[1]);
    },
    backHead: backHead, topbar: topbar, ic: ic, shareText: shareText,
    timers: { setInterval: window.setInterval.bind(window),
      clearInterval: window.clearInterval.bind(window),
      setTimeout: window.setTimeout.bind(window),
      clearTimeout: window.clearTimeout.bind(window) }
  });
  QG_SECTIONS.init({
    api: api, meId: meId, isOwner: isOwner, adminHeaders: adminHeaders,
    startExam: QG_OWNER_EXAMS.hooks.startExam,
    openGame: QG_GCQ.openGame,
    openCustomExam: QG_OWNER_EXAMS.hooks.openCustomExam,
    downloadCertificate: QG_GCQ.downloadCertificate,
    openOwner: QG_OWNER_EXAMS.hooks.openOwner,
    toast: toast
  });
  QG_OWNER_EXAMS.init({
    api: api, adminHeaders: adminHeaders, isOwner: isOwner,
    toast: toast, confirm: qgConfirm,
    renderCertificate: function (cert) { return QG_GCQ.downloadCertificate(cert); },
    onBadge: function () { render(true); },
    go: function (view) { go(view); }
  });

  /* Worship: append the 114-surah picker entry + device-only recordings
     card (v5 components) under the sections worship screen. */
  var sectionsWorship = VIEWS.worship;
  VIEWS.worship = function () {
    var h = sectionsWorship();
    if (h.indexOf('data-qgsec-prayer') < 0) return h; /* locked / loading */
    var extra = '<div class="sec">خطة الحفظ بمنتقي السور</div>' +
      '<button class="row" id="qgQuranPlanBtn"><span class="squircle" style="background:rgba(45,212,191,.15);color:#2DD4BF">' +
      ic('mosque', 23) + '</span><span class="grow"><span class="name">خطة حفظ / مراجعة حرة</span><br>' +
      '<span class="meta">من سورة وآية إلى سورة وآية — منتقي ١١٤ سورة</span></span>' +
      '<span class="chev">' + ic('chevL', 19) + '</span></button>' +
      '<div class="sec">التسميع الخاص</div>' + QG_GCQ.recordingsCardHTML();
    return h.replace(/<\/main>\s*$/, extra + '</main>');
  };

  /* Owner studio: panel gate entry for Seif only (students: locked shell,
     zero admin requests — the button is not even rendered for them). */
  var ownerView = VIEWS.owner;
  VIEWS.owner = function () {
    /* Panel-locked overview must not fetch: owner adapter retries a
       failed overview on every rerender, which would hammer the API.
       Seed its error state; the retry button refetches after unlock. */
    if (isOwner() && !panelActive()) {
      var ost = QG_OWNER_EXAMS._state();
      if (ost.overview === undefined && !ost.overviewLoading) {
        ost.overview = null;
        ost.overviewError = 'افتح لوحة المطور الأول عشان تشوف النظرة العامة وأقسام الأدمن.';
      }
    }
    var h = ownerView();
    if (!isOwner()) return h;
    var left = panelActive()
      ? Math.max(0, Math.ceil((panelExpiresAt - Date.now()) / 1000)) : 0;
    var card = '<div class="sec">لوحة المطور</div><div class="card">' +
      (panelActive()
        ? '<p class="sub" style="font-weight:800">جلسة اللوحة شغالة — بتتقفل لوحدها بعد ' +
          Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') +
          ' أو بعد ٥ دقايق من غير استخدام.</p>' +
          '<button class="btn ghost block" id="qgPanelLock" style="margin-top:10px">اقفل اللوحة دلوقتي</button>'
        : '<p class="sub" style="font-weight:800">أقسام الأدمن (نظرة عامة، أقفال ومنح الأقسام، إدارة الامتحانات الخاصة، الصيانة) محتاجة جلسة لوحة المطور.</p>' +
          '<button class="btn block" id="qgPanelGateBtn" style="margin-top:10px">فتح لوحة المطور</button>') +
      '</div>';
    return h.replace(/<\/main>\s*$/, card + '</main>');
  };

  /* Summary page rows -> GCQ page viewer (sections state carries code). */
  document.addEventListener('click', function (e) {
    var page = e.target && e.target.closest &&
      e.target.closest('[data-qgsec-summarypage]');
    if (page) {
      var st = QG_SECTIONS._state();
      if (st && st.summaryCode) {
        e.preventDefault(); e.stopPropagation();
        QG_GCQ.openSummary(st.summaryCode, st.summaryName || 'الملخصات',
          +page.getAttribute('data-qgsec-summarypage') || 0);
      }
      return;
    }
    if (e.target && e.target.closest && e.target.closest('#qgQuranPlanBtn')) {
      QG_GCQ.openQuranPlan();
      return;
    }
    if (e.target && e.target.closest && e.target.closest('#qgPanelGateBtn')) {
      tryPanelUnlock('', false);
      return;
    }
    if (e.target && e.target.closest && e.target.closest('#qgPanelLock')) {
      lockPanel('اتقفلت لوحة المطور');
    }
  }, true);

  /* ---------- navigation: leave() on every screen change + back stack ---------- */
  var navStack = [];
  var origGo = window.go;
  window.go = function (view) {
    if (window.QG_GCQ) QG_GCQ.leave();
    if (S.view && S.view !== view) navStack.push(S.view);
    if (navStack.length > 30) navStack.shift();
    origGo(view);
    updateBackButton();
  };
  go = window.go;
  var origRender = window.render;
  window.render = function (keep) {
    var r = origRender(keep);
    if (document.getElementById('qgRecBtn')) QG_GCQ.wireRecordings();
    return r;
  };
  render = window.render;
  function updateBackButton() {
    try {
      if (!tg || !tg.BackButton) return;
      if (S.view === 'home' && !S.chatWith) tg.BackButton.hide();
      else tg.BackButton.show();
    } catch (e) {}
  }
  try {
    if (tg && tg.BackButton && tg.BackButton.onClick) {
      tg.BackButton.onClick(function () {
        if (S.chatWith) { S.chatWith = null; render(); updateBackButton(); return; }
        var prev = navStack.pop();
        if (prev && prev !== S.view) {
          if (window.QG_GCQ) QG_GCQ.leave();
          origGo(prev);
        } else if (S.view !== 'home') {
          if (window.QG_GCQ) QG_GCQ.leave();
          origGo('home');
        }
        updateBackButton();
      });
    }
  } catch (e) {}

  /* ---------- notification links -> v5 views ---------- */
  function onNavigate(link) {
    if (!link) return;
    var map = {
      duel: 'challenges', challenge: 'challenges', challenges: 'challenges',
      chat: 'chats', chats: 'chats', teacher: 'assistants', assistants: 'assistants',
      profile: 'account', account: 'account', certificates: 'certificates',
      customexams: 'customExams', customExams: 'customExams', friends: 'friends',
      posts: 'posts', heroes: 'heroes', leaderboard: 'heroes', owner: 'owner',
      models: 'models', past: 'past', books: 'books', summaries: 'summaries',
      worship: 'worship', games: 'games', tools: 'tools', pomodoro: 'tools',
      mistakes: 'mistakes', notifications: 'notifications', home: 'home'
    };
    var view = map[link.view] || (VIEWS[link.view] ? link.view : 'home');
    go(view);
  }

  /* ---------- app-login outside Telegram (bot code, li contract) ---------- */
  function loginSheet(error) {
    sheet('<h2 style="margin:2px 2px 10px">تسجيل الدخول</h2>' +
      '<p class="sub" style="font-weight:800">ادخل بنفس حسابك اللي في البوت، بنقاطك وتقدمك زي ما هما. الكود ٦ أرقام بيوصلك من البوت الرسمي بس، ومتبعتوش لأي حد.</p>' +
      '<label class="f">يوزر تيليجرام (مش باسورد)</label>' +
      '<input class="input" id="qgLoginId" dir="ltr" autocomplete="username" ' +
      'autocapitalize="none" spellcheck="false" placeholder="@username" value="' +
      esc(storeGet('appLoginIdentifier', '')) + '">' +
      '<button class="btn block" id="qgLoginRequest" style="margin-top:12px">ابعتلي الكود في البوت الرسمي</button>' +
      '<label class="f" style="margin-top:14px">الكود اللي وصلك من البوت</label>' +
      '<input class="input" id="qgLoginCode" dir="ltr" inputmode="numeric" ' +
      'autocomplete="one-time-code" maxlength="6" placeholder="------">' +
      (error ? '<p class="sub" style="color:var(--red);font-weight:800;margin-top:8px">' +
        esc(error) + '</p>' : '') +
      '<button class="btn gold block" id="qgLoginVerify" style="margin-top:12px">دخول — مرة واحدة ويتحفظ على جهازي</button>' +
      '<button class="btn ghost block" data-act="closemodal" style="margin-top:10px">تصفح المواد الأول</button>');
    var idInput = document.getElementById('qgLoginId');
    var codeInput = document.getElementById('qgLoginCode');
    document.getElementById('qgLoginRequest').onclick = function () {
      var identifier = idInput.value.trim();
      if (!identifier) { toast('اكتب يوزر تيليجرام الأول'); return; }
      storeSet('appLoginIdentifier', identifier);
      QGSocial.adapter.appLoginRequest(identifier)
        .then(function (d) { toast((d && d.message) || 'لو الحساب موجود، الكود هيوصلك في البوت'); })
        .catch(function (err) { toast(err.message); });
    };
    document.getElementById('qgLoginVerify').onclick = function () {
      var identifier = idInput.value.trim();
      var code = codeInput.value.trim();
      if (!identifier || !code) { toast('اكتب اليوزر والكود'); return; }
      QGSocial.adapter.appLoginVerify(identifier, code).then(function (d) {
        if (d && d.me) {
          savedLogin = { id: d.me.id, name: d.me.name, username: d.me.username || '',
            photo: d.me.photo || '', savedAt: Date.now() };
          storeSet('appLogin', savedLogin);
        }
        closeModal();
        toast('أهلًا بيك في QuizGiant');
        return QGSocial.adapter.loadSession(false)
          .then(function () { return QGSocial.adapter.loadAccount().catch(function () {}); })
          .then(function () { afterSession(); render(true); });
      }).catch(function (err) { loginSheet(err.message || 'الكود غلط أو انتهى'); });
    };
  }

  /* ---------- after session: verify registry, maintenance, onboarding ---------- */
  var maintenanceShown = false;
  function afterSession() {
    var ss = socialState();
    var session = ss && ss.session;
    var assistants = (ss && ss.assistants) || {};
    var official = {};
    ['abqarino', 'jesko', 'cookie'].forEach(function (pub) {
      var a = assistants[pub];
      if (a) official[pub] = { pubId: pub, name: a.name, verification: a.verification || null };
    });
    if (ss && ss.announcements && ss.announcements.verification)
      official.announcements = { pubId: 'announcements', name: 'إعلانات QuizGiant',
        verification: ss.announcements.verification };
    QGVerify.install({
      ownerSelf: isOwner(), premium: false, points: S.points || 0,
      official: official, socialAdapter: QGSocial.adapter
    });
    if (session && session.banned) {
      document.getElementById('app').innerHTML =
        '<main class="page"><div class="empty" style="margin-top:60px">' +
        '<div class="big">' + ic('shield', 34) + '</div>' +
        '<b style="color:var(--text)">الحساب موقوف</b>' +
        '<div>حسابك موقوف من المنصة. لو شايف إن ده بالغلط، كلّم الإدارة من بوت المنصة.</div>' +
        '<a class="btn block" style="margin-top:14px;text-decoration:none;text-align:center" ' +
        'href="https://t.me/QuestionBank_1bot" target="_blank" rel="noopener">فتح البوت</a></div></main>';
      renderNav();
      return;
    }
    if (session && session.maintenance && session.maintenance.enabled && !isOwner()) {
      if (!maintenanceShown) {
        maintenanceShown = true;
        document.getElementById('app').innerHTML =
          '<main class="page"><div class="empty" style="margin-top:60px">' +
          '<div class="big">' + ic('clock', 34) + '</div>' +
          '<b style="color:var(--text)">صيانة مؤقتة</b>' +
          '<div>' + esc(session.maintenance.message || 'المنصة في صيانة مؤقتة، ارجع بعد شوية.') + '</div></div></main>';
        renderNav();
      }
      return;
    }
    if (session && session.onboarding && session.onboarding.shouldShow) {
      var version = session.onboarding.version;
      modal('<div style="text-align:center">' +
        '<span class="squircle" style="width:76px;height:76px;border-radius:25px;margin:2px auto 13px;background:linear-gradient(135deg,#1D9BF0,#7C3AED);color:#fff">' +
        ic('book', 37) + '</span>' +
        '<h2 style="font-size:21px;margin:3px 0">أهلًا بيك في QuizGiant</h2>' +
        '<p class="sub" style="margin:6px 4px 19px;font-size:14px">بنك أسئلة تالتة ثانوي وأزهر 2027 بالحل والشرح، تحديات مباشرة، ملخصات وكتب، وتحفيظ قرآن. اختار المادة والدرس وابدأ.</p>' +
        '<button class="btn block" id="qgOnboardingDone">ابدأ المذاكرة</button></div>');
      var done = document.getElementById('qgOnboardingDone');
      if (done) done.onclick = function () {
        closeModal();
        post('/api/onboarding/seen', { version: version }).catch(function () {});
      };
    }
    if (S.view === 'owner' || S.view === 'account' || S.view === 'wallet') render(true);
  }

  /* ---------- social init + first render + deep links + self-update ---------- */
  var socialReady = QGSocial.init({
    me: {
      id: tgUser ? String(tgUser.id || '') : (savedLogin ? String(savedLogin.id || '') : ''),
      name: tgUser ? [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ')
        : (savedLogin ? savedLogin.name || '' : ''),
      username: tgUser ? tgUser.username || '' : (savedLogin ? savedLogin.username || '' : '')
    },
    getInitData: function () { return (tg && tg.initData) || ''; },
    premium: false,
    onNavigate: onNavigate,
    onAccountDeleted: function () {
      storeSet('appLogin', null); storeSet('sessionToken', '');
      location.reload();
    }
  });
  render();
  updateBackButton();
  Promise.resolve(socialReady).then(function () {
    afterSession();
    var ss = socialState();
    var hasSession = !!(ss && ss.session && ss.session.session);
    if (!hasSession && !(tg && tg.initData) && !storeGet('sessionToken', ''))
      loginSheet('');
  }).catch(function () {});

  /* Deep links core does not own (c_/s_/lobby are core's start_param). */
  (function deepLink() {
    var param = '';
    try { param = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || ''; } catch (e) {}
    if (!param) {
      try { param = new URLSearchParams(location.search).get('startapp') || ''; } catch (e) {}
    }
    param = String(param || '').trim();
    if (!param || /^[cs]_[A-Za-z0-9]{4,16}$/.test(param) ||
        /^(challenges|duel|live)$/i.test(param)) return;
    setTimeout(function () {
      if (param === 'certificates') go('certificates');
      else if (param === 'chat') go('chats');
      else if (param === 'teacher') go('assistants');
      else if (/^ce_[A-Za-z0-9_-]{3,64}$/.test(param))
        QG_OWNER_EXAMS.hooks.openCustomExam(param.slice(3));
      else if (/^f_[A-Za-z0-9]{8}$/i.test(param)) {
        go('friends');
        setTimeout(function () {
          var input = document.getElementById('qgFriendCode');
          if (input) input.value = param.slice(2).toUpperCase();
        }, 600);
      } else if (/^g_[A-Za-z0-9]{6,10}$/i.test(param)) {
        go('games');
        QG_GCQ.joinRoom(param).catch(function (err) { toast(err.message); go('games'); });
      } else if (/^[A-Za-z0-9]{4,10}$/.test(param)) {
        var code = param.toUpperCase();
        window.__qgCore.client.requireSession()
          .then(function () { return window.__qgCore.client.join(code); })
          .then(function (d) { window.__qgCore.enterRoom(d.room, false); })
          .catch(function (err) { toast(err.message); });
      }
    }, 0);
  })();

  /* Self-update: server newer than this bundle -> reload once (li). */
  try {
    fetch('/api/health', { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (h) {
        if (!h || !h.version || h.version === EXPECTED_VERSION) return;
        var key = 'qbank_reloaded_for_' + h.version;
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, '1');
        var u = new URL(location.href);
        u.searchParams.set('v', h.version);
        location.replace(u.toString());
      }).catch(function () {});
  } catch (e) {}

  window.__qgHost = {
    api: api, adminHeaders: adminHeaders, isOwner: isOwner, meId: meId,
    panelActive: panelActive, ASSET_V: ASSET_V, EXPECTED_VERSION: EXPECTED_VERSION
  };
})();

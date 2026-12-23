/* LINEリッチメニュー遷移先ページ
   文言は Googleスプレッドシート「LINEリッチメニュー ページ文言」から読み込みます。
   シートが読めないときは、下の DEFAULT（同梱の初期文言）で表示します。 */
(function(){
var SHEET_ID='1i08BA8C-1o9dxDheFSaT3ldwIeeQ2iHknjNEGLN0K20', SHEET_NAME='ページ文言';
/* Lucide icons (lucide-static, ISC License) */
var LU={"sun-snow":"<path d=\"M10 21v-1\"/> <path d=\"M10 4V3\"/> <path d=\"M10 9a3 3 0 0 0 0 6\"/> <path d=\"m14 20 1.25-2.5L18 18\"/> <path d=\"m14 4 1.25 2.5L18 6\"/> <path d=\"m17 21-3-6 1.5-3H22\"/> <path d=\"m17 3-3 6 1.5 3\"/> <path d=\"M2 12h1\"/> <path d=\"m20 10-1.5 2 1.5 2\"/> <path d=\"m3.64 18.36.7-.7\"/> <path d=\"m4.34 6.34-.7-.7\"/>","plug-zap":"<path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\"/> <path d=\"m2 22 3-3\"/> <path d=\"M7.5 13.5 10 11\"/> <path d=\"M10.5 16.5 13 14\"/> <path d=\"m18 3-4 4h6l-4 4\"/>","credit-card":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/> <path d=\"M6 14h2\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/> <circle cx=\"9\" cy=\"7\" r=\"4\"/>","landmark":"<path d=\"M10 18v-7\"/> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\"/> <path d=\"M14 18v-7\"/> <path d=\"M18 18v-7\"/> <path d=\"M3 22h18\"/> <path d=\"M6 18v-7\"/>","handshake":"<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"/> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"/> <path d=\"m21 3 1 11h-2\"/> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"/> <path d=\"M3 4h8\"/>","message-circle-question":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/> <path d=\"M12 17h.01\"/>","bell-ring":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/> <path d=\"M22 8c0-2.3-.8-4.3-2-6\"/> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/> <path d=\"M4 2C2.8 3.7 2 5.7 2 8\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/> <path d=\"M12 2v2\"/> <path d=\"M12 20v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"m17.66 17.66 1.41 1.41\"/> <path d=\"M2 12h2\"/> <path d=\"M20 12h2\"/> <path d=\"m6.34 17.66-1.41 1.41\"/> <path d=\"m19.07 4.93-1.41 1.41\"/>","battery-charging":"<path d=\"m11 7-3 5h4l-3 5\"/> <path d=\"M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935\"/> <path d=\"M22 14v-4\"/> <path d=\"M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936\"/>","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>","leaf":"<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\"/> <path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\"/>","snowflake":"<path d=\"m10 20-1.25-2.5L6 18\"/> <path d=\"M10 4 8.75 6.5 6 6\"/> <path d=\"m14 20 1.25-2.5L18 18\"/> <path d=\"m14 4 1.25 2.5L18 6\"/> <path d=\"m17 21-3-6h-4\"/> <path d=\"m17 3-3 6 1.5 3\"/> <path d=\"M2 12h6.5L10 9\"/> <path d=\"m20 10-1.5 2 1.5 2\"/> <path d=\"M22 12h-6.5L14 15\"/> <path d=\"m4 10 1.5 2L4 14\"/> <path d=\"m7 21 3-6-1.5-3\"/> <path d=\"m7 3 3 6h4\"/>","cloud-sun":"<path d=\"M12 2v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"M20 12h2\"/> <path d=\"m19.07 4.93-1.41 1.41\"/> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6\"/>","shield-alert":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/> <path d=\"M12 8v4\"/> <path d=\"M12 16h.01\"/>","mail-check":"<path d=\"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8\"/> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/> <path d=\"m16 19 2 2 4-4\"/>","send":"<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/> <path d=\"M20.7 3.3 9.34 14.66\"/>","gift":"<path d=\"M12 7v14\"/> <path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/> <path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/> <rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 16v-4\"/> <path d=\"M12 8h.01\"/>","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/> <path d=\"M12 9v4\"/> <path d=\"M12 17h.01\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","chevron-left":"<path d=\"m15 18-6-6 6-6\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","arrow-right":"<path d=\"M5 12h14\"/> <path d=\"m12 5 7 7-7 7\"/>","external-link":"<path d=\"M15 3h6v6\"/> <path d=\"M10 14 21 3\"/> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","message-circle":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/> <circle cx=\"6\" cy=\"12\" r=\"3\"/> <circle cx=\"18\" cy=\"19\" r=\"3\"/> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","thumbs-up":"<path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88\"/> <path d=\"M7 10v12\"/>","file-check":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/> <path d=\"m9 15 2 2 4-4\"/>","clipboard-check":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/> <path d=\"m9 14 2 2 4-4\"/>","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/> <path d=\"M20 2v4\"/> <path d=\"M22 4h-4\"/> <circle cx=\"4\" cy=\"20\" r=\"2\"/>","trees":"<path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0\"/> <path d=\"M7 16v6\"/> <path d=\"M13 19v3\"/> <path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\"/>","heart-handshake":"<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\"/>","gauge":"<path d=\"m12 14 4-4\"/> <path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>","car-front":"<path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/> <path d=\"M7 14h.01\"/> <path d=\"M17 14h.01\"/> <rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/> <path d=\"M5 18v2\"/> <path d=\"M19 18v2\"/>","calendar-heart":"<path d=\"M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125\"/> <path d=\"M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z\"/> <path d=\"M16 2v3\"/> <path d=\"M3 9h18\"/> <path d=\"M8 2v3\"/>","user-check":"<path d=\"m16 11 2 2 4-4\"/> <path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/> <circle cx=\"9\" cy=\"7\" r=\"4\"/>"};
function lu(n,s,c){n=String(n||"").trim();if(!LU[n])return "";return '<svg class="lu '+(c||"")+'" width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+LU[n]+"</svg>";}
var THEMES={
 t:{brand:'株式会社トライアース',eyebrow:'TRIAAS ご案内',bg:'#F3F6FB',ink:'#0B2545',sub:'#5B6B86',sub2:'#46566F',accent:'#1E4A9C',soft:'#E6EDF8',line:'#C9D6EE'},
 m:{brand:'株式会社メイキングエナジー',eyebrow:'MIRAIECO ご案内',bg:'#F2F7F5',ink:'#0F2F2B',sub:'#557570',sub2:'#3E5D58',accent:'#0B7A6C',soft:'#DFF0EB',line:'#BFE0D8'}};
var PAGES={
 't-home':{hero:'linear-gradient(155deg,#0B2545 0%,#1B4A9A 100%)',art:'home'},
 't-campaign':{hero:'linear-gradient(155deg,#F08A2C 0%,#D9432F 100%)',art:'campaign'},
 't-v2h':{hero:'linear-gradient(155deg,#0E8C84 0%,#075E6E 100%)',art:'v2h'},
 't-credit':{hero:'linear-gradient(155deg,#0B2545 0%,#2453AE 100%)',art:'credit'},
 't-referral':{hero:'linear-gradient(155deg,#EE821E 0%,#B8480F 100%)',art:'referral'},
 't-subsidy':{hero:'linear-gradient(155deg,#D69614 0%,#8F5A07 100%)',art:'subsidy'},
 'm-home':{hero:'linear-gradient(155deg,#0B4F47 0%,#14917F 100%)',art:'leaf'},
 'm-referral':{hero:'linear-gradient(155deg,#F2A04A 0%,#C2680C 100%)',art:'referral'},
 'm-faq':{hero:'linear-gradient(155deg,#13897E 0%,#0B4F47 100%)',art:'faq'},
 'm-sns':{hero:'linear-gradient(155deg,#3A6BC4 0%,#1B3C80 100%)',art:'sns'}};
var ICON={
 't-campaign':['#FFF0E3','#E2681A','sun-snow'],
 't-v2h':['#DDF3F1','#0B7A73','plug-zap'],
 't-credit':['#E3EBFA','#1E4A9C','credit-card'],
 't-referral':['#FFE9DD','#C75B12','users'],
 't-subsidy':['#FBF0D2','#9A6A06','landmark'],
 'm-referral':['#FFEBD2','#C2680C','handshake'],
 'm-faq':['#DCF1EC','#0B7A6C','message-circle-question'],
 'm-sns':['#E4ECFA','#2F5DB5','bell-ring']};
/* 住宅の写っていないページは、ヘッダー右側にアイコンを大きく表示 */
var HERO_ICON={};

/* ---------- ヘッダー画像（ChatGPTで作成。hero-○○.jpg）。無いものは下の図形イラストで表示 ---------- */
var IMG={home:1,campaign:1,v2h:1,credit:1,referral:1,subsidy:1,leaf:1,faq:1,sns:1};
function house(x,y,s,roof,wall,panel){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+
 '<path d="M0 46 L50 8 L100 46 Z" fill="'+roof+'"/>'+
 '<path d="M18 40 L52 14 L86 40 Z" fill="'+panel+'"/>'+
 '<path d="M30 32 L52 16 M40 36 L62 20 M50 40 L72 24 M24 30 L80 30" stroke="rgba(255,255,255,.45)" stroke-width="1.4"/>'+
 '<rect x="10" y="46" width="80" height="44" rx="2" fill="'+wall+'"/>'+
 '<rect x="22" y="58" width="18" height="16" rx="2" fill="#FFD98A"/><rect x="58" y="60" width="18" height="30" rx="2" fill="rgba(0,0,0,.18)"/></g>';}
function base(c1,c2){return '<defs><radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A8"/><stop offset=".45" stop-color="#FFC15E" stop-opacity=".9"/><stop offset="1" stop-color="#FFB347" stop-opacity="0"/></radialGradient></defs>'+
 '<circle cx="205" cy="38" r="62" fill="url(#sun)"/>'+
 '<path d="M0 160 C60 130 120 150 180 128 S260 120 260 120 V190 H0Z" fill="'+c1+'" opacity=".55"/>'+
 '<path d="M0 176 C70 156 150 172 260 150 V190 H0Z" fill="'+c2+'" opacity=".75"/>';}
var ART={
 home:function(){return base('#2B5FB8','#163E86')+house(80,82,1,'#12337A','#E9EFFA','#0B2545')+'<path d="M196 70l6 -12 6 12" stroke="#FFE7A8" stroke-width="2" fill="none" opacity=".7"/>';},
 campaign:function(){return base('#F6A15A','#C9452B')+house(64,86,.95,'#8A2B1E','#FFF4EA','#3B1C16')+
  '<g transform="translate(178 70) rotate(14)"><path d="M0 0h46l12 14-12 14H0z" fill="#fff"/><circle cx="46" cy="14" r="4" fill="#F37A2A"/><text x="20" y="19" text-anchor="middle" font-size="12" font-weight="900" fill="#D9432F">SALE</text></g>'+
  '<g fill="#FFE7A8"><circle cx="40" cy="40" r="3"/><circle cx="150" cy="30" r="2.5"/><rect x="120" y="58" width="6" height="6" transform="rotate(30 123 61)"/><rect x="232" y="128" width="6" height="6" transform="rotate(20 235 131)"/></g>';},
 v2h:function(){return base('#2FA89D','#0A5360')+house(24,86,.9,'#0A4F5C','#E8F7F5','#063C46')+
  '<g transform="translate(140 118)"><path d="M0 34c0-10 9-17 21-17h44c11 0 18 5 23 12l12 5v10H0z" fill="#F2FBFA"/><path d="M26 18l10-12h28l12 12z" fill="#CDEFEA"/><circle cx="22" cy="46" r="10" fill="#0B2545"/><circle cx="22" cy="46" r="4" fill="#CDEFEA"/><circle cx="78" cy="46" r="10" fill="#0B2545"/><circle cx="78" cy="46" r="4" fill="#CDEFEA"/></g>'+
  '<path d="M112 160 C126 170 132 150 142 154" stroke="#FFC46B" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="4 5"/>'+
  '<path d="M200 50l-14 22h11l-3 18 16-24h-11z" fill="#FFC46B"/>';},
 credit:function(){return base('#3567C4','#173C84')+
  '<g transform="translate(96 108) rotate(-8)"><rect width="112" height="66" rx="8" fill="#F4F7FD"/><path d="M0 18h112v-6l-56 26L0 12z" fill="#D6E1F5"/><path d="M0 8 L56 38 L112 8" stroke="#B9C9EA" stroke-width="2" fill="none"/></g>'+
  '<g transform="translate(130 56) rotate(-16)"><rect width="110" height="70" rx="10" fill="#3A74DB"/><rect y="14" width="110" height="13" fill="#0B2545"/><rect x="12" y="42" width="34" height="7" rx="3.5" fill="#B7CCF5"/><circle cx="86" cy="50" r="8" fill="#F37A2A"/><circle cx="76" cy="50" r="8" fill="#FFC46B" opacity=".9"/></g>';},
 referral:function(){return base('#F2A65E','#B9531A')+
  '<g transform="translate(84 74)"><circle cx="40" cy="30" r="20" fill="#FFE6CC"/><path d="M4 116c2-34 16-52 36-52s34 18 36 52z" fill="#FFB775"/>'+
  '<circle cx="104" cy="40" r="17" fill="#FFF3E6"/><path d="M74 116c2-28 13-42 30-42s28 14 30 42z" fill="#FFD3A3"/>'+
  '<path d="M72 6c-4-8-16-4-11 5 3 5 11 10 11 10s8-5 11-10c5-9-7-13-11-5z" fill="#fff"/></g>';},
 subsidy:function(){return base('#E3AE3C','#7E4E06')+house(20,92,.82,'#6B4204','#FFF6E0','#4A2E03')+
  '<g transform="translate(132 104)"><ellipse cx="40" cy="56" rx="38" ry="10" fill="#6B4204"/><rect x="2" y="42" width="76" height="14" fill="#F2C75A"/><ellipse cx="40" cy="42" rx="38" ry="10" fill="#FFE29A"/><ellipse cx="40" cy="30" rx="38" ry="10" fill="#6B4204"/><rect x="2" y="16" width="76" height="14" fill="#F2C75A"/><ellipse cx="40" cy="16" rx="38" ry="10" fill="#FFE29A"/></g>'+
  '<g transform="translate(212 74)"><circle r="22" fill="#FFE29A" stroke="#fff" stroke-width="2"/><path d="M-9 -10l9 12 9-12M-9 2h18M-9 8h18M0 2v12" stroke="#8F5A07" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>';},
 leaf:function(){return base('#1FA48F','#0A4D45')+house(22,90,.88,'#0A4D45','#ECF8F5','#073B35')+
  '<g transform="translate(150 50)"><path d="M10 120c0-50 30-90 84-102 6 52-12 92-66 104z" fill="#2DB59E"/><path d="M16 118C40 84 62 58 90 22" stroke="#CFF3EA" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M44 92c14-2 26-10 34-22M34 104c10-1 20-6 26-14" stroke="#CFF3EA" stroke-width="2" fill="none" stroke-linecap="round"/></g>';},
 faq:function(){return base('#2A9E8F','#0A4D45')+
  '<g transform="translate(92 54)"><rect width="92" height="62" rx="16" fill="#CFF3EA"/><path d="M24 62l-6 20 26-20z" fill="#CFF3EA"/><text x="46" y="44" text-anchor="middle" font-size="36" font-weight="900" fill="#0B4F47">Q</text></g>'+
  '<g transform="translate(160 96)"><rect width="80" height="54" rx="16" fill="#FFD98A"/><path d="M58 54l8 18-24-18z" fill="#FFD98A"/><text x="40" y="38" text-anchor="middle" font-size="30" font-weight="900" fill="#8A5A00">A</text></g>';},
 sns:function(){return base('#4F7FD6','#1B3C80')+
  '<g transform="translate(132 34)"><rect width="76" height="132" rx="14" fill="#10285A" stroke="#9DB8EC" stroke-width="3"/><rect x="9" y="16" width="58" height="58" rx="10" fill="#4F7FD6"/><circle cx="38" cy="45" r="14" fill="none" stroke="#fff" stroke-width="3.5"/><circle cx="56" cy="27" r="3" fill="#fff"/><rect x="9" y="84" width="58" height="6" rx="3" fill="#9DB8EC"/><rect x="9" y="96" width="36" height="6" rx="3" fill="#5B7FC4"/></g>'+
  '<g transform="translate(214 72)"><circle r="16" fill="#F25C7A"/><path d="M0 7s-9-5-9-11a5 5 0 019-3 5 5 0 019 3c0 6-9 11-9 11z" fill="#fff"/></g>'+
  '<g transform="translate(108 128)"><circle r="12" fill="#FFC46B"/><path d="M-5 0h10M0 -5v10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>';}};

function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}).replace(/\n/g,'<br>');}
function href(u){u=String(u||'').trim();if(!u)return '';if(/^[tm]-[a-z0-9]+$/.test(u))return u+'.html';return /^https?:\/\//.test(u)?u:'';}

function wb(t){return esc(t).replace(/([・、。])/g,'$1<wbr>').replace(/([をにはがでとのへも])(?=[^\u3041-\u309F、。・<])/g,'$1<wbr>').replace(/([をの])(?=[ごお])/g,'$1<wbr>');}
function render(rows){
 var key=document.body.getAttribute('data-page'),co=key.charAt(0),th=THEMES[co],pg=PAGES[key];
 var r=rows.filter(function(x){return String(x['ページ']).trim()===key;});
 function one(k){for(var i=0;i<r.length;i++)if(r[i]['種類']===k)return r[i];return {};}
 var root=document.documentElement.style;
 ['bg','ink','sub','sub2','accent','soft','line'].forEach(function(n){root.setProperty('--'+n,th[n]);});
 var sh=co==='m'?'10,44,40':'9,30,62';
 root.setProperty('--hero',IMG[pg.art]?'linear-gradient(90deg,rgba('+sh+',.9) 0%,rgba('+sh+',.72) 34%,rgba('+sh+',.28) 60%,rgba('+sh+',0) 80%),linear-gradient(0deg,rgba('+sh+',.35) 0%,rgba('+sh+',0) 40%),url(hero-'+pg.art+'.jpg?v=photo4) 70% center/cover no-repeat,'+pg.hero:pg.hero);
 var title=one('タイトル')['見出し']||'',desc=one('説明')['本文']||'';
 document.title=title;
 var h='<div class="hero">'+(key.slice(2)!=='home'?'<a class="back" href="'+co+'-home.html">'+lu('chevron-left',16)+'ホームへ</a>':'<div class="eyebrow">'+th.eyebrow+'</div>')+
  '<h1>'+wb(title)+'</h1>'+(desc?'<p>'+wb(desc)+'</p>':'')+
  (HERO_ICON[key]?'<span class="hico">'+lu(HERO_ICON[key],44)+'</span>':'')+(IMG[pg.art]?'':'<svg class="art" viewBox="0 0 260 190" aria-hidden="true">'+ART[pg.art]()+'</svg>')+'</div><div class="body">';
 var CH=lu('chevron-right',16);
 var EXT=lu('external-link',14);
 function ext(u){return /^https?:/.test(u)?' target="_blank" rel="noopener"':'';}
 function run(i,k){var o=[];while(i<r.length&&r[i]['種類']===k){o.push(r[i]);i++;}return o;}
 for(var i=0;i<r.length;){
  var x=r[i],k=x['種類'],hd=x['見出し'],bd=x['本文'],lb=x['ラベル'],u=href(x['リンク先']),g;
  if(k==='メニュー'&&u){var ic=ICON[String(x['リンク先']).trim()]||ICON['t-credit'];
   h+='<a class="card menu" href="'+u+'"><span class="ico" style="background:'+ic[0]+';color:'+ic[1]+'">'+lu(ic[2],24)+'</span><span class="t"><b>'+esc(hd)+'</b><small>'+esc(bd)+'</small></span>'+lu('chevron-right',18,'chev')+'</a>';}
  else if(k==='セクション'){h+='<div class="sec">'+esc(hd)+'</div>';}
  else if(k==='ポイント'){g=run(i,k);i+=g.length;h+='<div class="pts">';
   g.forEach(function(p,j){h+='<div class="pt">'+(LU[String(p['ラベル']).trim()]?'<span class="pi">'+lu(p['ラベル'],20)+'</span>':'<i>'+('0'+(j+1)).slice(-2)+'</i>')+'<b>'+esc(p['見出し'])+'</b><p>'+esc(p['本文'])+'</p></div>';});h+='</div>';continue;}
  else if(k==='表'){g=run(i,k);i+=g.length;h+='<div class="card tbl">';
   g.forEach(function(p){h+='<div class="tr"><div class="th">'+esc(p['見出し'])+'</div><div class="td">'+esc(p['本文'])+'</div></div>';});h+='</div>';continue;}
  else if(k==='出典'){g=run(i,k);i+=g.length;h+='<div class="src"><div class="lbl">出典・参考</div>';
   g.forEach(function(p){var pu=href(p['リンク先']);if(pu)h+='<a href="'+pu+'"'+ext(pu)+'>'+esc(p['見出し'])+EXT+'</a>';});h+='</div>';continue;}
  else if(k==='リンク'){if(u)h+='<a class="card lnk" href="'+u+'"'+ext(u)+'><b>'+esc(hd)+'</b>'+(bd?'<small>'+esc(bd)+'</small>':'')+CH+'</a>';}
  else if(k==='質問'){h+='<details class="card qa"><summary><span class="q">Q</span><span class="qt">'+esc(hd)+'</span>'+lu('chevron-down',18,'tg')+'</summary><div class="ans"><span class="q a">A</span><p>'+esc(bd)+'</p></div></details>';}
  else if(k==='項目'){h+='<div class="card item"><h2><span>'+esc(hd)+'</span>'+(lb?'<span class="chip">'+esc(lb)+'</span>':'')+'</h2>'+(bd?'<p>'+esc(bd)+'</p>':'')+(u?'<a class="more" href="'+u+'"'+ext(u)+'>くわしく見る'+CH+'</a>':'')+'</div>';}
  else if(k==='手順'){g=run(i,k);i+=g.length;h+='<div class="card steps"><div class="lbl">'+(key==='t-credit'?'お手続きの流れ':'STEP')+'</div>';
   g.forEach(function(s,j){h+='<div class="step"><div class="n"><i>'+(j+1)+'</i><u></u></div><div><b>'+esc(s['見出し'])+'</b><p>'+esc(s['本文'])+'</p></div></div>';});h+='</div>';continue;}
  else if(k==='注意'){h+='<div class="notice'+(hd?'':' soft')+'">'+(hd?lu('triangle-alert',20,'nw'):lu('info',18,'ni'))+'<div>'+(hd?'<b>'+esc(hd)+'</b><br>':'')+esc(bd)+'</div></div>';}
  else if(k==='ボタン'&&u){h+='<a class="btn" href="'+u+'" target="_blank" rel="noopener">'+esc(hd)+' '+lu('arrow-right',20)+'</a>';}
  i++;
 }
 h+='</div><div class="foot">'+th.brand+'</div>';
 document.getElementById('app').innerHTML=h;
}
window.__lrmRender=render;
render(window.DEFAULT_ROWS);
/* シートから最新の文言を読み込む */
if(SHEET_ID.indexOf('__SHEET')!==0){
 window.__lrmSheet=function(res){try{
  var cols=res.table.cols.map(function(c){return c.label;});
  var rows=res.table.rows.map(function(rw){var o={};cols.forEach(function(c,i){var v=rw.c[i];o[c]=v&&v.v!=null?v.v:'';});return o;});
  if(rows.length)render(rows);}catch(e){}};
 var s=document.createElement('script');
 s.src='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?headers=1&sheet='+encodeURIComponent(SHEET_NAME)+'&tqx=responseHandler:__lrmSheet&t='+Date.now();
 document.body.appendChild(s);}
})();

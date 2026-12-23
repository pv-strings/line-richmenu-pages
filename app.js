/* LINEリッチメニュー遷移先ページ
   文言は Googleスプレッドシート「LINEリッチメニュー ページ文言」から読み込みます。
   シートが読めないときは、下の DEFAULT（同梱の初期文言）で表示します。 */
(function(){
var SHEET_ID='1i08BA8C-1o9dxDheFSaT3ldwIeeQ2iHknjNEGLN0K20', SHEET_NAME='ページ文言';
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
 't-campaign':['#FFF0E3','#E2681A','<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'],
 't-v2h':['#DDF3F1','#0B7A73','<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'],
 't-credit':['#E3EBFA','#1E4A9C','<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19M6.5 15h4"/>'],
 't-referral':['#FFE9DD','#C75B12','<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.7a3.3 3.3 0 010 6.2M18 14.8c2 .6 3.2 2.3 3.5 5"/>'],
 't-subsidy':['#FBF0D2','#9A6A06','<circle cx="12" cy="12" r="9"/><path d="M8.5 7.5L12 12l3.5-4.5M8.5 12h7M8.5 15h7M12 12v5"/>'],
 'm-referral':['#FFEBD2','#C2680C','<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.4a4.3 4.3 0 017.5 2.4C19.5 15.4 12 20 12 20z"/>'],
 'm-faq':['#DCF1EC','#0B7A6C','<path d="M4 5h11a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 3.5V15a2 2 0 01-1-1.7V7a2 2 0 012-2z"/><path d="M21 10v7a2 2 0 01-2 2h-1.5"/>'],
 'm-sns':['#E4ECFA','#2F5DB5','<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.01"/>']};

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

function render(rows){
 var key=document.body.getAttribute('data-page'),co=key.charAt(0),th=THEMES[co],pg=PAGES[key];
 var r=rows.filter(function(x){return String(x['ページ']).trim()===key;});
 function one(k){for(var i=0;i<r.length;i++)if(r[i]['種類']===k)return r[i];return {};}
 var root=document.documentElement.style;
 ['bg','ink','sub','sub2','accent','soft','line'].forEach(function(n){root.setProperty('--'+n,th[n]);});
 root.setProperty('--hero',IMG[pg.art]?'linear-gradient(90deg,rgba(0,0,0,.38) 0%,rgba(0,0,0,.12) 48%,rgba(0,0,0,0) 70%),url(hero-'+pg.art+'.jpg?v=photo1) right center/cover no-repeat,'+pg.hero:pg.hero);
 var title=one('タイトル')['見出し']||'',desc=one('説明')['本文']||'';
 document.title=title;
 var h='<div class="hero">'+(key.slice(2)!=='home'?'<a class="back" href="'+co+'-home.html"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>ホームへ</a>':'<div class="eyebrow">'+th.eyebrow+'</div>')+
  '<h1>'+esc(title)+'</h1>'+(desc?'<p>'+esc(desc)+'</p>':'')+
  (IMG[pg.art]?'':'<svg class="art" viewBox="0 0 260 190" aria-hidden="true">'+ART[pg.art]()+'</svg>')+'</div><div class="body">';
 var CH='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
 var EXT='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
 function ext(u){return /^https?:/.test(u)?' target="_blank" rel="noopener"':'';}
 function run(i,k){var o=[];while(i<r.length&&r[i]['種類']===k){o.push(r[i]);i++;}return o;}
 for(var i=0;i<r.length;){
  var x=r[i],k=x['種類'],hd=x['見出し'],bd=x['本文'],lb=x['ラベル'],u=href(x['リンク先']),g;
  if(k==='メニュー'&&u){var ic=ICON[String(x['リンク先']).trim()]||ICON['t-credit'];
   h+='<a class="card menu" href="'+u+'"><span class="ico" style="background:'+ic[0]+'"><svg viewBox="0 0 24 24" fill="none" stroke="'+ic[1]+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ic[2]+'</svg></span><span class="t"><b>'+esc(hd)+'</b><small>'+esc(bd)+'</small></span><svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></a>';}
  else if(k==='セクション'){h+='<div class="sec">'+esc(hd)+'</div>';}
  else if(k==='ポイント'){g=run(i,k);i+=g.length;h+='<div class="pts">';
   g.forEach(function(p,j){h+='<div class="pt"><i>'+('0'+(j+1)).slice(-2)+'</i><b>'+esc(p['見出し'])+'</b><p>'+esc(p['本文'])+'</p></div>';});h+='</div>';continue;}
  else if(k==='表'){g=run(i,k);i+=g.length;h+='<div class="card tbl">';
   g.forEach(function(p){h+='<div class="tr"><div class="th">'+esc(p['見出し'])+'</div><div class="td">'+esc(p['本文'])+'</div></div>';});h+='</div>';continue;}
  else if(k==='出典'){g=run(i,k);i+=g.length;h+='<div class="src"><div class="lbl">出典・参考</div>';
   g.forEach(function(p){var pu=href(p['リンク先']);if(pu)h+='<a href="'+pu+'"'+ext(pu)+'>'+esc(p['見出し'])+EXT+'</a>';});h+='</div>';continue;}
  else if(k==='リンク'){if(u)h+='<a class="card lnk" href="'+u+'"'+ext(u)+'><b>'+esc(hd)+'</b>'+(bd?'<small>'+esc(bd)+'</small>':'')+CH+'</a>';}
  else if(k==='質問'){h+='<details class="card qa"><summary><span class="q">Q</span><span class="qt">'+esc(hd)+'</span><svg class="tg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary><div class="ans"><span class="q a">A</span><p>'+esc(bd)+'</p></div></details>';}
  else if(k==='項目'){h+='<div class="card item"><h2><span>'+esc(hd)+'</span>'+(lb?'<span class="chip">'+esc(lb)+'</span>':'')+'</h2>'+(bd?'<p>'+esc(bd)+'</p>':'')+(u?'<a class="more" href="'+u+'"'+ext(u)+'>くわしく見る'+CH+'</a>':'')+'</div>';}
  else if(k==='手順'){g=run(i,k);i+=g.length;h+='<div class="card steps"><div class="lbl">'+(key==='t-credit'?'お手続きの流れ':'STEP')+'</div>';
   g.forEach(function(s,j){h+='<div class="step"><div class="n"><i>'+(j+1)+'</i><u></u></div><div><b>'+esc(s['見出し'])+'</b><p>'+esc(s['本文'])+'</p></div></div>';});h+='</div>';continue;}
  else if(k==='注意'){h+='<div class="notice'+(hd?'':' soft')+'">'+(hd?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B07A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:2px"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18.5v.01"/></svg>':'')+'<div>'+(hd?'<b>'+esc(hd)+'</b><br>':'')+esc(bd)+'</div></div>';}
  else if(k==='ボタン'&&u){h+='<a class="btn" href="'+u+'" target="_blank" rel="noopener">'+esc(hd)+' <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>';}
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

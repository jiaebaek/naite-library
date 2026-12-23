/* 검증용 사이트 전용(운영 앱에는 없음) */
(function(){
var K='naite_beta',B=localStorage.getItem(K)||'',P=location.pathname,start=/\/start\.html$/.test(P),top_=window===window.top;
window.naiteBeta=function(m){ // 모드 바꾸기: 내 기록(real)은 따로 넣어 뒀다가 돌아올 때 되돌림
  var o=localStorage.getItem(K)||'',keep=localStorage.getItem('beta_save_real'),s={},i,k;
  if(o==='real'&&m!=='real'){for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(k!==K&&k!=='beta_save_real')s[k]=localStorage.getItem(k);}keep=JSON.stringify(s);}
  if(!(o==='real'&&m==='real')){localStorage.clear();
    if(m==='real'&&keep){s=JSON.parse(keep);for(k in s)localStorage.setItem(k,s[k]);keep=null;}
    if(keep)localStorage.setItem('beta_save_real',keep);}
  localStorage.setItem(K,m);location.href='record/app.html';};
if(start)return;
if(!B||(top_&&/\/naite-library\/$/.test(P)&&!location.search)){if(top_)location.replace('/naite-library/start.html');return;}
localStorage.setItem('naite_notrack','1');
document.addEventListener('DOMContentLoaded',function(){if(!top_)return;var a=document.createElement('a');a.href='/naite-library/start.html';a.textContent=B==='real'?'검증용 · 실제 저장':'검증용 · 저장 안 됨';
  a.style.cssText='position:fixed;left:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:40;padding:5px 10px;border-radius:999px;background:'+(B==='real'?'#B0432B':'#3b3b3b')+';color:#fff;font:700 11px sans-serif;text-decoration:none;opacity:.88';document.body.appendChild(a);});
if(B==='real'){ // 실제 DB. KPI 이벤트만 막음
  var f0=window.fetch;window.fetch=function(u,o){var s=String(u&&u.url||u),me=((o&&o.method)||(u&&u.method)||'GET').toUpperCase();
    if(/supabase\.co\/rest\/v1\/events/.test(s)&&me!=='GET')return Promise.resolve(new Response('',{status:201}));return f0.apply(this,arguments);};
  var b0=navigator.sendBeacon;navigator.sendBeacon=function(u){return /supabase\.co/.test(String(u))?true:b0.apply(navigator,arguments);};return;}
// 체험: 사진 저장소도 따로
var io=IDBFactory.prototype.open;IDBFactory.prototype.open=function(n,v){return v===undefined?io.call(this,'demo_'+n):io.call(this,'demo_'+n,v);};
var M=B,mem=M==='member';
if(mem){[['naite_reader','f'.repeat(32)],['naite_age','2'],['naite_age_ask','1'],['naite_welcome_seen','1'],['naite_bk_first','1'],['naite_backup_name','체험맘']].forEach(function(x){if(!localStorage.getItem(x[0]))localStorage.setItem(x[0],x[1]);});}
function d(n){var t=new Date(Date.now()-n*864e5);return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);}
var R={animals:[[841,75],[843,74],[842,66],[844,60]],christmas:[[931,20],[931,18],[935,17],[935,15],[931,9],[934,8],[935,5],[931,2],[935,1]]},O=[['Goodnight Moon',16],['Dinosaur Roar!',11],['No, David!',10],['Dear Zoo',6],['The Very Hungry Caterpillar',4]];
var J=JSON.parse(localStorage.getItem('naite_demo_j')||'null')||{cur:'christmas',joined:mem,nickname:mem?'체험맘':null,kid_age:null,came_from:null,month:'2026-12-01',count:300,reviews:0,before:mem,next:'food',joined_next:false};
var F={my_reads:function(a){return mem?(R[a.p_theme]||[]).map(function(x,i){return {client_id:'c'+a.p_theme+i,book_id:x[0],read_on:d(x[1]),created_at:d(x[1])+'T12:00:00Z'};}):[];},
 my_other_reads:function(){return mem?O.map(function(x,i){return {client_id:'o'+i,other_title:x[0],read_on:d(x[1]),created_at:d(x[1])+'T12:00:00Z'};}):[];},
 my_backup:function(){return mem||J.joined?{ok:true,name:J.nickname}:{ok:false};},my_notes:function(){return [];},my_shelf:function(){try{var v=JSON.parse(localStorage.getItem('demo_shelf'));if(v)return v;}catch(e){}return mem?[{book_key:'jamberry',title:'Jamberry',status:'have'}]:[];},
 set_shelf:function(a){var L=F.my_shelf().filter(function(r){return !(r.book_key===a.p_key&&r.status===a.p_status);});if(a.p_on)L.unshift({book_key:a.p_key,title:a.p_title,status:a.p_status,created_at:new Date().toISOString()});localStorage.setItem('demo_shelf',JSON.stringify(L));return {ok:true};},
 own_pairs:function(){var o=[];[['mymum','todayismonday'],['mymum','goodnightmoon'],['todayismonday','dearzoo'],['watermelonseed','whereisthegreensheep']].forEach(function(p){o.push({a:p[0],b:p[1],n:3},{a:p[1],b:p[0],n:3});});return o;},my_study_files:function(){return {};},my_grad_themes:function(){return [];},
 study_join_state:function(){return J;},join_study:function(a){J.joined=true;J.nickname=a.p_nickname;localStorage.setItem('naite_demo_j',JSON.stringify(J));return {ok:true,count:301};}};
var READ=/^(added_books|sulsul_info|list_\w+|shared_other_titles|get_study\w*|challenge_state|today_readers|month_rank|book_counts|recent_reads|sulsul_state|sulsul_next|landing_stats|member_best_titles)$/;
var of=window.fetch;window.fetch=function(u,o){var s=String(u&&u.url||u);if(s.indexOf('supabase.co')<0)return of.apply(this,arguments);
 var me=((o&&o.method)||(u&&u.method)||'GET').toUpperCase(),m=/\/rpc\/(\w+)/.exec(s),ok=function(x){return Promise.resolve(new Response(JSON.stringify(x),{status:200,headers:{'Content-Type':'application/json'}}));};
 if(m){var a={};try{a=JSON.parse(o&&o.body||'{}');}catch(e){}if(F[m[1]])return ok(F[m[1]](a));if(READ.test(m[1]))return of.apply(this,arguments);return ok({ok:true,name:a.p_name});}
 if(me==='GET'||me==='HEAD')return of.apply(this,arguments);return ok([]);};
navigator.sendBeacon=function(){return true;};
})();

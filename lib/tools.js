// mBrief Tools: the list shown in the Tools side menu. Each tool opens tools.html?t=<id>.
window.MB_TOOLS=[
 {id:"time-markers",name:"Time Markers",html:function(){return TM.html()},init:function(el){TM.init(el)}},
 {id:"fuel-uplift",name:"Fuel Uplift",html:function(){return FU.html()},init:function(el){FU.init(el)}},
 {id:"nadp",name:"NADP",html:function(){return NADP.html()}},
 {id:"us-units",name:"US Units",html:function(){return USU.html()},init:function(el){USU.init(el)}},
 {id:"ifbp-comms",name:"IFBP COMMS"},
];
// Side menu for pages with their own rail (Tools, Logbook): call mbToolsMenu(button)
window.mbToolsMenu=function(btn){
 var cur=new URLSearchParams(location.search).get('t')||'';
 if(!document.getElementById('mbtS')){
  var st=document.createElement('style');
  st.textContent="#mbtS{position:fixed;left:76px;top:0;bottom:0;width:250px;z-index:65;background:var(--card);border-right:1px solid var(--line);box-shadow:8px 0 24px rgba(0,0,0,.25);padding:max(14px,env(safe-area-inset-top)) 10px 14px;transform:translateX(-110%);transition:transform .18s ease;overflow:auto}#mbtS.open{transform:none}"+
  "#mbtS .hd{display:flex;align-items:center;justify-content:space-between;padding:4px 8px 10px}#mbtS .hd b{font:600 11px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}#mbtS .hd button{background:none;border:0;color:var(--mute);font-size:22px;cursor:pointer;line-height:1}"+
  "#mbtS a{display:block;padding:10px 12px;border-radius:10px;color:var(--ink);text-decoration:none;font:500 15px Inter,-apple-system,system-ui,sans-serif}#mbtS a:hover{background:var(--card2)}#mbtS a.on{background:color-mix(in srgb,var(--gold) 18%,transparent);color:var(--gold)}#mbtS .gl{font:500 14px Inter,-apple-system,system-ui,sans-serif;color:var(--mute);padding:8px 12px}"+
  "#mbtX{position:fixed;inset:0;z-index:64;display:none}#mbtX.on{display:block}";
  document.head.appendChild(st);
  var s=document.createElement('div');s.id='mbtS';var x=document.createElement('div');x.id='mbtX';
  document.body.appendChild(x);document.body.appendChild(s);
  x.onclick=function(){s.classList.remove('open');x.classList.remove('on')};
 }
 var S=document.getElementById('mbtS'),X=document.getElementById('mbtX');
 if(S.classList.contains('open')){S.classList.remove('open');X.classList.remove('on');return}
 var E=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 S.innerHTML='<div class="hd"><b>Tools</b><button aria-label="Close">‹</button></div>'+(MB_TOOLS.length?MB_TOOLS.map(function(t){return '<a href="tools.html?t='+encodeURIComponent(t.id)+'"'+(t.id===cur?' class="on"':'')+'>'+E(t.name)+'</a>'}).join(''):'<div class="gl">No tools yet</div>');
 S.querySelector('.hd button').onclick=function(){S.classList.remove('open');X.classList.remove('on')};
 S.classList.add('open');X.classList.add('on');
};

// ---------- Fuel Uplift: fuel discrepancy check (values kept on this device) ----------
var FU={K:'mb_fuelup',L:[[15,1900],[40,2100],[65,2300],[95,2500],[120,2700],[145,2900],[170,3100],[200,3300],[225,3500],[255,3700],[Infinity,3900]],
 html:function(){return '<style>'+
 '.fu{max-width:820px}.fu .cd{padding:0;overflow:hidden}.fu .fh{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid var(--line)}'+
 '.fu .fh h3{margin:0}.fu .seg{display:inline-flex;border:1px solid var(--line);border-radius:9px;overflow:hidden}.fu .seg button{border:0;background:var(--card2);color:var(--mute);font:600 13.5px Inter,-apple-system,system-ui,sans-serif;padding:8px 14px;cursor:pointer}.fu .seg button.on{background:var(--gold);color:#0b1430}'+
 '.fu .rw{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr);gap:10px;align-items:center;padding:10px 16px;border-bottom:1px solid var(--line)}.fu .rw:last-child{border-bottom:0}'+
 '.fu .lb{font:700 13px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase}.fu .lb small{display:block;font-weight:500;letter-spacing:0;text-transform:none;color:var(--mute);font-size:12px;margin-top:2px}'+
 '.fu input{width:100%;box-sizing:border-box;background:var(--card2);color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:10px 12px;font:600 17px "JetBrains Mono",ui-monospace,Menlo,monospace;text-align:center}.fu input:focus{outline:2px solid var(--gold);border-color:var(--gold)}'+
 '.fu .out{background:color-mix(in srgb,var(--mute) 14%,transparent);border-radius:9px;padding:10px 12px;font:700 17px "JetBrains Mono",ui-monospace,Menlo,monospace;text-align:center;min-height:22px}.fu .out.ok{color:var(--ok)}.fu .out.bad{color:#ff5a3c}'+
 '.fu .u{color:var(--mute);font:600 12.5px Inter,-apple-system,system-ui,sans-serif;text-align:center}'+
 '.fu .clr{width:100%;margin-top:12px;padding:13px;border-radius:11px;border:0;background:#2f5bd8;color:#fff;font:800 14px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.08em;cursor:pointer}'+
 '.fu table{width:100%;border-collapse:collapse;margin-top:14px;font:500 14.5px Inter,-apple-system,system-ui,sans-serif}.fu th{font:700 13px Inter,-apple-system,system-ui,sans-serif;text-align:center;padding:8px;border-bottom:1px solid var(--line)}.fu td{text-align:center;padding:7px 8px;font-family:"JetBrains Mono",ui-monospace,monospace}.fu tr:nth-child(even) td{background:var(--card2)}.fu tr.on td{background:color-mix(in srgb,var(--gold) 22%,transparent);color:var(--gold);font-weight:700}'+
 '.fu .nt{color:var(--mute);font-size:12.5px;margin-top:10px;line-height:1.5}'+
 '@media(max-width:620px){.fu .rw{grid-template-columns:1fr 1fr}.fu .rw .lb{grid-column:1/-1}}'+
 '</style><div class="fu"><div class="cd">'+
 '<div class="fh"><h3>Fuel uplift record</h3><span style="display:flex;gap:8px;flex-wrap:wrap"><span class="seg" id="fuM"><button data-m="kg">Kilos</button><button data-m="lb">Pounds</button></span><span class="seg" id="fuV"><button data-v="l">Litres</button><button data-v="g">US Gal</button></span></span></div>'+
 '<div class="rw"><div class="lb">Indicated FOB pre-refuel</div><input id="fuPre" inputmode="decimal" placeholder="kg"><div class="u">SG</div></div>'+
 '<div class="rw"><div class="lb">Required departure fuel</div><input id="fuReq" inputmode="decimal" placeholder="kg"><input id="fuSG" inputmode="decimal" placeholder="SG e.g. 0.79"></div>'+
 '<div class="rw"><div class="lb">Required uplift</div><div class="out" id="fuRU"></div><div class="out" id="fuRV"></div></div>'+
 '<div class="rw"><div class="lb">Actual uplift (supplier)<small>from the fuel docket</small></div><div class="out" id="fuAU"></div><input id="fuAV" inputmode="decimal" placeholder="Lt"></div>'+
 '<div class="rw"><div class="lb">Indicated FOB departure</div><input id="fuDep" inputmode="decimal" placeholder="kg"><div></div></div>'+
 '<div class="rw"><div class="lb">Calculated FOB diff<small>FOB departure − FOB pre-refuel</small></div><div class="out" id="fuDf"></div><div></div></div>'+
 '<div class="rw"><div class="lb">Discrepancy<small>FOB diff − actual uplift</small></div><div class="out" id="fuDs"></div><div class="out" id="fuDp"></div></div>'+
 '<div class="rw"><div class="lb">Limit<small>abnormal difference above (by FOB after refuelling)</small></div><div class="out" id="fuLm"></div><div class="out" id="fuVd"></div></div>'+
 '</div><button class="clr" id="fuClr" type="button">CLEAR ALL</button>'+
 '<table><thead><tr><th>FOB after refuelling</th><th>Abnormal difference above</th></tr></thead><tbody id="fuTb"></tbody></table>'+
 '<div class="nt">Actual uplift in mass = volume × SG (1 US gal = 3.78541 L, 1 kg = 2.20462 lb). Values are kept on this device until you clear them.</div></div>'},
 init:function(el){var $=function(i){return document.getElementById(i)},S={m:'kg',v:'l'},F=['fuPre','fuReq','fuSG','fuAV','fuDep'];
  try{var o=JSON.parse(localStorage.getItem(FU.K)||'{}');for(var k in o)S[k]=o[k]}catch(e){}
  F.forEach(function(f){if(S[f]!=null)$(f).value=S[f]});
  var n=function(f){var v=parseFloat(String($(f).value).replace(',','.'));return isNaN(v)?null:v},fm=function(x){return Math.round(x).toLocaleString('en-US')};
  function calc(){var M=S.m,V=S.v==='l'?'L':'US gal',LPV=S.v==='l'?1:3.78541,KM=M==='kg'?1:2.20462;
   document.querySelectorAll('#fuM button').forEach(function(b){b.classList.toggle('on',b.dataset.m===M)});document.querySelectorAll('#fuV button').forEach(function(b){b.classList.toggle('on',b.dataset.v===S.v)});
   ['fuPre','fuReq','fuDep'].forEach(function(f){$(f).placeholder=M});$('fuAV').placeholder=S.v==='l'?'Lt':'US gal';
   var pre=n('fuPre'),req=n('fuReq'),sg=n('fuSG'),av=n('fuAV'),dep=n('fuDep');if(sg!=null&&sg>2)sg=sg/1000; // 790 → 0.790
   var ru=pre!=null&&req!=null?req-pre:null;$('fuRU').textContent=ru==null?'':fm(ru)+' '+M;
   $('fuRV').textContent=ru!=null&&sg?fm(ru/KM/sg/LPV)+' '+V:'';
   var au=av!=null&&sg?av*LPV*sg*KM:null;$('fuAU').textContent=au==null?'':fm(au)+' '+M;
   var df=pre!=null&&dep!=null?dep-pre:null;$('fuDf').textContent=df==null?'':fm(df)+' '+M;
   var ds=df!=null&&au!=null?df-au:null;$('fuDs').textContent=ds==null?'':(ds>0?'+':'')+fm(ds)+' '+M;
   $('fuDp').textContent=ds!=null&&au?(ds>0?'+':'')+(ds/au*100).toFixed(1)+' %':'';
   var fobT=dep!=null?dep/KM/1000:null,li=fobT==null?-1:FU.L.findIndex(function(r){return fobT<=r[0]}),lim=li<0?null:FU.L[li][1]*KM;
   $('fuTb').innerHTML=FU.L.map(function(r,i){var a=i?FU.L[i-1][0]:0;return '<tr'+(i===li?' class="on"':'')+'><td>'+(i===0?'Up to '+r[0]+' t':r[0]===Infinity?'More than '+a+' t':'Between '+a+' t and '+r[0]+' t')+'</td><td>'+r[1].toLocaleString('en-US')+' kg</td></tr>'}).join('');
   $('fuLm').textContent=lim==null?'':fm(lim)+' '+M;var ab=ds!=null&&lim!=null?Math.abs(ds)>lim:null;
   $('fuVd').textContent=ab==null?'':ab?'ABNORMAL':'NORMAL';$('fuVd').className='out'+(ab==null?'':ab?' bad':' ok');$('fuDs').className='out'+(ab==null?'':ab?' bad':' ok');
   S.sg=sg;F.forEach(function(f){S[f]=$(f).value});try{localStorage.setItem(FU.K,JSON.stringify(S))}catch(e){}}
  F.forEach(function(f){$(f).oninput=calc});
  document.querySelectorAll('#fuM button').forEach(function(b){b.onclick=function(){S.m=b.dataset.m;calc()}});
  document.querySelectorAll('#fuV button').forEach(function(b){b.onclick=function(){S.v=b.dataset.v;calc()}});
  $('fuClr').onclick=function(){F.forEach(function(f){$(f).value=''});calc()};
  calc()}};

// ---------- Time Markers: alerts before STD and countdowns; checked on every mBrief page that loads this file ----------
var TM={K:'mb_tm',SK:'mb_tm_std',
 rows:[['s1','Minutes before STD (1)'],['s2','Minutes before STD (2)'],['c1','Countdown (1)'],['c2','Countdown (2)'],['c3','Countdown (3)']],
 get:function(){try{return JSON.parse(localStorage.getItem(TM.K)||'{}')}catch(e){return{}}},
 put:function(o){try{localStorage.setItem(TM.K,JSON.stringify(o))}catch(e){}},
 std:function(){try{var v=localStorage.getItem(TM.SK);if(v)return{t:+v,own:1};var f=JSON.parse(localStorage.getItem('mb_std')||'null');if(f&&f.t)return{t:f.t,no:f.no}}catch(e){}return null},
 at:function(id,m){if(!m||!m.min)return null;if(id.charAt(0)==='s'){var s=TM.std();return s?s.t-m.min*6e4:null}return m.set?m.set+m.min*6e4:null},
 p2:function(n){return String(n).padStart(2,'0')},
 hm:function(t){var d=new Date(t);return TM.p2(d.getUTCHours())+':'+TM.p2(d.getUTCMinutes())+'Z'},
 left:function(ms){var s=Math.round(Math.abs(ms)/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60;return (ms<0?'+':'−')+(h?h+':'+TM.p2(m):m)+':'+TM.p2(s%60)},
 perm:function(){return('Notification' in window)?Notification.permission:'none'},
 html:function(){return '<style>'+
 '.tm{max-width:820px}.tm .nt{color:#f0a641;font:600 14px Inter,-apple-system,system-ui,sans-serif;text-align:center;margin:0 0 12px;line-height:1.45}'+
 '.tm .bx{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:12px}.tm .bh{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}'+
 '.tm .bh b{color:#6fb0ff;font:700 16px Inter,-apple-system,system-ui,sans-serif}.tm .del{background:none;border:0;color:#ff6b5b;font-size:20px;cursor:pointer;padding:2px 6px}'+
 '.tm .rr{display:grid;grid-template-columns:120px minmax(0,1fr) 170px;gap:10px}.tm input{width:100%;box-sizing:border-box;background:var(--card2);color:var(--ink);border:1px solid var(--line);border-radius:9px;padding:11px 12px;font:500 16px Inter,-apple-system,system-ui,sans-serif}.tm input.mn{font:700 17px "JetBrains Mono",ui-monospace,monospace;text-align:center}'+
 '.tm .st{background:color-mix(in srgb,#2f5bd8 22%,var(--card2));border:1px solid var(--line);border-radius:9px;padding:6px 10px;text-align:center;font:700 15px "JetBrains Mono",ui-monospace,monospace;display:flex;flex-direction:column;justify-content:center;min-height:24px}.tm .st small{font:600 12px "JetBrains Mono",ui-monospace,monospace;color:var(--mute)}.tm .st.due{background:#5a1b16;color:#ffb4a8}'+
 '.tm .sd{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;color:var(--mute);font-size:14px}.tm .sd b{color:var(--ink);font:700 16px "JetBrains Mono",ui-monospace,monospace}.tm .sd input{width:110px;font:700 16px "JetBrains Mono",ui-monospace,monospace;text-align:center;padding:7px}.tm .lk{background:none;border:0;color:var(--gold);text-decoration:underline;cursor:pointer;font:600 13px Inter,-apple-system,system-ui,sans-serif}'+
 '.tm .da{width:100%;padding:13px;border-radius:11px;border:1px solid #5a2620;background:#2a1412;color:#ff6b5b;font:800 15px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.06em;cursor:pointer}'+
 '.tm .pm{display:flex;align-items:center;gap:10px;justify-content:center;margin:0 0 12px;font-size:13.5px;color:var(--mute)}'+
 '@media(max-width:620px){.tm .rr{grid-template-columns:90px minmax(0,1fr)}.tm .st{grid-column:1/-1}}'+
 '</style><div class="tm"><div class="nt">Alerts sound and show on screen while mBrief is open on any page. Turn the volume up: the iPad mute switch can silence them.</div>'+
 '<div class="pm" id="tmPm"></div>'+
 '<div class="sd">STD <b id="tmStd">--:--Z</b><span id="tmStdF"></span><input id="tmStdI" inputmode="numeric" maxlength="4" placeholder="HHMM" hidden><button class="lk" id="tmStdE">change</button><button class="lk" id="tmStdR" hidden>use flight STD</button></div>'+
 TM.rows.map(function(r){return '<div class="bx"><div class="bh"><b>'+r[1]+'</b><button class="del" data-d="'+r[0]+'" aria-label="Delete">🗑</button></div><div class="rr"><input class="mn" data-m="'+r[0]+'" inputmode="numeric" placeholder="Minutes"><input data-r="'+r[0]+'" placeholder="Reason (optional)"><div class="st" id="tmS_'+r[0]+'"></div></div></div>'}).join('')+
 '<button class="da" id="tmDA" type="button">DELETE ALL</button></div>'},
 init:function(el){var $=function(i){return document.getElementById(i)},O=TM.get();
  TM.rows.forEach(function(r){var m=O[r[0]]||{};el.querySelector('[data-m="'+r[0]+'"]').value=m.min||'';el.querySelector('[data-r="'+r[0]+'"]').value=m.r||''});
  function save(id){var O=TM.get(),mi=parseInt(el.querySelector('[data-m="'+id+'"]').value,10),rs=el.querySelector('[data-r="'+id+'"]').value,old=O[id]||{};
   if(!mi||mi<1){delete O[id]}else{O[id]={min:mi,r:rs,set:(old.min===mi&&old.set)?old.set:Date.now(),fired:(old.min===mi)?old.fired:0}}
   TM.put(O);draw()}
  el.querySelectorAll('[data-m]').forEach(function(i){i.onchange=function(){save(i.dataset.m)};i.onkeydown=function(e){if(e.key==='Enter')i.blur()}});
  el.querySelectorAll('[data-r]').forEach(function(i){i.oninput=function(){var O=TM.get();if(O[i.dataset.r]){O[i.dataset.r].r=i.value;TM.put(O)}}});
  el.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){var O=TM.get();delete O[b.dataset.d];TM.put(O);el.querySelector('[data-m="'+b.dataset.d+'"]').value='';el.querySelector('[data-r="'+b.dataset.d+'"]').value='';draw()}});
  $('tmDA').onclick=function(){TM.put({});el.querySelectorAll('[data-m],[data-r]').forEach(function(i){i.value=''});draw()};
  $('tmStdE').onclick=function(){var i=$('tmStdI');i.hidden=!i.hidden;if(!i.hidden){i.focus()}};
  $('tmStdI').onkeydown=function(e){if(e.key!=='Enter')return;var s=this.value.replace(/\D/g,'');if(s.length===3)s='0'+s;var h=+s.slice(0,2),m=+s.slice(2);if(s.length!==4||h>23||m>59){this.style.borderColor='#ff5a3c';return}
   var n=Date.now(),b=new Date(n),t=Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),b.getUTCDate(),h,m);if(t-n>12*36e5)t-=864e5;else if(n-t>12*36e5)t+=864e5;
   try{localStorage.setItem(TM.SK,String(t))}catch(e){}this.hidden=true;var O=TM.get();['s1','s2'].forEach(function(k){if(O[k])O[k].fired=0});TM.put(O);draw()};
  $('tmStdR').onclick=function(){try{localStorage.removeItem(TM.SK)}catch(e){}draw()};
  function pm(){var p=TM.perm(),x=$('tmPm');
   x.innerHTML=p==='granted'?'🔔 Notifications on':p==='none'?'Notifications need the mBrief app from the Home Screen icon (iPadOS 16.4 or later).':'🔕 Notifications off <button class="lk" id="tmPmB">Turn on</button>';
   var b=$('tmPmB');if(b)b.onclick=function(){TM.ask(pm)}}
  function draw(){var s=TM.std(),O=TM.get(),n=Date.now();$('tmStd').textContent=s?TM.hm(s.t):'--:--Z';$('tmStdF').textContent=s?(s.own?'(set here)':(s.no?'(flight '+s.no+')':'')):'(open a flight or tap change)';$('tmStdR').hidden=!(s&&s.own);
   TM.rows.forEach(function(r){var m=O[r[0]],a=TM.at(r[0],m),x=$('tmS_'+r[0]);if(!m||a==null){x.innerHTML=m&&r[0].charAt(0)==='s'?'<small>no STD</small>':'';x.className='st';return}
    x.innerHTML=TM.hm(a)+'<small>'+(m.fired?'done':TM.left(a-n))+'</small>';x.className='st'+(a<=n?' due':'')})}
  pm();draw();clearInterval(TM.dt);TM.dt=setInterval(draw,1000);
  if(TM.perm()!=='granted')TM.popup()},
 // the "Notifications off" message, as in the reference app
 popup:function(){if(document.getElementById('tmPop'))return;var p=TM.perm(),d=document.createElement('div');d.id='tmPop';
  d.innerHTML='<style>#tmPop{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px}#tmPop .c{max-width:520px;width:100%;background:#0b0e16;border:1px solid #2b3550;border-radius:24px;box-shadow:0 0 40px rgba(47,91,216,.35);padding:28px 26px 22px;text-align:center;color:#e8ecf5}#tmPop small{display:block;color:#f0a641;font:600 12px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.3em}#tmPop h2{margin:8px 0 10px;font:700 24px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.06em}#tmPop p{color:#a9b2c7;font-size:15.5px;line-height:1.45;margin:0 0 18px}#tmPop button{width:100%;padding:14px;border-radius:14px;border:1px solid #2b3550;background:#12161f;color:#cfd6e4;font:700 15px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.2em;cursor:pointer;margin-top:10px}#tmPop button.on{background:#2f5bd8;border-color:#2f5bd8;color:#fff;letter-spacing:.12em}</style>'+
  '<div class="c"><small>'+(p==='none'?'HOME SCREEN APP':'iPAD SETTINGS')+'</small><h2>NOTIFICATIONS OFF</h2><p>'+(p==='none'?'Open mBrief from its Home Screen icon so time markers can send notifications.':p==='denied'?'Turn Notifications on for mBrief so time markers can reach you: Settings › Notifications › mBrief › Allow Notifications.':'Turn Notifications on for this app so time markers can reach you.')+'</p>'+
  (p==='default'?'<button class="on" id="tmPopY">TURN ON NOTIFICATIONS</button>':'')+'<button id="tmPopX">✕ &nbsp;CLOSE</button></div>';
  document.body.appendChild(d);document.getElementById('tmPopX').onclick=function(){d.remove()};var y=document.getElementById('tmPopY');if(y)y.onclick=function(){TM.ask(function(){d.remove();var b=document.getElementById('tmPm');if(b&&TM.init.pm)TM.init.pm()})}},
 ask:function(cb){try{Notification.requestPermission().then(function(){cb&&cb();location.reload()})}catch(e){cb&&cb()}},
 // ---- alert engine ----
 ac:null,beep:function(){try{var A=TM.ac=TM.ac||new(window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended')A.resume();[0,.35,.7,1.4,1.75,2.1].forEach(function(s){var o=A.createOscillator(),g=A.createGain();o.type='square';o.frequency.value=880;o.connect(g);g.connect(A.destination);g.gain.setValueAtTime(.0001,A.currentTime+s);g.gain.exponentialRampToValueAtTime(.25,A.currentTime+s+.02);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+s+.25);o.start(A.currentTime+s);o.stop(A.currentTime+s+.3)})}catch(e){}},
 show:function(title,body){var d=document.createElement('div');d.className='tmAl';
  d.innerHTML='<style>.tmAl{position:fixed;left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);z-index:210;width:min(520px,92vw);background:#5a1b16;border:2px solid #ff6b5b;border-radius:16px;padding:14px 16px;color:#fff;box-shadow:0 10px 40px rgba(0,0,0,.5);font-family:Inter,-apple-system,system-ui,sans-serif;animation:tmF 1s ease-in-out 4}@keyframes tmF{50%{background:#8a2a20}}.tmAl b{display:block;font-size:17px;letter-spacing:.04em}.tmAl span{display:block;margin-top:4px;color:#ffd7cf;font-size:15px}.tmAl button{margin-top:10px;width:100%;padding:10px;border-radius:10px;border:0;background:#fff;color:#5a1b16;font-weight:800;letter-spacing:.1em;cursor:pointer}</style><b>⏰ '+title+'</b><span>'+body+'</span><button>OK</button>';
  document.body.appendChild(d);d.querySelector('button').onclick=function(){d.remove()}},
 check:function(){var O=TM.get(),n=Date.now(),ch=0;TM.rows.forEach(function(r){var m=O[r[0]],a=TM.at(r[0],m);if(!m||a==null||m.fired)return;
  if(a<=n){m.fired=1;ch=1;if(n-a>5*6e4)return; // missed by more than 5 min (app was closed): don't ring now
   var ttl=r[1].replace(/ \(\d\)/,'')+' · '+TM.hm(a),body=(m.r?m.r.replace(/[<>&]/g,''):(r[0].charAt(0)==='s'?m.min+' min before STD':m.min+' min countdown'));
   TM.beep();TM.show(ttl,body);
   if(TM.perm()==='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(g){g.showNotification('mBrief · '+ttl,{body:body,tag:'tm-'+r[0],requireInteraction:true})}).catch(function(){})}});
  if(ch)TM.put(O)}};
(function(){var u=function(){try{TM.ac=TM.ac||new(window.AudioContext||window.webkitAudioContext)();if(TM.ac.state==='suspended')TM.ac.resume()}catch(e){}};document.addEventListener('pointerdown',u,{once:true});
 if(!window.__tmEng){window.__tmEng=1;setInterval(TM.check,5000);setTimeout(TM.check,800)}})();

// ---------- NADP: noise abatement departure procedures (reference table) ----------
var NADP={html:function(){
 var R=[['1','800*','800*','V<sub>2</sub> + 10-20 kt','MAINTAIN FLAPS TO NOISE END','3000'],
        ['2','800*','800*','V<sub>ZF</sub> (G Dot)','RETRACT FLAPS AFTER ACCEL','3000'],
        ['A','1500','1500','V<sub>2</sub> + 10-20 kt','MAINTAIN FLAPS TO NOISE END','3000'],
        ['B','1000','1000','V<sub>ZF</sub> (G Dot) + 10 kt','RETRACT FLAPS AFTER ACCEL','3000']];
 return '<style>.nd{max-width:900px}.nd .fr{background:#0b0e16;border:10px solid #8b9aab;border-radius:30px;padding:14px 10px 18px;color:#fff}'+
 '.nd table{width:100%;border-collapse:collapse;font-family:Inter,-apple-system,system-ui,sans-serif;text-align:center}'+
 '.nd th{font:500 clamp(15px,2.6vw,26px)/1.05 Inter,-apple-system,system-ui,sans-serif;padding:8px 6px 12px;border-bottom:4px solid #9fb2c6;vertical-align:bottom}.nd th small{display:block;font-size:.5em;margin-top:2px}'+
 '.nd td{padding:12px 6px;font:500 clamp(20px,4vw,40px) "JetBrains Mono",ui-monospace,Menlo,monospace}.nd td+td{border-left:4px solid #9fb2c6}.nd td:first-child{font-family:Inter,-apple-system,system-ui,sans-serif}'+
 '.nd td.sp{font:500 clamp(16px,3vw,30px) Inter,-apple-system,system-ui,sans-serif}.nd td.sp small{display:block;font-size:.42em;letter-spacing:.02em;margin-top:4px}'+
 '.nd tr.u td{font:500 clamp(11px,1.6vw,15px) Inter,-apple-system,system-ui,sans-serif;color:#9fd0ff;padding:10px 6px 0}'+
 '.nd .ft{margin:12px 6px 0;font:500 clamp(13px,2vw,18px) Inter,-apple-system,system-ui,sans-serif}</style>'+
 '<div class="nd"><div class="fr"><table><thead><tr><th>NADP</th><th>THR<br>RED</th><th>ACCEL<small>TOWARDS<br>NOISE SPD</small></th><th>NOISE SPEED<br>&amp; FLAPS</th><th>NOISE<br>END</th></tr></thead><tbody>'+
 '<tr class="u"><td></td><td>AAL</td><td>AAL</td><td></td><td>AAL</td></tr>'+
 R.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td class="sp">'+r[3]+'<small>'+r[4]+'</small></td><td>'+r[5]+'</td></tr>'}).join('')+
 '</tbody></table></div><div class="ft">* OPERATOR RESTRICTIONS MAY APPLY</div></div>'}};

// ---------- US Units: °F/°C and ft/m converters, visibility SM to metres table ----------
var USU={K:'mb_usu',
 html:function(){return '<style>.us{max-width:1000px}.us .cv{display:grid;grid-template-columns:minmax(0,1fr) 46px 60px 46px minmax(0,1fr) 46px;gap:10px;align-items:center;margin-bottom:14px}'+
 '.us input,.us .o{width:100%;box-sizing:border-box;border-radius:11px;padding:11px 12px;font:600 19px "JetBrains Mono",ui-monospace,Menlo,monospace;text-align:center}.us input{background:var(--card2);color:var(--ink);border:1px solid #4d8fe0}.us .o{background:color-mix(in srgb,var(--mute) 16%,transparent);border:1px solid var(--line);min-height:24px}'+
 '.us .u{color:#6fb0ff;font:700 22px Inter,-apple-system,system-ui,sans-serif;text-align:center}.us .sw{width:52px;height:52px;border-radius:50%;border:2px solid #6fb0ff;background:#2f5bd8;color:#fff;font-size:24px;cursor:pointer;justify-self:center}'+
 '.us .cl{display:block;margin:0 0 6px auto;padding:9px 18px;border-radius:20px;border:1px solid #4d8fe0;background:none;color:#6fb0ff;font:800 14px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.14em;cursor:pointer}'+
 '.us h3{text-align:center;color:#6fb0ff;margin:6px 0 12px;font:800 20px Inter,-apple-system,system-ui,sans-serif}'+
 '.us .tb{display:grid;grid-template-columns:1fr 1fr;gap:16px}.us table{width:100%;border-collapse:collapse;font:500 14px "JetBrains Mono",ui-monospace,Menlo,monospace}.us th,.us td{border:1px solid var(--ink);padding:6px 4px;text-align:center}.us th{font:700 13px Inter,-apple-system,system-ui,sans-serif}.us td i{color:var(--gold);font-style:normal;font-weight:700;margin-right:6px}'+
 '.us .nt{margin-top:12px;font-size:13.5px;line-height:1.7}.us .nt i{color:var(--gold);font-style:normal;font-weight:700;margin-right:8px}'+
 '.us .u.x{color:var(--mute);font:500 16px Inter,-apple-system,system-ui,sans-serif}@media(max-width:760px){.us .tb{grid-template-columns:1fr}.us .cv{grid-template-columns:minmax(0,1fr) 40px 52px 40px minmax(0,1fr)}.us .cv .x{display:none}}</style>'+
 '<div class="us"><div class="cv"><input id="usT" inputmode="decimal" placeholder="insert temp"><div class="u" id="usTa">°F</div><button class="sw" id="usTs" aria-label="Swap">⇆</button><div class="u" id="usTb">°C</div><div class="o" id="usTo"></div><div class="u x">unit</div></div>'+
 '<div class="cv"><input id="usA" inputmode="decimal" placeholder="insert alt"><div class="u" id="usAa">ft</div><button class="sw" id="usAs" aria-label="Swap">⇆</button><div class="u" id="usAb">m</div><div class="o" id="usAo"></div><div class="u x">unit</div></div>'+
 '<button class="cl" id="usC">🗑 CLEAR ALL</button><h3>VISIBILITY SM to METERS</h3>'+
 '<div class="tb"><table><tr><th>m</th><th>SM<br>Decimal</th><th>SM<br>Fraction</th><th>ft</th></tr><tr><td>50</td><td>-</td><td>-</td><td>150</td></tr><tr><td>75</td><td>-</td><td>-</td><td>300</td></tr><tr><td>100</td><td>-</td><td>-</td><td>350</td></tr><tr><td>125</td><td>-</td><td>-</td><td>400</td></tr><tr><td>150</td><td>-</td><td>-</td><td>500</td></tr><tr><td>175</td><td>-</td><td>-</td><td>600</td></tr><tr><td><i>c</i>200</td><td>0.13</td><td>1/8</td><td>700</td></tr><tr><td>300</td><td>-</td><td>-</td><td>1000</td></tr><tr><td>350</td><td>-</td><td>-</td><td>1200</td></tr><tr><td>400</td><td rowspan="3">0.25</td><td rowspan="3">1/4</td><td>1300</td></tr><tr><td>450</td><td>1400</td></tr><tr><td>500</td><td>1600</td></tr><tr><td>550</td><td rowspan="3">0.38</td><td rowspan="3">3/8</td><td>1800</td></tr><tr><td>600</td><td>2000</td></tr><tr><td><i>c</i>650</td><td>2200</td></tr><tr><td>750</td><td>0.5</td><td>1/2</td><td>2400</td></tr></table><table><tr><th>m</th><th>SM<br>Decimal</th><th>SM<br>Fraction</th><th>ft</th></tr><tr><td>800</td><td>0.5</td><td>1/2</td><td>2600</td></tr><tr><td>1000</td><td>0.63</td><td>5/8</td><td>3000 to 3200</td></tr><tr><td>1200</td><td>0.75</td><td>3/4</td><td>4000</td></tr><tr><td>1400</td><td rowspan="2">0.88</td><td rowspan="2">7/8</td><td>4500</td></tr><tr><td>1500</td><td rowspan="2">5000</td></tr><tr><td>1600</td><td>1.0</td><td>1</td></tr><tr><td>1800</td><td>1.13 to 1.25</td><td>1 1/8</td><td>6000</td></tr><tr><td>2000</td><td>1.25</td><td>1 1/4</td><td>-</td></tr><tr><td>2400</td><td>1.5</td><td>1 1/2</td><td>-</td></tr><tr><td>2800</td><td>1.75</td><td>1 3/4</td><td>-</td></tr><tr><td>3200</td><td>2.0</td><td>2</td><td>-</td></tr><tr><td>3600</td><td>2.25</td><td>2 1/4</td><td>-</td></tr><tr><td>4000</td><td>2.5</td><td>2 1/2</td><td>-</td></tr><tr><td>4400</td><td>2.75</td><td>2 3/4</td><td>-</td></tr><tr><td>4800</td><td>3.0</td><td>3</td><td>-</td></tr><tr><td>-</td><td>-</td><td>-</td><td>-</td></tr></table></div>'+
 '<div class="nt"><div><i>c</i><b>Note 1:</b> Below 0.25 (1/4) SM no VIS is reported in SM. Above 6000 ft no RVR is reported in ft.</div><div><i>a</i><b>Note 2:</b> For VIS reported as 0.25 (1/4) SM use 1600 ft as equivalent value.</div><div><i>a</i><b>Note 3:</b> For VIS reported as 0.38 (3/8) SM use 2200 ft as equivalent value.</div></div></div>'},
 init:function(el){var $=function(i){return document.getElementById(i)},S={t:0,a:0};try{S=JSON.parse(localStorage.getItem(USU.K)||'')||S}catch(e){}
  var n=function(i){var v=parseFloat(String($(i).value).replace(',','.'));return isNaN(v)?null:v},r1=function(x){return String(Math.round(x*10)/10)};
  function calc(){var t=n('usT'),a=n('usA');$('usTa').textContent=S.t?'°C':'°F';$('usTb').textContent=S.t?'°F':'°C';$('usAa').textContent=S.a?'m':'ft';$('usAb').textContent=S.a?'ft':'m';
   $('usTo').textContent=t==null?'':r1(S.t?t*9/5+32:(t-32)*5/9);$('usAo').textContent=a==null?'':String(Math.round(S.a?a/0.3048:a*0.3048));
   try{localStorage.setItem(USU.K,JSON.stringify(S))}catch(e){}}
  $('usT').oninput=calc;$('usA').oninput=calc;
  $('usTs').onclick=function(){var o=$('usTo').textContent;S.t=S.t?0:1;if(o)$('usT').value=o;calc()};
  $('usAs').onclick=function(){var o=$('usAo').textContent;S.a=S.a?0:1;if(o)$('usA').value=o;calc()};
  $('usC').onclick=function(){$('usT').value='';$('usA').value='';calc()};calc()}};

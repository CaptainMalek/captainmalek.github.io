// mBrief Tools: the list shown in the Tools side menu. Each tool opens tools.html?t=<id>.
window.MB_TOOLS=[
 {id:"time-markers",name:"TIME MARKERS",html:function(){return TM.html()},init:function(el){TM.init(el)}},
 {sep:1},
 {id:"break-calc",name:"BREAK CALCULATOR",html:function(){return BRK.html()},init:function(el){BRK.init(el)}},
 {sep:1},
 {sec:"GRD OPS",c:"var(--gold)"},
 {id:"nadp",name:"NADP",html:function(){return NADP.html()}},
 {id:"fuel-uplift",name:"FUEL UPLIFT",html:function(){return FU.html()},init:function(el){FU.init(el)}},
 {id:"us-units",name:"US UNITS",html:function(){return USU.html()},init:function(el){USU.init(el)}},
 {sep:1},
 {sec:"IN CRZ",c:"var(--gold)"},
 {id:"china-meters",name:"CHINA METERS",html:function(){return CNM.html()}},
 {id:"ifbp-comms",name:"IFBP COMMS",html:function(){return IFBP.html()},init:function(el){IFBP.init(el)}},
 {id:"oca-cont",name:"OCA CONT PROC",html:function(){return OCP.html()}},
 {id:"oca-wx",name:"OCA WX DEV",html:function(){return OWX.html()}},
 {id:"polar-ops",name:"POLAR OPS",html:function(){return POL.html()}},
 {sep:1},
 {sec:"DES / APP",c:"var(--gold)"},
 {id:"holding",name:"HOLDING SPEEDS",html:function(){return HLD.html()}},
 {id:"cold-temp",name:"COLD TEMP CORR",html:function(){return CTC.html()},init:function(el){CTC.init(el)}},
 {id:"alt-corr",name:"ALT CORR",html:function(){return ALC.html()},init:function(el){ALC.init(el)}},
 {id:"us-atis",name:"US ATIS RMK",html:function(){return USR.html()},init:function(el){USR.init(el)}},
];
// Side menu for pages with their own rail (Tools, Logbook): call mbToolsMenu(button)
window.mbToolsMenu=function(btn){
 var cur=new URLSearchParams(location.search).get('t')||'';
 if(!document.getElementById('mbtS')){
  var st=document.createElement('style');
  st.textContent="#mbtS{position:fixed;left:76px;top:0;bottom:0;width:250px;z-index:65;background:var(--card);border-right:1px solid var(--line);box-shadow:8px 0 24px rgba(0,0,0,.25);padding:max(14px,env(safe-area-inset-top)) 10px 14px;transform:translateX(calc(-100% - 120px));visibility:hidden;transition:transform .18s ease,visibility 0s linear .18s;overflow:auto}#mbtS.open{transform:none;visibility:visible;transition:transform .18s ease}"+
  "#mbtS .hd{display:flex;align-items:center;justify-content:space-between;padding:4px 8px 10px}#mbtS .hd b{font:600 11px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}#mbtS .hd button{background:none;border:0;color:var(--mute);font-size:22px;cursor:pointer;line-height:1}"+
  "#mbtS a{display:block;padding:10px 12px;border-radius:10px;color:var(--ink);text-decoration:none;font:500 15px Inter,-apple-system,system-ui,sans-serif}#mbtS a:hover{background:var(--card2)}#mbtS a.on{background:color-mix(in srgb,var(--gold) 18%,transparent);color:var(--gold)}#mbtS .gl{font:600 11px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);padding:8px 12px 4px}#mbtS hr{border:0;border-top:1px solid var(--line);margin:8px 6px}"+
  "#mbtX{position:fixed;inset:0;z-index:64;display:none}#mbtX.on{display:block}";
  document.head.appendChild(st);
  var s=document.createElement('div');s.id='mbtS';var x=document.createElement('div');x.id='mbtX';
  document.body.appendChild(x);document.body.appendChild(s);
  x.onclick=function(){s.classList.remove('open');x.classList.remove('on')};
 }
 var S=document.getElementById('mbtS'),X=document.getElementById('mbtX');
 if(S.classList.contains('open')){S.classList.remove('open');X.classList.remove('on');return}
 var E=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 S.innerHTML='<div class="hd"><b>Tools</b><button aria-label="Close">‹</button></div>'+(MB_TOOLS.length?MB_TOOLS.map(function(t){if(t.sep)return '<hr>';if(t.sec)return '<div class="gl" style="color:'+(t.c||'')+';font-size:12px">'+E(t.sec)+'</div>';return '<a href="tools.html?t='+encodeURIComponent(t.id)+'"'+(t.id===cur?' class="on"':'')+'>'+E(t.name)+'</a>'}).join(''):'<div class="gl">No tools yet</div>');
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
   if(TM.perm()==='granted'&&localStorage.getItem('mb_set_tmnotif')!=='0'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(g){g.showNotification('mBrief · '+ttl,{body:body,tag:'tm-'+r[0],requireInteraction:true})}).catch(function(){})}});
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

// ---------- IFBP COMMS: in-flight broadcast procedure, Africa (FIR outlines approximate, VATSpy; land Natural Earth) ----------
var IFBP={F:[["TRIPOLI","M-131 -343L-29 -343L-24 -340L-16 -317L-18 -314L-17 -308L-18 -305L-19 -302L-17 -293L-17 -200L-25 -200L-25 -195L-68 -220L-131 -220L-131 -233L-127 -235L-131 -243L-132 -242L-136 -245L-138 -246L-140 -245L-142 -246L-142 -248L-144 -249L-144 -253L-149 -262L-148 -264L-145 -265L-146 -273L-144 -279L-145 -283L-145 -290L-149 -302L-145 -303L-142 -307L-142 -311L-143 -315L-141 -317L-139 -317L-137 -321L-131 -324L-131 -343Z",-107,-278],["NIAMEY","M-252 -99L-277 -100L-273 -115L-270 -120L-265 -129L-263 -145L-260 -163L-259 -242L-219 -211L-219 -208L-215 -206L-215 -204L-212 -202L-210 -203L-208 -200L-202 -198L-201 -194L-203 -192L-201 -190L-180 -194L-167 -208L-131 -233L-131 -134L-142 -133L-147 -128L-154 -129L-160 -133L-163 -133L-170 -130L-174 -136L-182 -139L-191 -137L-194 -134L-194 -130L-198 -125L-198 -118L-199 -113L-197 -110L-254 -110L-254 -106L-252 -104L-253 -103L-252 -103L-252 -99Z",-209,-151],["N'DJAMENA","M-131 -220L-68 -220L-25 -195L-25 -157L-29 -158L-33 -157L-35 -155L-34 -152L-37 -148L-36 -147L-39 -146L-39 -143L-37 -142L-42 -138L-40 -134L-43 -131L-44 -128L-43 -126L-41 -127L-39 -126L-39 -124L-38 -120L-37 -121L-38 -116L-36 -114L-34 -114L-34 -112L-35 -109L-28 -99L-29 -93L-30 -90L-29 -90L-30 -87L-23 -87L-24 -84L-24 -83L-18 -82L-17 -80L-125 -80L-125 -84L-120 -88L-120 -94L-117 -95L-116 -100L-115 -102L-113 -110L-110 -113L-109 -113L-105 -115L-106 -117L-105 -122L-106 -124L-109 -124L-110 -131L-113 -137L-116 -137L-117 -135L-120 -135L-123 -131L-126 -131L-131 -134L-131 -220Z",-68,-125],["KHARTOUM","M-17 -220L93 -220L98 -200L76 -130L51 -80L76 -40L27 -40L24 -44L24 -46L21 -47L19 -43L15 -46L12 -43L9 -45L9 -46L7 -46L7 -48L2 -54L1 -57L-5 -61L-5 -62L-7 -64L-5 -66L-8 -68L-8 -70L-14 -74L-16 -76L-15 -78L-18 -82L-24 -84L-23 -87L-30 -87L-29 -90L-30 -90L-29 -93L-28 -99L-35 -109L-34 -112L-34 -114L-36 -114L-38 -116L-37 -121L-38 -120L-39 -124L-39 -126L-41 -127L-43 -126L-44 -128L-43 -131L-40 -134L-42 -138L-37 -142L-39 -143L-39 -146L-36 -147L-37 -148L-34 -152L-35 -155L-33 -157L-29 -158L-25 -157L-25 -200L-17 -200L-17 -220Z",-11,-106],["ASMARA","M98 -200L119 -160L129 -154L137 -128L135 -126L133 -124L132 -125L131 -125L129 -128L127 -128L126 -132L121 -136L118 -141L112 -145L110 -144L107 -146L104 -144L102 -147L101 -145L97 -144L93 -149L90 -141L87 -144L86 -144L85 -143L84 -143L80 -143L98 -200Z",110,-144],["KANO","M-206 -57L-205 -75L-206 -83L-205 -91L-203 -91L-202 -94L-201 -97L-200 -98L-199 -99L-198 -102L-199 -103L-198 -105L-197 -104L-196 -106L-197 -111L-199 -113L-198 -118L-198 -125L-194 -130L-194 -134L-191 -137L-182 -139L-174 -136L-170 -130L-163 -133L-160 -133L-154 -129L-147 -128L-142 -133L-135 -134L-131 -134L-126 -131L-123 -131L-120 -135L-117 -135L-116 -137L-113 -137L-110 -131L-109 -124L-106 -124L-105 -122L-106 -117L-105 -115L-109 -113L-110 -113L-114 -107L-115 -102L-116 -100L-117 -95L-120 -93L-120 -88L-125 -84L-126 -79L-129 -73L-129 -71L-131 -69L-131 -67L-133 -65L-135 -65L-135 -67L-136 -67L-137 -69L-139 -72L-140 -69L-142 -69L-143 -70L-145 -68L-146 -68L-147 -65L-149 -64L-149 -63L-150 -64L-154 -58L-154 -52L-157 -47L-173 -30L-206 -57Z",-153,-98],["ADDIS ABABA","M80 -143L84 -143L85 -143L86 -144L87 -144L90 -141L93 -149L97 -144L101 -145L102 -147L104 -144L107 -146L110 -144L112 -145L118 -141L121 -136L126 -132L130 -125L132 -125L133 -124L134 -125L135 -126L137 -128L145 -122L146 -118L145 -109L141 -115L139 -117L133 -106L140 -94L144 -90L170 -80L178 -80L153 -49L144 -50L139 -48L137 -46L134 -42L128 -42L127 -40L76 -40L51 -80L76 -130L80 -143Z",119,-112],["MOGADISHU","M146 -118L145 -109L141 -115L139 -117L133 -106L140 -94L144 -90L170 -80L178 -80L153 -49L144 -50L139 -48L137 -46L134 -42L128 -42L119 -28L119 8L124 17L127 20L144 20L280 -107L280 -120L208 -120L202 -122L146 -118Z",157,-69],["BRAZZAVILLE","M-173 -30L-157 -47L-154 -52L-154 -58L-150 -64L-149 -63L-149 -64L-147 -65L-146 -68L-145 -68L-143 -70L-142 -69L-140 -69L-139 -72L-137 -69L-136 -67L-135 -67L-135 -65L-133 -65L-131 -67L-131 -69L-130 -71L-129 -71L-129 -73L-127 -75L-125 -80L-17 -80L-15 -78L-16 -76L-14 -74L-8 -70L-8 -68L-5 -66L-7 -64L-5 -62L-5 -61L1 -57L2 -54L4 -50L1 -52L0 -52L-1 -51L-5 -51L-7 -52L-9 -52L-12 -54L-14 -53L-14 -50L-19 -49L-22 -51L-31 -46L-34 -48L-39 -41L-40 -41L-45 -43L-49 -43L-51 -44L-55 -44L-56 -47L-62 -51L-64 -51L-67 -49L-70 -44L-72 -43L-71 -41L-71 -32L-75 -23L-76 -15L-78 -10L-77 -4L-78 -2L-78 5L-83 10L-92 22L-91 32L-94 40L-98 41L-103 48L-107 49L-107 43L-110 45L-112 44L-115 49L-121 44L-125 48L-126 48L-127 51L-154 55L-173 42L-173 -30Z",-81,-36],["KINSHASA","M-13 120L8 120L24 81L26 69L22 63L22 56L20 49L20 44L19 31L16 27L16 24L18 23L18 19L20 15L22 14L23 0L34 -17L32 -40L27 -40L24 -44L24 -46L21 -47L19 -43L15 -46L12 -43L9 -45L9 -46L7 -46L7 -48L1 -52L0 -52L-1 -51L-5 -51L-7 -52L-9 -52L-12 -54L-14 -53L-14 -50L-19 -49L-22 -51L-31 -46L-34 -48L-39 -41L-40 -41L-45 -43L-49 -43L-51 -44L-55 -44L-56 -47L-62 -51L-64 -51L-67 -49L-70 -44L-72 -43L-71 -41L-71 -32L-75 -23L-76 -15L-78 -10L-77 -4L-78 -2L-78 5L-83 10L-92 22L-91 32L-94 40L-98 41L-103 48L-107 49L-107 43L-110 45L-112 44L-115 49L-117 46L-118 47L-120 47L-123 51L-123 57L-126 58L-125 60L-123 61L-119 59L-93 58L-42 73L-42 90L-13 120Z",-39,2],["ENTEBBE","M59 10L33 10L29 11L27 13L25 15L24 13L22 14L22 9L23 0L34 -17L32 -40L60 -40L60 -39L61 -39L61 -38L63 -37L63 -35L63 -32L67 -25L68 -19L67 -16L66 -14L66 -12L64 -11L59 -1L59 10Z",30,-22],["NAIROBI","M127 -40L119 -28L119 8L124 17L127 20L144 20L144 47L104 47L90 35L91 33L91 31L60 10L59 10L59 -1L64 -11L66 -12L66 -14L67 -16L68 -19L67 -24L63 -32L63 -37L61 -38L61 -39L60 -39L60 -40L127 -40Z",87,-6],["DAR ES SALAAM","M19 34L19 31L16 27L16 24L18 23L18 19L22 14L24 13L25 15L27 13L29 11L33 10L60 10L91 31L91 33L90 35L104 47L144 47L144 103L123 110L114 104L108 109L104 112L101 112L97 114L95 113L92 113L91 116L89 117L86 117L85 116L83 116L82 117L78 117L78 116L75 114L73 116L68 116L64 110L65 108L64 100L60 95L59 97L57 96L55 96L46 91L40 89L37 86L34 86L32 82L24 81L26 69L22 63L22 56L20 49L20 44L19 34Z",61,74],["LUANDA","M-173 42L-154 55L-127 51L-126 48L-125 48L-121 44L-118 47L-120 47L-123 51L-123 57L-126 58L-125 60L-123 61L-119 59L-93 58L-42 73L-42 90L-23 110L-34 130L-42 130L-42 162L-41 165L-30 176L-47 180L-49 179L-51 180L-52 180L-57 178L-69 178L-73 174L-111 174L-115 170L-117 170L-122 172L-127 172L-129 172L-144 180L-271 180L-314 200L-314 120L-254 95L-173 59L-173 42Z",-115,116],["LUSAKA","M-42 130L-34 130L-23 110L-13 120L8 120L24 81L32 82L34 86L37 86L40 89L46 91L50 94L52 97L52 96L53 96L54 99L54 101L56 102L56 104L57 106L53 109L54 112L53 114L54 118L53 122L54 123L55 123L54 126L51 127L51 132L50 135L48 136L50 137L49 138L51 140L52 139L53 140L27 150L29 156L23 156L16 159L15 165L7 170L0 180L-3 181L-7 179L-9 180L-11 178L-14 179L-17 176L-19 175L-24 175L-30 176L-41 165L-42 162L-42 130Z",24,132],["LILONGWE","M57 146L53 140L52 139L51 141L49 138L49 137L48 136L50 135L51 132L51 127L54 126L56 124L54 123L53 122L53 114L54 112L53 109L57 106L56 104L56 102L54 101L54 99L53 96L52 96L52 97L51 96L50 94L54 95L55 96L57 96L59 97L60 95L64 100L65 108L64 110L68 116L65 116L63 122L64 134L64 135L67 135L69 137L75 147L76 149L75 152L75 160L73 161L60 159L57 146Z",58,122]],
 html:function(){var W=['10 min before entering an FIR within the IFBP region','Upon entering an IFBP region','As soon as practicable when departing from an aerodrome located within the IFBP region','10 min prior to crossing/joining an ATS route or crossing an airway or waypoint','Every 20 min','Before a change in FL','Upon reaching the intended FL','At any other time necessary'];
 return '<style>.ib{max-width:1100px}.ib .g{display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:18px;align-items:start}.ib ul{margin:0;padding-left:20px;font:600 16px/1.35 Inter,-apple-system,system-ui,sans-serif}.ib li{margin:0 0 14px}'+
 '.ib .mp{background:#141a26;border:1px solid var(--line);border-radius:12px;overflow:hidden}.ib svg{display:block;width:100%;height:auto}.ib .fq{display:inline-block;margin:0 0 12px;padding:8px 14px;border-radius:10px;background:color-mix(in srgb,#f08a24 18%,transparent);color:#f08a24;font:800 18px Inter,-apple-system,system-ui,sans-serif}.ib .fq b{font:800 22px "JetBrains Mono",ui-monospace,monospace;margin-left:6px}'+
 '.ib .ph{margin-top:16px;padding:14px 16px;border:2px solid #f08a24;border-radius:12px;color:#f08a24;font:700 19px/1.45 Inter,-apple-system,system-ui,sans-serif}.ib .ph small{display:block;color:var(--mute);font:600 12px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.12em;margin-bottom:6px}.ib .nt{color:var(--mute);font-size:12px;margin-top:8px}'+
 '@media(max-width:760px){.ib .g{grid-template-columns:1fr}}</style>'+
 '<div class="ib"><div class="fq">IFBP frequency <b>126.900</b></div><div class="g"><div><div class="sh" style="font:800 13px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.12em;color:var(--gold);margin-bottom:10px">BROADCAST</div><ul>'+W.map(function(w){return '<li>'+w+';</li>'}).join('')+'</ul></div>'+
 '<div class="mp"><svg viewBox="-390 -395 720 760" id="ibS"><rect x="-390" y="-395" width="720" height="760" fill="#1d2433"/><path id="ibL" fill="#efe6cf" stroke="#9a8f78" stroke-width="1"/>'+
 IFBP.F.map(function(f){return '<path d="'+f[1]+'" fill="none" stroke="#f08a24" stroke-width="3.5" stroke-linejoin="round"/>'}).join('')+
 IFBP.F.map(function(f){return '<text x="'+f[2]+'" y="'+f[3]+'" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="'+(f[0].length>9?11:13)+'" fill="#e0701c" stroke="#efe6cf" stroke-width="3" paint-order="stroke">'+f[0].replace("'","&#39;")+'</text>'}).join('')+
 '<text x="-250" y="245" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="17" fill="#f08a24">AREA OF APPLICABILITY</text><text x="-250" y="267" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="17" fill="#f08a24">126.900</text></svg></div></div>'+
 '<div class="ph"><small>BROADCAST PHRASEOLOGY</small>“ALL STATIONS, THIS IS (Call Sign) IN THE (FIR), POSITION ___ AT __:__, FL ___, (North/South/East/West-Bound), ON (AWY), ESTIMATING (WPT, or crossing AWY if no WPT) AT __:__. (WPT) NEXT. (Call Sign), FL ___, IN THE (FIR).”</div>'+
 '<div class="nt">FIR outlines are approximate (community data), for orientation only.</div></div>'},
 init:function(el){fetch('lib/world_path.txt').then(function(r){return r.ok?r.text():''}).then(function(p){var l=document.getElementById('ibL');if(l&&p)l.setAttribute('d',p)}).catch(function(){})}};

// ---------- CHINA METERS: metric levels (m) and the feet / FL flown ----------
var CNM={W:[[600, "2000"], [1200, "3900"], [1800, "5900"], [2400, "7900"], [3000, "9800"], [3600, "FL118"], [4200, "FL138"], [4800, "FL157"], [5400, "FL177"], [6000, "FL197"], [6600, "FL217"], [7200, "FL236"], [7800, "FL256"], [8400, "FL276"], [9200, "FL301"], [9800, "FL321"], [10400, "FL341"], [11000, "FL361"], [11600, "FL381"], [12200, "FL401"], [13100, "FL430"]],E:[[900, "3000"], [1500, "4900"], [2100, "6900"], [2700, "8900"], [3300, "FL108"], [3900, "FL128"], [4500, "FL148"], [5100, "FL167"], [5700, "FL187"], [6300, "FL207"], [6900, "FL226"], [7500, "FL246"], [8100, "FL266"], [8900, "FL291"], [9500, "FL311"], [10100, "FL331"], [10700, "FL351"], [11300, "FL371"], [11900, "FL391"], [12500, "FL411"], [13700, "FL449"]],
 html:function(){var c=function(L){return L.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')};
 var card=function(h,s,L){return '<div class="cc"><div class="ch">'+h+'<small>'+s+'</small></div><table><thead><tr><th>METRES</th><th>FT / FL</th></tr></thead><tbody>'+c(L)+'</tbody></table></div>'};
 return '<style>.cn{max-width:760px}.cn .cw{display:grid;grid-template-columns:1fr 1fr;gap:16px}.cn .cc{background:#000;border:1px solid #2a3350;border-radius:16px;overflow:hidden}'+
 '.cn .ch{padding:12px 14px;font:800 15px Inter,-apple-system,system-ui,sans-serif;letter-spacing:.08em;color:var(--gold);border-bottom:1px solid #2a3350;text-align:center}.cn .ch small{display:block;margin-top:2px;color:#9aa3b8;font-weight:600;letter-spacing:.02em;font-size:12px}'+
 '.cn table{width:100%;border-collapse:collapse;font:700 clamp(14px,2.2vw,19px) "JetBrains Mono",ui-monospace,Menlo,monospace;color:#fff}.cn th{font:700 11px Inter,system-ui,sans-serif;letter-spacing:.08em;color:#9aa3b8;padding:8px 14px;text-align:right}'+
 '.cn td{padding:6px 14px;text-align:right;border-top:1px solid #161c2e}.cn tbody tr:nth-child(even) td{background:#0b0f1a}.cn td:last-child{color:var(--gold)}'+
 '.cn .nt{color:var(--mute);font-size:13px;margin-top:12px}@media(max-width:520px){.cn .cw{grid-template-columns:1fr}}</style>'+
 '<div class="cn"><div class="cw">'+card('WESTBOUND','180°–359°',CNM.W)+card('EASTBOUND','000°–179°',CNM.E)+'</div>'+
 '<div class="nt">Metric level assigned by ATC and the altitude / flight level to fly.</div></div>'}};

// ---------- OCA CONT PROC: oceanic in-flight contingency (non-weather) diagram ----------
var OCP={html:function(){
 function T(x,y,lines,o){o=o||{};var s='<text x="'+x+'" y="'+y+'" font-size="'+(o.fs||15)+'" fill="'+(o.c||'#fff')+'" font-weight="'+(o.fw||600)+'"'+(o.a?' text-anchor="'+o.a+'"':'')+'>';
  lines.forEach(function(l,i){s+='<tspan x="'+x+'" dy="'+(i?(o.lh||19):0)+'">'+l+'</tspan>'});return s+'</text>'}
 function B(x,y,lines,o){o=o||{};var s='',yy=y,lh=o.lh||19;lines.forEach(function(it){var a=[].concat(it);s+='<circle cx="'+(x-10)+'" cy="'+(yy-5)+'" r="2.6" fill="#fff"/>'+T(x,yy,a,o);yy+=a.length*lh+(o.gap||4)});return s}
 var blue='#3d8bfd',red='#f0555f';
 var svg='<svg viewBox="0 0 900 760" class="ocs" role="img" aria-label="Oceanic contingency procedure diagram">'+
 '<defs><marker id="ocW" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker>'+
 '<marker id="ocB" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+blue+'"/></marker>'+
 '<marker id="ocw2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>'+
 // cleared route
 '<line x1="150" y1="660" x2="150" y2="150" stroke="#fff" stroke-width="9" marker-end="url(#ocW)"/>'+
 T(150,92,['Cleared','Route'],{a:'middle',fw:700})+
 '<text transform="translate(154 420) rotate(-90)" font-size="10" font-weight="800" fill="#000" text-anchor="middle" letter-spacing="1.5">CLEARED ROUTE</text>'+
 // SLOP
 '<line x1="240" y1="640" x2="240" y2="140" stroke="#fff" stroke-width="2" marker-end="url(#ocw2)"/>'+
 '<text transform="translate(258 400) rotate(-90)" font-size="12" font-weight="800" fill="#fff" text-anchor="middle" letter-spacing="1.5">SLOP</text>'+
 // 5 NM
 '<line x1="162" y1="250" x2="408" y2="250" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 6" marker-start="url(#ocw2)" marker-end="url(#ocw2)"/>'+
 '<rect x="248" y="232" width="74" height="36" fill="#000"/>'+T(285,260,['5NM'],{a:'middle',fs:26,fw:800})+
 // blue offset route
 '<line x1="168" y1="668" x2="378" y2="462" stroke="'+blue+'" stroke-width="9" stroke-dasharray="20 12" marker-end="url(#ocB)"/>'+
 '<text transform="translate(312 500) rotate(-44.5)" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">OFFSET ROUTE (PANS)</text>'+
 '<text transform="translate(340 528) rotate(-44.5)" font-size="11" font-weight="600" fill="#fff" text-anchor="middle">(left or right of cleared route)</text>'+
 '<line x1="420" y1="372" x2="420" y2="148" stroke="'+blue+'" stroke-width="9" stroke-dasharray="20 12" marker-end="url(#ocB)"/>'+
 // diamond
 '<rect x="372" y="372" width="96" height="96" fill="'+red+'" stroke="#fff" stroke-width="3" transform="rotate(45 420 420)"/>'+
 T(420,402,['Pilot elects','to descend','below FL290'],{a:'middle',fs:14,fw:800,lh:17})+
 // 30 deg
 '<path d="M150 570 A100 100 0 0 1 220 600" fill="none" stroke="#fff" stroke-width="2.5" marker-end="url(#ocw2)"/>'+
 T(160,546,['At least'],{fs:17,fw:700})+'<rect x="150" y="582" width="52" height="34" fill="#000"/>'+T(176,610,['30°'],{a:'middle',fs:28,fw:800})+
 // aircraft
 '<g transform="translate(150 700)" fill="#fff"><path d="M0-44c4 0 6 5 6 12v16l38 16v8l-38-8v18l11 9v6l-17-5-17 5v-6l11-9v-18l-38 8v-8l38-16v-16c0-7 2-12 6-12z"/></g>'+
 T(50,640,['Cleared','Level'],{fw:700})+
 // YES branch
 T(398,302,['YES'],{a:'end',fs:28,fw:800})+
 B(458,286,['Parallel offset same direction','Descend below FL290'],{fs:15,gap:2})+
 T(460,112,['When below FL290, establish and','maintain 150m (500ft) vertical offset','when able and proceed as required','until ATC clearance received.'],{fs:15})+
 // NO branch
 T(496,430,['NO'],{fs:28,fw:800})+
 T(546,404,['Establish & maintain 150m (500ft)','vertical offset when able and proceed','as required until ATC clearance','received. [or 300m (1000ft) vertical','offset if above FL410]'],{fs:15})+
 // actions
 B(352,560,['Attempt ATC clearance','Maintain FL if able or minimise','climb/descent rate','Maintain visual & ACAS watch','ACAS in RA mode unless aircraft','operating limitations dictate otherwise','Turn on exterior lights','When able, alert other aircraft on','121.500 or 123.450'].reduce(function(a,l,i){if([2,5,8].indexOf(i)>=0)a[a.length-1]=[].concat(a[a.length-1],l);else a.push(l);return a},[]),{fs:15,gap:3})+
 // legend
 '<rect x="680" y="574" width="206" height="170" rx="6" fill="#000" stroke="#fff" stroke-width="2"/>'+T(783,606,['Legend'],{a:'middle',fs:20,fw:800})+
 '<rect x="702" y="624" width="20" height="20" fill="'+red+'" stroke="#fff" stroke-width="2" transform="rotate(45 712 634)"/>'+T(740,640,['Decision Point'],{fs:13,fw:700})+
 '<line x1="696" y1="676" x2="730" y2="676" stroke="#fff" stroke-width="5"/>'+T(740,681,['ATC Clearance'],{fs:13,fw:700})+
 '<line x1="696" y1="716" x2="730" y2="716" stroke="'+blue+'" stroke-width="5" stroke-dasharray="9 5"/>'+T(740,721,['No ATC Clearance'],{fs:13,fw:700})+
 '</svg>';
 return '<style>.ocp{max-width:980px}.ocp .ob{background:#000;border:2px solid #d9dde6;border-radius:14px;overflow:hidden}.ocp .oh{background:#3a3d44;color:#fff;text-align:center;font:800 clamp(15px,2.2vw,20px) Inter,-apple-system,system-ui,sans-serif;padding:12px 10px;letter-spacing:.02em}.ocp .ocs{display:block;width:100%;height:auto;font-family:Inter,-apple-system,system-ui,sans-serif}</style>'+
 '<div class="ocp"><div class="ob"><div class="oh">SPECIAL PROCEDURES FOR IN-FLIGHT CONTINGENCIES<br>IN OCEANIC AIRSPACE (non-weather)</div>'+svg+'</div></div>'}};

// ---------- OCA WX DEV: NAT HLA / WATRS weather deviation without clearance ----------
var OWX={panel:function(d){
 var teal='#2f9bb0',gold='#e8b21f',green='#45a447',gray='#8b919e',main=d>0?gold:gray;
 function X(x){return d>0?x:900-x}
 function A(a){return d>0?a:(a=='start'?'end':a=='end'?'start':a)}
 function T(x,y,s,o){o=o||{};return '<text x="'+X(x)+'" y="'+y+'" font-size="'+(o.fs||16)+'" font-weight="'+(o.fw||700)+'" fill="'+(o.c||'#e8ecf4')+'" text-anchor="'+A(o.a||'start')+'">'+s+'</text>'}
 function br(y1,y2,x2,c,id){return '<path d="M'+X(200)+' '+y1+' C'+X(265)+' '+y1+','+X(275)+' '+y2+','+X(345)+' '+y2+' L'+X(x2)+' '+y2+'" fill="none" stroke="'+c+'" stroke-width="30" marker-end="url(#'+id+d+')"/>'}
 function mk(id,c){return '<marker id="'+id+d+'" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="2.2" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+c+'"/></marker>'}
 function cloud(cx,cy){var e='<ellipse cx="'+(cx-42)+'" cy="'+(cy+6)+'" rx="38" ry="24"/><ellipse cx="'+(cx+42)+'" cy="'+(cy+6)+'" rx="38" ry="24"/><ellipse cx="'+cx+'" cy="'+(cy-14)+'" rx="44" ry="32"/><ellipse cx="'+cx+'" cy="'+(cy+16)+'" rx="56" ry="20"/>';return '<g fill="#dfe4ec" stroke="#9aa3b8" stroke-width="3">'+e+'</g><g fill="#dfe4ec">'+e+'</g><text x="'+cx+'" y="'+(cy+8)+'" font-size="15" font-weight="700" fill="#1b2233" text-anchor="middle">Severe WX</text>'}
 function v5(y1,y2){return '<line x1="'+X(500)+'" y1="'+y1+'" x2="'+X(500)+'" y2="'+y2+'" stroke="#cfd5e0" stroke-width="1.5" stroke-dasharray="3 3" marker-start="url(#ah'+d+')" marker-end="url(#ah'+d+')"/>'+T(510,(y1+y2)/2+5,'5NM',{fs:14,fw:600})}
 var s='<svg viewBox="0 0 900 350" class="wxs">'+
 '<defs>'+mk('mt',teal)+mk('mm',main)+mk('mg',green)+
 '<marker id="ah'+d+'" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#cfd5e0"/></marker>'+
 '<marker id="al'+d+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10" fill="none" stroke="#e8ecf4" stroke-width="1.6"/></marker></defs>'+
 '<line x1="'+X(20)+'" y1="90" x2="'+X(880)+'" y2="90" stroke="#9aa3b8" stroke-width="1.5" stroke-dasharray="6 5"/>'+
 '<line x1="'+X(20)+'" y1="270" x2="'+X(880)+'" y2="270" stroke="#9aa3b8" stroke-width="1.5" stroke-dasharray="6 5"/>'+
 '<line x1="'+X(330)+'" y1="180" x2="'+X(880)+'" y2="180" stroke="#e8ecf4" stroke-width="2.5" marker-end="url(#al'+d+')"/>'+
 '<line x1="'+X(420)+'" y1="206" x2="'+X(860)+'" y2="206" stroke="#e8ecf4" stroke-width="2.5" stroke-dasharray="22 10" marker-end="url(#al'+d+')"/>'+
 br(180,46,450,teal,'mt')+br(180,314,450,green,'mg')+br(180,130,400,main,'mm')+br(180,230,400,main,'mm')+
 '<line x1="'+X(0)+'" y1="180" x2="'+X(205)+'" y2="180" stroke="'+main+'" stroke-width="32"/>'+
 T(410,52,d>0?'Left':'Right',{a:'middle',fs:17,c:'#fff'})+T(410,320,d>0?'Right':'Left',{a:'middle',fs:17,c:'#fff'})+
 T(150,186,d>0?'Eastbound':'Westbound',{a:'middle',fs:16,c:d>0?'#2a2000':'#fff'})+
 '<g transform="translate('+X(52)+' 180) rotate('+(d>0?90:-90)+') scale(.95)" fill="#fff" stroke="#55607a" stroke-width="1"><path d="M0-44c4 0 6 5 6 12v16l38 16v8l-38-8v18l11 9v6l-17-5-17 5v-6l11-9v-18l-38 8v-8l38-16v-16c0-7 2-12 6-12z"/></g>'+
 T(100,128,'Cleared FL',{fs:15,fw:600})+
 T(545,80,'Descend 300ft',{c:teal})+T(545,114,'Maintain FL',{c:main})+T(545,256,'Maintain FL',{c:main})+T(545,296,'Climb 300ft',{c:green})+
 v5(94,176)+v5(184,266)+cloud(X(690),188)+
 T(850,168,'Cleared Route',{a:'end',fs:14,fw:600})+T(850,230,'SLOP',{a:'end',fs:14,fw:600})+
 '</svg>';return s},
 html:function(){
 var li=function(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'};
 return '<style>.owx{max-width:980px}.owx .in{background:#14607a;color:#e9f6fa;border-radius:14px;padding:14px 18px;font-size:15px;line-height:1.45}.owx .in p{margin:0 0 8px}.owx .in p:last-child{margin:0}'+
 '.owx h3{font:800 20px Inter,-apple-system,system-ui,sans-serif;color:var(--gold);margin:20px 0 6px}.owx h4{font:700 16px Inter,-apple-system,system-ui,sans-serif;margin:8px 0;color:#e8ecf4}'+
 '.owx ul{margin:6px 0 0;padding-left:22px;line-height:1.5;font-size:15px}.owx li{margin:4px 0}.owx .dg{background:#0b1020;border:1px solid #2a3350;border-radius:14px;padding:10px 10px 4px;margin-top:12px}'+
 '.owx .dh{display:flex;align-items:center;gap:10px;font:800 13px Inter,system-ui,sans-serif;letter-spacing:.06em;color:#9aa3b8;padding:2px 6px}.owx .dh b{padding:4px 10px;border-radius:999px;font-size:13px}'+
 '.owx .wxs{display:block;width:100%;height:auto;font-family:Inter,-apple-system,system-ui,sans-serif}.owx .k{color:#2f9bb0;font-weight:700}.owx .g{color:#45a447;font-weight:700}</style>'+
 '<div class="owx"><div class="in"><p>Effective 28 March 2019, revised Weather Deviation and Inflight Contingency Procedures apply in the entire North Atlantic High Level Airspace (NAT HLA) and the New York Oceanic West Atlantic Route System (WATRS) Area, due to the implementation of reduced lateral separation (RLatSM).</p>'+
 '<p>They apply on random routes as well as on the OTS tracks (full and half degree). They are <u>not</u> applicable in any other oceanic airspace.</p><p>For full procedural information, refer to the Lido Route Manual, General Part, RSI North Atlantic.</p></div>'+
 '<h3>Weather Deviation required</h3><h4>Request ATC clearance for weather deviation:</h4>'+
 li(['transmit “WEATHER DEVIATION REQUIRED” via voice: use “PAN-PAN” call as appropriate, or request deviation via CPDLC: use Urgency Message if necessary','comply with the ATC clearance issued, or advise ATC of intentions and execute procedures as per the diagram below','inform ATC when weather deviation is no longer required'])+
 '<h3>Actions to be taken if a revised ATC clearance for weather deviation can’t be obtained:</h3>'+
 '<div class="dg"><div class="dh"><b style="background:#e8b21f;color:#2a2000">EASTBOUND 000°–179°</b></div>'+OWX.panel(1)+'</div>'+
 '<div class="dg"><div class="dh"><b style="background:#8b919e;color:#11151f">WESTBOUND 180°–359°</b></div>'+OWX.panel(-1)+'</div>'+
 li(['for deviations of less than 5NM from the originally cleared route, maintain FL','for deviations greater than or equal to 5NM from the originally cleared route, when the aircraft is approximately 5NM from route, initiate a level change: <span class="k">↓ Descend 300ft</span> or <span class="g">↑ Climb 300ft</span> as per the diagram above','if possible, deviate away from an organised track or route system','alert other aircraft by broadcasting on 121.5 MHz &amp; 123.45 MHz at suitable intervals (A/C ident, FL, position [incl. OTS track or ATS route] and intention)','watch for conflicting traffic both visually and by reference to TCAS','turn on all aircraft exterior lights','when returning to track or route, the aircraft shall be at the assigned FL when it is within approximately 5NM of the centre line','continue to attempt to contact ATC to obtain a clearance'])+
 '</div>'}};

// ---------- POLAR OPS: IRS alignment, TRUE/MAG reference, polar zone diagram ----------
var POL={svg:'<svg viewBox="0 0 900 670" class="pls"><defs><radialGradient id="plg" cx="450" cy="-60" r="900" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#0a14e6"/><stop offset=".82" stop-color="#1b2fb8"/><stop offset="1" stop-color="#5f7288"/></radialGradient><marker id="plA" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#4dff5e"/></marker></defs><rect width="900" height="670" fill="url(#plg)"/><circle cx="450" cy="-60" r="320" fill="#4fb3f7"/><path d="M450 -60L274.0 596.8A680 680 0 0 0 626.0 596.8Z" fill="#4fb3f7"/><circle cx="450" cy="-60" r="300" fill="#fff"/><path d="M450 -60L307.1 584.4A660 660 0 0 0 592.9 584.4Z" fill="#fff"/><g stroke="#9aa7d8" stroke-opacity=".35" stroke-width="1"><line x1="450" y1="-60" x2="1609.1" y2="-370.6"/><line x1="450" y1="-60" x2="1650.0" y2="-60.0"/><line x1="450" y1="-60" x2="1609.1" y2="250.6"/><line x1="450" y1="-60" x2="1489.2" y2="540.0"/><line x1="450" y1="-60" x2="1298.5" y2="788.5"/><line x1="450" y1="-60" x2="1050.0" y2="979.2"/><line x1="450" y1="-60" x2="760.6" y2="1099.1"/><line x1="450" y1="-60" x2="450.0" y2="1140.0"/><line x1="450" y1="-60" x2="139.4" y2="1099.1"/><line x1="450" y1="-60" x2="-150.0" y2="979.2"/><line x1="450" y1="-60" x2="-398.5" y2="788.5"/><line x1="450" y1="-60" x2="-589.2" y2="540.0"/><line x1="450" y1="-60" x2="-709.1" y2="250.6"/><line x1="450" y1="-60" x2="-750.0" y2="-60.0"/><line x1="450" y1="-60" x2="-709.1" y2="-370.6"/><line x1="450" y1="-60" x2="-589.2" y2="-660.0"/><line x1="450" y1="-60" x2="-398.5" y2="-908.5"/><line x1="450" y1="-60" x2="-150.0" y2="-1099.2"/><line x1="450" y1="-60" x2="139.4" y2="-1219.1"/><line x1="450" y1="-60" x2="450.0" y2="-1260.0"/><line x1="450" y1="-60" x2="760.6" y2="-1219.1"/><line x1="450" y1="-60" x2="1050.0" y2="-1099.2"/><line x1="450" y1="-60" x2="1298.5" y2="-908.5"/><line x1="450" y1="-60" x2="1489.2" y2="-660.0"/><circle cx="450" cy="-60" r="200" fill="none"/><circle cx="450" cy="-60" r="400" fill="none"/><circle cx="450" cy="-60" r="600" fill="none"/><circle cx="450" cy="-60" r="800" fill="none"/></g><text x="450" y="70" font-size="30" font-weight="600" fill="#111" text-anchor="middle">Polar Zone</text><path d="M835 215Q700 105 560 120" fill="none" stroke="#4dff5e" stroke-width="2.5" marker-end="url(#plA)"/><circle cx="702" cy="137" r="10" fill="none" stroke="#4dff5e" stroke-width="2.5"/><circle cx="681" cy="131" r="10" fill="none" stroke="#4dff5e" stroke-width="2.5"/><circle cx="712" cy="175" r="13" fill="#9aa0a8" stroke="#fff" stroke-width="1.5"/><text x="712" y="181" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">1</text><circle cx="669" cy="169" r="13" fill="#9aa0a8" stroke="#fff" stroke-width="1.5"/><text x="669" y="175" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">2</text><g transform="translate(835 215) rotate(-51)" stroke="#ffe600" stroke-width="3.5" stroke-linecap="round"><line x1="0" y1="-22" x2="0" y2="22"/><line x1="-20" y1="-4" x2="20" y2="-4"/><line x1="-9" y1="17" x2="9" y2="17"/></g><g font-size="24" font-weight="600" fill="#fff"><text x="770" y="38">N 82°30\'</text><text x="790" y="70">N 82°00\'</text><text x="300" y="392" text-anchor="end">W 120°00\'</text><text x="322" y="428" text-anchor="end">W 117°30\'</text><text x="598" y="392">W 92°30\'</text><text x="618" y="428">W 90°00\'</text><text x="450" y="590" text-anchor="middle" fill="#1b4f9c">N 73°30\'</text><text x="450" y="652" text-anchor="middle">N 73°00\'</text></g></svg>',
 html:function(){var o=function(s){return '<span class="po">'+s+'</span>'},b=function(s){return '<span class="pb">'+s+'</span>'};
 return '<style>.pol{max-width:980px;font-size:17px;line-height:1.5}.pol h3{font:800 20px Inter,-apple-system,system-ui,sans-serif;margin:18px 0 6px;color:#fff}.pol h3:first-child{margin-top:0}.pol p{margin:6px 0}.pol ul{margin:4px 0;padding-left:22px}.pol li{margin:6px 0}'+
 '.pol .po{color:#ff7a2f;font-weight:600}.pol .pb{color:#5cc0ff;font-weight:600}.pol .pd{border-radius:14px;overflow:hidden;border:1px solid #2a3350;margin:14px 0}.pol .pt{background:#1a2238;color:#ff5252;text-align:center;font:800 clamp(15px,2.4vw,24px) Inter,system-ui,sans-serif;padding:8px}'+
 '.pol .pls{display:block;width:100%;height:auto;font-family:Inter,-apple-system,system-ui,sans-serif}.pol ol{padding-left:26px;margin:6px 0}.pol ol>li{margin:10px 0}.pol .ec{margin:6px 0 6px 22px;line-height:1.35}</style>'+
 '<div class="pol"><h3>IRS ALIGNMENT</h3><ul><li>Perform a complete alignment if the departure airport is located between latitudes 2°N and 2°S.</li><li>Beyond 82°N(S), no IRS alignment is possible.</li></ul>'+
 '<h3>TRUE / MAG REFERENCE</h3><p>The ADIRS are able to provide MAG heading (track) between latitudes 82°30\'N and 60°30\'S, except in the vicinity of the magnetic pole.</p>'+
 '<div class="pd"><div class="pt">POLAR OPERATIONS – operations above N78°</div>'+POL.svg+'</div>'+
 '<ol><li>MFD and ND display: '+o('SELECT TRUE NORTH REF')+'</li><li>If MAG reference is still selected:<ul>'+
 '<li>The IRSs automatically revert from MAG to TRUE.</li>'+
 '<li>An indication TRUE appears on the ND and PFD heading scales. The GRID track information appears on the ND.</li>'+
 '<li>An amber caution is triggered on the ECAM:<div class="ec">'+o('NAV EXTREME LATITUDE')+'<br>'+b('NORTH REF SEL......TRUE')+'</div></li>'+
 '<li>The autopilot may disconnect, and the caution '+o('NAV CAPT AND F/O HDG DISCREPANCY')+' (associated with a '+o('CHECK HDG')+' message on the PFD and ND) may be triggered (this happens when the IRS do not reach the polar zone simultaneously).</li></ul></li></ol></div>'}};

// ---------- BREAK CALCULATOR: in-flight rest periods ----------
var BRK={K:'mb_brk',
 ld:function(){try{return Object.assign({s:'',e:'',w:15,p:2,c:4},JSON.parse(localStorage.getItem(BRK.K)||'{}'))}catch(e){return {s:'',e:'',w:15,p:2,c:4}}},
 m:function(v){v=(v||'').replace(/\D/g,'');if(v.length<3)return null;v=v.padStart(4,'0');var h=+v.slice(0,2),n=+v.slice(2);return h<24&&n<60?h*60+n:null},
 f:function(x){x=((Math.round(x)%1440)+1440)%1440;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')},
 d:function(x){return Math.floor(x/60)+':'+String(Math.round(x%60)).padStart(2,'0')},
 html:function(){var st=function(id,l){return '<div class="bf"><label>'+l+'</label><div class="bs"><button data-s="'+id+'" data-d="-1">−</button><output id="bk'+id+'"></output><button data-s="'+id+'" data-d="1">+</button></div></div>'};
 return '<style>.brk{max-width:980px}.brk .bb{background:#000;border:2px solid #9aa3b8;border-radius:16px;padding:14px 16px;margin-bottom:12px}'+
 '.brk .top{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:flex-end;justify-content:space-between}.brk label{display:block;font:800 12px Inter,system-ui,sans-serif;letter-spacing:.04em;color:#cfd5e0;margin-bottom:6px;text-align:center}'+
 '.brk input{width:84px;padding:8px 6px;border-radius:10px;border:0;background:#3a3d44;color:#fff;font:700 18px "JetBrains Mono",ui-monospace,Menlo,monospace;text-align:center}.brk .er{display:flex;align-items:center;gap:8px}.brk .pd{color:#e8b21f;font-weight:700;font-size:14px;min-width:34px}'+
 '.brk .bs{display:flex;align-items:center;gap:8px}.brk .bs button{width:38px;height:38px;border-radius:50%;border:0;background:#3d8bfd;color:#fff;font:700 22px/1 Inter,system-ui,sans-serif;cursor:pointer}.brk .bs button:disabled{background:#5b606b;color:#2a2d33;cursor:default}'+
 '.brk output{min-width:62px;padding:7px 10px;border:2px solid #cfd5e0;border-radius:10px;color:#fff;font:700 19px "JetBrains Mono",ui-monospace,Menlo,monospace;text-align:center}'+
 '.brk .tot{text-align:center}.brk .tot b{display:block;color:#7cf07c;font:800 32px "JetBrains Mono",ui-monospace,Menlo,monospace}.brk .tot span{color:#e8ecf4;font-size:15px}'+
 '.brk .rp{border-color:#5b8fe8;display:grid;grid-template-columns:repeat(3,1fr);text-align:center;position:relative;padding-top:24px}.brk .rp i{position:absolute;left:14px;top:8px;font:800 13px Inter,system-ui,sans-serif;color:#7aa8ff;font-style:normal}'+
 '.brk .rp small{display:block;font:700 12px Inter,system-ui,sans-serif;color:#cfd5e0;letter-spacing:.04em}.brk .rp b{font:800 24px "JetBrains Mono",ui-monospace,Menlo,monospace;color:#fff}.brk .rp .wk b{color:#7cf07c}.brk .ms{color:#9aa3b8;text-align:center;padding:18px}'+
 '.brk .clr{margin-top:6px;background:none;border:1px solid #5b606b;color:#cfd5e0;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer}</style>'+
 '<div class="brk"><div class="bb top"><div class="bf"><label>REST STARTS (UTC)</label><input id="bkS" inputmode="numeric" maxlength="5" placeholder="HHMM"></div>'+
 '<div class="bf"><label>REST ENDS (UTC)</label><div class="er"><input id="bkE" inputmode="numeric" maxlength="5" placeholder="HHMM"><span class="pd" id="bkD"></span></div></div>'+
 st('w','WAKE UP (MIN) BEFORE')+st('p','REST PERIODS')+st('c','CREW')+'</div><div id="bkO"></div><button class="clr" id="bkX">CLEAR</button></div>'},
 init:function(el){var S=BRK.ld(),q=function(i){return el.querySelector('#'+i)},lim={w:[0,60,5],p:[1,6,1],c:[2,6,1]};
  q('bkS').value=S.s;q('bkE').value=S.e;
  function draw(){['w','p','c'].forEach(function(k){q('bk'+k).textContent=S[k];el.querySelector('[data-s="'+k+'"][data-d="-1"]').disabled=S[k]<=lim[k][0];el.querySelector('[data-s="'+k+'"][data-d="1"]').disabled=S[k]>=lim[k][1]});
   localStorage.setItem(BRK.K,JSON.stringify(S));
   var a=BRK.m(S.s),b=BRK.m(S.e),o=q('bkO');
   if(a==null||b==null){q('bkD').textContent='';o.innerHTML='<div class="bb ms">Enter rest start and end times (UTC, HHMM).</div>';return}
   var tot=b-a;if(tot<=0)tot+=1440;q('bkD').textContent=b<=a?'+1 d':'';
   var per=tot/S.p,h='<div class="bb tot"><b>'+BRK.d(tot)+'</b><span>( '+BRK.d(per)+' each period'+(S.c?' · crew '+S.c:'')+' )</span></div>';
   for(var i=0;i<S.p;i++){var s0=a+per*i,e0=a+per*(i+1),wk=e0-S.w;if(wk<s0)wk=s0;
    h+='<div class="bb rp"><i>REST '+(i+1)+'</i><div><small>START</small><b>'+BRK.f(s0)+'</b></div><div class="wk"><small>WAKE UP</small><b>'+BRK.f(wk)+'</b></div><div><small>END</small><b>'+BRK.f(e0)+'</b></div></div>'}
   o.innerHTML=h}
  ['bkS','bkE'].forEach(function(i){q(i).addEventListener('input',function(){S[i=='bkS'?'s':'e']=this.value;draw()})});
  el.querySelectorAll('[data-s]').forEach(function(bt){bt.addEventListener('click',function(){var k=bt.dataset.s,L=lim[k];S[k]=Math.max(L[0],Math.min(L[1],S[k]+L[2]*(+bt.dataset.d)));draw()})});
  q('bkX').addEventListener('click',function(){S={s:'',e:'',w:15,p:2,c:4};q('bkS').value='';q('bkE').value='';draw()});
  draw()}};

// ---------- HOLDING SPEEDS: ICAO holding speeds table ----------
var HLD={html:function(){var s=function(n){return '<sup>('+n+')</sup>'};
 return '<style>.hld{max-width:980px}.hld table{width:100%;border-collapse:collapse;background:#000;color:#fff;font:600 15px Inter,-apple-system,system-ui,sans-serif}.hld th,.hld td{border:1.5px solid #cfd5e0;padding:9px 10px;text-align:center;vertical-align:middle}'+
 '.hld .tt{font-weight:800;font-size:16px;background:#1a2238}.hld th{font-weight:800;color:#e8b21f}.hld td.lv{font-weight:700}.hld td.sp{font:800 16px "JetBrains Mono",ui-monospace,Menlo,monospace;color:#7cf07c}.hld td.sp small{font:600 13px Inter,system-ui,sans-serif;color:#cfd5e0}'+
 '.hld sup{font-size:10px;color:#9aa3b8;margin-left:2px}.hld td.nt{text-align:left;font-weight:500;font-size:14px;line-height:1.45}.hld td.nt b{color:#e8b21f}</style>'+
 '<div class="hld"><table><tr><td class="tt" colspan="3">Holding Speeds – Aircraft Categories A through E (IAS or Mach)</td></tr>'+
 '<tr><th>Levels'+s(1)+'</th><th>Normal Conditions</th><th>Turbulence Conditions</th></tr>'+
 '<tr><td class="lv" rowspan="2">≤ 14000 ft</td><td class="sp">230 KT'+s(2)+'</td><td class="sp">280 KT'+s(3)+'</td></tr>'+
 '<tr><td class="sp">170 KT <small>(CAT A and B aircraft only)</small></td><td class="sp">170 KT <small>(CAT A and B aircraft only)</small></td></tr>'+
 '<tr><td class="lv">&gt; 14000 ft – 20000 ft</td><td class="sp">240 KT'+s(4)+'</td><td class="sp" rowspan="2">280 KT or 0.80 Mach<br><small>whichever is less</small>'+s(3)+'</td></tr>'+
 '<tr><td class="lv">&gt; 20000 ft – 34000 ft</td><td class="sp">265 KT'+s(4)+'</td></tr>'+
 '<tr><td class="lv">&gt; 34000 ft</td><td class="sp">0.83 Mach</td><td class="sp">0.83 Mach</td></tr>'+
 '<tr><td class="nt" colspan="3"><b>Note 1:</b> The levels shown represent altitudes or corresponding flight levels depending on the altimeter setting in use.</td></tr>'+
 '<tr><td class="nt" colspan="3"><b>Note 2:</b> When the holding procedure is followed by the initial segment of an IAP promulgated at a speed higher than 230 KT, the holding should also be promulgated at this higher speed wherever possible.</td></tr>'+
 '<tr><td class="nt" colspan="3"><b>Note 3:</b> The speed of 280 KT (0.80 Mach) reserved for turbulence conditions shall be used for holding only after prior clearance with ATC, unless the relevant publications indicate that the holding area can accommodate aircraft flight at these high holding speeds.</td></tr>'+
 '<tr><td class="nt" colspan="3"><b>Note 4:</b> Wherever possible, 280 KT should be used for holding procedures associated with airway route structures.</td></tr></table></div>'}};

// ---------- COLD TEMP CORR: ICAO cold temperature altitude correction table + interpolating calculator ----------
var CTC={K:'mb_ctc',H:[200,300,400,500,1000,2000,3000,4000,5000],T:[0,-10,-20,-30,-40,-50],
 V:[[20,20,30,40,50,60],[20,30,50,60,80,90],[30,40,60,80,100,120],[30,50,70,100,120,150],[60,100,140,190,240,300],[120,200,280,380,480,590],[170,290,420,570,720,890],[230,390,570,760,970,1190],[280,490,710,950,1210,1500]],
 // correction at height h (ft AAL) and temperature t (°C): bilinear interpolation, 0 at 0 ft, linear extrapolation past 5000 ft and -50 °C
 corr:function(h,t){var H=[0].concat(CTC.H),V=[[0,0,0,0,0,0]].concat(CTC.V),T=CTC.T;
  function seg(a,x){for(var i=0;i<a.length-2;i++)if(x<=a[i+1])return i;return a.length-2}
  var tt=Math.min(0,t),j=seg(T.map(function(v){return -v}),-tt),fj=(T[j]-tt)/(T[j]-T[j+1]);
  var i=seg(H,h),fi=(h-H[i])/(H[i+1]-H[i]);
  var r=function(k){return V[k][j]+(V[k][j+1]-V[k][j])*fj};
  return {c:Math.max(0,r(i)+(r(i+1)-r(i))*fi),i:i-1,j:j,fi:fi,fj:fj,ex:h>5000||t<-50}},
 html:function(){
  var th=CTC.T.map(function(t){return '<th>'+t+' °C</th>'}).join(''),
      rows=CTC.H.map(function(h,i){return '<tr><td class="hh">'+h.toLocaleString('en').replace(',',' ')+' ft</td>'+CTC.V[i].map(function(v,j){return '<td data-c="'+i+'-'+j+'">'+v+'</td>'}).join('')+'</tr>'}).join('');
  return '<style>.ctc{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,1fr);gap:18px;max-width:1100px;align-items:start}@media(max-width:820px){.ctc{grid-template-columns:1fr}}'+
  '.ctc h3{font:800 17px Inter,-apple-system,system-ui,sans-serif;margin:0 0 4px;color:#fff}.ctc .sm{color:#9aa3b8;font-size:13px;margin:0 0 8px}.ctc table{width:100%;border-collapse:collapse;background:#000;font:600 14px "JetBrains Mono",ui-monospace,Menlo,monospace;color:#fff}'+
  '.ctc th,.ctc td{border:1.5px solid #cfd5e0;padding:6px 6px;text-align:center;white-space:nowrap}.ctc th[rowspan]{white-space:normal}.ctc th{font:800 12px Inter,system-ui,sans-serif;color:#e8b21f}.ctc td.hh{font-weight:800;text-align:left}.ctc td.on{background:#3d8bfd;color:#fff}'+
  '.ctc ul{margin:6px 0;padding-left:20px;font-size:14px;line-height:1.5}.ctc p{font-size:14px;line-height:1.5;margin:6px 0}.ctc h4{font:800 14px Inter,system-ui,sans-serif;margin:14px 0 2px;color:#e8b21f}'+
  '.ctc .calc{background:#000;border:2px solid #9aa3b8;border-radius:18px;padding:16px 18px;position:sticky;top:12px}.ctc .calc h3{text-align:center;margin-bottom:12px}.ctc label{display:block;font:700 13px Inter,system-ui,sans-serif;color:#cfd5e0;margin:10px 0 5px}'+
  '.ctc input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:0;background:#3a3d44;color:#fff;font:700 17px "JetBrains Mono",ui-monospace,Menlo,monospace}.ctc input::placeholder{color:#9aa3b8;font:500 14px Inter,system-ui,sans-serif}'+
  '.ctc .tg{display:flex;gap:6px;margin-top:6px}.ctc .tg button{flex:1;padding:7px;border-radius:9px;border:1px solid #5b606b;background:none;color:#cfd5e0;font-weight:700;cursor:pointer}.ctc .tg button.on{background:#3d8bfd;border-color:#3d8bfd;color:#fff}'+
  '.ctc .go{width:100%;margin-top:14px;padding:12px;border:0;border-radius:12px;background:#2f5be0;color:#fff;font:800 16px Inter,system-ui,sans-serif;cursor:pointer}.ctc .res{margin-top:14px;border-top:1px solid #2a3350;padding-top:12px;font-size:14px;color:#cfd5e0;line-height:1.55}'+
  '.ctc .res b.big{display:block;font:800 30px "JetBrains Mono",ui-monospace,Menlo,monospace;color:#7cf07c;text-align:center;margin:4px 0}.ctc .res .k{display:flex;justify-content:space-between}.ctc .res .k span:last-child{color:#fff;font-weight:700}.ctc .wn{color:#ffb547;margin-top:6px}</style>'+
  '<div class="ctc"><div><h3>COLD TEMPERATURE ALTITUDE CORRECTIONS</h3><p class="sm">Use the ICAO correction table below, or refer to the FCOM / ATMO module interface (low altitude temperature corrections).</p>'+
  '<table><tr><th rowspan="2">Above aerodrome level (AAL)</th><th colspan="6">Airport temperature · correction in ft</th></tr><tr>'+th+'</tr>'+rows+'</table>'+
  '<h4>Apply corrections to</h4><ul><li>MEA / MSA</li><li>Altitude constraints during the approach or missed approach</li><li>FAF / FAP altitude</li><li>Step-down altitudes during approach WITHOUT vertical guidance</li><li>Altitude checks during final approach</li><li>BAROMETRIC MINIMA, i.e. MDA(H) or DA(H) for CAT I ILS approach</li></ul>'+
  '<p>Do not apply corrections when the aircraft is under radar vector; however, the flight crew must confirm that ATC has the responsibility to provide corrected altitudes or flight levels.</p>'+
  '<h4>FLS BEAM</h4><p>The virtual FLS beam is corrected for temperature below ISA thanks to the ground temperature entered in the APPR panel of the FMS ACTIVE/PERF page. The FMS trajectory is not.</p>'+
  '<h4>ILS / GLS BEAM</h4><p>The ILS/GLS beam is not affected by the temperature.</p></div>'+
  '<div class="calc"><h3>ALTITUDE CALCULATOR</h3>'+
  '<label>AIRPORT ELEVATION (ft)</label><input id="ctE" inputmode="numeric" placeholder="Enter airport elevation (ft)">'+
  '<label>ALTITUDE TO CORRECT (ft)</label><div class="tg" id="ctM"><button data-m="alt">ALTITUDE (AMSL)</button><button data-m="hgt">HEIGHT (AAL)</button></div><input id="ctA" inputmode="numeric" placeholder="Enter altitude to correct (ft)" style="margin-top:6px">'+
  '<label>AMBIENT TEMPERATURE</label><div class="tg" id="ctU"><button data-u="C">°C</button><button data-u="F">°F</button></div><input id="ctT" inputmode="text" placeholder="Enter airport temperature" style="margin-top:6px">'+
  '<button class="go" id="ctG">CALCULATE</button><div class="res" id="ctR"></div></div></div>'},
 init:function(el){var q=function(i){return el.querySelector('#'+i)},S;try{S=JSON.parse(localStorage.getItem(CTC.K)||'{}')}catch(e){S={}}S=Object.assign({e:'',a:'',t:'',m:'alt',u:'C'},S);
  q('ctE').value=S.e;q('ctA').value=S.a;q('ctT').value=S.t;
  function tg(){el.querySelectorAll('#ctM button').forEach(function(b){b.classList.toggle('on',b.dataset.m==S.m)});el.querySelectorAll('#ctU button').forEach(function(b){b.classList.toggle('on',b.dataset.u==S.u)});
   q('ctA').placeholder=S.m=='alt'?'Enter altitude to correct (ft)':'Enter height above airport (ft)';q('ctE').disabled=false}
  function num(v){v=String(v).replace(',','.').replace(/[^\d.\-]/g,'');return v===''||isNaN(+v)?null:+v}
  function go(){S.e=q('ctE').value;S.a=q('ctA').value;S.t=q('ctT').value;localStorage.setItem(CTC.K,JSON.stringify(S));
   el.querySelectorAll('td.on').forEach(function(c){c.classList.remove('on')});
   var e=num(S.e),a=num(S.a),t=num(S.t),R=q('ctR');
   if(a==null||t==null||(S.m=='alt'&&e==null)){R.innerHTML='Fill in '+(S.m=='alt'?'elevation, altitude':'height')+' and temperature.';return}
   var tc=S.u=='F'?(t-32)*5/9:t,h=S.m=='alt'?a-e:a;
   if(h<=0){R.innerHTML='<div class="wn">The altitude to correct is at or below the airport elevation (height '+Math.round(h)+' ft). Check the numbers, or switch to HEIGHT (AAL) if you entered a height.</div>';return}
   if(tc>=0){R.innerHTML='<div class="k"><span>Height AAL</span><span>'+Math.round(h)+' ft</span></div><div class="k"><span>Temperature</span><span>'+tc.toFixed(1)+' °C</span></div><b class="big">No correction</b>Temperature is 0 °C or warmer: the table gives no correction.';return}
   var r=CTC.corr(h,tc),cr=Math.ceil(r.c/10)*10,base=S.m=='alt'?a:a;
   [[r.i,r.j],[r.i,r.j+1],[r.i+1,r.j],[r.i+1,r.j+1]].forEach(function(p){var c=el.querySelector('td[data-c="'+p[0]+'-'+p[1]+'"]');if(c)c.classList.add('on')});
   R.innerHTML='<div class="k"><span>Height AAL</span><span>'+Math.round(h)+' ft</span></div><div class="k"><span>Temperature</span><span>'+tc.toFixed(1)+' °C</span></div>'+
    '<div class="k"><span>Correction (interpolated)</span><span>+'+r.c.toFixed(0)+' ft</span></div><div class="k"><span>Rounded up</span><span>+'+cr+' ft</span></div>'+
    '<b class="big">'+(base+cr).toLocaleString('en')+' ft</b><div style="text-align:center">corrected '+(S.m=='alt'?'altitude':'height (AAL)')+'</div>'+
    (r.ex?'<div class="wn">Outside the table ('+(h>5000?'above 5000 ft AAL':'')+(h>5000&&tc<-50?', ':'')+(tc<-50?'colder than −50 °C':'')+'): value extrapolated, use with care.</div>':'')}
  el.querySelectorAll('#ctM button').forEach(function(b){b.onclick=function(){S.m=b.dataset.m;tg();go()}});
  el.querySelectorAll('#ctU button').forEach(function(b){b.onclick=function(){S.u=b.dataset.u;tg();go()}});
  q('ctG').onclick=go;['ctE','ctA','ctT'].forEach(function(i){q(i).addEventListener('keydown',function(ev){if(ev.key=='Enter')go()})});
  tg();if(S.a)go()}};

// ---------- ALT CORR: altimetry calculator (true / pressure / density altitude) with schematic ----------
// True alt = indicated + (indicated − elevation) × 4 ft / 1000 ft / °C × (OAT − ISA at elevation)
// Pressure alt = indicated + (1013.25 − QNH) × 27 ft  (inHg: (29.92 − QNH) × 1000 ft)
// Density alt = pressure alt + 120 × (OAT − ISA at pressure alt)
var ALC={K:'mb_alc',
 calc:function(e,ind,q,qu,t,tu){var oat=tu=='F'?(t-32)*5/9:t,pa=qu=='inHg'?ind+(29.92-q)*1000:ind+(1013.25-q)*27,
  dT=oat-(15-2*e/1000),corr=(ind-e)*0.004*dT,ta=ind+corr,da=pa+120*(oat-(15-2*pa/1000));return {ta:ta,pa:pa,da:da,corr:corr,oat:oat}},
 fmt:function(x){return Math.round(x).toLocaleString('en')},
 drum:function(v){v=Math.max(0,Math.round(v));var th=Math.floor(v/1000),hu=Math.floor(v%1000/100),tn=v%100,lo=Math.floor(tn/20)*20,hi=(lo+20)%100;
  var p=function(n){return String(n).padStart(2,'0')};
  return '<svg viewBox="0 0 240 130" class="adr"><rect x="4" y="22" width="150" height="86" fill="#000" stroke="#ffd400" stroke-width="4"/><rect x="146" y="4" width="90" height="122" fill="#000" stroke="#ffd400" stroke-width="4"/><rect x="148" y="24" width="10" height="82" fill="#000"/>'+
  '<line x1="14" y1="65" x2="228" y2="65" stroke="#666" stroke-width="1"/><text x="'+(th>=10?40:70)+'" y="96" font-size="80" font-weight="800" fill="#4dd35a" text-anchor="middle">'+th+'</text>'+
  '<text x="128" y="84" font-size="44" font-weight="800" fill="#4dd35a" text-anchor="middle">'+hu+'</text>'+
  '<text x="192" y="52" font-size="40" font-weight="800" fill="#4dd35a" text-anchor="middle">'+p(hi)+'</text><text x="192" y="110" font-size="40" font-weight="800" fill="#4dd35a" text-anchor="middle">'+p(lo)+'</text></svg>'},
 rep:function(ind,r){var c=Math.round(r.corr),cold=c<0,abs=Math.abs(c),pl='<g><path d="M8 4 C8 -4 20 -8 34 -8 L150 -8 C166 -8 178 -2 182 4 C178 10 166 14 150 14 L30 14 C16 14 8 10 8 4Z" fill="#fff"/><path d="M14 -6 L2 -40 L16 -40 L42 -8Z" fill="#fff"/><path d="M4 -2 L-10 -6 L-8 2 L12 4Z" fill="#e2e6ee"/><path d="M70 8 L112 30 L124 30 L104 8Z" fill="#d7dbe3"/><rect x="88" y="16" width="22" height="9" rx="4" fill="#c5cad4"/><path d="M166 -4 L176 -2 L178 2 L166 2Z" fill="#1b2233"/><g fill="#7d8494">'+[40,52,64,76,88,100,112,124,136,148].map(function(x){return '<rect x="'+x+'" y="-3" width="5" height="4" rx="1"/>'}).join('')+'</g></g>';
  var yI=cold?140:250,yT=yI+(cold?1:-1)*Math.min(cold?110:150,30+abs*0.25),lY=cold?yI-34:yI+10,tY=cold?yT+46:yI+62;
  return '<svg viewBox="0 0 460 340" class="ars"><text x="230" y="26" font-size="17" font-weight="600" fill="#e8ecf4" text-anchor="middle">True Altitude vs Indicated Altitude</text>'+
  '<line x1="20" y1="'+yI+'" x2="440" y2="'+yI+'" stroke="#3d6fd8" stroke-width="2.5"/><rect x="24" y="'+lY+'" width="178" height="26" rx="6" fill="#111827"/><text x="34" y="'+(lY+18)+'" font-size="14" fill="#e8ecf4">Indicated Alt: '+ALC.fmt(ind)+' ft</text>'+
  (abs?'<line x1="270" y1="'+yI+'" x2="270" y2="'+(yT-(cold?6:-6))+'" stroke="#ff4d4d" stroke-width="2.5"/><path d="M262 '+(yT-(cold?12:-12))+' L270 '+yT+' L278 '+(yT-(cold?12:-12))+'Z" fill="#ff4d4d"/>'+
   '<rect x="170" y="'+((yI+yT)/2-15)+'" width="88" height="30" rx="7" fill="#1d3b78"/><text x="214" y="'+((yI+yT)/2+6)+'" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">'+(c>0?'+':'−')+abs+' ft</text>':'')+
  '<g transform="translate(285 '+(yT-4)+') scale(.85)">'+pl+'</g>'+
  '<text x="230" y="'+tY+'" font-size="15" font-weight="700" fill="#e8ecf4" text-anchor="middle">TRUE ALTITUDE: '+ALC.fmt(r.ta)+' ft</text><text x="230" y="'+(tY+20)+'" font-size="14" fill="#cfd5e0" text-anchor="middle">(Pressure Altitude: '+ALC.fmt(r.pa)+' ft)</text></svg>'},
 html:function(){var f=function(id,l,ph){return '<label>'+l+'</label><input id="'+id+'" inputmode="decimal" placeholder="'+ph+'">'};
 return '<style>.alc{display:grid;grid-template-columns:minmax(260px,1fr) minmax(0,1.15fr);gap:18px;max-width:1100px;background:#000;border:2px solid #4a4f5a;border-radius:22px;padding:18px 20px}@media(max-width:820px){.alc{grid-template-columns:1fr}}'+
 '.alc h3{text-align:center;font:800 18px Inter,-apple-system,system-ui,sans-serif;color:#fff;margin:0 0 10px}.alc label{display:block;font:600 14px Inter,system-ui,sans-serif;color:#cfd5e0;margin:12px 0 6px}'+
 '.alc input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:0;background:#4a4d54;color:#fff;font:700 18px "JetBrains Mono",ui-monospace,Menlo,monospace}.alc input::placeholder{color:#9aa3b8;font:500 15px Inter,system-ui,sans-serif}'+
 '.alc .tg{display:flex;justify-content:flex-end;gap:6px;margin-top:8px}.alc .tg button{padding:6px 14px;border-radius:999px;border:1px solid #5b606b;background:none;color:#cfd5e0;font-weight:700;cursor:pointer}.alc .tg button.on{background:#3d8bfd;border-color:#3d8bfd;color:#fff}'+
 '.alc .go{width:100%;margin-top:18px;padding:13px;border:1px solid #3d6fd8;border-radius:12px;background:linear-gradient(90deg,#0d2260,#2f6bd0);color:#fff;font:800 17px Inter,system-ui,sans-serif;cursor:pointer}'+
 '.alc .rw{display:flex;justify-content:space-between;align-items:center;background:#0b0d12;border-radius:12px;padding:12px 14px;margin-top:10px;color:#e8ecf4;font-size:15px}.alc .rw b{font:800 20px "JetBrains Mono",ui-monospace,Menlo,monospace;color:#fff}'+
 '.alc .rs{margin-top:12px;margin-left:auto;display:block;padding:9px 18px;border-radius:10px;border:1px solid #3d6fd8;background:#0d2260;color:#fff;font-weight:800;cursor:pointer}'+
 '.alc .pane{background:#07080b;border-radius:16px;padding:12px;min-height:420px;display:flex;flex-direction:column}.alc .ph{margin:auto;text-align:center;color:#9aa3b8;line-height:1.6}.alc .ars,.alc .adr{display:block;width:100%;height:auto;font-family:Inter,-apple-system,system-ui,sans-serif}.alc .adr{max-width:240px;margin:6px auto 0}'+
 '.alc .ov{background:#0b0d12;border-radius:12px;padding:12px 16px;margin-top:10px;font:800 17px Inter,system-ui,sans-serif;color:#e8ecf4}.alc .ov span{display:block;color:#ff5252}.alc .ov span.ok{color:#7cf07c}.alc .ap{text-align:center;font:800 16px Inter,system-ui,sans-serif;color:#fff;margin-top:16px}.alc .apv{text-align:center;color:#cfd5e0;font-size:18px;margin-top:4px}.alc .apn{text-align:center;color:#9aa3b8;font-size:12px;margin-top:2px}</style>'+
 '<div class="alc"><div><h3>ALTIMETRY CALCULATOR</h3>'+f('alE','AD ELEVATION (ft)','Enter AD elevation (ft)')+f('alI','INDICATED ALTITUDE (ft MSL)','Enter indicated altitude (ft MSL)')+
 f('alQ','QNH','Enter QNH')+'<div class="tg" id="alQU"><button data-v="hPa">hPa</button><button data-v="inHg">inHg</button></div>'+
 f('alT','OAT','Enter OAT')+'<div class="tg" id="alTU"><button data-v="C">°C</button><button data-v="F">°F</button></div>'+
 '<button class="go" id="alG">CALCULATE</button><div id="alR"></div></div>'+
 '<div><h3>REPRESENTATION</h3><div class="pane" id="alP"><div class="ph">Tap CALCULATE<br>to show the graphic</div></div></div></div>'},
 init:function(el){var q=function(i){return el.querySelector('#'+i)},S;try{S=JSON.parse(localStorage.getItem(ALC.K)||'{}')}catch(e){S={}}S=Object.assign({e:'',i:'',q:'',t:'',qu:'hPa',tu:'C'},S);
  q('alE').value=S.e;q('alI').value=S.i;q('alQ').value=S.q;q('alT').value=S.t;
  function tg(){el.querySelectorAll('#alQU button').forEach(function(b){b.classList.toggle('on',b.dataset.v==S.qu)});el.querySelectorAll('#alTU button').forEach(function(b){b.classList.toggle('on',b.dataset.v==S.tu)});
   q('alQ').previousElementSibling.textContent='QNH ('+S.qu+')';q('alT').previousElementSibling.textContent='OAT (°'+S.tu+')'}
  function num(v){v=String(v).replace(',','.').replace(/[^\d.\-]/g,'');return v===''||isNaN(+v)?null:+v}
  function go(){S.e=q('alE').value;S.i=q('alI').value;S.q=q('alQ').value;S.t=q('alT').value;localStorage.setItem(ALC.K,JSON.stringify(S));
   var e=num(S.e),i=num(S.i),qq=num(S.q),t=num(S.t);
   if([e,i,qq,t].some(function(v){return v==null})){q('alR').innerHTML='<div class="rw">Fill in all four fields.</div>';return}
   if(S.qu=='hPa'&&qq<100&&qq>25){S.qu='inHg';tg()}
   var r=ALC.calc(e,i,qq,S.qu,t,S.tu),c=Math.round(r.corr),need=i-c;
   q('alR').innerHTML='<div class="rw"><span>TRUE ALTITUDE (est.)</span><b>'+Math.round(r.ta)+'</b></div><div class="rw"><span>Pressure Altitude</span><b>'+Math.round(r.pa)+'</b></div><div class="rw"><span>Density Altitude</span><b>'+Math.round(r.da)+'</b></div><button class="rs" id="alX">RESET</button>';
   q('alX').onclick=function(){S={e:'',i:'',q:'',t:'',qu:S.qu,tu:S.tu};['alE','alI','alQ','alT'].forEach(function(k){q(k).value=''});localStorage.setItem(ALC.K,JSON.stringify(S));q('alR').innerHTML='';q('alP').innerHTML='<div class="ph">Tap CALCULATE<br>to show the graphic</div>'};
   q('alP').innerHTML=ALC.rep(i,r)+'<div class="ov">ALTITUDE INDICATOR WILL'+(c<0?'<span>OVERREAD BY '+(-c)+' ft</span>':c>0?'<span class="ok">UNDERREAD BY '+c+' ft</span>':'<span class="ok">READ TRUE (ISA)</span>')+'</div>'+
    '<div class="ap">ACTUAL ALTIMETER \'PICTURE\'</div>'+ALC.drum(need)+'<div class="apv">'+ALC.fmt(need)+' ft</div><div class="apn">indicated altitude needed for a true altitude of '+ALC.fmt(i)+' ft</div>'}
  el.querySelectorAll('#alQU button').forEach(function(b){b.onclick=function(){S.qu=b.dataset.v;tg()}});
  el.querySelectorAll('#alTU button').forEach(function(b){b.onclick=function(){S.tu=b.dataset.v;tg()}});
  q('alG').onclick=go;['alE','alI','alQ','alT'].forEach(function(k){q(k).addEventListener('keydown',function(ev){if(ev.key=='Enter')go()})});
  tg();if(S.i)go()}};

// ---------- US ATIS RMK: decoder for US METAR/ATIS remark groups (FMH-1 / AIM 7-1) ----------
var USR={K:'mb_usr',
 CL:[['no Cl clouds','Cu humilis / fractus','Cu mediocris / congestus','Cb calvus','Sc cumulogenitus','Sc (not cumulogenitus)','St nebulosus / fractus','St fr / Cu fr of bad weather','Cu + Sc at different levels','Cb capillatus (anvil)'],
     ['no Cm clouds','As translucidus','As opacus or Ns','Ac translucidus, one level','Ac patches, changing','Ac in bands / invading sky','Ac cumulogenitus','Ac double layer or with As / Ns','Ac castellanus / floccus','Ac of a chaotic sky'],
     ['no Ch clouds','Ci fibratus / uncinus','Ci spissatus / castellanus','Ci spissatus cumulonimbogenitus','Ci uncinus invading sky','Ci / Cs in bands, below 45°','Ci / Cs in bands, above 45°','Cs covering whole sky','Cs not invading, not covering sky','Cc (cirrocumulus)']],
 TEND:['increasing, then decreasing (net higher or same)','increasing, then steady or increasing more slowly (net higher)','increasing steadily or unsteadily (net higher)','decreasing or steady then increasing, or increasing more rapidly (net higher)','steady (same as 3 h ago)','decreasing, then increasing (net lower or same)','decreasing, then steady or decreasing more slowly (net lower)','decreasing steadily or unsteadily (net lower)','steady or increasing then decreasing, or decreasing more rapidly (net lower)'],
 t:function(s){if(!/^[01]\d{3}$/.test(s))return null;var v=+s.slice(1)/10;return (s[0]=='1'?-v:v).toFixed(1)+' °C'},
 inch:function(v,d){return (v/d).toFixed(d==10?1:2)+' in ('+Math.round(v/d*25.4)+' mm)'},
 G:[
  {g:'SLP',n:3,ph:'ppp',ex:'982',d:'sea-level pressure — 3 digits',f:function(s){if(s=='NO')return 'not available';var p=+s,h=(p<500?1000+p/10:900+p/10);return h.toFixed(1)+' hPa ('+(h*0.02953).toFixed(2)+' inHg)'}},
  {g:'4/',n:3,ph:'sss',ex:'021',d:'snow depth on ground — 3 digits',f:function(s){return +s+' in ('+Math.round(+s*2.54)+' cm)'}},
  {g:'6',n:4,ph:'RRRR',ex:'0217',d:'3- or 6-hour precipitation — 4 digits',f:function(s){return s=='////'?'indeterminate amount':(+s==0?'trace':USR.inch(+s,100))}},
  {g:'7',n:4,ph:'RRRR',ex:'0125',d:'24-hour precipitation — 4 digits',f:function(s){return s=='////'?'indeterminate amount':(+s==0?'trace':USR.inch(+s,100))}},
  {g:'933',n:3,ph:'RRR',ex:'036',d:'water equivalent of snow on ground — 3 digits',f:function(s){return USR.inch(+s,10)}},
  {g:'P',n:4,ph:'rrrr',ex:'0009',d:'hourly precipitation — 4 digits',f:function(s){return +s==0?'trace (less than 0.01 in)':USR.inch(+s,100)}},
  {g:'1',n:4,ph:'snTTT',ex:'1021',d:'6-hour maximum temperature — sign (0 + / 1 −) and 3 digits',f:function(s){var v=USR.t(s);return v&&'max '+v}},
  {g:'2',n:4,ph:'snTTT',ex:'1001',d:'6-hour minimum temperature — sign and 3 digits',f:function(s){var v=USR.t(s);return v&&'min '+v}},
  {g:'4',n:8,ph:'snTTTsnTTT',ex:'01001015',d:'24-hour max / min temperature — 8 digits',f:function(s){var a=USR.t(s.slice(0,4)),b=USR.t(s.slice(4));return a&&b&&'max '+a+' · min '+b}},
  {g:'5',n:4,ph:'appp',ex:'2032',d:'3-hour pressure tendency — a + ppp (4 digits)',f:function(s){var a=+s[0];if(a>8)return null;var p=(+s.slice(1)/10).toFixed(1);return (a<4?'+':a==4?'±':'−')+p+' hPa: '+USR.TEND[a]}},
  {g:'8/',n:3,ph:'CLCMCH',ex:'6//',d:'cloud types low / mid / high — 3 characters (digit or /)',re:/^[\d\/]{3}$/,f:function(s){return ['Low','Mid','High'].map(function(l,i){var c=s[i];return l+': '+(c=='/'?'not visible (obscured or overcast below)':USR.CL[i][+c])}).join('<br>')}},
  {g:'98',n:3,ph:'mmm',ex:'096',d:'duration of sunshine — 3 digits (minutes)',f:function(s){var m=+s;return m+' min'+(m>=60?' ('+Math.floor(m/60)+' h '+m%60+' min)':'')}},
  {g:'T',n:8,ph:'snTTTsnTTT',ex:'00261015',d:'hourly temperature / dew point (tenths) — 8 digits',f:function(s){var a=USR.t(s.slice(0,4)),b=USR.t(s.slice(4));return a&&b&&'temp '+a+' · dew point '+b}}],
 dec:function(G,v){v=(v||'').toUpperCase().trim();if(!v)return '';if(v.length!=G.n&&!(G.g=='SLP'&&v=='NO'))return '<span class="uw">'+v.length+' / '+G.n+'</span>';
  if(G.g!='SLP'||v!='NO'){if(G.re?!G.re.test(v):!/^[\d\/]+$/.test(v))return '<span class="uw">check the characters</span>'}
  var r=G.f(v);return r?'<b>'+r+'</b>':'<span class="uw">check the sign digit (0 or 1)</span>'},
 html:function(){
  var rows=USR.G.map(function(G,i){return '<div class="ur"><div class="ug">'+G.g+'</div><input data-i="'+i+'" maxlength="'+(G.g=='SLP'?3:G.n)+'" placeholder="'+G.ph+'" autocapitalize="characters" autocomplete="off" spellcheck="false"><div class="ud"><small>ex: <em>'+G.g+'</em>'+G.ex+'</small><div>'+G.d+'</div><div class="uo" id="uo'+i+'"></div></div></div>'}).join('');
  return '<style>.usr{max-width:1100px;background:#000;border:2px solid #4a4f5a;border-radius:22px;padding:16px 20px}.usr h3{color:#3d9bfd;text-align:center;font:800 19px Inter,-apple-system,system-ui,sans-serif;margin:0 0 4px}.usr .sub{text-align:center;color:#9aa3b8;font-size:13px;letter-spacing:.03em}'+
  '.usr .pa{display:flex;gap:8px;margin:14px 0 6px;flex-wrap:wrap}.usr .pa input{flex:1;min-width:220px}.usr button{padding:9px 18px;border-radius:10px;border:1px solid #3d6fd8;background:#0d2260;color:#fff;font-weight:800;cursor:pointer}'+
  '.usr .hd{display:flex;justify-content:space-between;align-items:end;color:#e8ecf4;font-size:14px;font-weight:700;margin-top:8px}.usr .ur{display:grid;grid-template-columns:80px 190px 1fr;gap:14px;align-items:center;border-bottom:1px solid #2a2d33;padding:10px 0}@media(max-width:620px){.usr .ur{grid-template-columns:60px 1fr}.usr .ud{grid-column:1/-1}}'+
  '.usr .ug{color:#3d9bfd;font:800 22px Inter,system-ui,sans-serif}.usr input{box-sizing:border-box;width:100%;padding:10px 12px;border-radius:10px;border:0;background:#4a4d54;color:#fff;font:700 18px "JetBrains Mono",ui-monospace,Menlo,monospace;text-transform:uppercase}.usr input::placeholder{color:#9aa3b8;text-transform:none}'+
  '.usr .ud{color:#cfd5e0;font-size:15px;line-height:1.35}.usr .ud small{font-size:13px;color:#cfd5e0}.usr .ud em{font-style:normal;color:#3d9bfd}.usr .uo b{display:inline-block;margin-top:4px;color:#7cf07c;font-weight:700}.usr .uw{color:#ffb547;font-size:13px}.usr .nt{color:#9aa3b8;font-size:12px;margin-top:10px}</style>'+
  '<div class="usr"><h3>US ATIS REMARKS – AUTOMATED, MANUAL AND PLAIN LANGUAGE</h3><div class="sub">PRESSURE, TEMPERATURE AND PRECIPITATION GROUPS</div>'+
  '<div class="pa"><input id="usP" placeholder="Paste the whole RMK, e.g. RMK AO2 SLP982 P0009 T00261015" autocomplete="off" spellcheck="false"><button id="usD">DECODE</button><button id="usX">RESET</button></div><div class="uo" id="usA"></div>'+
  '<div class="hd"><span>GROUP<br>INDICATOR</span></div>'+rows+
  '<div class="nt">Decoding per FAA FMH-1 / AIM 7-1. SLP: below 500 add 1000, otherwise add 900 (tenths of hPa). Temperatures: first digit 0 = positive, 1 = negative, then tenths of °C. Precipitation in hundredths of an inch (933 in tenths).</div></div>'},
 init:function(el){var S;try{S=JSON.parse(localStorage.getItem(USR.K)||'{}')}catch(e){S={}}
  var ins=el.querySelectorAll('input[data-i]');
  function up(inp){var i=+inp.dataset.i;S[i]=inp.value;el.querySelector('#uo'+i).innerHTML=USR.dec(USR.G[i],inp.value)}
  function save(){localStorage.setItem(USR.K,JSON.stringify(S))}
  ins.forEach(function(inp){inp.value=S[inp.dataset.i]||'';up(inp);inp.addEventListener('input',function(){up(inp);save()})});
  function set(i,v){ins[i].value=v;up(ins[i])}
  el.querySelector('#usD').onclick=function(){var txt=el.querySelector('#usP').value.toUpperCase(),tk=txt.split(/\s+/),hit=[],ex=[];
   ins.forEach(function(inp){inp.value='';up(inp)});
   tk.forEach(function(w){var m;
    if(m=w.match(/^SLP(\d{3}|NO)$/))set(0,m[1]);else if(m=w.match(/^4\/(\d{3})$/))set(1,m[1]);else if(m=w.match(/^933(\d{3})$/))set(4,m[1]);
    else if(m=w.match(/^6([\d\/]{4})$/))set(2,m[1]);else if(m=w.match(/^7(\d{4})$/))set(3,m[1]);else if(m=w.match(/^P(\d{4})$/))set(5,m[1]);
    else if(m=w.match(/^1([01]\d{3})$/))set(6,m[1]);else if(m=w.match(/^2([01]\d{3})$/))set(7,m[1]);else if(m=w.match(/^4([01]\d{3}[01]\d{3})$/))set(8,m[1]);
    else if(m=w.match(/^5([0-8]\d{3})$/))set(9,m[1]);else if(m=w.match(/^8\/([\d\/]{3})$/))set(10,m[1]);else if(m=w.match(/^98(\d{3})$/))set(11,m[1]);
    else if(m=w.match(/^T([01]\d{3}[01]\d{3})$/))set(12,m[1]);
    else if(w=='AO1')ex.push('AO1: automated station without precipitation discriminator');else if(w=='AO2')ex.push('AO2: automated station with precipitation discriminator');
    else if(w=='$')ex.push('$: station needs maintenance');else if(w=='TSNO')ex.push('TSNO: lightning detector not working');else if(w=='PNO')ex.push('PNO: precipitation gauge not working');
    else if(w=='FZRANO')ex.push('FZRANO: freezing rain sensor not working');else if(w=='PWINO')ex.push('PWINO: present weather sensor not working');else if(w=='RVRNO')ex.push('RVRNO: RVR not available');
    else if(m=w.match(/^(PK)$/))ex.push('PK WND: peak wind (direction, speed / time follows)');else if(m=w.match(/^WSHFT$/))ex.push('WSHFT: wind shift (time follows)');
   });
   Object.keys(S).forEach(function(k){S[k]=ins[k]?ins[k].value:''});save();
   el.querySelector('#usA').innerHTML=ex.length?'<b>'+ex.join('<br>')+'</b>':''};
  el.querySelector('#usP').addEventListener('keydown',function(e){if(e.key=='Enter')el.querySelector('#usD').click()});
  el.querySelector('#usX').onclick=function(){S={};save();el.querySelector('#usP').value='';el.querySelector('#usA').innerHTML='';ins.forEach(function(inp){inp.value='';up(inp)})}}};

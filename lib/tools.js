// mBrief Tools: the list shown in the Tools side menu. Each tool opens tools.html?t=<id>.
window.MB_TOOLS=[
 {id:"time-markers",name:"Time Markers"},
 {id:"fuel-uplift",name:"Fuel Uplift",html:function(){return FU.html()},init:function(el){FU.init(el)}},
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

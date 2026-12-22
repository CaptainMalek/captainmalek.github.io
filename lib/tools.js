// mBrief Tools: the list shown in the Tools side menu. Each tool opens tools.html?t=<id>.
window.MB_TOOLS=[
 {id:"fuel-uplift",name:"Fuel Uplift"},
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

'use strict';
const pages=['landing','overview','terminal','tools','options','smcAcademy','algorithm','genie','pro','founder','operations'];
const support=document.querySelector('.support');
const titles={home:'Home',overview:'Market Overview',terminal:'Market Terminal',tools:'Market Intelligence',options:'Option Chain',algorithm:'Quant Algorithm',smc:'SMC Lab',genie:'Quant Genie',pro:'Quant Pro Algo',operations:'Platform status'};
let currentPage='';
function navigate(){const hash=location.hash.slice(1)||'home',route=titles[hash]?hash:'home';
const visible=route==='home'?['landing','founder']:route==='smc'?['smcAcademy','algorithm']:route==='genie'?['genie','algorithm']:[route];
const changed=currentPage!==route;currentPage=route;
pages.forEach(id=>{const n=$(id);n.hidden=!visible.includes(id);if(!n.hidden&&changed){n.classList.remove('page-enter');void n.offsetWidth;n.classList.add('page-enter')}});
support.hidden=route!=='home'&&route!=='pro';
document.title='Quant Capital Technology · '+titles[route];
document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+route));
if(changed){if(route==='smc'){$('strategyMode').value='smc';$('rr').value='4'}else if(route==='algorithm'||route==='genie'){$('strategyMode').value='trend';$('rr').value='2'}if(visible.includes('algorithm')){renderAlgo();$('algoHeading').textContent=route==='smc'?'SMC Strategy Simulation':'Quant Algorithm';$('signalTitle').textContent=route==='smc'?'SMC signal board':'Quant Algorithm signal board';updateSignalDescription();syncStrategyControls()}window.scrollTo({top:0,behavior:'instant'})}
if(route==='terminal')requestAnimationFrame(()=>paintChart());
if(route==='operations')renderOps();
}
window.addEventListener('hashchange',navigate);
document.querySelectorAll('.nav-tools').forEach(d=>{d.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{d.open=false}));document.addEventListener('click',e=>{if(!d.contains(e.target))d.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape')d.open=false})});
catalog.forEach(a=>{let o=el('option');o.value=a.name+' · '+a.symbol;$('symbols').append(o);const sel=el('option','',a.name+' · '+a.symbol);sel.value=a.symbol;$('algoAsset').append(sel)});
frames.forEach(f=>{let o=el('option','',f);o.value=f;$('algoFrame').append(o)});
function updateSignalDescription(){ $('signalDescription').textContent=$('strategyMode').value==='smc'?'SMC-inspired liquidity sweep, structure confirmation and EMA trend filter. WAIT when conditions are not met.':'EMA 20/50 trend, RSI 14 and prior 10-bar breakout. WAIT when all conditions are not met.'; }
$('strategyMode').addEventListener('change',updateSignalDescription);
function syncStrategyControls(){$('algoAsset').value=selected.symbol;$('algoFrame').value=tf}
$('algoAsset').onchange=()=>{const a=catalog.find(a=>a.symbol===$('algoAsset').value);if(a)select(a,$('algoFrame').value)};
$('algoFrame').onchange=()=>select(selected,$('algoFrame').value);
$('globalSearch').onsubmit=e=>{e.preventDefault();const q=$('globalQuery').value.trim().toLowerCase();const hit=catalog.find(a=>(a.name+' · '+a.symbol).toLowerCase()===q)||catalog.find(a=>a.symbol.toLowerCase()===q||a.name.toLowerCase().includes(q));if(q&&hit){select(hit);location.hash='terminal';$('globalQuery').value=''}else{$('globalQuery').setCustomValidity('Choose a symbol from the list.');$('globalQuery').reportValidity()}};
$('globalQuery').oninput=()=> $('globalQuery').setCustomValidity('');
function renderOps(){const rows=[['Market data',book.size?book.size+' dataset(s) loaded':'No provider data loaded','Authorized API connection must be tested.'],['Authentication',session?'Session signed in':client?'Client initialized':'Client unavailable','Supabase account integration; no privileged admin access exposed.'],['Portfolio',holdings().length+' local holding(s)','Local browser records, not customer database.'],['Subscription','Not connected','No payments or subscriptions are collected.'],['TradingView','Not connected','Invite-only membership access requires publisher setup.'],['Admin access','Not configured','Operational preview only. Server-side roles and access checks required.']];clear($('opsGrid'));rows.forEach(([name,status,note])=>{const c=el('div','panel');c.append(el('h3','',name),el('strong','',status),el('p','',note));$('opsGrid').append(c)})}
$('refreshOps').onclick=renderOps;
const messages=['See the market differently.','Analyze price structure.','Research with discipline.'];
let phraseIndex=0;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(currentPage!=='home')return;const n=$('heroWord');n.textContent=messages[++phraseIndex%messages.length];n.style.animation='none';void n.offsetWidth;n.style.animation='heroReveal .55s ease both'},4200);
navigate();

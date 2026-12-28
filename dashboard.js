/* Quant Capital Technology — existing chart, auth, market feed and algo controller.
 * All market-data private keys remain server-side. */
(() => {
"use strict";
let started = false;
window.startQuantDashboard = function startQuantDashboard() {
if (started) return;
started = true;

const SUPABASE_URL = "https://ivwvhhgueujegslswmuj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_thv5j3yu7O7KK-zFLhPitw_jVAPuW-J";
const assets=[
{label:"NIFTY 50",symbol:"NSE:NIFTY",group:"India"},{label:"BANK NIFTY",symbol:"NSE:BANKNIFTY",group:"India"},{label:"Reliance",symbol:"NSE:RELIANCE",group:"India"},{label:"Infosys",symbol:"NSE:INFY",group:"India"},
{label:"S&P 500",symbol:"TVC:SPX",group:"Global"},{label:"NASDAQ 100",symbol:"NASDAQ:NDX",group:"Global"},{label:"Apple",symbol:"NASDAQ:AAPL",group:"Global"},{label:"Microsoft",symbol:"NASDAQ:MSFT",group:"Global"},
{label:"Bitcoin",symbol:"COINBASE:BTCUSD",group:"Crypto"},{label:"Ethereum",symbol:"COINBASE:ETHUSD",group:"Crypto"},{label:"Solana",symbol:"COINBASE:SOLUSD",group:"Crypto"},
{label:"Gold / USD",symbol:"OANDA:XAUUSD",group:"Commodities"},{label:"Silver / USD",symbol:"OANDA:XAGUSD",group:"Commodities"},{label:"WTI Crude",symbol:"TVC:USOIL",group:"Commodities"},
{label:"EUR / USD",symbol:"OANDA:EURUSD",group:"Forex"},{label:"GBP / USD",symbol:"OANDA:GBPUSD",group:"Forex"},{label:"USD / JPY",symbol:"OANDA:USDJPY",group:"Forex"}];
const groups=[["India","Indian equity & indices","NSE"],["Global","Global equities","US indices & stocks"],["Crypto","Digital assets","BTC · ETH · SOL"],["Commodities","Gold, silver & oil","Metals & energy"],["Forex","Currency markets","Major currency pairs"]];
const $=id=>document.getElementById(id);let selected=assets[0],interval="D",group="",favOnly=false,faves=[];try{let raw=JSON.parse(localStorage.getItem("qct-v2-favorites")||"[]");if(Array.isArray(raw))faves=raw.filter(x=>typeof x==="string")}catch{}
function widgetDocument(file,config,kind){const js="https://s3.tradingview.com/external-embedding/"+file;const json=JSON.stringify(config).replace(/</g,"\\u003c");return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{height:100%;margin:0;background:#101a2b;color:#a1b1c9;font:12px system-ui} .tradingview-widget-container{height:100%;width:100%}.tradingview-widget-container__widget{height:calc(100% - 26px);width:100%}.tradingview-widget-copyright{text-align:center;height:26px;line-height:26px}.tradingview-widget-copyright a{color:#88b2ff;text-decoration:none}</style></head><body><div class="tradingview-widget-container"><div class="tradingview-widget-container__widget"></div><div class="tradingview-widget-copyright"><a target="_blank" rel="noopener noreferrer" href="https://www.tradingview.com/">Market data by TradingView</a></div><scr'+'ipt async src="'+js+'">'+json+'</scr'+'ipt></div></body></html>'}
function renderChart(){ $("chartName").textContent=selected.label;$("chartCode").textContent=selected.symbol;$("externalChart").href="https://www.tradingview.com/chart/?symbol="+encodeURIComponent(selected.symbol);$("chart").srcdoc=widgetDocument("embed-widget-advanced-chart.js",{autosize:true,symbol:selected.symbol,interval,timezone:"Asia/Kolkata",theme:"dark",style:"1",locale:"en",allow_symbol_change:true,calendar:false,hide_side_toolbar:false,support_host:"https://www.tradingview.com"},"chart")}
function ticker(){ $("ticker").srcdoc=widgetDocument("embed-widget-ticker-tape.js",{symbols:[assets[0],assets[4],assets[8],assets[11],assets[14],assets[9]].map(a=>({proName:a.symbol,title:a.label})),showSymbolLogo:true,isTransparent:false,displayMode:"adaptive",colorTheme:"dark",locale:"en"},"ticker")}
function renderMarkets(){ $("marketCards").replaceChildren();groups.forEach(([g,title,desc])=>{let b=document.createElement("button");b.className="market-card"+(group===g?" active":"");b.innerHTML="<span>"+g+"</span><strong>"+title+"</strong><span>"+desc+"</span>";b.onclick=()=>{group=group===g?"":g;favOnly=false;$("favoritesBtn").textContent="All assets";$("query").value="";if(group){selected=assets.find(a=>a.group===g);renderChart()}renderMarkets();renderWatch();location.hash="terminal"};$("marketCards").append(b)})}
function renderWatch(){const q=$("query").value.toLowerCase();$("watchlist").replaceChildren();const list=assets.filter(a=>(!group||a.group===group)&&(!favOnly||faves.includes(a.symbol))&&(a.symbol+" "+a.label+" "+a.group).toLowerCase().includes(q));list.forEach(a=>{const item=document.createElement("div");item.className="item";let b=document.createElement("button");b.className="symbol";let s=document.createElement("strong");s.textContent=a.label;let l=document.createElement("small");l.textContent=a.symbol;b.append(s,l);b.onclick=()=>{selected=a;renderChart()};let star=document.createElement("button");star.className="star"+(faves.includes(a.symbol)?" on":"");star.textContent=faves.includes(a.symbol)?"★":"☆";star.setAttribute("aria-label",(faves.includes(a.symbol)?"Remove ":"Add ")+a.label+" favorite");star.onclick=()=>{faves=faves.includes(a.symbol)?faves.filter(x=>x!==a.symbol):[...faves,a.symbol];try{localStorage.setItem("qct-v2-favorites",JSON.stringify(faves))}catch{}renderWatch()};item.append(b,star);$("watchlist").append(item)});if(!list.length){const p=document.createElement("p");p.className="muted small";p.textContent="No matching instruments."; $("watchlist").append(p)}}
$("query").oninput=renderWatch;$("favoritesBtn").onclick=()=>{favOnly=!favOnly;group="";$("favoritesBtn").textContent=favOnly?"Favorites":"All assets";renderMarkets();renderWatch()};$("intervals").onclick=e=>{if(!e.target.dataset.int)return;interval=e.target.dataset.int;document.querySelectorAll("[data-int]").forEach(b=>b.classList.toggle("active",b===e.target));renderChart()};
const lessons=[["Market foundations","Equity represents ownership in a company. Futures create a contractual obligation, while an option gives its buyer a right, not an obligation. Leverage can magnify losses as well as gains."],["Technical analysis","Candlesticks show open, high, low and close. Moving averages smooth historical prices. Past price patterns do not guarantee future results."],["Risk management","Plan maximum risk before entering a position. Record decisions in a journal, understand costs and slippage, and avoid using borrowed money for speculative trading."]];document.querySelectorAll(".lesson").forEach(b=>b.onclick=()=>{let l=lessons[+b.dataset.lesson];$("lessonTitle").textContent=l[0];$("lessonText").textContent=l[1];$("lessonDialog").showModal()});$("closeLesson").onclick=()=>$("lessonDialog").close();
let client=null,session=null,mode="login",working=false;const cfgValid=SUPABASE_URL.startsWith("https://")&&SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_");const redirect=location.origin+location.pathname;
function status(msg,kind="muted"){$("authStatus").textContent=msg;$("authStatus").className="small "+kind}
function authMode(m){mode=m;let profile=m==="account",recover=m==="recover",reset=m==="reset",signup=m==="signup";$("authHeading").textContent=profile?"My account":recover?"Choose new password":reset?"Reset password":signup?"Create your account":"Sign in";$("authForm").hidden=profile;$("accountPanel").hidden=!profile;$("emailField").hidden=recover;$("email").required=!recover;$("passField").hidden=reset;$("password").required=!reset;$("password").autocomplete=signup||recover?"new-password":"current-password";$("submitAuth").textContent=recover?"Update password":reset?"Send reset link":signup?"Create account":"Sign in";$("googleBtn").hidden=reset||recover;$("switchAuth").hidden=recover;$("switchAuth").textContent=signup||reset?"Back to sign in":"Create an account";$("resetBtn").hidden=reset||recover||signup;$("password").value="";$("accountEmail").textContent=session?.user?.email||"";status(client?"":"Account setup is not yet connected. No credentials will be submitted until the site owner supplies a public Supabase project configuration.");$("email").disabled=!client;$("password").disabled=!client;$("submitAuth").disabled=!client;$("googleBtn").disabled=!client;$("signOutBtn").disabled=!client}
function showAuth(m){authMode(m);if(!$("authDialog").open)$("authDialog").showModal()}
function sync(s){session=s;window.dispatchEvent(new CustomEvent("qct:session",{detail:Boolean(s)}));$("joinBtn").textContent=s?"My account":"Create account"}
function setBusy(v){working=v;["submitAuth","googleBtn","switchAuth","resetBtn","signOutBtn"].forEach(id=>$(id).disabled=v||!client)}
async function act(fn){if(!client||working)return;setBusy(true);try{await fn()}catch(e){status(e?.message||"Unable to complete request.","error")}finally{setBusy(false)}}
$("accountBtn").onclick=()=>showAuth(session?"account":"login");$("joinBtn").onclick=()=>showAuth(session?"account":"signup");$("closeAuth").onclick=()=>$("authDialog").close();$("switchAuth").onclick=()=>authMode(mode==="login"?"signup":"login");$("resetBtn").onclick=()=>authMode("reset");
$("authForm").onsubmit=e=>{e.preventDefault();act(async()=>{const email=$("email").value.trim(),password=$("password").value;let r;if(mode==="signup"){r=await client.auth.signUp({email,password,options:{emailRedirectTo:redirect}});if(r.error)throw r.error;if(r.data.session){sync(r.data.session);authMode("account")}else{status("Check your email for a confirmation link, then sign in.","success")}}else if(mode==="reset"){r=await client.auth.resetPasswordForEmail(email,{redirectTo:redirect});if(r.error)throw r.error;status("If the account exists, a reset link will be sent.","success")}else if(mode==="recover"){r=await client.auth.updateUser({password});if(r.error)throw r.error;authMode("account");status("Password updated.","success")}else{r=await client.auth.signInWithPassword({email,password});if(r.error)throw r.error;sync(r.data.session);authMode("account")}})};
$("googleBtn").onclick=()=>act(async()=>{const r=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:redirect}});if(r.error)throw r.error});$("signOutBtn").onclick=()=>act(async()=>{const r=await client.auth.signOut();if(r.error)throw r.error;sync(null);authMode("login");status("Signed out.","success")});
renderMarkets();renderWatch();ticker();renderChart();

const DEMO_INDEX = {
 "NIFTY 50":{close:25000, rows:[["Demo Energy",13,100,101.2],["Demo Bank A",12,100,100.9],["Demo Tech",8,100,101.5],["Demo Bank B",8,100,99.3],["Demo Consumer",7,100,100.8],["Demo Telecom",6,100,99.1],["Demo Auto",5,100,100.6],["Demo Pharma",4,100,99.5],["Demo Metals",3,100,100.4],["Demo Other",34,100,100]]},
 "BANK NIFTY":{close:53000,rows:[["Demo Bank A",26,100,101.1],["Demo Bank B",22,100,99.2],["Demo Bank C",18,100,100.5],["Demo Bank D",11,100,98.8],["Demo Bank E",10,100,100],["Demo Bank F",8,100,99.5],["Demo Bank G",5,100,100.2]]}
};
const signed=(n,d=2)=>(n>0?"+":"")+n.toFixed(d);
const numeric=x=>x!==undefined&&String(x).trim()!==""&&Number.isFinite(Number(x));
function csvRows(raw,header){
 const lines=raw.trim().split(/\r?\n/).filter(x=>x.trim());
 if(lines.length<2||lines[0].trim().toLowerCase()!==header)throw Error("Use the exact CSV header shown above, followed by data rows.");
 if(lines.length>20001)throw Error("Maximum 20,000 data rows.");
 return lines.slice(1).map(line=>line.split(",").map(x=>x.trim()));
}
function setNum(id,n,suffix=""){const el=$(id);el.textContent=signed(n)+suffix;el.classList.toggle("up",n>0);el.classList.toggle("down",n<0)}
function renderPulse(close,rows,source,meta){
 const result=rows.map(([symbol,weight,prev,last])=>({symbol,weight,change:100*(last-prev)/prev,impact:close*weight/100*(last-prev)/prev}));
 scannerSnapshot={index:$("pulseIndex").value,source,meta,rows:result.map((r,i)=>({symbol:r.symbol,last:rows[i][3],change:r.change,rating:null,source}))};renderScanner();
 const pos=result.filter(r=>r.change>0),neg=result.filter(r=>r.change<0),flat=result.length-pos.length-neg.length;
 const score=100*(pos.length+flat*.5)/result.length;
 const weight=result.reduce((n,r)=>n+r.weight,0);
 $("pulseSource").textContent=source;$("pulseMeta").textContent=meta+" · "+result.length+" supplied rows · "+weight.toFixed(2)+"% weight coverage";
 $("pulseScore").textContent=score.toFixed(1)+" / 100";$("pulseLabel").textContent=score>55?"BULLISH":score<45?"BEARISH":"NEUTRAL";$("pulseLabel").className=score>55?"up":score<45?"down":"muted";
 [["bullBar",pos.length],["flatBar",flat],["bearBar",neg.length]].forEach(([id,n])=>$(id).style.width=(100*n/result.length)+"%");
 $("breadthBar").setAttribute("aria-label",pos.length+" advancing, "+flat+" unchanged, "+neg.length+" declining");
 $("upCount").textContent=pos.length+" advancing";$("flatCount").textContent=flat+" unchanged";$("downCount").textContent=neg.length+" declining";
 const p=pos.reduce((n,r)=>n+r.impact,0),m=neg.reduce((n,r)=>n+r.impact,0);
 setNum("pullTotal",p," pts");setNum("dragTotal",m," pts");setNum("netTotal",p+m," pts");
 function renderRows(id,list,cls){let tbody=$(id);tbody.replaceChildren();
 for(const r of list.slice(0,8)){let tr=document.createElement("tr");[r.symbol,signed(r.change)+"%",r.weight.toFixed(2)+"%",signed(r.impact)].forEach((v,i)=>{let td=document.createElement("td");td.textContent=v;if(i===1||i===3)td.className=cls;tr.append(td)});tbody.append(tr)}
 if(!list.length){let tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=4;td.className="empty-row";td.textContent="No matching constituents";tr.append(td);tbody.append(tr)}}
 renderRows("pullList",pos.sort((a,b)=>b.impact-a.impact),"up");renderRows("dragList",neg.sort((a,b)=>a.impact-b.impact),"down");
}
function loadPulseDemo(){const d=DEMO_INDEX[$("pulseIndex").value];$("pulseError").textContent="";$("pulseCsv").value="";$("indexClose").value="";$("snapshotTime").value="";renderPulse(d.close,d.rows,"DEMO · fictional data","Illustrative basket, not actual index constituents")}
$("pulseIndex").onchange=loadPulseDemo;$("demoPulse").onclick=loadPulseDemo;
$("runPulse").onclick=()=>{try{
 const close=Number($("indexClose").value),time=$("snapshotTime").value;
 if(!Number.isFinite(close)||close<=0||!time)throw Error("Enter a positive previous index close and snapshot time.");
 const seen=new Set();const rows=csvRows($("pulseCsv").value,"symbol,weight_pct,prev_close,last_price").map((r,i)=>{
 if(r.length!==4||!r[0]||seen.has(r[0].toUpperCase())||!r.slice(1).every(numeric))throw Error("Invalid or duplicate constituent on row "+(i+2));
 seen.add(r[0].toUpperCase());const [w,p,l]=r.slice(1).map(Number);if(w<=0||w>100||p<=0||l<=0)throw Error("Invalid weight or price on row "+(i+2));return [r[0],w,p,l]});
 const coverage=rows.reduce((n,r)=>n+r[1],0);if(coverage>100.05)throw Error("Total weight cannot exceed 100% (allowing rounding).");
 renderPulse(close,rows,"USER CSV · not verified",time.replace("T"," ")+" (local time)");$("pulseError").textContent="Snapshot calculated.";$("pulseError").className="small success";
 }catch(e){$("pulseError").textContent=e.message;$("pulseError").className="small error"}};
const stepMinutes={"5m":5,"15m":15,"1h":60};let activeCandles=[],activeSource="";
function makeCandles(asset,tf){
 const base=asset==="XAUUSD"?2600:95000,step=stepMinutes[tf]*60000;
 const start=Date.UTC(2025,0,6);let prev=base;
 return Array.from({length:115},(_,i)=>{const close=base*(1+.0025*i/20+.004*Math.sin(i/6)+.0023*Math.sin(i*1.19));const open=prev;prev=close;return {time:new Date(start+i*step).toISOString(),open,high:Math.max(open,close)*1.0006,low:Math.min(open,close)*.9995,close}});
}
function calculateEMA(candles,cost){
 const ema=[];let sum=0;for(let i=0;i<candles.length;i++){let c=candles[i].close;if(i<5){sum+=c;ema.push(i===4?sum/5:null)}else ema.push(c/3+ema[i-1]*2/3)}
 const signals=[];let lastCross="None",position=null,pending=null,trades=[];
 for(let i=20;i<candles.length;i++){
 const c=candles[i];
 if(pending){if(position){const raw=position.side==="LONG"?(c.open-position.entry)/position.entry:(position.entry-c.open)/position.entry;const net=raw*100-cost*(1+c.open/position.entry);trades.push({...position,exit:c.open,exitTime:c.time,net})}position={side:pending,entry:c.open,entryTime:c.time};pending=null}
 const prev=candles[i-1].close,pe=ema[i-1],cur=ema[i];
 let cross=prev<=pe&&c.close>cur?"LONG":prev>=pe&&c.close<cur?"SHORT":null;
 if(cross){lastCross=cross;signals.push({i,side:cross});if(!position||position.side!==cross)pending=cross}
 }
 return {ema,trades,lastCross,pending,position,signals};
}
function drawEMA(candles,calc){
 const canvas=$("emaChart"),rect=canvas.getBoundingClientRect(),w=Math.max(280,rect.width),h=Math.max(180,rect.height),dpr=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 canvas.setAttribute("aria-label","Red and green OHLC candlesticks with yellow EMA 5 overlay");
 const legend=canvas.previousElementSibling?.querySelector(".small");
 if(legend){
  legend.replaceChildren();
  for(const [label,color] of [["▲ Up","#36d399"],["▼ Down","#f06476"],["— EMA 5","#f5c77b"]]){
   const span=document.createElement("span");span.textContent=label;span.style.color=color;span.style.marginLeft="9px";legend.append(span);
  }
 }
 const ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);
 const left=12,right=w-76,top=14,bottom=h-30;
 const count=Math.max(20,Math.min(95,Math.floor((right-left)/6)));
 const start=Math.max(0,candles.length-count),list=candles.slice(start),ev=calc.ema.slice(start);
 const values=list.flatMap(c=>[c.low,c.high]).concat(ev.filter(v=>v!==null));
 let lo=Math.min(...values),hi=Math.max(...values);const pad=Math.max((hi-lo)*.12,hi*.0001);lo-=pad;hi+=pad;
 const step=(right-left)/list.length,x=i=>left+step*(i+.5),y=v=>top+(hi-v)/(hi-lo)*(bottom-top);
 ctx.font="11px system-ui";ctx.fillStyle="#95a8c4";ctx.strokeStyle="#26364e";ctx.lineWidth=1;
 for(let i=0;i<=4;i++){const v=hi-(hi-lo)*i/4,yy=y(v);ctx.beginPath();ctx.moveTo(left,yy);ctx.lineTo(right,yy);ctx.stroke();ctx.fillText(v.toFixed(2),right+5,yy+4)}
 const bodyWidth=Math.max(1,Math.min(12,step*.72));
 list.forEach((c,i)=>{
  const color=c.close>=c.open?"#36d399":"#f06476",xx=x(i),open=y(c.open),close=y(c.close);
  ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(xx,y(c.high));ctx.lineTo(xx,y(c.low));ctx.stroke();
  ctx.fillRect(xx-bodyWidth/2,Math.min(open,close),bodyWidth,Math.max(1,Math.abs(close-open)));
 });
 ctx.strokeStyle="#f5c77b";ctx.lineWidth=1.8;ctx.beginPath();let started=false;
 ev.forEach((v,i)=>{if(v===null)return;if(!started){ctx.moveTo(x(i),y(v));started=true}else ctx.lineTo(x(i),y(v))});ctx.stroke();
 ctx.fillStyle="#95a8c4";ctx.fillText(list[0].time.slice(11,16)+" UTC",left,h-7);const end=list.at(-1).time.slice(11,16)+" UTC";ctx.fillText(end,right-ctx.measureText(end).width,h-7);
}
function smcBacktest(candles,cost){
 const trades=[], rr=4, maxAge=12, tailStart=Math.floor(candles.length*.7);
 let highSwing=null,lowSwing=null,setup=null,pending=null,position=null,last=null;
 let cumR=0,peakR=0,dd=0;
 function priorATR(i){let sum=0;for(let j=i-14;j<i;j++){const p=candles[j-1].close,c=candles[j];sum+=Math.max(c.high-c.low,Math.abs(c.high-p),Math.abs(c.low-p))}return sum/14}
 function finish(i,exit,reason){
  const c=candles[i],gross=(position.side==="LONG"?exit-position.entry:position.entry-exit)/position.risk;
  const fees=(position.entry+exit)*cost/100/position.risk,net=gross-fees;
  const t={...position,exit,exitTime:c.time,exitIndex:i,reason,gross,net};
  trades.push(t);cumR+=net;peakR=Math.max(peakR,cumR);dd=Math.max(dd,peakR-cumR);last=t;position=null;
 }
 for(let i=4;i<candles.length;i++){
  const c=candles[i],p=i-2,v=candles[p],around=[candles[p-2],candles[p-1],candles[p+1],c];
  if(around.every(x=>v.high>x.high))highSwing={value:v.high,index:p,used:false};
  if(around.every(x=>v.low<x.low))lowSwing={value:v.low,index:p,used:false};
  if(i<20)continue;
  // Entry only at the next open; no candle-close fills.
  if(pending){
   const q=pending;pending=null;
   const risk=q.side==="LONG"?c.open-q.stop:q.stop-c.open;
   const target=q.side==="LONG"?c.open+rr*risk:c.open-rr*risk;
   if(risk>=.25*q.atr&&risk<=4*q.atr&&q.stop>0&&target>0){
    position={side:q.side,entry:c.open,stop:q.stop,target,risk,entryTime:c.time,entryIndex:i,signalTime:q.signalTime};
    last={...position,status:"Simulated position open"};
   }else last={side:q.side,status:"Entry skipped: opening price outside risk bounds"};
  }
  let wasActive=!!position;
  if(position){
   if(position.side==="LONG"){
    if(c.open<=position.stop)finish(i,c.open,"Stop gap");
    else if(c.open>=position.target)finish(i,position.target,"Target gap");
    else if(c.low<=position.stop)finish(i,position.stop,"Stop");
    else if(c.high>=position.target)finish(i,position.target,"Target");
   }else{
    if(c.open>=position.stop)finish(i,c.open,"Stop gap");
    else if(c.open<=position.target)finish(i,position.target,"Target gap");
    else if(c.high>=position.stop)finish(i,position.stop,"Stop");
    else if(c.low<=position.target)finish(i,position.target,"Target");
   }
  }
  // Every confirmed swing may be swept once, even during an open position.
  const longSweep=lowSwing&&!lowSwing.used&&c.low<lowSwing.value&&c.close>lowSwing.value;
  const shortSweep=highSwing&&!highSwing.used&&c.high>highSwing.value&&c.close<highSwing.value;
  if(longSweep)lowSwing.used=true;
  if(shortSweep)highSwing.used=true;
  if(wasActive||position){setup=null;continue}
  if(setup){
   const expired=i-setup.sweep>maxAge;
   const invalid=setup.side==="LONG"?c.low<setup.extreme:c.high>setup.extreme;
   if(expired||invalid){last={side:setup.side,status:expired?"Setup expired":"Sweep extreme invalidated"};setup=null}
  }
  if(!setup){
   // Ignore a bar sweeping both sides, and capture opposite pivot as of sweep.
   if(longSweep&&!shortSweep&&highSwing&&highSwing.value>c.close){setup={side:"LONG",sweep:i,extreme:c.low,structure:highSwing.value,mss:null,gap:null};last={side:"LONG",status:"Liquidity sweep confirmed; waiting for MSS"}}
   else if(shortSweep&&!longSweep&&lowSwing&&lowSwing.value<c.close){setup={side:"SHORT",sweep:i,extreme:c.high,structure:lowSwing.value,mss:null,gap:null};last={side:"SHORT",status:"Liquidity sweep confirmed; waiting for MSS"}}
   continue;
  }
  if(setup.mss===null&&(setup.side==="LONG"?c.close>setup.structure:c.close<setup.structure)){
   setup.mss=i;last={side:setup.side,status:"MSS confirmed; waiting for FVG"};
  }
  if(setup.mss!==null&&!setup.gap){
   if(i-setup.mss>3){last={side:setup.side,status:"No directional FVG within 3 bars of MSS"};setup=null;continue}
   const first=candles[i-2];
   if(setup.side==="LONG"&&c.low>first.high){setup.gap={low:first.high,high:c.low,index:i}}
   if(setup.side==="SHORT"&&c.high<first.low){setup.gap={low:c.high,high:first.low,index:i}}
   if(setup.gap)last={side:setup.side,status:"FVG confirmed; waiting for retest",gap:setup.gap};
  }
  if(setup.gap&&i>setup.gap.index){
   const g=setup.gap,mid=(g.high+g.low)/2;
   const touched=c.low<=g.high&&c.high>=g.low;
   const reclaim=setup.side==="LONG"?c.close>mid:c.close<mid;
   if(touched&&reclaim){
    const atr=priorATR(i),stop=setup.side==="LONG"?setup.extreme-.1*atr:setup.extreme+.1*atr;
    if(atr>0&&stop>0){pending={side:setup.side,stop,atr,signalTime:c.time};last={...pending,status:"Retest confirmed; waiting for next open"}}
    setup=null;
   }
  }
 }
 const win=trades.filter(t=>t.net>0).length,tail=trades.filter(t=>t.entryIndex>=tailStart),tailWins=tail.filter(t=>t.net>0).length;
 return {trades,win,tail,tailWins,cumR,dd,position,pending,setup,last};
}
function renderSMC(){
 const c=activeCandles;if(!c.length)return;
 const raw=$("strategyCost").value,cost=Number(raw);if(!numeric(raw)||cost<0||cost>10){$("smcState").textContent="Enter valid cost per fill in the EMA lab (0–10%).";return}
 const r=smcBacktest(c,cost),n=r.trades.length,tailN=r.tail.length,win=n?100*r.win/n:null,tailWin=tailN?100*r.tailWins/tailN:null;
 $("smcSource").textContent=activeSource;$("smcTitle").textContent=($("strategyAsset").value==="XAUUSD"?"Gold / USD":"Bitcoin / USD")+" · "+$("strategyTf").value;
 $("smcMeta").textContent=c.length+" completed candles · "+c[0].time.slice(0,10)+" to "+c.at(-1).time.slice(0,16).replace("T"," ")+" UTC";
 $("smcCount").textContent=n;$("smcWin").textContent=win===null?"—":win.toFixed(1)+"%";setNum("smcNet",r.cumR," R");$("smcAvg").textContent=n?signed(r.cumR/n)+" R":"—";$("smcDD").textContent=r.dd.toFixed(2)+" R";$("smcTailWin").textContent=tailWin===null?"—":tailWin.toFixed(1)+"%";
 const sample=activeSource.startsWith("DEMO");let quality=sample?"Synthetic demo — cannot validate a 50% win rate.":tailN<30?"Insufficient later-period sample ("+tailN+" trades; target at least 30 for an initial check).":tailWin>=50?"Later-period sample meets the 50% target; not a guarantee or independent validation.":"Later-period sample falls below the 50% target.";
 $("smcQuality").textContent=quality+" Later-period trades: "+tailN+".";
 const current=r.position||r.pending||r.last;const state=r.position?"Open simulated "+r.position.side.toLowerCase()+" position":r.pending?"Retest confirmed; next open pending":r.setup?(r.setup.gap?"Waiting for FVG retest":r.setup.mss!==null?"Waiting for FVG":"Waiting for market structure shift"):"Scanning for liquidity sweep";
 $("smcState").textContent=state;$("smcSide").textContent=current?.side||"No setup";$("smcSide").className="strategy-status "+(current?.side==="LONG"?"up":current?.side==="SHORT"?"down":"muted");
 $("smcEntry").textContent=current?.entry!==undefined?current.entry.toFixed(4):"—";$("smcStop").textContent=current?.stop!==undefined?current.stop.toFixed(4):"—";$("smcTarget").textContent=current?.target!==undefined?current.target.toFixed(4):"—";
 $("smcDetail").textContent=r.position?"Open at end of available history; excluded from win rate.":r.pending?"Entry and target depend on next candle's open.":current?.reason?"Last closed trade: "+current.reason+" ("+signed(current.net)+" R net).":current?.status||"No complete setup in this history.";
 const body=$("smcTrades");body.replaceChildren();
 for(const t of r.trades.slice(-15).reverse()){const tr=document.createElement("tr");[t.side,t.entryTime.slice(0,16).replace("T"," "),t.entry.toFixed(4),t.stop.toFixed(4),t.target.toFixed(4),t.exit.toFixed(4),t.reason,signed(t.net)+" R"].forEach((v,i)=>{const td=document.createElement("td");td.textContent=v;if(i===0)td.className=t.side==="LONG"?"up":"down";if(i===7)td.className=t.net>0?"up":t.net<0?"down":"muted";tr.append(td)});body.append(tr)}
 if(!n){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=8;td.className="empty-row";td.textContent="No closed trades. Load more real historical candles; rules are intentionally selective.";tr.append(td);body.append(tr)}
}

// Original Quant Momentum Meter. Scores describe price history, not probabilities.
const meterBook=new Map();let meterFocus="",meterFilter="all";
const clampMeter=x=>Math.max(-1,Math.min(1,x));
function momentumScores(c){
 let fast=c[0].close,slow=fast,atr=0,gain=0,loss=0,regime=0,candidate=0,streak=0;
 const result=[];
 for(let i=1;i<c.length;i++){
  const price=c[i].close,prev=c[i-1].close,d=price-prev;
  fast+=(price-fast)*2/6;slow+=(price-slow)*2/21;
  const tr=Math.max(c[i].high-c[i].low,Math.abs(c[i].high-prev),Math.abs(c[i].low-prev));
  atr=i<=14?atr+(tr-atr)/i:(atr*13+tr)/14;
  gain=i<=14?gain+(Math.max(d,0)-gain)/i:(gain*13+Math.max(d,0))/14;
  loss=i<=14?loss+(Math.max(-d,0)-loss)/i:(loss*13+Math.max(-d,0))/14;
  if(i<20)continue;
  const scale=Math.max(atr,price*1e-9),rsi=gain+loss?(gain-loss)/(gain+loss):0;
  const score=Math.round(100*(.45*clampMeter((fast-slow)/(2*scale))+.35*clampMeter((price-c[i-5].close)/(3*scale))+.20*rsi));
  const side=score>=20?1:score<=-20?-1:0;
  if(side&&side===candidate)streak++;else{candidate=side;streak=side?1:0}
  let reversal="";
  if(streak===2&&side!==regime){if(regime)reversal=side===1?"Bull reversal":"Bear reversal";regime=side}
  result.push({time:c[i].time,score,reversal});
 }
 return result;
}
function meterZone(score){return score>=75?"Golden bullish":score<=-75?"Golden bearish":score>=20?"Bullish":score<=-20?"Bearish":"Neutral"}
function meterColor(score){return Math.abs(score)>=75?"#efc76b":score>=20?"#38d9a0":score<=-20?"#fa7288":"#a5b5cd"}
function meterKey(asset,tf){return asset+":"+tf}
function storeMeter(asset,tf,c,source){
 if(c.length<25)return;
 const k=meterKey(asset,tf),points=momentumScores(c);
 meterBook.set(k,{asset,tf,points,source,candles:c,close:c.at(-1).close});
}
function mountMeter(){
 if($("quantMeter"))return;
 const box=document.createElement("div");box.id="quantMeter";box.className="panel";
 box.innerHTML=`<style>
#quantMeter{margin:18px 0 22px;padding:20px;border-color:#31476b;background:linear-gradient(145deg,#14243a,#121c2e)}
#quantMeter .qm-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px}
#quantMeter .qm-head h3{margin:0;font-size:23px}#quantMeter .qm-grid{display:grid;grid-template-columns:minmax(225px,.7fr) minmax(0,1.4fr);gap:14px}
#quantMeter .qm-card{background:#0d1929;border:1px solid #2c405c;border-radius:12px;padding:15px;min-width:0}
#quantMeter .qm-score{font-size:48px;font-weight:800;line-height:1.15;font-variant-numeric:tabular-nums;margin:12px 0 4px}
#quantMeter .qm-track{height:12px;position:relative;border-radius:8px;background:linear-gradient(to right,#b99749 0 12.5%,#b34d60 12.5% 40%,#57677d 40% 60%,#238762 60% 87.5%,#b99749 87.5%);margin:18px 0 8px}
#quantMeter .qm-pin{position:absolute;width:5px;height:22px;background:#fff;top:-5px;transform:translateX(-50%);border-radius:4px;box-shadow:0 0 8px #fff8}
#quantMeter .qm-labels{display:flex;justify-content:space-between;color:#a5b5cd;font-size:11px}#quantMeter .qm-history{width:100%;height:210px;display:block;margin-top:12px}
#quantMeter .qm-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:12px}#quantMeter .qm-tile{display:block;text-align:left;color:#e8efff;background:#0d1929;border:1px solid #30435f;border-radius:12px;padding:14px;cursor:pointer;min-width:0}#quantMeter .qm-tile[aria-pressed=true]{border-color:#72b8ff;background:#142740}#quantMeter .qm-tile strong{font-size:20px;display:block;margin:8px 0}#quantMeter .qm-tile small{display:block;overflow-wrap:anywhere;color:#a5b5cd}#quantMeter .qm-sub{color:#a5b5cd;font-size:12px;margin:7px 0;line-height:1.5;overflow-wrap:anywhere}#quantMeter .qm-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#quantMeter details{margin-top:16px}#quantMeter summary{cursor:pointer;color:#9dc9ff}#quantMeter input[type=file]{max-width:100%;color:#a5b5cd}#quantMeter .qm-zone{font-weight:700;font-size:17px}@media(max-width:700px){#quantMeter{padding:12px}#quantMeter .qm-grid{grid-template-columns:1fr}}
</style><div class="qm-head"><div><h3>Quant Momentum Meter</h3><p class="qm-sub">Individual instrument rating · −100 to +100 · completed candles</p></div><div class="qm-controls"><label for="qmFilter" class="small">Watchlist filter</label><select id="qmFilter" class="input-dark"><option value="all">All instruments</option><option value="bull">Bullish</option><option value="bear">Bearish</option><option value="neutral">Neutral</option><option value="gold">Golden zone</option></select></div></div>
<div class="qm-grid"><div class="qm-card"><div id="qmSymbol" class="small"></div><div class="qm-score" id="qmScore">—</div><div class="qm-zone" id="qmZone">—</div><div class="qm-track" role="meter" aria-label="Momentum rating" aria-valuemin="-100" aria-valuemax="100" id="qmTrack"><div class="qm-pin" id="qmPin"></div></div><div class="qm-labels"><span>−100</span><span>−75</span><span>0</span><span>+75</span><span>+100</span></div><p id="qmSource" class="qm-sub"></p><p id="qmReversal" class="qm-sub" aria-live="polite"></p></div><div class="qm-card"><div class="row"><strong>Rating history</strong><span class="small" style="color:#efc76b">Gold zone: ±75 to ±100</span></div><canvas id="qmHistory" class="qm-history" role="img" aria-label="Historical momentum rating from minus 100 to plus 100"></canvas><p class="qm-sub">Green: bullish · Red: bearish · Gold: strong momentum · Dots: reversal rule triggered</p></div></div>
<div id="qmList" class="qm-list"></div><p class="qm-sub"><a class="link" href="#pulse">Open index sentiment / market breadth</a></p><p class="qm-sub">Gold/BTC: fetch market candles above; each card shows its own data source and timestamp. Updated on fetch, not tick-by-tick. Stock CSVs are historical imports, not live quotes.</p>
<details><summary>Add an individual stock from OHLC CSV</summary><p class="qm-sub">At least 25 completed candles, sorted oldest first. Header: time,open,high,low,close. UTC ISO timestamps, e.g. 2025-01-06T09:15:00Z. Session gaps allowed.</p><div class="qm-controls"><input id="qmTicker" class="input-dark" placeholder="e.g. NSE:RELIANCE" maxlength="30" aria-label="Stock symbol"><select id="qmTf" class="input-dark" aria-label="Imported candle interval"><option>5m</option><option>15m</option><option>1h</option></select><input id="qmCsvFile" type="file" accept=".csv,text/csv" aria-label="Historical candle CSV"><button id="qmImport" class="btn ghost">Add stock</button></div><p id="qmImportStatus" class="qm-sub" role="status"></p></details>
<details><summary>How the rating is calculated</summary><p class="qm-sub">45% EMA 5 vs EMA 20 gap, normalized by 2 × ATR 14; 35% five-candle price change, normalized by 3 × ATR 14; 20% centered RSI 14. Each component is bounded to −1…+1. Scores ≥20 bullish, ≤−20 bearish, otherwise neutral; absolute score ≥75 is the Golden Zone. Reversal is marked after two consecutive closes in the opposite directional zone, following an established directional zone. This is an original research rule, not a probability, trade recommendation, or guaranteed confirmation.</p></details>`;
 $("strategy").querySelector(".strategy-layout").before(box);
 $("qmFilter").onchange=()=>{meterFilter=$("qmFilter").value;renderMeter()};
 $("qmImport").onclick=async()=>{
  try{
   const asset=$("qmTicker").value.trim().toUpperCase(),tf=$("qmTf").value,file=$("qmCsvFile").files[0];
   if(!/^[A-Z0-9][A-Z0-9:._/-]{0,29}$/.test(asset)||["XAUUSD","BTCUSD"].includes(asset))throw Error("Enter a stock symbol, e.g. NSE:RELIANCE.");
   if(!file||file.size>4000000)throw Error("Select a CSV file up to 4 MB.");
   const rows=csvRows(await file.text(),"time,open,high,low,close");if(rows.length<25)throw Error("At least 25 completed candles required.");
   let prior=0;const step=stepMinutes[tf]*60000;
   const candles=rows.map((r,i)=>{const t=Date.parse(r[0]);if(r.length!==5||!r[0].endsWith("Z")||!r.slice(1).every(numeric)||!Number.isFinite(t)||t<=prior||t+step>Date.now()||(prior&&(t-prior)%step!==0))throw Error("Check UTC timestamp and interval at row "+(i+2));prior=t;const [open,high,low,close]=r.slice(1).map(Number);if(Math.min(open,high,low,close)<=0||high<Math.max(open,close)||low>Math.min(open,close))throw Error("Invalid OHLC at row "+(i+2));return {time:new Date(t).toISOString(),open,high,low,close}});
   storeMeter(asset,tf,candles,"USER CSV · not verified");meterFocus=meterKey(asset,tf);meterFilter="all";$("qmFilter").value="all";$("qmImportStatus").textContent="Stock added for this session.";renderMeter();
  }catch(e){$("qmImportStatus").textContent=e.message}
 };
}
function drawMeterHistory(points){
 const canvas=$("qmHistory"),w=Math.max(240,canvas.clientWidth),h=210,dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;
 const ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);const l=37,r=w-10,t=12,b=h-24,y=v=>t+(100-v)*(b-t)/200;
 const bands=[[100,75,"#efc76b22"],[75,20,"#38d9a012"],[20,-20,"#a5b5cd10"],[-20,-75,"#fa728812"],[-75,-100,"#efc76b22"]];
 bands.forEach(([a,z,color])=>{ctx.fillStyle=color;ctx.fillRect(l,y(a),r-l,y(z)-y(a))});ctx.font="10px system-ui";ctx.fillStyle="#a5b5cd";ctx.strokeStyle="#60728a55";
 [100,75,20,0,-20,-75,-100].forEach(v=>{ctx.beginPath();ctx.moveTo(l,y(v));ctx.lineTo(r,y(v));ctx.stroke();ctx.fillText(String(v),4,y(v)+3)});
 const p=points.slice(-120),x=i=>l+(r-l)*i/Math.max(1,p.length-1);ctx.lineWidth=2;
 for(let i=1;i<p.length;i++){ctx.beginPath();ctx.strokeStyle=meterColor(p[i].score);ctx.moveTo(x(i-1),y(p[i-1].score));ctx.lineTo(x(i),y(p[i].score));ctx.stroke()}
 p.forEach((v,i)=>{if(v.reversal){ctx.beginPath();ctx.fillStyle="#efc76b";ctx.arc(x(i),y(v.score),4,0,Math.PI*2);ctx.fill()}});ctx.fillStyle="#a5b5cd";ctx.fillText(p[0].time.slice(11,16)+" UTC",l,h-4);const end=p.at(-1).time.slice(11,16)+" UTC";ctx.fillText(end,r-ctx.measureText(end).width,h-4);
}
function renderMeter(){
 mountMeter();const entry=meterBook.get(meterFocus)||meterBook.values().next().value;if(!entry)return;
 const last=entry.points.at(-1),score=last.score;$("qmSymbol").textContent=entry.asset+" · "+entry.tf;$("qmScore").textContent=signed(score,0);$("qmScore").style.color=meterColor(score);$("qmZone").textContent=meterZone(score);$("qmZone").style.color=meterColor(score);$("qmPin").style.left=((score+100)/2)+"%";$("qmTrack").setAttribute("aria-valuenow",score);$("qmTrack").setAttribute("aria-valuetext",meterZone(score));
 $("qmSource").textContent=entry.source+" · last candle "+last.time.slice(0,16).replace("T"," ")+" UTC";
 const reversal=entry.points.findLast(p=>p.reversal);$("qmReversal").textContent=last.reversal?last.reversal+" rule triggered on latest candle":reversal?"Last reversal: "+reversal.reversal+" · "+reversal.time.slice(0,16).replace("T"," ")+" UTC":"No reversal confirmed in this sample";
 drawMeterHistory(entry.points);const list=$("qmList");list.replaceChildren();
 for(const [key,e] of meterBook){const p=e.points.at(-1),s=p.score;if(meterFilter!=="all"&&!(meterFilter==="bull"&&s>=20||meterFilter==="bear"&&s<=-20||meterFilter==="neutral"&&Math.abs(s)<20||meterFilter==="gold"&&Math.abs(s)>=75))continue;
  const btn=document.createElement("button");btn.className="qm-tile";btn.setAttribute("aria-pressed",String(e===entry));const title=document.createElement("span");title.textContent=e.asset+" · "+e.tf;const value=document.createElement("strong");value.textContent=signed(s,0)+" · "+meterZone(s);value.style.color=meterColor(s);const meta=document.createElement("small");meta.textContent=e.source;const time=document.createElement("small");time.textContent=p.time.slice(0,16).replace("T"," ")+" UTC";btn.append(title,value,meta,time);btn.onclick=()=>{meterFocus=key;renderMeter()};list.append(btn)}
 if(!list.children.length){const p=document.createElement("p");p.className="qm-sub";p.textContent="No instruments in this zone.";list.append(p)}
 renderScanner();
}
let meterLastCandles=null;
function updateActiveMeter(){
 const asset=$("strategyAsset").value,tf=$("strategyTf").value,key=meterKey(asset,tf);
 for(const a of ["XAUUSD","BTCUSD"])if(!meterBook.has(meterKey(a,tf)))storeMeter(a,tf,makeCandles(a,tf),"DEMO · synthetic candles");
 if(meterLastCandles!==activeCandles||meterFocus===""){meterLastCandles=activeCandles;storeMeter(asset,tf,activeCandles,activeSource);meterFocus=key}
 renderMeter();
}

function renderStrategy(){
 const raw=$("strategyCost").value,cost=Number(raw);if(!numeric(raw)||cost<0||cost>10){$("strategyError").textContent="Cost per fill must be 0–10%.";$("strategyError").className="small error";return}
 const c=activeCandles,r=calculateEMA(c,cost);$("strategySource").textContent=activeSource;$("strategyTitle").textContent=$("strategyAsset").value==="XAUUSD"?"Gold / USD":"Bitcoin / USD";$("strategyMeta").textContent=$("strategyTf").value+" · "+c.length+" completed candles · last "+c.at(-1).time.slice(0,16).replace("T"," ")+" UTC · "+activeSource;
 $("emaClose").textContent=c.at(-1).close.toFixed(2);$("emaValue").textContent=r.ema.at(-1).toFixed(2);$("emaSignal").textContent=r.lastCross;$("emaSignal").className=r.lastCross==="LONG"?"up":r.lastCross==="SHORT"?"down":"";
 $("strategyState").textContent=r.pending?r.pending+" cross · next open pending":r.position?"Simulated "+r.position.side.toLowerCase()+" open":"Flat";
 $("tradeCount").textContent=r.trades.length;$("tradeWin").textContent=r.trades.length?(100*r.trades.filter(t=>t.net>0).length/r.trades.length).toFixed(1)+"%":"—";setNum("tradeReturn",r.trades.reduce((n,t)=>n+t.net,0),"%");
 const tbody=$("strategyTrades");tbody.replaceChildren();
 for(const t of r.trades.slice(-10).reverse()){const tr=document.createElement("tr");[t.side,t.entryTime.slice(0,16).replace("T"," "),t.entry.toFixed(2),t.exitTime.slice(0,16).replace("T"," "),t.exit.toFixed(2),signed(t.net)+"%"].forEach((v,i)=>{const td=document.createElement("td");td.textContent=v;if(i===0)td.className=t.side==="LONG"?"up":"down";if(i===5)td.className=t.net>=0?"up":"down";tr.append(td)});tbody.append(tr)}
 if(!r.trades.length){let tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=6;td.textContent="No completed trades in this sample.";td.className="empty-row";tr.append(td);tbody.append(tr)}
 drawEMA(c,r);renderSMC();updateActiveMeter();
}
function loadStrategyDemo(){activeCandles=makeCandles($("strategyAsset").value,$("strategyTf").value);activeSource="DEMO · synthetic candles";$("strategyCsv").value="";$("strategyError").textContent="";renderStrategy()}
function selectStrategyInstrument(){const cached=meterBook.get(meterKey($("strategyAsset").value,$("strategyTf").value));if(cached&&!cached.source.startsWith("DEMO")){activeCandles=cached.candles;activeSource=cached.source;$("strategyCsv").value="";$("strategyError").textContent="";renderStrategy();feedStatus("candleFeedStatus","Previously loaded candles shown. Fetch again to refresh.")}else loadStrategyDemo()}
$("strategyAsset").onchange=selectStrategyInstrument;$("strategyTf").onchange=selectStrategyInstrument;$("demoStrategy").onclick=loadStrategyDemo;$("strategyCost").onchange=renderStrategy;
$("runStrategy").onclick=()=>{try{
 const rows=csvRows($("strategyCsv").value,"time,open,high,low,close");if(rows.length<25)throw Error("At least 25 completed candles are required.");const step=stepMinutes[$("strategyTf").value]*60000;let prior=null;const data=rows.map((r,i)=>{if(r.length!==5||!r.slice(1).every(numeric)||!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d{1,3})?)?Z$/.test(r[0]))throw Error("Invalid row "+(i+2));const t=Date.parse(r[0]);if(!Number.isFinite(t)||(prior!==null&&(t<=prior||t-prior!==step)))throw Error("Candles must be consecutive UTC timestamps at the selected interval; row "+(i+2));prior=t;const [open,high,low,close]=r.slice(1).map(Number);if(Math.min(open,high,low,close)<=0||high<Math.max(open,close)||low>Math.min(open,close))throw Error("Invalid OHLC values on row "+(i+2));return {time:new Date(t).toISOString(),open,high,low,close}});
 activeCandles=data;activeSource="USER CSV · not verified";$("strategyError").textContent="Backtest calculated from supplied candles.";$("strategyError").className="small success";renderStrategy()
 }catch(e){$("strategyError").textContent=e.message;$("strategyError").className="small error"}};
// Scanner uses loaded data only; no additional provider requests.
let scannerSnapshot=null;
function scannerFilterSort(rows,search,filter,sort){
 const q=search.trim().toUpperCase();
 const result=rows.filter(r=>r.symbol.toUpperCase().includes(q)&&(
 filter===0||filter===1&&r.change>0||filter===2&&r.change<0||filter===3&&r.change===0||
 filter===4&&r.rating!==null&&r.rating>=20||filter===5&&r.rating!==null&&r.rating<=-20||filter===6&&r.rating!==null&&Math.abs(r.rating)>=75));
 const rank=(a,b)=>sort===1?a.change-b.change:sort===2?Math.abs(b.change)-Math.abs(a.change):sort===3?(b.rating??-Infinity)-(a.rating??-Infinity):sort===4?(a.rating??Infinity)-(b.rating??Infinity):b.change-a.change;
 return result.sort((a,b)=>rank(a,b)||a.symbol.localeCompare(b.symbol));
}
function renderScanner(){
 if(!$("scannerRows"))return;
 const index=$("scannerUniverse").value==="index";
 const source=index?(scannerSnapshot?scannerSnapshot.source+" · "+scannerSnapshot.index+" · "+scannerSnapshot.meta:"No index snapshot loaded"):"Loaded candles · changes are per selected candle interval";
 const data=index?(scannerSnapshot?.rows||[]):Array.from(meterBook,([key,e])=>{
  const last=e.candles.at(-1),prev=e.candles.at(-2),score=e.points.at(-1).score;
  return {key,symbol:e.asset+" · "+e.tf,last:last.close,change:100*(last.close-prev.close)/prev.close,rating:score,source:e.source+" · "+last.time.slice(0,16).replace("T"," ")+" UTC"};
 });
 let filter=$("scannerFilter"),sort=$("scannerSort");
 for(const o of filter.options)if(Number(o.value)>=4)o.disabled=index;
 for(const o of sort.options)if(Number(o.value)>=3)o.disabled=index;
 if(index&&Number(filter.value)>=4)filter.value="0";if(index&&Number(sort.value)>=3)sort.value="0";
 const rows=scannerFilterSort(data,$("scannerSearch").value,Number(filter.value),Number(sort.value)),body=$("scannerRows");body.replaceChildren();
 $("scannerSource").textContent=source+" · "+rows.length+" matches"+(rows.length>200?" · showing first 200":"");
 for(const r of rows.slice(0,200)){
  const tr=document.createElement("tr");const cols=[r.symbol,Number(r.last).toLocaleString("en-IN",{maximumFractionDigits:6}),signed(r.change)+"%",r.rating===null?"—":signed(r.rating,0),r.source];
  cols.forEach((v,i)=>{const td=document.createElement("td");td.textContent=v;if(i===2)td.className=r.change>0?"up":r.change<0?"down":"";if(i===3&&r.rating!==null)td.style.color=meterColor(r.rating);tr.append(td)});
  const td=document.createElement("td"),link=document.createElement("a");link.className="link";link.href=index?"#pullers-draggers":"#quantMeter";link.textContent=index?"Index":"Meter";
  if(!index)link.onclick=()=>{meterFocus=r.key;renderMeter()};td.append(link);tr.append(td);body.append(tr);
 }
 if(!rows.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=6;td.className="empty-row";td.textContent="No matching instruments. Change filter or load data.";tr.append(td);body.append(tr)}
}
function setupScanner(){
 for(const id of ["scannerUniverse","scannerFilter","scannerSort"])$(id).addEventListener("change",renderScanner);
 $("scannerSearch").addEventListener("input",renderScanner);
}
// Portfolio uses user-entered values, separate currency ledgers, and local storage only.
const PF_STORAGE="quant-capital-portfolio-v1";
function holdingValid(r){
 return r&&typeof r.id==="string"&&typeof r.symbol==="string"&&/^[A-Z0-9][A-Z0-9:._/-]{0,29}$/.test(r.symbol)&&["INR","USD"].includes(r.currency)&&
 [r.qty,r.avg,r.last].every(v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1e12)&&r.qty>0&&r.avg>0;
}
function portfolioMath(r){
 const invested=r.qty*r.avg,value=r.qty*r.last,pnl=value-invested;
 return {invested,value,pnl,pct:100*pnl/invested};
}
function portfolioTotals(holdings){
 const totals={};
 for(const r of holdings){const a=portfolioMath(r),t=totals[r.currency]||(totals[r.currency]={invested:0,value:0,pnl:0});t.invested+=a.invested;t.value+=a.value;t.pnl+=a.pnl}
 return totals;
}
function setupPortfolio(){
 let holdings=[],editing=null,storageOK=true;
 try{let raw=JSON.parse(localStorage.getItem(PF_STORAGE)||"[]");if(Array.isArray(raw))holdings=raw.filter(holdingValid).slice(0,500)}catch{storageOK=false}
 const fmt=(v,c)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:c,maximumFractionDigits:2}).format(v);
 const status=(msg,error=false)=>{$("pfStatus").textContent=msg;$("pfStatus").className=error?"small error":"small muted"};
 function save(){try{localStorage.setItem(PF_STORAGE,JSON.stringify(holdings));storageOK=true}catch{storageOK=false}return storageOK}
 function reset(){editing=null;$("portfolioForm").reset();$("pfSave").textContent="Add holding";$("pfCancel").hidden=true}
 function render(){
  const totals=$("pfTotals");totals.replaceChildren();
  for(const [currency,t] of Object.entries(portfolioTotals(holdings))){
   const card=document.createElement("div");card.className="panel";const heading=document.createElement("h3");heading.textContent=currency+" holdings";card.append(heading);const metrics=document.createElement("div");metrics.className="metrics";
   for(const [label,value] of [["Invested",t.invested],["Market value",t.value],["Unrealized P&L",t.pnl]]){const box=document.createElement("div");box.className="metric";const span=document.createElement("span"),strong=document.createElement("strong");span.textContent=label;strong.textContent=fmt(value,currency);if(label==="Unrealized P&L")strong.className=value>0?"up":value<0?"down":"";box.append(span,strong);metrics.append(box)}
   card.append(metrics);totals.append(card)
  }
  const body=$("pfRows");body.replaceChildren();
  for(const r of holdings){
   const tr=document.createElement("tr"),a=portfolioMath(r);const cols=[r.symbol+" · "+r.currency,r.qty.toLocaleString("en-IN",{maximumFractionDigits:8}),fmt(r.avg,r.currency),fmt(r.last,r.currency),fmt(a.invested,r.currency),fmt(a.value,r.currency),fmt(a.pnl,r.currency),signed(a.pct)+"%"];
   cols.forEach((v,i)=>{const td=document.createElement("td");td.textContent=v;if(i>=6)td.className=a.pnl>0?"up":a.pnl<0?"down":"";tr.append(td)});
   const td=document.createElement("td");for(const label of ["Edit","Remove"]){const b=document.createElement("button");b.type="button";b.className="subtle";b.style.marginLeft="8px";b.textContent=label;b.onclick=()=>{
    if(label==="Edit"){editing=r.id;for(const [id,v] of [["pfSymbol",r.symbol],["pfCurrency",r.currency],["pfQty",r.qty],["pfAvg",r.avg],["pfLast",r.last]])$(id).value=v;$("pfSave").textContent="Save changes";$("pfCancel").hidden=false;$("pfSymbol").focus()}
    else {if(!confirm("Remove "+r.symbol+" from this portfolio?"))return;holdings=holdings.filter(x=>x.id!==r.id);if(editing===r.id)reset();const ok=save();render();status(ok?"Holding removed.":"Removed for this session; browser storage unavailable.",!ok)}
   };td.append(b)}tr.append(td);body.append(tr);
  }
  if(!holdings.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=9;td.className="empty-row";td.textContent="No holdings yet. Use the form above to add one.";tr.append(td);body.append(tr)}
 }
 $("portfolioForm").onsubmit=e=>{
  e.preventDefault();
  const id=editing||(globalThis.crypto?.randomUUID?.()||String(Date.now())+"-"+Math.random().toString(36).slice(2));
  const r={id,symbol:$("pfSymbol").value.trim().toUpperCase(),currency:$("pfCurrency").value,qty:Number($("pfQty").value),avg:Number($("pfAvg").value),last:Number($("pfLast").value)};
  if(!["pfQty","pfAvg","pfLast"].every(x=>numeric($(x).value))||!holdingValid(r)){status("Enter a valid symbol and finite quantity, average price and current price.",true);return}
  if(!editing&&holdings.length>=500){status("Portfolio limit is 500 holdings.",true);return}
  if(editing)holdings=holdings.map(x=>x.id===editing?r:x);else holdings.push(r);
  const ok=save();reset();render();status(ok?"Holding saved on this browser.":"Holding saved for this session only; browser storage unavailable.",!ok)
 };
 $("pfCancel").onclick=()=>{reset();status("Edit cancelled.")};
 render();if(!storageOK)status("Saved holdings could not be loaded; browser storage may be unavailable.",true)
}

setupScanner();setupPortfolio();
loadPulseDemo();loadStrategyDemo();let resizeTimer;window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(renderStrategy,100)});

// Signed-in owner-only connector; no market-data secret in this browser.
let marketEpoch=0,indexEpoch=0,candleBusy=false,indexBusy=false,candleTimer=null;
function feedStatus(id,message,error=false){$(id).textContent=message;$(id).className="small "+(error?"error":"muted")}
async function callMarket(body){
 if(!client)throw Error("Supabase is not connected.");
 const {data:{session:active},error}=await client.auth.getSession();if(error||!active)throw Error("Please sign in with the approved owner account.");
 const res=await fetch(SUPABASE_URL+"/functions/v1/market-data",{method:"POST",headers:{"Content-Type":"application/json",apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+active.access_token},body:JSON.stringify(body),signal:AbortSignal.timeout(30000)});
 const data=await res.json().catch(()=>null);
 if(!res.ok||!data||data.error)throw Error(data?.error||"Market function is not deployed or unavailable (HTTP "+res.status+").");
 return data;
}
function stopAuto(){clearTimeout(candleTimer);candleTimer=null;$("autoCandles").checked=false}
function scheduleCandle(){
 clearTimeout(candleTimer);if(!$("autoCandles").checked)return;
 const delay=stepMinutes[$("strategyTf").value]*60000;
 candleTimer=setTimeout(()=>{if(document.visibilityState==="hidden"){scheduleCandle();return}fetchCandles()},delay);
}
async function fetchCandles(){
 if(candleBusy)return;const epoch=marketEpoch,asset=$("strategyAsset").value,interval=$("strategyTf").value;
 candleBusy=true;$("fetchCandles").disabled=true;feedStatus("candleFeedStatus","Requesting completed candles from provider…");
 try{
  const d=await callMarket({kind:"candles",asset,interval});if(epoch!==marketEpoch)return;
  if(d.asset!==asset||d.interval!==interval||!Array.isArray(d.candles)||d.candles.length<25)throw Error("Unexpected provider candle response.");
  const step=stepMinutes[interval]*60000;
  let last=0;for(const r of d.candles){const t=Date.parse(r.time);if(!Number.isFinite(t)||t+step>Date.now()||last&&t-last!==step||![r.open,r.high,r.low,r.close].every(x=>typeof x==="number"&&Number.isFinite(x)&&x>0)||r.high<Math.max(r.open,r.close)||r.low>Math.min(r.open,r.close))throw Error("Incomplete or invalid candle data.");last=t}
  activeCandles=d.candles;activeSource="API · "+d.source;renderStrategy();
  const age=Math.max(0,Math.floor((Date.now()-last-step)/60000));
  feedStatus("candleFeedStatus","Last completed candle closed "+age+" min ago · received "+new Date(d.retrievedAt).toLocaleString()+". "+(age>stepMinutes[interval]*2?"Feed may be delayed or market closed.":"Provider candle data; not tick-by-tick."));
 }catch(e){if(epoch===marketEpoch){feedStatus("candleFeedStatus",e.message+" Existing data unchanged.",true);stopAuto()}}
 finally{candleBusy=false;$("fetchCandles").disabled=false;scheduleCandle()}
}
async function fetchIndex(){
 if(indexBusy)return;const epoch=indexEpoch,index=$("pulseIndex").value;indexBusy=true;$("fetchIndex").disabled=true;
 feedStatus("indexFeedStatus","Requesting complete index snapshot…");
 try{
  const d=await callMarket({kind:"index",index});if(epoch!==indexEpoch)return;
  if(d.index!==index||!numeric(d.close)||d.close<=0||!Array.isArray(d.rows)||d.rows.length<10||!d.rows.every(r=>Array.isArray(r)&&r.length===4&&typeof r[0]==="string"&&r.slice(1).every(x=>typeof x==="number"&&Number.isFinite(x)&&x>0))||Math.abs(d.rows.reduce((sum,r)=>sum+r[1],0)-100)>.1)throw Error("Incomplete index snapshot.");
  renderPulse(d.close,d.rows,"API · "+d.source,"Oldest quote "+new Date(d.oldestQuote).toLocaleString()+" · weights "+d.weightsAsOf);
  const age=Math.max(0,Math.floor((Date.now()-Date.parse(d.oldestQuote))/60000));
  feedStatus("indexFeedStatus","Oldest quote "+age+" min ago · provider snapshot, not guaranteed live. "+(age>15?"Market may be closed or delayed.":"")+" Refresh manually.");
 }catch(e){if(epoch===indexEpoch)feedStatus("indexFeedStatus",e.message+" Existing data unchanged.",true)}
 finally{indexBusy=false;$("fetchIndex").disabled=false}
}
$("fetchCandles").onclick=fetchCandles;$("fetchIndex").onclick=fetchIndex;
$("autoCandles").onchange=()=>{$("autoCandles").checked?fetchCandles():stopAuto()};
for(const id of ["strategyAsset","strategyTf","demoStrategy","runStrategy"]){$(id).addEventListener(id==="strategyAsset"||id==="strategyTf"?"change":"click",()=>{marketEpoch++;stopAuto();feedStatus("candleFeedStatus","Use Fetch market candles to request the selected instrument.")},true)}
for(const id of ["pulseIndex","demoPulse","runPulse"]){$(id).addEventListener(id==="pulseIndex"?"change":"click",()=>{indexEpoch++;feedStatus("indexFeedStatus","Use Fetch market data to request the selected index.")},true)}
$("signOutBtn").addEventListener("click",()=>{marketEpoch++;indexEpoch++;stopAuto();meterBook.clear();meterLastCandles=null;meterFocus="";loadStrategyDemo();loadPulseDemo();feedStatus("candleFeedStatus","Sign in to request market data.");feedStatus("indexFeedStatus","Sign in to request market data.")},true);

(()=>{if(cfgValid&&window.supabase){try{client=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);client.auth.onAuthStateChange((event,s)=>{sync(s);if(event==="PASSWORD_RECOVERY")showAuth("recover");else if(event==="SIGNED_IN"&&$("authDialog").open&&mode==="login")authMode("account")});client.auth.getSession().then(({data})=>sync(data.session))}catch{client=null}}})();
};
})();

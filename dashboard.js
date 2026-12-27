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
 const canvas=$("emaChart"),rect=canvas.getBoundingClientRect(),w=Math.max(280,rect.width),h=Math.max(180,rect.height),dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;const ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);
 const start=Math.max(0,candles.length-95),list=candles.slice(start),ev=calc.ema.slice(start),vals=list.map(x=>x.close).concat(ev.filter(x=>x!==null));let lo=Math.min(...vals),hi=Math.max(...vals);const pad=Math.max((hi-lo)*.14,hi*.0001);lo-=pad;hi+=pad;const left=12,right=w-65,top=14,bottom=h-28;const x=i=>left+(right-left)*i/Math.max(1,list.length-1),y=v=>top+(hi-v)/(hi-lo)*(bottom-top);
 ctx.font="11px system-ui";ctx.fillStyle="#95a8c4";ctx.strokeStyle="#26364e";
 for(let i=0;i<=4;i++){const v=hi-(hi-lo)*i/4,yy=y(v);ctx.beginPath();ctx.moveTo(left,yy);ctx.lineTo(right,yy);ctx.stroke();ctx.fillText(v.toFixed(0),right+6,yy+4)}
 function line(values,color){ctx.strokeStyle=color;ctx.lineWidth=1.7;ctx.beginPath();let started=false;values.forEach((v,i)=>{if(v===null)return;if(!started){ctx.moveTo(x(i),y(v));started=true}else ctx.lineTo(x(i),y(v))});ctx.stroke()}
 line(list.map(c=>c.close),"#72c3ff");line(ev,"#f5c77b");
 calc.signals.filter(s=>s.i>=start).forEach(s=>{const i=s.i-start,yy=y(list[i].close);ctx.fillStyle=s.side==="LONG"?"#64e0b3":"#ff8299";ctx.beginPath();ctx.arc(x(i),yy,3,0,Math.PI*2);ctx.fill()});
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

function renderStrategy(){
 const raw=$("strategyCost").value,cost=Number(raw);if(!numeric(raw)||cost<0||cost>10){$("strategyError").textContent="Cost per fill must be 0–10%.";$("strategyError").className="small error";return}
 const c=activeCandles,r=calculateEMA(c,cost);$("strategySource").textContent=activeSource;$("strategyTitle").textContent=$("strategyAsset").value==="XAUUSD"?"Gold / USD":"Bitcoin / USD";$("strategyMeta").textContent=$("strategyTf").value+" · "+c.length+" completed candles · last "+c.at(-1).time.slice(0,16).replace("T"," ")+" UTC";
 $("emaClose").textContent=c.at(-1).close.toFixed(2);$("emaValue").textContent=r.ema.at(-1).toFixed(2);$("emaSignal").textContent=r.lastCross;$("emaSignal").className=r.lastCross==="LONG"?"up":r.lastCross==="SHORT"?"down":"";
 $("strategyState").textContent=r.pending?r.pending+" cross · next open pending":r.position?"Simulated "+r.position.side.toLowerCase()+" open":"Flat";
 $("tradeCount").textContent=r.trades.length;$("tradeWin").textContent=r.trades.length?(100*r.trades.filter(t=>t.net>0).length/r.trades.length).toFixed(1)+"%":"—";setNum("tradeReturn",r.trades.reduce((n,t)=>n+t.net,0),"%");
 const tbody=$("strategyTrades");tbody.replaceChildren();
 for(const t of r.trades.slice(-10).reverse()){const tr=document.createElement("tr");[t.side,t.entryTime.slice(0,16).replace("T"," "),t.entry.toFixed(2),t.exitTime.slice(0,16).replace("T"," "),t.exit.toFixed(2),signed(t.net)+"%"].forEach((v,i)=>{const td=document.createElement("td");td.textContent=v;if(i===0)td.className=t.side==="LONG"?"up":"down";if(i===5)td.className=t.net>=0?"up":"down";tr.append(td)});tbody.append(tr)}
 if(!r.trades.length){let tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=6;td.textContent="No completed trades in this sample.";td.className="empty-row";tr.append(td);tbody.append(tr)}
 drawEMA(c,r);renderSMC();
}
function loadStrategyDemo(){activeCandles=makeCandles($("strategyAsset").value,$("strategyTf").value);activeSource="DEMO · synthetic candles";$("strategyCsv").value="";$("strategyError").textContent="";renderStrategy()}
$("strategyAsset").onchange=loadStrategyDemo;$("strategyTf").onchange=loadStrategyDemo;$("demoStrategy").onclick=loadStrategyDemo;$("strategyCost").onchange=renderStrategy;
$("runStrategy").onclick=()=>{try{
 const rows=csvRows($("strategyCsv").value,"time,open,high,low,close");if(rows.length<25)throw Error("At least 25 completed candles are required.");const step=stepMinutes[$("strategyTf").value]*60000;let prior=null;const data=rows.map((r,i)=>{if(r.length!==5||!r.slice(1).every(numeric)||!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d{1,3})?)?Z$/.test(r[0]))throw Error("Invalid row "+(i+2));const t=Date.parse(r[0]);if(!Number.isFinite(t)||(prior!==null&&(t<=prior||t-prior!==step)))throw Error("Candles must be consecutive UTC timestamps at the selected interval; row "+(i+2));prior=t;const [open,high,low,close]=r.slice(1).map(Number);if(Math.min(open,high,low,close)<=0||high<Math.max(open,close)||low>Math.min(open,close))throw Error("Invalid OHLC values on row "+(i+2));return {time:new Date(t).toISOString(),open,high,low,close}});
 activeCandles=data;activeSource="USER CSV · not verified";$("strategyError").textContent="Backtest calculated from supplied candles.";$("strategyError").className="small success";renderStrategy()
 }catch(e){$("strategyError").textContent=e.message;$("strategyError").className="small error"}};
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
$("signOutBtn").addEventListener("click",()=>{marketEpoch++;indexEpoch++;stopAuto();loadStrategyDemo();loadPulseDemo();feedStatus("candleFeedStatus","Sign in to request market data.");feedStatus("indexFeedStatus","Sign in to request market data.")},true);

(()=>{if(cfgValid&&window.supabase){try{client=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);client.auth.onAuthStateChange((event,s)=>{sync(s);if(event==="PASSWORD_RECOVERY")showAuth("recover");else if(event==="SIGNED_IN"&&$("authDialog").open&&mode==="login")authMode("account")});client.auth.getSession().then(({data})=>sync(data.session))}catch{client=null}}})();
};
})();

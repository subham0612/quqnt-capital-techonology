'use strict';
const $=id=>document.getElementById(id);
const catalog=[
 {name:'Bitcoin',symbol:'BTCUSD',group:'Crypto',base:48000},{name:'Gold',symbol:'XAUUSD',group:'Commodity',base:2600},
 {name:'Nifty 50',symbol:'NSE:NIFTY',group:'NSE',base:24000},{name:'Sensex',symbol:'BSE:SENSEX',group:'BSE',base:79000},
 {name:'Bank Nifty',symbol:'NSE:BANKNIFTY',group:'NSE',base:51500},{name:'Reliance',symbol:'NSE:RELIANCE',group:'NSE',base:1300},
 {name:'HDFC Bank',symbol:'NSE:HDFCBANK',group:'NSE',base:1700},{name:'Infosys',symbol:'NSE:INFY',group:'NSE',base:1800},
 {name:'TCS',symbol:'NSE:TCS',group:'NSE',base:3900},{name:'SBI',symbol:'NSE:SBIN',group:'NSE',base:790},
 {name:'Ethereum',symbol:'ETHUSD',group:'Crypto',base:3300},{name:'EUR/USD',symbol:'EURUSD',group:'Forex',base:1.09}];
const niftySymbols=["ADANIENT", "ADANIPORTS", "APOLLOHOSP", "ASIANPAINT", "AXISBANK", "BAJAJ-AUTO", "BAJAJFINSV", "BAJFINANCE", "BEL", "BHARTIARTL", "BSE", "CIPLA", "COALINDIA", "DRREDDY", "EICHERMOT", "ETERNAL", "GRASIM", "HCLTECH", "HDFCBANK", "HDFCLIFE", "HINDALCO", "HINDUNILVR", "ICICIBANK", "INDIGO", "INFY", "ITC", "JIOFIN", "JSWSTEEL", "KOTAKBANK", "LT", "M&M", "MARUTI", "MAXHEALTH", "NESTLEIND", "NTPC", "ONGC", "POWERGRID", "RELIANCE", "SBILIFE", "SBIN", "SHRIRAMFIN", "SUNPHARMA", "TATACONSUM", "TATASTEEL", "TCS", "TECHM", "TITAN", "TMPV", "TRENT", "ULTRACEMCO"];
for(const sym of niftySymbols)if(!catalog.some(a=>a.symbol==='NSE:'+sym))catalog.push({name:sym,symbol:'NSE:'+sym,group:'NSE',base:100});
const frames=['1m','5m','15m','30m','1h','4h','1d'],minutes={'1m':1,'5m':5,'15m':15,'30m':30,'1h':60,'4h':240,'1d':1440};
const apiUrl='https://ivwvhhgueujegslswmuj.supabase.co',publishable='sb_publishable_thv5j3yu7O7KK-zFLhPitw_jVAPuW-J';
let selected=catalog[0],tf='15m', candles=[],source='Unavailable',book=new Map(),tool='movers',client=null,session=null,epoch=0,requestBusy=false;
const money=(x,n=2)=>Number.isFinite(x)?x.toLocaleString('en-IN',{minimumFractionDigits:n,maximumFractionDigits:n}):'—';
const pct=x=>(x>=0?'+':'')+money(x)+'%';const color=x=>x>=0?'up':'down';const key=()=>selected.symbol+'|'+tf;
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x};
function clear(x){x.replaceChildren()}
function button(text,fn,cls=''){const b=el('button',cls,text);b.type='button';b.onclick=fn;return b}
function demo(a,f){let seed=[...a.symbol+f].reduce((v,c)=>(v*31+c.charCodeAt(0))>>>0,93),rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};let p=a.base;const out=[],step=minutes[f]*60000,start=Date.UTC(2025,0,6);for(let i=0;i<250;i++){const o=p,drift=Math.sin(i/24+seed%7)*.0009+(i>200?.00035:0);p=Math.max(a.base*.5,o*(1+drift+(rand()-.48)*.005));const high=Math.max(o,p)*(1+rand()*.0025),low=Math.min(o,p)*(1-rand()*.0025);out.push({time:new Date(start+i*step).toISOString(),open:o,close:p,high,low,volume:Math.round(100+rand()*8000)});}return out}
function ema(cs,len){let n=cs[0]?.close||0,a=2/(len+1);return cs.map(c=>(n=c.close*a+n*(1-a)))}
function model(cs){const e20=ema(cs,20),e50=ema(cs,50),rsi=[],atr=[],signals=[];let g=0,l=0,tr=0;for(let i=0;i<cs.length;i++){let c=cs[i],p=cs[i-1]||c,d=c.close-p.close;g=(g*13+Math.max(d,0))/14;l=(l*13+Math.max(-d,0))/14;tr=(tr*13+Math.max(c.high-c.low,Math.abs(c.high-p.close),Math.abs(c.low-p.close)))/14;rsi.push(l===0?(g===0?50:100):100-100/(1+g/l));atr.push(tr);const last=cs.slice(Math.max(0,i-10),i);const hi=Math.max(...last.map(x=>x.high)),lo=Math.min(...last.map(x=>x.low));signals.push(i<50?'WAIT':e20[i]>e50[i]&&rsi[i]>=55&&c.close>hi?'BUY':e20[i]<e50[i]&&rsi[i]<=45&&c.close<lo?'SELL':'WAIT')}
return {e20,e50,rsi,atr,signals}}
function smcSignals(cs,m){return cs.map((c,i)=>{if(i<52)return 'WAIT';const sweep=cs[i-1],prior=cs.slice(i-11,i-1),lo=Math.min(...prior.map(v=>v.low)),hi=Math.max(...prior.map(v=>v.high));return sweep.low<lo&&sweep.close>lo&&c.close>sweep.high&&m.e20[i]>m.e50[i]?'BUY':sweep.high>hi&&sweep.close<hi&&c.close<sweep.low&&m.e20[i]<m.e50[i]?'SELL':'WAIT'})}
function backtest(cs,rr,fee,mode='trend'){let m=model(cs),pos=null,closed=[];if(mode==='smc')m.signals=smcSignals(cs,m);for(let i=1;i<cs.length;i++){const c=cs[i],signal=m.signals[i-1];if(!pos&&signal!=='WAIT'&&signal!==m.signals[i-2]){let risk=m.atr[i-1]*1.5,dir=signal==='BUY'?1:-1;if(risk>0)pos={entry:c.open,stop:c.open-dir*risk,target:c.open+dir*risk*rr,dir,time:c.time}}
if(pos){const {dir,stop,target,entry}=pos,hitStop=dir===1?c.low<=stop:c.high>=stop,hitTarget=dir===1?c.high>=target:c.low<=target;if(hitStop||hitTarget){let exit=hitStop?(dir===1?Math.min(stop,c.open):Math.max(stop,c.open)):target;let ret=(exit-entry)/entry*dir*100-fee*(1+exit/entry);closed.push({...pos,exit,ret,reason:hitStop?'Stop':'Target'});pos=null}}}return {closed,win:closed.length?closed.filter(t=>t.ret>0).length/closed.length*100:null,net:closed.reduce((s,t)=>s+t.ret,0),open:pos}}
function paintChart(mouse=null){const c=$('chart'),r=c.getBoundingClientRect();if(!r.width)return;if(!candles.length){c.width=r.width;c.height=r.height;const ctx=c.getContext('2d');ctx.fillStyle='#9aafc8';ctx.font='14px Segoe UI';ctx.fillText('Waiting for actual provider candles',18,32);return;}const dpr=Math.min(devicePixelRatio||1,2),w=r.width,h=r.height;c.width=w*dpr;c.height=h*dpr;const ctx=c.getContext('2d');ctx.scale(dpr,dpr);const data=candles.slice(-75),m=model(candles),e20=m.e20.slice(-75),e50=m.e50.slice(-75),padL=12,padR=76,padT=16,padB=32,plotW=w-padL-padR,plotH=h-padT-padB;let min=Math.min(...data.map(x=>x.low),...e20,...e50),max=Math.max(...data.map(x=>x.high),...e20,...e50);const extra=(max-min||max*.01)*.08;min-=extra;max+=extra;const y=v=>padT+(max-v)/(max-min)*plotH,step=plotW/data.length,x=i=>padL+(i+.5)*step,body=Math.max(1,step*.68);ctx.font='11px Segoe UI, sans-serif';ctx.fillStyle='#8499b1';ctx.strokeStyle='#263647';ctx.lineWidth=1;for(let i=0;i<=5;i++){const a=max-(max-min)*i/5,yy=y(a);ctx.beginPath();ctx.moveTo(padL,yy);ctx.lineTo(w-padR,yy);ctx.stroke();ctx.fillText(money(a,selected.base<10?4:2),w-padR+7,yy+4)}
for(let i=0;i<data.length;i+=15){const xx=x(i);ctx.strokeStyle='#1e2c3d';ctx.beginPath();ctx.moveTo(xx,padT);ctx.lineTo(xx,h-padB);ctx.stroke();ctx.fillStyle='#8396ae';ctx.fillText(new Date(data[i].time).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'}),Math.max(4,xx-14),h-10)}
data.forEach((k,i)=>{const co=k.close>=k.open?'#40d6a4':'#ff767f';ctx.strokeStyle=co;ctx.fillStyle=co;ctx.beginPath();ctx.moveTo(x(i),y(k.high));ctx.lineTo(x(i),y(k.low));ctx.stroke();ctx.fillRect(x(i)-body/2,Math.min(y(k.open),y(k.close)),body,Math.max(1,Math.abs(y(k.open)-y(k.close))))});
[e20,e50].forEach((arr,j)=>{ctx.strokeStyle=j?'#63b9ff':'#f2c16b';ctx.lineWidth=1.5;ctx.beginPath();arr.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.stroke()});
const mode=$('strategyMode').value,signals=(mode==='smc'?smcSignals(candles,m):m.signals).slice(-75);
signals.forEach((signal,i)=>{if(signal==='WAIT'||signal===signals[i-1])return;const k=data[i],xx=x(i),yy=signal==='BUY'?y(k.low)+12:y(k.high)-12;ctx.fillStyle=signal==='BUY'?'#40d6a4':'#ff767f';ctx.beginPath();ctx.moveTo(xx,yy+(signal==='BUY'?-4:4));ctx.lineTo(xx-4,yy+(signal==='BUY'?4:-4));ctx.lineTo(xx+4,yy+(signal==='BUY'?4:-4));ctx.closePath();ctx.fill()});
const last=data.at(-1),lastY=y(last.close);ctx.setLineDash([4,4]);ctx.strokeStyle='#6da68e';ctx.beginPath();ctx.moveTo(padL,lastY);ctx.lineTo(w-padR,lastY);ctx.stroke();ctx.setLineDash([]);if(mouse!==null&&mouse>=padL&&mouse<=w-padR){const i=Math.max(0,Math.min(data.length-1,Math.floor((mouse-padL)/step))),k=data[i];ctx.strokeStyle='#8da5bf';ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(x(i),padT);ctx.lineTo(x(i),h-padB);ctx.stroke();ctx.setLineDash([]);const tip=$('chartTip');tip.hidden=false;tip.textContent='O '+money(k.open)+'  H '+money(k.high)+'  L '+money(k.low)+'  C '+money(k.close)}}
function select(a,f=tf){if(!a)return;selected=a;tf=f;epoch++;const saved=book.get(key());candles=saved?.candles||[];source=saved?.source||'Unavailable';$('asset').value=a.symbol;
 $('sourceLabel').textContent=source==='Provider'?'PROVIDER DATA':source==='CSV'?'IMPORTED CSV':'NO DATA';
 $('feedStatus').textContent=source==='Unavailable'?'Waiting for authorized provider candles. No synthetic data.':source==='CSV'?'Imported dataset; not used for live signals.':'Provider candles · verify last timestamp.';
 $('chartMeta').textContent=a.name+' · '+f+' · '+(candles.length?candles.length+' candles · '+formatProviderTime(candles.at(-1).time):'No provider data');
 $('quote').textContent=candles.length?money(candles.at(-1).close):'—';const ch=candles.length>1?(candles.at(-1).close/candles.at(-2).close-1)*100:null;
 $('movement').textContent=ch===null?'—':pct(ch);$('movement').className=ch===null?'':color(ch);
 $('frames').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.textContent===f));renderWatch();renderAlgo();paintChart();if(tool==='meter'||tool==='scanner')renderTool();if(typeof onSelectionRefresh==='function')onSelectionRefresh();if($('algoAsset'))$('algoAsset').value=a.symbol;if($('algoFrame'))$('algoFrame').value=f;
}
function demoChange(a){const c=demo(a,'1d');return (c.at(-1).close/c.at(-2).close-1)*100}
function renderTicker(){clear($('ticker'));catalog.slice(0,5).forEach(a=>{let c=demo(a,'1d'),ch=demoChange(a),d=el('button','tick');d.style.cssText='background:transparent;border:0;border-right:1px solid #26384e;text-align:left';d.append(el('span','',a.name),el('b','',money(c.at(-1).close,a.base<10?4:2)),el('small',color(ch),pct(ch)+' · Demo'));d.onclick=()=>{select(a);location.hash='terminal'};$('ticker').append(d)})}
function renderWatch(){clear($('watchlist'));const q=$('search').value.toLowerCase();catalog.filter(a=>(a.name+' '+a.symbol).toLowerCase().includes(q)).forEach(a=>{const c=demo(a,'1d'),ch=demoChange(a),b=el('button','watchrow'+(a===selected?' selected':''));b.append(el('b','',a.name),el('b','',money(c.at(-1).close,a.base<10?4:2)),el('small','',a.symbol),el('small',color(ch),pct(ch)));b.onclick=()=>select(a);$('watchlist').append(b)})}
function holdings(){try{return JSON.parse(localStorage.getItem('qct-holdings')||'[]')}catch{return []}}
function saveHoldings(h){try{localStorage.setItem('qct-holdings',JSON.stringify(h))}catch{}renderTool()}
function table(headers,rows){let w=el('div','tablewrap'),t=el('table'),head=el('thead'),hr=el('tr');headers.forEach(s=>hr.append(el('th','',s)));head.append(hr);t.append(head);let bd=el('tbody');rows.forEach(r=>{let tr=el('tr');r.forEach(v=>{let td=el('td');if(v instanceof Node)td.append(v);else td.textContent=v;tr.append(td)});bd.append(tr)});t.append(bd);w.append(t);return w}
function renderTool(){const root=$('toolContent');clear(root);document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===tool));if(tool==='movers'){renderNiftyMovers(root)}
else if(tool==='meter'){if(source!=='Provider'||!candles.length){root.append(el('h3','','Quant trend meter'),el('p','hint','Waiting for actual provider candles.'));return}const m=model(candles),last=candles.at(-1),e20=m.e20.at(-1),e50=m.e50.at(-1),rsi=m.rsi.at(-1),score=Math.round(Math.max(0,Math.min(100,(last.close>e20?25:0)+(e20>e50?25:0)+rsi/2)));root.append(el('h3','',selected.name+' · '+tf+' trend meter'),el('p','hint',source+' · Composite technical score, not probability.'));let meter=el('div','meter');meter.append(el('b',score>=55?'up':score<=45?'down':'',score+' / 100 · '+(score>=55?'Bullish':score<=45?'Bearish':'Neutral')));let track=el('div','meter-track'),needle=el('div','needle');needle.style.left=score+'%';track.append(needle);meter.append(track);let labels=el('div','meter-labels');labels.append(el('span','','Bearish'),el('span','','Neutral'),el('span','','Bullish'));meter.append(labels,el('p','hint','Based on price relative to EMA 20, EMA 20 vs EMA 50, and RSI 14.'));root.append(meter)}
else if(tool==='scanner'){root.append(el('h3','','Momentum Scanner'),el('p','hint','Only authorized provider candle datasets already fetched. Select a stock in the terminal to load its candles.'));const controls=el('div','settings'), market=el('select'), direction=el('select'), results=el('div');market.setAttribute('aria-label','Scanner market');direction.setAttribute('aria-label','Scanner signal');['All','NSE','BSE','Crypto','Commodity','Forex'].forEach(g=>market.append(el('option','',g)));['All','BUY','SELL','WAIT'].forEach(g=>direction.append(el('option','',g)));controls.append(market,direction);root.append(controls,results);function screen(){const rows=catalog.filter(a=>market.value==='All'||a.group===market.value).flatMap(a=>{const saved=book.get(a.symbol+'|'+tf),cs=saved?.source==='Provider'?saved.candles:null;if(!cs)return [];const m=model(cs),sig=m.signals.at(-1),change=(cs.at(-1).close/cs.at(-2).close-1)*100;if(direction.value!=='All'&&direction.value!==sig)return [];return [[a.name,a.group,saved?.source||'Demo',pct(change),money(m.rsi.at(-1),1),sig,button('Open chart',()=>{select(a);location.hash='terminal'})]]});clear(results);if(rows.length)results.append(table(['Symbol','Market','Source','Candle change','RSI','Rule signal',''],rows));else results.append(el('p','hint','No symbols match the selected filters.'))}market.onchange=screen;direction.onchange=screen;screen()}
else{root.append(el('h3','','Portfolio Watch'),el('p','hint','Manual holdings stored on this browser. Values are based on entered prices, not live prices.'));const f=el('form','portfolioform'),sel=el('select');catalog.forEach(a=>{let o=el('option','',a.name);o.value=a.symbol;sel.append(o)});const qty=el('input'),cost=el('input'),mark=el('input');[[qty,'Quantity'],[cost,'Entry price'],[mark,'Current price']].forEach(([x,p])=>{x.type='number';x.step='any';x.min='0.000001';x.required=true;x.placeholder=p;x.setAttribute('aria-label',p)});const add=el('button','primary','Add holding');add.type='submit';f.append(sel,qty,cost,mark,add);f.onsubmit=e=>{e.preventDefault();const h=holdings();h.push({symbol:sel.value,qty:Number(qty.value),cost:Number(cost.value),mark:Number(mark.value)});saveHoldings(h)};root.append(f);const h=holdings();if(!h.length)root.append(el('p','empty','No holdings added.'));else root.append(table(['Symbol','Quantity','Entry','Current','P&L',''],h.map((o,i)=>[o.symbol,money(o.qty,4),money(o.cost),money(o.mark),money((o.mark-o.cost)*o.qty),button('Remove',()=>saveHoldings(h.filter((_,j)=>j!==i)),'link')])))}}
let reactRoot=null;
function renderAlgo(){renderRealSmc();const rr=Number($('rr').value),fee=Math.max(0,Math.min(5,Number($('fee').value)||0)),mode=$('strategyMode').value,b=backtest(source==='Provider'?candles:[],rr,fee,mode);$('btTitle').textContent='Backtest · '+(source==='Provider'?'provider candles':'waiting for provider data');$('ruleNote').textContent=(mode==='smc'?'SMC-inspired sweep and next-candle structure confirmation; EMA trend filter. ':'EMA trend, RSI and breakout. ')+'Hypothetical next-open fills, 1.5 ATR stop. Stop wins on ambiguous candles. No guarantee of gain.';$('algoSymbol').textContent=selected.name+' · '+source;clear($('signalBoard'));frames.forEach(f=>{const item=f===tf?{candles,source}:book.get(selected.symbol+'|'+f),cs=item?.source==='Provider'?item.candles:null;const mod=cs?model(cs):null;const sig=mod?(mode==='smc'?smcSignals(cs,mod):mod.signals).at(-1):!supportedFrame(selected,f)?'UNSUPPORTED':'NO DATA';let card=el('div','signal');card.append(el('span','',f+' · '+(cs?formatProviderTime(cs.at(-1).time):'No provider data')),el('b',sig==='BUY'?'up':sig==='SELL'?'down':'',sig));$('signalBoard').append(card)});const stats=[['Closed trades',String(b.closed.length),''],['Net win rate',b.win===null?'—':money(b.win,1)+'%',''],['Sum net returns',b.closed.length?pct(b.net):'—',color(b.net)]];
if(window.React&&window.ReactDOM){if(!reactRoot)reactRoot=ReactDOM.createRoot($('stats'));reactRoot.render(React.createElement(React.Fragment,null,...stats.map(([l,v,c])=>React.createElement('div',{className:'metric',key:l},React.createElement('span',null,l),React.createElement('b',{className:c},v)))))}else{clear($('stats'));stats.forEach(([l,v,c])=>{let x=el('div','metric');x.append(el('span','',l),el('b',c,v));$('stats').append(x)})}
clear($('tradeList'));if(b.closed.length)$('tradeList').append(table(['Side','Exit','Net'],b.closed.slice(-4).reverse().map(t=>[t.dir===1?'Long':'Short',t.reason,pct(t.ret)])));else $('tradeList').append(el('p','hint','No closed simulated trades on currently loaded provider candles.'))}
function validate(rows){if(rows.length<60)throw Error('At least 60 candles are required.');let prev=0;for(const c of rows){const t=Date.parse(c.time);if(!Number.isFinite(t)||t<=prev||![c.open,c.high,c.low,c.close].every(n=>Number.isFinite(n)&&n>0)||c.high<Math.max(c.open,c.close)||c.low>Math.min(c.open,c.close))throw Error('Invalid, unordered or duplicate OHLC candles.');prev=t}return rows}
$('csv').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>5e6)throw Error('Use a CSV under 5 MB.');const lines=(await file.text()).trim().split(/\r?\n/),h=lines.shift().toLowerCase().replace(/^\uFEFF/,'').split(',').map(x=>x.trim());const idx=n=>h.indexOf(n),time=idx('time')>=0?idx('time'):idx('datetime');if([time,idx('open'),idx('high'),idx('low'),idx('close')].some(i=>i<0))throw Error('CSV headers must be time,open,high,low,close.');const rows=lines.filter(x=>x.trim()).map(line=>{const r=line.split(',');return {time:new Date(r[time].trim()).toISOString(),open:Number(r[idx('open')]),high:Number(r[idx('high')]),low:Number(r[idx('low')]),close:Number(r[idx('close')])}}).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time));validate(rows);book.set(key(),{candles:rows,source:'CSV'});select(selected,tf)}catch(err){$('feedStatus').textContent=err.message}finally{e.target.value=''}};
function sync(s){const changed=session?.user?.id!==s?.user?.id;session=s;if(changed){epoch++;book.clear();resetAutoFeed();resetMovers();select(selected,tf);renderTicker()}$('accountBtn').textContent=s?'My account · signed in':'My account';$('authForm').hidden=!!s;$('accountActions').hidden=!s;$('accountState').textContent=s?'Signed in as '+s.user.email:'Sign in with your existing Quant Capital Supabase account to request approved market data.'}
function initAuth(){if(!window.supabase)return;try{client=supabase.createClient(apiUrl,publishable);client.auth.onAuthStateChange((_,s)=>sync(s));client.auth.getSession().then(({data})=>sync(data.session))}catch{}}
$('accountBtn').onclick=()=>$('account').showModal();$('policyBtn').onclick=()=>$('policy').showModal();$('authForm').onsubmit=async e=>{e.preventDefault();if(!client){$('accountMessage').textContent='Authentication library unavailable.';return}try{const {error}=await client.auth.signInWithPassword({email:$('email').value,password:$('password').value});if(error)throw error;$('password').value='';$('accountMessage').textContent='Signed in.'}catch(err){$('accountMessage').textContent=err.message}};
$('signUp').onclick=async()=>{if(!client){$('accountMessage').textContent='Authentication library unavailable.';return}if(!$('authForm').reportValidity())return;try{const {error}=await client.auth.signUp({email:$('email').value,password:$('password').value,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;$('password').value='';$('accountMessage').textContent='Check your email for a confirmation if required.'}catch(err){$('accountMessage').textContent=err.message}};
$('signOut').onclick=async()=>{if(client){await client.auth.signOut();book.clear();select(selected,tf)}};$('pref').onchange=e=>{try{localStorage.setItem('qct-pref',e.target.value)}catch{}select(selected,e.target.value)};
// Provider requests and automatic refresh are configured after the existing UI initializes.
$('requestAccess').onclick=()=>{const name=$('tvName').value.trim();const msg='Hello Quant Capital Technology, I would like information about Quant Algo planned monthly access.'+(name?' My TradingView username is '+name+'.':'');window.open('https://wa.me/919835544249?text='+encodeURIComponent(msg),'_blank','noopener')};
$('menuBtn').onclick=()=>$('nav').classList.toggle('open');$('nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>$('nav').classList.remove('open')));
catalog.forEach(a=>{const o=el('option','',a.name+' · '+a.symbol);o.value=a.symbol;$('asset').append(o)});$('asset').onchange=()=>select(catalog.find(a=>a.symbol===$('asset').value));frames.forEach(f=>$('frames').append(button(f,()=>select(selected,f))));$('search').oninput=renderWatch;document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{tool=b.dataset.tool;renderTool();if(typeof autoTick==='function'&&autoReady)autoTick()});$('strategyMode').onchange=()=>{$('rr').value=$('strategyMode').value==='smc'?'4':'2';renderAlgo();paintChart()};$('rr').onchange=renderAlgo;$('fee').onchange=renderAlgo;$('chart').onmousemove=e=>paintChart(e.offsetX);$('chart').onmouseleave=()=>{$('chartTip').hidden=true;paintChart()};new ResizeObserver(()=>paintChart()).observe($('chart'));renderTicker();select(selected,tf);renderTool();initAuth();

document.querySelectorAll('[data-launch]').forEach(a=>a.addEventListener('click',()=>{tool=a.dataset.launch;renderTool()}));
const navTools=document.querySelector('.nav-tools');
navTools.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navTools.open=false}));
document.addEventListener('click',e=>{if(!navTools.contains(e.target))navTools.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')navTools.open=false});

// Interactive market overview. The heatmap intentionally uses equal-size tiles:
// no invented constituent weighting or impact on index points.
function showHeatmap(){
 const group=$('heatGroup').value,items=catalog.filter(a=>group==='All'||(group==='India'&&isIndian(a))||(group==='Global'&&!isIndian(a))||a.group===group);
 clear($('heatmap'));let up=0,down=0,flat=0,missing=0;
 for(const a of items){const p=providerRow(a);const ch=p.change,known=Number.isFinite(ch);if(!known)missing++;else if(ch>0)up++;else if(ch<0)down++;else flat++;
  const state=!known||ch===0?'flat':ch>0?'positive':'negative',tile=button('',()=>{select(a);location.hash='terminal'},'heat-tile '+state);tile.style.setProperty('--strength',String(known?.14+Math.min(.34,Math.abs(ch)/10):.08));
  tile.append(el('small','',a.group),el('strong','',a.name),el('b','',known?pct(ch):'—'),el('span','',money(p.price)));$('heatmap').append(tile);
 }
 const n=items.length||1,arc1=100*up/n,arc2=100*(up+down)/n;
 $('breadthRing').style.background='conic-gradient(#39ce9b 0 '+arc1+'%,#f16c82 '+arc1+'% '+arc2+'%,#52667b '+arc2+'% 100%)';
 $('breadthTotal').textContent=(up+down+flat)+' / '+items.length;$('advancers').textContent=up;$('decliners').textContent=down;$('unchanged').textContent=flat;
}
$('heatGroup').onchange=showHeatmap;showHeatmap();
let importedOi=null,importFileName='';
const chainMap={'NSE:NIFTY':{base:24000,step:50},'NSE:BANKNIFTY':{base:51500,step:100},'BSE:SENSEX':{base:79000,step:100}};
function sampleOi(symbol,scenario){
 const {base,step}=chainMap[symbol],t=scenario==='calls'?1.6:scenario==='puts'?.7:1;
 return Array.from({length:11},(_,i)=>{const d=i-5;return {strike:base+d*step,call_oi:Math.round((32000+39000*Math.exp(-((d-2)**2)/7)+(i*1913)%9000)*t),put_oi:Math.round((28000+39000*Math.exp(-((d+2)**2)/7)+(i*2203)%7000)/t),call_change_oi:(i-4)*1730,put_change_oi:(6-i)*1330,call_ltp:Math.max(10,145-d*step*.6),put_ltp:Math.max(10,145+d*step*.6)}})
}
function parseOi(text){
 const lines=text.trim().replace(/^\uFEFF/,'').split(/\r?\n/),h=lines.shift().toLowerCase().split(',').map(x=>x.trim());
 const required=['strike','call_oi','put_oi'],optional=['call_change_oi','put_change_oi','call_ltp','put_ltp'];
 if(required.some(x=>!h.includes(x)))throw Error('Required headers: strike, call_oi, put_oi.');
 const data=lines.filter(x=>x.trim()).map(line=>{const cells=line.split(',');const r={};for(const k of [...required,...optional]){let idx=h.indexOf(k);if(idx<0||!cells[idx]?.trim()){if(required.includes(k))throw Error('Missing required value: '+k);r[k]=null;continue}const v=Number(cells[idx]);if(!Number.isFinite(v)||(k==='strike'?v<=0:!k.includes('change')&&v<0))throw Error('Invalid numeric value: '+k);r[k]=v;}return r});
 if(!data.length||data.length>200)throw Error('Import 1 to 200 unique strike rows.');if(new Set(data.map(x=>x.strike)).size!==data.length)throw Error('Duplicate strike values.');return data.sort((a,b)=>a.strike-b.strike)
}
function renderOi(){
 const rows=importedOi||sampleOi($('optionSymbol').value,$('optionScenario').value);
 $('optionSource').textContent=importedOi?'IMPORTED CSV':'DEMO DATA';$('optionScenario').disabled=!!importedOi;
 $('optionNote').textContent=importedOi?'Imported snapshot: '+importFileName+' · verify underlying, expiry, source and timestamp.':'Synthetic chain with hypothetical strikes; no actual expiry or exchange prices.';
 const calls=rows.reduce((s,r)=>s+r.call_oi,0),puts=rows.reduce((s,r)=>s+r.put_oi,0),pcr=calls?puts/calls:NaN,maxCall=rows.reduce((a,b)=>a.call_oi>=b.call_oi?a:b),maxPut=rows.reduce((a,b)=>a.put_oi>=b.put_oi?a:b);
 clear($('optionMetrics'));[['Put / call OI',money(pcr,2)],['Total call OI',money(calls,0)],['Total put OI',money(puts,0)],['Peak call OI strike',money(maxCall.strike,0)],['Peak put OI strike',money(maxPut.strike,0)]].forEach(([label,value])=>{const card=el('div','metric');card.append(el('span','',label),el('b','',value));$('optionMetrics').append(card)});
 const peak=Math.max(1,...rows.flatMap(r=>[r.call_oi,r.put_oi]));
 clear($('oiGraph'));const legend=el('div','oiLegend');legend.append(el('span','down','Call OI'),el('span','','Strike'),el('span','up','Put OI'));$('oiGraph').append(legend);
 let shown=rows.length>15?rows.slice().sort((a,b)=>b.call_oi+b.put_oi-a.call_oi-a.put_oi).slice(0,15).sort((a,b)=>a.strike-b.strike):rows;
 shown.forEach(r=>{const row=el('div','oi-row'),left=el('div','oi-side call'),right=el('div','oi-side put'),bar1=el('span',''),bar2=el('span','');bar1.style.width=100*r.call_oi/peak+'%';bar2.style.width=100*r.put_oi/peak+'%';left.append(bar1);right.append(bar2);left.title='Call OI: '+money(r.call_oi,0);right.title='Put OI: '+money(r.put_oi,0);row.append(left,el('b','strike',money(r.strike,0)),right);$('oiGraph').append(row)});
 const fmt=(v,n=0)=>v===null?'—':money(v,n);
 const t=table(['Call OI','Call Δ OI','Call LTP','Strike','Put LTP','Put Δ OI','Put OI'],rows.map(r=>[fmt(r.call_oi),fmt(r.call_change_oi),fmt(r.call_ltp,2),fmt(r.strike),fmt(r.put_ltp,2),fmt(r.put_change_oi),fmt(r.put_oi)]));
 t.classList.add('oi-table');$('optionTable').replaceChildren(t)
}
$('optionSymbol').onchange=()=>{importedOi=null;renderOi()};
$('optionScenario').onchange=renderOi;
$('resetOption').onclick=()=>{importedOi=null;$('optionScenario').value='balanced';renderOi()};
$('optionCsv').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>2e6)throw Error('Use a CSV under 2 MB.');const symbol=$('optionSymbol').value;const parsed=parseOi(await file.text());if(symbol!==$('optionSymbol').value)throw Error('Underlying changed during import; retry.');importedOi=parsed;importFileName=file.name;renderOi()}catch(err){$('optionNote').textContent='Import failed: '+err.message+' · existing snapshot retained.'}finally{e.target.value=''}};
renderOi();
$('myHoldings').onclick=()=>{$('account').close()};
$('myPlan').onclick=()=>{$('account').close()};

// Private provider refresh. No provider keys or sessions are persisted here.
var autoEnabled=true,autoReady=false,autoTimer=null,autoAttemptAt=0;
var nextDue=new Map(),providerQuotes=new Map(),autoBlocked=false,activeRequest=null;
function isIndian(a){return ['NSE','BSE'].includes(a.group)}
function supportedFrame(a,f){return !isIndian(a)||f!=='4h'}
function supportedFeed(a){return isIndian(a)||['BTCUSD','XAUUSD'].includes(a.symbol)}
function regularIndiaHours(){
 const n=new Date(Date.now()+19800000),day=n.getUTCDay(),m=n.getUTCHours()*60+n.getUTCMinutes();
 return day>=1&&day<=5&&m>=555&&m<930;
}
function refreshDelay(a){return isIndian(a)&&regularIndiaHours()?60000:300000}
function autoRoute(){return ['home','terminal','algorithm','genie','smc','tools','overview'].includes(location.hash.slice(1)||'home')}
function autoStatus(message){
 const status=$('autoFeedStatus');if(status)status.textContent=message;
 const algo=$('algoAutoStatus');if(algo)algo.textContent=message;
}
function resetAutoFeed(){
 if(!autoReady)return;
 nextDue.clear();providerQuotes.clear();autoBlocked=false;
 activeRequest?.abort();renderTicker();renderWatch();
}
function onSelectionRefresh(){
 if(!autoReady)return;
 renderTicker();
 const item=book.get(key());
 if(item?.source==='Provider'){
  const q=item.quote,now=Date.now(),last=Date.parse(candles.at(-1).time);
  const age=Math.max(0,Math.floor((now-last)/60000));
  const freshAt=Number.isFinite(item.received)?new Date(item.received).toLocaleTimeString('en-IN'):'unknown';
  $('feedStatus').textContent=(item.provider||'Provider')+' · last candle '+new Date(last).toLocaleString('en-IN')+' ('+age+' min since start) · fetched '+freshAt+'. Completed candles, not tick-by-tick.';
  if(Number.isFinite(q?.ltp)&&q.ltp>0){
   $('quote').textContent=money(q.ltp,selected.base<10?4:2);
   $('movement').textContent=Number.isFinite(q.changePct)?pct(q.changePct)+' · session change':'Quote · change unavailable';
   $('movement').className=Number.isFinite(q.changePct)?color(q.changePct):'';
   if(q.time)$('feedStatus').textContent+=' · Quote time '+formatProviderTime(q.time)+'.';
  }else $('movement').textContent+=' · candle change';
 }
 setTimeout(autoTick,0);
}
function formatProviderTime(t){
 const s=String(t);const d=new Date(/^\d{13}$/.test(s)?Number(s):s);
 return Number.isFinite(d.getTime())?d.toLocaleString('en-IN'):'not supplied';
}
function providerRow(a){
 const item=providerQuotes?.get(a.symbol);
 if(!item)return {price:null,change:null,label:'Not fetched'};
 return {price:item.price,change:item.change,label:item.quote?'Quote snapshot':'Last candle'};
}
// Override demo-only ticker/watchlist: only real fetched snapshots are displayed
// in the quotes list, never synthetic prices mistaken for market quotes.
function renderTicker(){
 clear($('ticker'));
 catalog.slice(0,5).forEach(a=>{
  const p=providerRow(a),d=el('button','tick');
  d.style.cssText='background:transparent;border:0;border-right:1px solid #26384e;text-align:left';
  d.append(el('span','',a.name),el('b','',money(p.price,a.base<10?4:2)),
   el('small',Number.isFinite(p.change)?color(p.change):'',(Number.isFinite(p.change)?pct(p.change)+' · ':'')+p.label));
  d.onclick=()=>{select(a);location.hash='terminal'};$('ticker').append(d);
 });
}
function renderWatch(){
 clear($('watchlist'));const q=$('search').value.toLowerCase();
 catalog.filter(a=>(a.name+' '+a.symbol).toLowerCase().includes(q)).forEach(a=>{
  const p=providerRow(a),b=el('button','watchrow'+(a===selected?' selected':''));
  b.append(el('b','',a.name),el('b','',money(p.price,a.base<10?4:2)),el('small','',a.symbol+' · '+p.label),
   el('small',Number.isFinite(p.change)?color(p.change):'',Number.isFinite(p.change)?pct(p.change):'—'));
  b.onclick=()=>select(a);$('watchlist').append(b);
 });
}
async function requestProvider(manual=false,targetFrame=tf){
 if(requestBusy)return;
 if(!client||!session){if(manual){$('feedStatus').textContent='Sign in with your approved owner account.';$('account').showModal()}return}
 if(!supportedFeed(selected)||!supportedFrame(selected,targetFrame)){autoStatus('No authorized feed for this instrument.');return}
 const req=epoch,a=selected,frame=targetFrame,k=a.symbol+'|'+frame,uid=session.user.id,delay=frame===tf?refreshDelay(a):isIndian(a)?300000:900000;const isCurrent=()=>selected.symbol===a.symbol&&tf===frame;
 requestBusy=true;autoAttemptAt=Date.now();nextDue.set(k,Date.now()+delay);
 $('fetchBtn').disabled=true;
 const controller=new AbortController();activeRequest=controller;
 const timeout=setTimeout(()=>controller.abort(),25000);
 $('feedStatus').textContent='Requesting provider candles…';autoStatus('Fetching real provider data…');
 try{
  const {data:{session:s}}=await client.auth.getSession();
  if(!s||s.user.id!==uid||session?.user?.id!==uid)throw Error('Sign in again.');
  const endpoint=isIndian(a)?'india-live':'market-data',body=isIndian(a)?{symbol:a.symbol,interval:frame}:{kind:'candles',asset:a.symbol,interval:frame};
  const r=await fetch(apiUrl+'/functions/v1/'+endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:publishable,Authorization:'Bearer '+s.access_token},body:JSON.stringify(body),signal:controller.signal});
  const data=await r.json();
  if(!r.ok||data.error){
    if(r.status===401||r.status===403)autoBlocked=true;
    throw Error(data.error||'Provider returned HTTP '+r.status);
  }
  if(data.interval&&data.interval!==frame)throw Error('Unexpected interval returned.');
  const rows=validate(data.candles||[]);
  if(session?.user?.id!==uid||controller.signal.aborted)return;
  const q=data.quote,hasQuote=Number.isFinite(q?.ltp)&&q.ltp>0;
  book.set(k,{candles:rows,source:'Provider',provider:data.source||'Authorized provider',received:Date.now(),quote:hasQuote?q:null});
  providerQuotes.set(a.symbol,{price:hasQuote?q.ltp:rows.at(-1).close,change:hasQuote?(Number.isFinite(q.changePct)?q.changePct:null):null,quote:hasQuote,time:hasQuote?q.time:rows.at(-1).time});
  autoBlocked=false;
  if(isCurrent())select(a,frame);else{renderTicker();renderWatch();renderAlgo()}if($('heatmap'))showHeatmap()
  autoStatus('Provider snapshot received · '+new Date().toLocaleTimeString('en-IN'));
 }catch(err){
  if(session?.user?.id===uid&&isCurrent()){
   $('feedStatus').textContent='Provider unavailable: '+err.message+' · existing chart retained; verify its source.';
   autoStatus(autoBlocked?'Access denied. Check owner login; use Fetch provider to retry.':'Refresh failed; will retry when due.');
  }
  if(!autoBlocked&&session?.user?.id===uid)nextDue.set(k,Date.now()+Math.max(delay,60000));
 }finally{
  clearTimeout(timeout);if(activeRequest===controller)activeRequest=null;
  requestBusy=false;$('fetchBtn').disabled=false;
 }
}
function autoTick(){
 if(!autoReady||!autoEnabled||document.hidden||!autoRoute()||requestBusy)return;
 if(location.hash==='#tools'&&tool==='movers'){moverTick();return}
 if(!session){autoStatus('Auto refresh waits for approved owner login.');return}
 if(autoBlocked)return;
 if(!supportedFeed(selected)){autoStatus('No authorized feed for this instrument.');return}
 if(book.get(key())?.source==='CSV'){autoStatus('Imported CSV retained. Click Fetch provider to switch.');return}
 const now=Date.now(),due=nextDue.get(key())||0;
 if(now>=due&&now-autoAttemptAt>=15000&&supportedFrame(selected,tf)){requestProvider();return}
 if(['algorithm','smc','genie'].includes(location.hash.slice(1))&&now-autoAttemptAt>=15000){
  const other=['5m','15m','1h','1m','30m','4h','1d'].find(f=>f!==tf&&supportedFrame(selected,f)&&(nextDue.get(selected.symbol+'|'+f)||0)<=now&&book.get(selected.symbol+'|'+f)?.source!=='CSV');
  if(other){requestProvider(false,other);return}
 }
 autoStatus('Auto refresh active · '+Math.max(1,Math.ceil((Math.max(due,autoAttemptAt+15000)-now)/1000))+'s until next request · '+(isIndian(selected)&&regularIndiaHours()?'1 min':'5 min')+' interval');
}
function installAutoRefresh(){
 const bar=el('div','settings'),toggle=button('Auto refresh: ON',()=>{
  autoEnabled=!autoEnabled;toggle.textContent='Auto refresh: '+(autoEnabled?'ON':'OFF');toggle.setAttribute('aria-pressed',String(autoEnabled));
  if(autoEnabled){nextDue.delete(key());autoTick()}else autoStatus('Auto refresh paused.');
 },'outline');
 toggle.setAttribute('aria-pressed','true');
 const status=el('span','hint','Waiting for owner login');status.id='autoFeedStatus';status.setAttribute('role','status');bar.append(toggle,status);
 $('feedStatus').after(bar);
 const algoStatus=el('p','hint','');algoStatus.id='algoAutoStatus';$('algoSymbol').after(algoStatus);
 $('fetchBtn').onclick=()=>{autoBlocked=false;requestProvider(true)};
 autoReady=true;renderTicker();renderWatch();
 autoTimer=setInterval(autoTick,1000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)autoTick()});
 window.addEventListener('hashchange',autoTick);
 autoTick();
}
installAutoRefresh();

// NIFTY 50 personal quote snapshots; never populate a missing price with synthetic data.
var moverState={rows:null,time:null,error:'',busy:false,due:0,controller:null,blocked:false};
function resetMovers(){
 if(!moverState)return;
 moverState.controller?.abort();moverState={rows:null,time:null,error:'',busy:false,due:0,controller:null,blocked:false};
 if(tool==='movers')renderTool();
}
function renderNiftyMovers(root){
 const st=moverState||{},rows=st.rows||niftySymbols.map(symbol=>({symbol}));
 const available=rows.filter(r=>Number.isFinite(r.changePct));
 const rising=available.filter(r=>r.changePct>0).sort((a,b)=>b.changePct-a.changePct),falling=available.filter(r=>r.changePct<0).sort((a,b)=>a.changePct-b.changePct),flat=available.filter(r=>r.changePct===0);
 root.append(el('h3','','Nifty 50 · Pullers & Draggers'),el('p','hint','Ranked by session percentage change vs previous close. Not weighted index-point contribution. Constituents snapshot: 15 Dec 2026.'));
 const bar=el('div','settings'),refresh=button(st.busy?'Fetching…':'Refresh Nifty 50',()=>fetchMovers(true),'primary');
 refresh.disabled=!!st.busy;bar.append(refresh,el('span','hint',st.busy?'Requesting Upstox quotes…':st.error||(!session?'Sign in using approved owner account.':st.time?'Last fetched '+formatProviderTime(st.time)+' · automatic refresh when this page is open':'Waiting for real quotes…')));root.append(bar);
 const metrics=el('div','settings');for(const [label,value,cls] of [['Up',rising.length,'up'],['Down',falling.length,'down'],['Unchanged',flat.length,''],['Available',available.length+' / 50','']]){const m=el('div','metric');m.append(el('span','',label),el('b',cls,String(value)));metrics.append(m)}root.append(metrics);
 const cols=el('div','columns');for(const [arr,title,cls] of [[rising,'Top Pullers','up'],[falling,'Top Draggers','down']]){
  const box=el('div');box.append(el('h3',cls,title));if(!arr.length)box.append(el('p','hint','No matching quotes.'));
  for(const r of arr.slice(0,5)){const row=el('div','mover'),bar=el('div','bar'),fill=el('i',cls==='up'?'green':'red');fill.style.width=Math.min(100,100*Math.abs(r.changePct)/Math.max(.001,Math.abs(arr[0].changePct)))+'%';bar.append(fill);row.append(el('span','',r.symbol),bar,el('b',cls,pct(r.changePct)));box.append(row)}cols.append(box);
 }root.append(cols,el('h3','','All 50 stocks'));
 const ordered=[...rising,...flat,...falling,...rows.filter(r=>!Number.isFinite(r.changePct))];
 root.append(table(['NSE symbol','LTP ₹','Prev close ₹','Change ₹','Day change','Quote time',''],ordered.map(r=>[r.symbol,money(r.price),money(r.previousClose),money(r.change),el('b',Number.isFinite(r.changePct)?color(r.changePct):'',Number.isFinite(r.changePct)?pct(r.changePct):'—'),r.time?formatProviderTime(r.time):'—',button('Chart',()=>{select(catalog.find(a=>a.symbol==='NSE:'+r.symbol));location.hash='terminal'},'outline')])));
}
async function fetchMovers(manual=false){
 const st=moverState;if(!st||st.busy)return;
 if(!session||!client){if(manual)$('account').showModal();return}
 const uid=session.user.id,controller=new AbortController();st.busy=true;st.controller=controller;st.error='';st.due=Date.now()+(regularIndiaHours()?60000:300000);
 const timeout=setTimeout(()=>controller.abort(),25000);
 if(tool==='movers')renderTool();
 try{
  const {data:{session:s}}=await client.auth.getSession();if(s?.user?.id!==uid)throw Error('Sign in again.');
  const r=await fetch(apiUrl+'/functions/v1/india-live',{method:'POST',headers:{'Content-Type':'application/json',apikey:publishable,Authorization:'Bearer '+s.access_token},body:JSON.stringify({kind:'nifty-movers'}),signal:controller.signal});
  const d=await r.json();if(!r.ok||d.error){st.blocked=r.status===401||r.status===403;throw Error(d.error||'HTTP '+r.status)}
  if(!Array.isArray(d.rows)||d.rows.length!==50||new Set(d.rows.map(x=>x.symbol)).size!==50||!niftySymbols.every(sym=>d.rows.some(x=>x.symbol===sym)))throw Error('Incomplete or invalid constituent response.');
  if(moverState!==st||session?.user?.id!==uid||controller.signal.aborted)return;
  st.rows=d.rows;st.time=d.retrievedAt;st.blocked=false;
  for(const q of d.rows){if(Number.isFinite(q.price)&&q.price>0)providerQuotes.set('NSE:'+q.symbol,{price:q.price,change:q.changePct,quote:true,time:q.time})}
  renderTicker();renderWatch();showHeatmap();
 }catch(e){if(moverState===st){st.error='Quote refresh failed: '+e.message+(st.time?' · previous snapshot retained':' · no market values shown')}}
 finally{clearTimeout(timeout);st.busy=false;if(moverState===st&&tool==='movers')renderTool()}
}
function moverTick(){if(!moverState||!session||moverState.blocked||moverState.busy||Date.now()<moverState.due)return;fetchMovers()}
window.addEventListener('hashchange',()=>{if(location.hash==='#tools'&&tool==='movers'){renderTool();if(autoEnabled)moverTick()}});
if(tool==='movers')renderTool();

// Actual-candle SMC context, separate from animated educational examples.
function renderRealSmc(){
 const chart=$('smcRealChart'),status=$('smcRealStatus'),list=$('smcRealEvents');if(!chart||!status||!list)return;
 clear(list);
 const valid=source==='Provider'&&candles.length>=60;
 status.textContent=valid?selected.name+' · '+tf+' · '+formatProviderTime(candles.at(-1).time)+' · completed provider candles':'No provider data. Sign in and wait for refresh.';
 const w=chart.clientWidth||640,h=240;chart.width=w;chart.height=h;const ctx=chart.getContext('2d');if(!ctx)return;
 if(!valid){ctx.fillStyle='#9aafc8';ctx.font='14px Segoe UI';ctx.fillText('Waiting for real candles',18,32);return}
 const data=candles.slice(-65),lo=Math.min(...data.map(x=>x.low)),hi=Math.max(...data.map(x=>x.high)),spread=hi-lo||1,step=(w-64)/data.length,y=v=>14+(hi-v)/spread*(h-35),x=i=>8+(i+.5)*step,events=[];
 data.forEach((c,i)=>{const xx=x(i),co=c.close>=c.open?'#40d6a4':'#ff767f';ctx.strokeStyle=ctx.fillStyle=co;ctx.beginPath();ctx.moveTo(xx,y(c.high));ctx.lineTo(xx,y(c.low));ctx.stroke();ctx.fillRect(xx-step*.32,Math.min(y(c.open),y(c.close)),Math.max(1,step*.64),Math.max(1,Math.abs(y(c.open)-y(c.close))));
  if(i>=10){const prev=data.slice(i-10,i),top=Math.max(...prev.map(v=>v.high)),bottom=Math.min(...prev.map(v=>v.low));if(c.close>top)events.push({i,label:'Bullish 10-bar break',price:top});else if(c.close<bottom)events.push({i,label:'Bearish 10-bar break',price:bottom});if(c.low<bottom&&c.close>bottom)events.push({i,label:'Sell-side sweep',price:bottom});if(c.high>top&&c.close<top)events.push({i,label:'Buy-side sweep',price:top})}
  if(i>=2){if(c.low>data[i-2].high)events.push({i,label:'Bullish FVG',price:c.low});if(c.high<data[i-2].low)events.push({i,label:'Bearish FVG',price:c.high})}
 });
 ctx.font='10px Segoe UI';ctx.fillStyle='#9aafc8';ctx.fillText(money(hi),w-55,14);ctx.fillText(money(lo),w-55,h-20);
 for(const e of events.slice(-4)){ctx.strokeStyle='#f2c16b';ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(x(e.i),y(e.price));ctx.lineTo(w-60,y(e.price));ctx.stroke();ctx.setLineDash([]);list.append(el('li','',e.label+' · '+money(e.price)+' · '+formatProviderTime(data[e.i].time)))}
 if(!events.length)list.append(el('li','hint','No matching recent structure events.'));
}
window.addEventListener('resize',renderRealSmc);

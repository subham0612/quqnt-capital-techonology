/* Quant Capital Technology — React frontend, no build step.
 * Components own the page layout and navigation. The separate calculation
 * controller initializes the existing chart, auth and analytics widgets once.
 */
(() => {
  "use strict";
  if (!window.React || !window.ReactDOM) {
    document.getElementById("root").textContent = "React could not load. Please check your internet connection and reload.";
    return;
  }
  const h = React.createElement;
const popularTools=[
  ["pulse","Pullers / Draggers","Compare market movers and weighted index contributions."],
  ["quantMeter","Quant Meter","Momentum ratings and bullish / bearish breadth."],
  ["scanner","Quant Scanner","Find movers in your loaded market data."],
  ["portfolio","Quant Portfolio","Track holdings and unrealized profit or loss."]
];
function PopularToolsMenu({closeMenu}) {
  return h("details",{id:"popularToolsMenu",className:"popular-tools-menu",onKeyDown:e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary").focus();}}},
    h("style",null,`.popular-tools-menu{position:relative}.popular-tools-menu>summary{list-style:none;cursor:pointer;color:#9ec4ff;font-weight:700;white-space:nowrap;padding:8px 0}.popular-tools-menu>summary::-webkit-details-marker{display:none}.popular-tools-menu>summary:after{content:" ▾"}.popular-tools-menu[open]>summary:after{content:" ▴"}.popular-tools-popover{position:absolute;top:calc(100% + 12px);left:0;width:min(460px,85vw);display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#0e1b30;border:1px solid #3b5378;border-radius:12px;padding:10px;box-shadow:0 18px 45px #0008}.popular-tools-popover a{display:block;padding:13px;border-radius:8px;background:#15243b;min-width:0}.popular-tools-popover a:hover{background:#233b60}.popular-tools-popover strong{display:block;color:#e7f0ff;margin-bottom:5px}.popular-tools-popover small{display:block;color:#acbdd6;font-size:12px;line-height:1.4}@media(max-width:1150px){.popular-tools-popover{position:static;width:100%;margin-top:6px;box-shadow:none}}@media(max-width:420px){.popular-tools-popover{grid-template-columns:1fr}}`),
    h("summary",null,"Popular Tools"),
    h("div",{className:"popular-tools-popover"},...popularTools.map(([id,label,desc])=>h("a",{key:id,href:"#"+id,onClick:e=>{e.currentTarget.closest("details").open=false;closeMenu();}},h("strong",null,label),h("small",null,desc))))
  );
}
function Navigation() {
  const [open, setOpen] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  React.useEffect(() => {
    const update = event => setSignedIn(Boolean(event.detail));
    window.addEventListener("qct:session", update);
    return () => window.removeEventListener("qct:session", update);
  }, []);
  const navLinks = [["markets","Markets"],["india-markets","NSE / BSE"],["terminal","Terminal"],["strategy","Quant Algorithm"],["quant-algo","Pro · Quant Algo"],["smc","SMC Lab"],["academy","Academy"]];
  return h("header", null,
    h("nav", null,
      h("a", {"className":"brand","href":"#home"},
        h("span", {"className":"mark","aria-hidden":"true"},
          h("span", {"className":"bars"},
            h("i", null),
            h("i", null),
            h("i", null)
          )
        ),
        h("span", null,
          "QUANT CAPITAL",
          h("small", null, "TECHNOLOGY")
        )
      ),
      h("button", {className:"menu",id:"menuBtn",type:"button","aria-label":"Toggle navigation","aria-expanded":open,onClick:()=>setOpen(x=>!x)}, "☰"),
      h("div",{className:open?"links open":"links",id:"links"},
        h(PopularToolsMenu,{closeMenu:()=>setOpen(false)}),
        ...navLinks.map(([id,label])=>h("a",{key:id,href:"#"+id,onClick:()=>setOpen(false)},label)),
        h("button",{className:"btn ghost",id:"accountBtn",type:"button",onClick:()=>setOpen(false)},signedIn?"My account":"Sign in")
      )
    )
  );
}

function MarketTicker() {
  return h("div", {"className":"ticker"},
    h("iframe", {"className":"widget-frame","id":"ticker","title":"TradingView market ticker","height":"86","sandbox":"allow-scripts allow-popups allow-popups-to-escape-sandbox"})
  );
}

function Hero() {
  return h("section",{className:"hero genie-hero",id:"home"},
    h("style",null,`
    .genie-hero{background:#081221;isolation:isolate;overflow:hidden}
    .genie-hero:before{content:"";position:absolute;inset:-25%;z-index:-2;background:radial-gradient(ellipse at 72% 45%,#1c4383 0%,transparent 37%),radial-gradient(ellipse at 34% 70%,#104550 0%,transparent 40%);animation:genieGlow 12s ease-in-out infinite alternate}
    .genie-hero:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#5698d108 1px,transparent 1px),linear-gradient(90deg,#5698d108 1px,transparent 1px);background-size:52px 52px;mask-image:linear-gradient(90deg,transparent,#000)}
    .genie-hero .hero-inner{padding-top:64px;padding-bottom:64px;min-height:520px;grid-template-columns:1fr .85fr;gap:32px}
    .genie-copy h1{font-size:clamp(3.3rem,7vw,7rem);letter-spacing:-.075em;margin:18px 0 10px;line-height:.97}
    .genie-copy h1 em{display:block;background:linear-gradient(110deg,#f4f8ff 0%,#87c6ff 46%,#51ecd4 100%);background-clip:text;-webkit-background-clip:text;color:transparent}
    .genie-cycle{height:1.5em;position:relative;overflow:hidden;font-size:clamp(1.45rem,3.25vw,2.7rem);font-weight:780;color:#85daf7;letter-spacing:-.035em;margin:20px 0}
    .genie-cycle span:not(.visually-hidden){position:absolute;left:0;top:0;opacity:0;white-space:nowrap;animation:genieWords 9s linear infinite}
    .genie-cycle span:nth-of-type(2){animation-delay:3s}.genie-cycle span:nth-of-type(3){animation-delay:6s}
    .genie-stage{position:relative;min-height:410px;display:grid;place-items:center;isolation:isolate;overflow:hidden;border-radius:32px;background:radial-gradient(ellipse at center,#17426888,transparent 68%)}
    .genie-orbit{position:absolute;width:82%;aspect-ratio:1;border:1px dashed #6ccfff3d;border-radius:50%;animation:genieSpin 25s linear infinite}
    .genie-orbit:before,.genie-orbit:after{content:"";position:absolute;background:#82e8ff;width:8px;height:8px;box-shadow:0 0 16px #82e8ff;border-radius:50%;top:11%;left:18%}.genie-orbit:after{left:auto;right:7%;top:71%;background:#57e5bb}
    .genie-orbit.inner{width:65%;border:1px solid #5fb3ff26;animation-direction:reverse}
    .genie-robot{position:relative;width:210px;height:275px;animation:genieFloat 4.5s ease-in-out infinite;filter:drop-shadow(0 18px 40px #50bfff46);z-index:2}
    .genie-antenna{position:absolute;left:101px;top:0;width:8px;height:29px;background:linear-gradient(#93e8ff,#496f9a);border-radius:7px}
    .genie-antenna:before{content:"";position:absolute;width:17px;height:17px;top:-5px;left:-4px;border-radius:50%;background:#98ffee;box-shadow:0 0 18px #60fce8}
    .genie-head{position:absolute;top:24px;left:18px;width:174px;height:121px;border-radius:52px 52px 42px 42px;background:linear-gradient(155deg,#dff3ff,#6f9bc0 42%,#223d67 95%);border:1px solid #b0d6ff;box-shadow:inset 0 5px 8px #eef9ff75}
    .genie-ear{position:absolute;top:60px;width:22px;height:48px;background:linear-gradient(#739bca,#2d476a);border:1px solid #9ac3e1;border-radius:15px}.genie-ear.l{left:5px}.genie-ear.r{right:5px}
    .genie-visor{position:absolute;inset:29px 14px 22px;border-radius:26px;background:linear-gradient(145deg,#131f39,#050e1e);border:2px solid #9be4ff;box-shadow:inset 0 0 15px #206d9b,0 0 18px #2ca8ec66;display:flex;align-items:center;justify-content:space-evenly}
    .genie-eye{height:16px;width:28px;border-radius:14px;background:#70f8ed;box-shadow:0 0 15px #65f7e6;animation:genieBlink 6s infinite}
    .genie-torso{position:absolute;top:142px;left:41px;width:128px;height:105px;border-radius:29px 29px 48px 48px;background:linear-gradient(140deg,#b9d8ed,#4d79a6 60%,#253b61);border:1px solid #93c6f2;display:grid;place-items:center;z-index:2}
    .genie-chest{display:flex;align-items:end;justify-content:center;gap:6px;height:54px;width:76px;background:#10223c;border:1px solid #8bd5ff;border-radius:13px;padding:10px;box-shadow:0 0 14px #6dc8ff50}
    .genie-chest i{width:10px;background:#66eadb;border-radius:3px;height:35%;animation:genieBars 1.6s ease-in-out infinite alternate}.genie-chest i:nth-child(2){height:70%;animation-delay:-.8s}.genie-chest i:nth-child(3){height:95%;animation-delay:-.4s}
    .genie-arm{position:absolute;top:153px;width:27px;height:75px;border:1px solid #8caed0;border-radius:18px;background:linear-gradient(90deg,#2d527e,#b0d6ef);z-index:1}.genie-arm.l{left:17px;transform:rotate(26deg)}.genie-arm.r{right:17px;transform:rotate(-26deg)}
    .genie-beam{position:absolute;left:50%;top:240px;transform:translateX(-50%);width:98px;height:90px;background:linear-gradient(#72eaff80,transparent);clip-path:polygon(30% 0,70% 0,100% 100%,0 100%);filter:blur(5px)}
    .genie-base{position:absolute;bottom:36px;width:58%;height:48px;border-radius:50%;background:radial-gradient(ellipse,#4de9e639 0%,#1761a826 50%,transparent 70%);border:2px solid #5be8eb65;box-shadow:0 0 35px #46d7f43b;animation:geniePulse 3s ease-in-out infinite}
    .genie-float-card{position:absolute;z-index:3;background:#0b2034e8;border:1px solid #3a6f93;padding:9px 13px;border-radius:12px;color:#b6d9f2;font-size:12px;box-shadow:0 8px 22px #0005;animation:genieFloat 5s ease-in-out infinite}.genie-float-card strong{display:block;color:#e3f4ff;font-size:15px}.genie-float-card.one{top:19%;left:3%}.genie-float-card.two{right:3%;bottom:24%;animation-delay:-2s}.genie-float-card.three{bottom:6%;left:12%;animation-delay:-1s}
    @keyframes genieGlow{to{transform:translate(5%,-4%) scale(1.12)}}@keyframes genieWords{0%,100%{opacity:0;transform:translateY(80%)}4%,29%{opacity:1;transform:translateY(0)}33%{opacity:0;transform:translateY(-75%)}}@keyframes genieFloat{0%,100%{translate:0 0}50%{translate:0 -13px}}@keyframes genieSpin{to{rotate:360deg}}@keyframes genieBlink{0%,45%,49%,100%{scale:1 1}47%{scale:1 .1}}@keyframes genieBars{to{height:25%}}@keyframes geniePulse{50%{box-shadow:0 0 55px #41d9ff77;scale:1.08}}
    @media(max-width:850px){.genie-hero .hero-inner{grid-template-columns:1fr;padding-top:42px;padding-bottom:25px}.genie-stage{min-height:350px}.genie-copy h1{font-size:clamp(3.4rem,12vw,6rem)}.genie-float-card{font-size:11px}.genie-float-card strong{font-size:13px}.genie-stage .genie-orbit{max-width:400px}}
    @media(prefers-reduced-motion:reduce){.genie-hero *, .genie-hero:before{animation:none!important}.genie-cycle span:first-of-type{opacity:1;transform:none}}
    `),
    h("div",{className:"hero-inner"},
      h("div",{className:"genie-copy"},
        h("span",{className:"kicker"},"Quant Capital Technology"),
        h("h1",null,"Quant ",h("em",null,"Genie")),
        h("div",{className:"genie-cycle","aria-label":"Track trends, check momentum, find setups"},...["Track market trends.","Check momentum.","Find potential setups."].map(x=>h("span",{key:x,"aria-hidden":"true"},x))),
        h("p",{className:"lead"},"Explore Gold and Bitcoin with rule-based, multi-timeframe analysis. Quant Algorithm turns completed market candles into BUY, SELL or WAIT research signals."),
        h("div",{className:"actions"},h("a",{className:"btn",href:"#strategy"},"Open Quant Algorithm"),h("a",{className:"btn ghost",href:"#terminal"},"Explore markets"),h("button",{className:"btn ghost",id:"joinBtn"},"Create account")),
        h("p",{className:"market-note"},"Research and education only. Signals are not predictions or guaranteed returns.")),
      h("div",{className:"genie-stage","aria-hidden":"true"},
        h("div",{className:"genie-orbit"}),h("div",{className:"genie-orbit inner"}),h("div",{className:"genie-base"}),
        h("div",{className:"genie-robot"},
          h("div",{className:"genie-antenna"}),h("div",{className:"genie-ear l"}),h("div",{className:"genie-ear r"}),
          h("div",{className:"genie-head"},h("div",{className:"genie-visor"},h("i",{className:"genie-eye"}),h("i",{className:"genie-eye"}))),
          h("div",{className:"genie-arm l"}),h("div",{className:"genie-arm r"}),
          h("div",{className:"genie-torso"},h("div",{className:"genie-chest"},h("i"),h("i"),h("i"))),h("div",{className:"genie-beam"})),
        h("div",{className:"genie-float-card one"},"Market coverage",h("strong",null,"Gold · Bitcoin")),
        h("div",{className:"genie-float-card two"},"Timeframes",h("strong",null,"1m → 1 month")),
        h("div",{className:"genie-float-card three"},"Signal types",h("strong",null,"BUY / SELL / WAIT"))
      )
    )
  );
}

function MarketCoverage() {
  return h("section", {"className":"section","id":"markets"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Market coverage"),
        h("h2", null, "Explore the world’s markets")
      )
    ),
    h("div", {"className":"market-grid","id":"marketCards"})
  );
}

function IndianMarkets() {
  const nse = [["NIFTY 50","NSE:NIFTY"],["BANK NIFTY","NSE:BANKNIFTY"],["Reliance","NSE:RELIANCE"],["Infosys","NSE:INFY"],["TCS","NSE:TCS"],["HDFC Bank","NSE:HDFCBANK"],["SBI","NSE:SBIN"]];
  const bse = [["SENSEX","BSE:SENSEX"],["BANKEX","BSE:BANK"],["Reliance","BSE:RELIANCE"],["Infosys","BSE:INFY"],["TCS","BSE:TCS"],["HDFC Bank","BSE:HDFCBANK"],["SBI","BSE:SBIN"]];
  return h("section",{className:"section",id:"india-markets"},
    h("style",null,`.india-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.india-links{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.india-links button{font-size:13px}#privateIndia[hidden],#chart[hidden],#externalChart[hidden]{display:none!important}.private-chart{display:block;width:100%;height:auto;min-height:220px;background:#101a2b;border-radius:10px}.private-quote{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}.private-quote>div{background:#142238;padding:12px;border-radius:8px}.private-quote strong{display:block;font-size:20px;overflow-wrap:anywhere}.tab:disabled{opacity:.35;cursor:not-allowed}@media(max-width:700px){.india-grid{grid-template-columns:1fr}.private-quote{grid-template-columns:1fr}}`),
    h("div",{className:"heading"},h("h2",null,"Indian markets · NSE & BSE"),h("span",{className:"tag"},"Private workspace")),
    h("div",{className:"india-grid"},...[["NSE",nse],["BSE",bse]].map(([name,items])=>h("div",{key:name,className:"panel"},h("h3",null,name),h("div",{className:"india-links"},...items.map(([label,symbol])=>h("button",{key:symbol,type:"button",className:"btn ghost","data-india-symbol":symbol},label)))))),
    h("p",{className:"market-note"},"Choose an instrument, sign in with the approved owner account, and load your private Upstox data. No external chart redirect.")
  );
}
function MarketTerminal() {
  return h("section", {"className":"section","id":"terminal"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Research workspace"),
        h("h2", null, "Quant Terminal")
      ),
      h("span", {"className":"tag",id:"terminalProvider"}, "Private feed")
    ),
    h("div", {"className":"terminal-grid"},
      h("section", {"className":"panel"},
        h("div", {"className":"chart-head row"},
          h("div", null,
            h("h3", {"id":"chartName"}, "SENSEX"),
            h("div", {"className":"small muted","id":"chartCode"}, "BSE:SENSEX")
          ),
          h("a", {"className":"link small","id":"externalChart","target":"_blank","rel":"noopener noreferrer"}, "Open chart on TradingView")
        ),
        h("div", {"className":"tabs","id":"intervals"},
          h("button", {"className":"tab","data-int":"1"}, "1m"),
          h("button", {"className":"tab","data-int":"5"}, "5m"),
          h("button", {"className":"tab","data-int":"15"}, "15m"),
          h("button", {"className":"tab","data-int":"30"}, "30m"),
          h("button", {"className":"tab","data-int":"60"}, "1h"),
          h("button", {"className":"tab active","data-int":"D"}, "1D"),
          h("button", {"className":"tab","data-int":"W"}, "1W")
        ),
        h("p",{id:"chartFeedNote",className:"small muted",role:"status"}),
        h("div",{id:"privateIndia",hidden:true},
          h("div",{className:"row"},h("button",{id:"loadIndia",className:"btn",type:"button"},"Load / refresh data"),h("label",{className:"small muted"},h("input",{id:"autoIndia",type:"checkbox"})," Auto refresh 60 seconds")),
          h("p",{id:"indiaStatus",className:"small muted",role:"status"},"Sign in to load market data."),
          h("div",{className:"private-quote"},
            ...[["Last price","indiaLtp"],["Day change","indiaChange"],["EMA 5 (completed)","indiaEma"]].map(([label,id])=>h("div",{key:id},h("small",{className:"muted"},label),h("strong",{id},"—")))),
          h("svg",{id:"indiaSvg",className:"private-chart",viewBox:"0 0 800 390",role:"img","aria-label":"Indian market candlestick chart"}),
          h("p",{className:"small muted",id:"indiaAsOf"},"No data loaded."),
          h("p",{className:"market-note"},"Green/red completed candles · gold EMA 5 · quotes refreshed on request or every 60 seconds. Not tick streaming. Research only.")
        ),
        h("iframe", {"className":"widget-frame chart-frame","title":"Interactive TradingView candlestick chart","id":"chart","sandbox":"allow-scripts allow-popups allow-popups-to-escape-sandbox"}),
        h("p", {"className":"market-note",id:"globalChartNote"}, "Global widget data is provided by TradingView. Availability and delays vary.")
      ),
      h("aside", {"className":"panel"},
        h("div", {"className":"row"},
          h("h3", null, "Watchlist"),
          h("button", {"className":"tab","id":"favoritesBtn"}, "All assets")
        ),
        h("input", {"className":"search","id":"query","placeholder":"Search symbols","aria-label":"Search assets"}),
        h("div", {"className":"watchlist","id":"watchlist"}),
        h("p", {"className":"small muted"}, "Star symbols to keep favorites in this browser.")
      )
    )
  );
}

function MarketPulse() {
  return h("section", {"className":"section","id":"pulse"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Index intelligence"),
        h("h2", null, "Quant Market Pulse")
      ),
      h("div", {"className":"market-controls"},
        h("select", {"className":"input-dark","id":"pulseIndex","aria-label":"Index"},
          h("option", null, "NIFTY 50"),
          h("option", null, "BANK NIFTY")
        ),
        h("span", {"id":"pulseSource","className":"sample-tag"}, "DEMO · fictional data"),
        h("button", {"className":"btn ghost","id":"fetchIndex"}, "Fetch market data")
      )
    ),
    h("p", {"className":"small muted","id":"indexFeedStatus","role":"status"}, "Provider connection requires owner sign-in and configured index weights."),
    h("div",{className:"panel",id:"privateMovers",style:{marginBottom:"18px",borderColor:"#365886"}},
      h("div",{className:"heading"},h("div",null,h("h3",null,"NSE / BSE · Private movers"),h("p",{className:"small muted"},"Five selected stocks per exchange · daily % change, not index point impact.")),
        h("div",{className:"market-controls"},h("select",{id:"privateExchange",className:"input-dark","aria-label":"Exchange"},h("option",null,"NSE"),h("option",null,"BSE")),h("button",{id:"privateFetch",className:"btn",type:"button"},"Refresh quotes"))),
      h("p",{id:"privateStatus",className:"small muted",role:"status"},"Owner sign-in and Upstox setup required."),
      h("div",{className:"metrics"},h("div",{className:"metric"},h("span",null,"Breadth score"),h("strong",{id:"privateScore"},"—")),h("div",{className:"metric"},h("span",null,"Sentiment"),h("strong",{id:"privateSentiment"},"—")),h("div",{className:"metric"},h("span",null,"Advancing / declining"),h("strong",{id:"privateCounts"},"—"))),
      h("div",{className:"analytics-grid",style:{marginTop:"15px"}},...["Gainers","Losers"].map((label,i)=>h("div",{className:"panel",key:label},h("h3",{className:i?"down":"up"},label),h("div",{className:"table-scroll"},h("table",{className:"data-table"},h("thead",null,h("tr",null,...["Stock","Last ₹","Change %"].map(x=>h("th",{key:x},x)))),h("tbody",{id:i?"privateLosers":"privateGainers"})))))),
      h("p",{className:"small muted"},"Snapshot only, not tick-by-tick. Breadth is calculated only if all five quotes are available. No public redistribution."),
      h("div",{className:"actions"},h("a",{href:"#scanner",className:"btn ghost"},"Open scanner"),h("a",{href:"#portfolio",className:"btn ghost"},"Open portfolio"))),
    h("h3",null,"Weighted index contribution"),
    h("div", {"className":"panel"},
      h("div", {"className":"breadth-grid"},
        h("div", null,
          h("h3", null, "Market breadth meter"),
          h("div", {"className":"meter-score","id":"pulseScore"}, "—"),
          h("strong", {"id":"pulseLabel"}, "—"),
          h("div", {"className":"meta-line","id":"pulseMeta"})
        ),
        h("div", null,
          h("div", {"className":"meter-line","id":"breadthBar","role":"img","aria-label":"Market breadth"},
            h("i", {"id":"bullBar","style":{"background":"#36c79d"}}),
            h("i", {"id":"flatBar","style":{"background":"#8090a6"}}),
            h("i", {"id":"bearBar","style":{"background":"#ea6b82"}})
          ),
          h("div", {"className":"meter-legend"},
            h("span", {"className":"up","id":"upCount"}),
            h("span", {"className":"muted","id":"flatCount"}),
            h("span", {"className":"down","id":"downCount"})
          ),
          h("p", {"className":"small muted"}, "Breadth score = (advancing + half of unchanged) / supplied stocks × 100. Above 55: bullish; below 45: bearish; otherwise neutral. Descriptive, not predictive.")
        )
      ),
      h("div", {"className":"metrics"},
        h("div", {"className":"metric"},
          h("span", null, "Estimated pull"),
          h("strong", {"className":"up","id":"pullTotal"}, "—")
        ),
        h("div", {"className":"metric"},
          h("span", null, "Estimated drag"),
          h("strong", {"className":"down","id":"dragTotal"}, "—")
        ),
        h("div", {"className":"metric"},
          h("span", null, "Net contribution"),
          h("strong", {"id":"netTotal"}, "—")
        )
      )
    ),
    h("div", {"className":"analytics-grid","id":"pullers-draggers","style":{"marginTop":"14px"}},
      h("div", {"className":"panel"},
        h("h3", {"className":"up"}, "Top Pullers"),
        h("p", {"className":"small muted"}, "Positive estimated impact on the index · ",h("a",{href:"#pulse",className:"link"},"Change index")),
        h("div", {"className":"table-scroll"},
          h("table", {"className":"data-table"},
            h("thead", null,
              h("tr", null,
                h("th", null, "Constituent"),
                h("th", null, "Change %"),
                h("th", null, "Weight %"),
                h("th", null, "Impact pts")
              )
            ),
            h("tbody", {"id":"pullList"})
          )
        )
      ),
      h("div", {"className":"panel"},
        h("h3", {"className":"down"}, "Top Draggers"),
        h("p", {"className":"small muted"}, "Negative estimated impact on the index"),
        h("div", {"className":"table-scroll"},
          h("table", {"className":"data-table"},
            h("thead", null,
              h("tr", null,
                h("th", null, "Constituent"),
                h("th", null, "Change %"),
                h("th", null, "Weight %"),
                h("th", null, "Impact pts")
              )
            ),
            h("tbody", {"id":"dragList"})
          )
        )
      )
    ),
    h("div", {"className":"panel data-input"},
      h("details", null,
        h("summary", null, "Load your own index snapshot (CSV)"),
        h("p", {"className":"small muted"}, "Use your authorized data source. Include all constituents and actual index weights for full breadth coverage. Impact ≈ previous index close × weight% / 100 × stock change% / 100. Corporate actions and weight changes may affect accuracy."),
        h("div", {"className":"market-controls"},
          h("label", {"className":"field-inline"},
            "Previous index close ",
            h("input", {"type":"number","id":"indexClose","className":"input-dark","min":"0.01","step":"any","placeholder":"e.g. 25000"})
          ),
          h("label", {"className":"field-inline"},
            "Snapshot time ",
            h("input", {"type":"datetime-local","className":"input-dark","id":"snapshotTime"})
          )
        ),
        h("textarea", {"id":"pulseCsv","aria-label":"Index CSV","placeholder":"symbol,weight_pct,prev_close,last_price"}),
        h("div", {"className":"market-controls"},
          h("button", {"className":"btn","id":"runPulse"}, "Calculate snapshot"),
          h("button", {"className":"btn ghost","id":"demoPulse"}, "Load fictional demo")
        ),
        h("p", {"className":"small","id":"pulseError","role":"status"})
      ),
      h("p", {"className":"meta-line"}, "Provider snapshot requires licensed data and current index weights. Demo values are invented; imported data are not independently verified.")
    )
  );
}

const algoFrames=["1m","5m","15m","30m","45m","1h","2h","4h","8h","1D","1W","1M"];
function GeneeLab() {
  return h("section", {"className":"section","id":"strategy"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Systematic research · V10"),
        h("h2", null, "Quant Algorithm")
      ),
      h("div", {"className":"market-controls"},
        h("select", {"className":"input-dark","id":"strategyAsset","aria-label":"Strategy asset",defaultValue:"BTCUSD"},
          h("option", {"value":"XAUUSD"}, "Gold · XAU/USD"),
          h("option", {"value":"BTCUSD"}, "Bitcoin · Delta India BTCUSD perpetual")
        ),
        h("select", {"className":"input-dark","id":"strategyTf","aria-label":"Candle interval",defaultValue:"5m"},
          ...algoFrames.map(tf=>h("option",{key:tf,value:tf},tf==="1M"?"1 month":tf))
        ),
        h("span", {"className":"sample-tag","id":"strategySource"}, "DEMO · synthetic candles"),
        h("button", {"id":"fetchCandles","className":"btn ghost"}, "Fetch selected timeframe"),
        h("button",{id:"fetchAllGenee",className:"btn",type:"button"},"Fetch all 12 timeframes")
      )
    ),
    h("div", {"className":"row","style":{"flexWrap":"wrap","marginBottom":"12px"}},
      h("p", {"className":"small muted","id":"candleFeedStatus","role":"status","style":{"margin":0.0}}, "Provider connection requires owner sign-in and API setup. BTC uses Delta India perpetual history after V10 backend update. 45m, 8h and monthly aggregate smaller candles. Fetch all takes about 2 minutes."),
      h("label", {"className":"field-inline"},
        h("input", {"type":"checkbox","id":"autoCandles"}),
        " Auto-refresh selected timeframe (5 min check)"
      )
    ),
    h("style",null,`.genee-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0 0 16px}.genee-card{cursor:pointer;text-align:left;color:#e7f1ff;background:#13243c;border:1px solid #344c6d;border-radius:12px;padding:16px;width:100%}.genee-card[aria-pressed=true]{border-color:#83bdff;background:#1a3353}.genee-card strong{display:block;font-size:20px;margin:9px 0}.genee-card small{display:block;line-height:1.45;color:#adbed5;overflow-wrap:anywhere}.genee-card .up{color:#38d9a0}.genee-card .down{color:#fa7288}@media(max-width:620px){.genee-cards{grid-template-columns:1fr}}`),
    h("div",{className:"genee-cards","aria-label":"Timeframe signal cards"},...algoFrames.map(tf=>h("button",{key:tf,id:"geneeCard"+tf,type:"button",className:"genee-card","aria-pressed":tf==="5m",onClick:()=>{const select=document.getElementById("strategyTf");if(select.value!==tf){select.value=tf;select.dispatchEvent(new Event("change",{bubbles:true}))}}},h("span",null,tf==="1M"?"1 month":tf==="1W"?"1 week":tf==="1D"?"1 day":tf.endsWith("h")?tf.slice(0,-1)+" hour(s)":tf.slice(0,-1)+" minutes"),h("strong",{id:"geneeSignal"+tf},"NOT LOADED"),h("small",{id:"geneeMeta"+tf},"Fetch candles to calculate signal.")))),
    h("div", {"className":"strategy-layout"},
      h("div", {"className":"panel"},
        h("div", {"className":"row"},
          h("div", null,
            h("h3", {"id":"strategyTitle"}, "Gold / USD"),
            h("div", {"className":"meta-line","id":"strategyMeta"})
          ),
          h("div", {"className":"small"},
            h("span", {"style":{"color":"#72c3ff"}}, "● Candles"),
            " · ",
            h("span", {"style":{"color":"#f5c77b"}}, "● Trend EMA 20/50")
          )
        ),
        h("canvas", {"id":"emaChart","className":"strategy-chart","role":"img","aria-label":"Candlestick chart with Quant Algorithm signals"}),
        h("div", {"className":"metrics"},
          h("div", {"className":"metric"},
            h("span", null, "Latest close"),
            h("strong", {"id":"emaClose"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "RSI 14"),
            h("strong", {"id":"emaValue"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "Latest candle signal"),
            h("strong", {"id":"emaSignal"}, "—")
          )
        )
      ),
      h("div", {"className":"panel"},
        h("h3", null, "Signal & simulation"),
        h("div", {"className":"strategy-status","id":"strategyState"}, "—"),
        h("label",{className:"field-inline"},"Research rule ",h("select",{id:"strategyMode",className:"input-dark",defaultValue:"filtered"},h("option",{value:"filtered"},"SMC-inspired filter"),h("option",{value:"baseline"},"Breakout baseline"))),
        h("p", {id:"strategyRule","className":"small muted"}, "BUY / SELL: trend and slope, RSI range, recent liquidity sweep, three-candle FVG, 5-bar structure breakout and volatility/cost filter. Otherwise WAIT. Confirmed candle only; hypothetical next-open entry, 1.5 ATR stop and 2R target (1:2 before costs)."),
        h("p",{className:"small muted",id:"geneePlan"},"No simulated setup."),
        h("label", {"className":"field-inline"},
           "Fee + slippage per fill (%) ",
          h("input", {"type":"number","id":"strategyCost","className":"input-dark","min":"0","max":"10","step":".001","defaultValue":"0.079"})
        ),
        h("p",{className:"small muted"},"Default: 0.059% assumed taker fee including GST + 0.020% assumed slippage per fill. Adjust to actual execution costs; not a risk percentage."),
        h("div", {"className":"metrics"},
          h("div", {"className":"metric"},
            h("span", null, "Closed trades"),
            h("strong", {"id":"tradeCount"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "Win rate"),
            h("strong", {"id":"tradeWin"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "Sum net returns"),
            h("strong", {"id":"tradeReturn"}, "—")
          )
        ),
        h("div",{className:"metrics",style:{marginTop:"12px"}},...[
          ["Gross returns","tradeGross"],["Total modeled costs","tradeFees"],["Other rule net (2R)","tradeBaseline"],["Later 30% net","tradeTail"]
        ].map(([label,id])=>h("div",{className:"metric",key:id},h("span",null,label),h("strong",{id},"—")))),
        h("p",{id:"strategyEvidence",className:"small muted",role:"status"}),
        h("p", {"className":"meta-line"}, "Equal notional per trade; returns are summed, not compounded. Stops account for opening gaps; if both target and stop occur in one candle, stop takes precedence. Includes modeled fees/GST and slippage; excludes funding, liquidation and profit taxes. Later 30% trades use the same fixed rules, not a proven independent validation. Open trade excluded. No real orders or profitability guarantee.")
      )
    ),
    h("div", {"className":"panel","style":{"marginTop":"14px"}},
      h("h3", null, "Recent completed simulated trades"),
      h("div", {"className":"table-scroll"},
        h("table", {"className":"data-table"},
          h("thead", null,
            h("tr", null,
              h("th", null, "Side"),
              h("th", null, "Entry time"),
              h("th", null, "Entry"),
              h("th", null, "Exit time"),
              h("th", null, "Exit"),
              h("th", null, "Exit reason"),
              h("th", null, "Net return")
            )
          ),
          h("tbody", {"id":"strategyTrades"})
        )
      )
    ),
    h("div", {"className":"panel data-input"},
      h("details", null,
        h("summary", null, "Load historical OHLC candles (CSV)"),
        h("p", {"className":"small muted"}, "Use completed, consecutive candles in UTC, oldest to newest, aligned with the chosen interval. Minimum 60 rows. Header: time,open,high,low,close. Example time: 2026-01-01T00:00:00Z. Use data from your authorized provider."),
        h("input",{id:"strategyCsvFile",type:"file",accept:".csv,text/csv","aria-label":"Upload OHLC CSV"}),
        h("textarea", {"id":"strategyCsv","aria-label":"Historical OHLC CSV","placeholder":"time,open,high,low,close"}),
        h("div", {"className":"market-controls"},
          h("button", {"className":"btn","id":"runStrategy"}, "Run backtest"),
          h("button", {"className":"btn ghost","id":"demoStrategy"}, "Load synthetic demo")
        ),
        h("p", {"className":"small","id":"strategyError","role":"status"})
      ),
      h("p", {"className":"meta-line"}, "No automated trading. Provider candles may be delayed or unavailable. Backtest does not establish future performance.")
    )
  );
}

function SmcLab() {
  return h("section", {"className":"section","id":"smc"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Systematic research"),
        h("h2", null, "Quant SMC Strategy Lab")
      ),
      h("div", {"className":"market-controls"},
        h("span", {"className":"tag"}, "1:2 planned R:R"),
        h("span", {"className":"sample-tag","id":"smcSource"}, "DEMO · synthetic candles")
      )
    ),
    h("div", {"className":"panel"},
      h("div", {"className":"row","style":{"flexWrap":"wrap"}},
        h("div", null,
          h("h3", {"id":"smcTitle"}, "Gold / USD · 5m"),
          h("p", {"id":"smcMeta","className":"meta-line"})
        ),
        h("a", {"className":"btn ghost","href":"#strategy"}, "Change market or load candles")
      ),
      h("div", {"className":"notice","id":"smcState","role":"status"}, "Waiting for candle data."),
      h("div", {"className":"metrics smc-metrics"},
        h("div", {"className":"metric"},
          h("span", null, "Closed trades"),
          h("strong", {"id":"smcCount"}, "—")
        ),
        h("div", {"className":"metric"},
          h("span", null, "Net win rate"),
          h("strong", {"id":"smcWin"}, "—")
        ),
        h("div", {"className":"metric"},
          h("span", null, "Net total R"),
          h("strong", {"id":"smcNet"}, "—")
        ),
        h("div", {"className":"metric"},
          h("span", null, "Avg net R / trade"),
          h("strong", {"id":"smcAvg"}, "—")
        ),
        h("div", {"className":"metric"},
          h("span", null, "Max drawdown (closed R)"),
          h("strong", {"id":"smcDD"}, "—")
        ),
        h("div", {"className":"metric"},
          h("span", null, "Last 30% win rate"),
          h("strong", {"id":"smcTailWin"}, "—")
        )
      ),
      h("div", {"className":"notice","id":"smcQuality"}),
      h("p", {"className":"meta-line"}, "Same completed candles and cost per fill as Quant Algorithm. Fixed rules; no parameter fitting. Last 30% = later-period trades classified by entry time, not independent proof of performance. R is each trade's initial stop distance; no leverage or live orders.")
    ),
    h("div", {"className":"analytics-grid","style":{"marginTop":"14px"}},
      h("div", {"className":"panel"},
        h("h3", null, "SMC setup sequence"),
        h("div", {"className":"smc-step"},
          h("b", null, "1"),
          h("div", null,
            h("strong", null, "Liquidity sweep"),
            h("p", null, "Wick crosses a confirmed swing low or high and closes back inside.")
          )
        ),
        h("div", {"className":"smc-step"},
          h("b", null, "2"),
          h("div", null,
            h("strong", null, "Market Structure Shift (MSS)"),
            h("p", null, "Close breaks the opposite confirmed swing, followed by a directional three-candle FVG.")
          )
        ),
        h("div", {"className":"smc-step"},
          h("b", null, "3"),
          h("div", null,
            h("strong", null, "Fair Value Gap retest"),
            h("p", null, "A later candle touches the gap and closes beyond its midpoint in the setup direction. Simulated entry at the following open.")
          )
        ),
        h("div", {"className":"smc-step"},
          h("b", null, "4"),
          h("div", null,
            h("strong", null, "Fixed 1:2 exit plan"),
            h("p", null, "Stop beyond sweep extreme, with 0.10× prior ATR buffer. Target is four initial risk distances from entry.")
          )
        )
      ),
      h("div", {"className":"panel"},
        h("h3", null, "Latest setup / position"),
        h("div", {"className":"strategy-status","id":"smcSide"}, "Waiting"),
        h("div", {"className":"metrics"},
          h("div", {"className":"metric"},
            h("span", null, "Simulated entry"),
            h("strong", {"id":"smcEntry"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "Stop loss"),
            h("strong", {"id":"smcStop"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "Target"),
            h("strong", {"id":"smcTarget"}, "—")
          )
        ),
        h("p", {"id":"smcDetail","className":"small muted"}),
        h("p", {"className":"meta-line"}, "Swings require two candles on each side; confirmed only after the two following candles finish. Setups expire 12 bars after sweep. FVG must form at MSS or within three bars. Risk distance limited to 0.25–4× prior ATR. If both stop and target touch within a bar, stop first. Adverse opening gaps can lose more than 1R.")
      )
    ),
    h("div", {"className":"panel","style":{"marginTop":"14px"}},
      h("h3", null, "Recent completed SMC trades"),
      h("div", {"className":"table-scroll"},
        h("table", {"className":"data-table"},
          h("thead", null,
            h("tr", null,
              h("th", null, "Direction"),
              h("th", null, "Entry UTC"),
              h("th", null, "Entry"),
              h("th", null, "Stop"),
              h("th", null, "Target"),
              h("th", null, "Exit"),
              h("th", null, "Reason"),
              h("th", null, "Net R")
            )
          ),
          h("tbody", {"id":"smcTrades"})
        )
      ),
      h("p", {"className":"meta-line"}, "Target and stop are gross price distances. Fees, adverse gaps and spreads can reduce realized reward/risk. Open trades excluded. Research simulation only.")
    )
  );
}

function ResearchTools() {
  return h("section",{className:"section",id:"tools"},
    h("div",{className:"heading"},h("h2",null,"Popular Tools")),
    h("div",{className:"tools"},...popularTools.map(([id,label,desc])=>h("article",{className:"panel",key:id},h("h3",null,label),h("p",null,desc),h("a",{href:"#"+id,className:"btn ghost"},"Open "+label))))
  );
}
function Scanner() {
  return h("section",{className:"section",id:"scanner"},
    h("div",{className:"heading"},h("h2",null,"Quant Scanner"),h("span",{className:"tag"},"Loaded data")),
    h("div",{className:"panel"},
      h("div",{className:"market-controls"},
        h("label",{className:"field-inline"},"Universe",h("select",{id:"scannerUniverse",className:"input-dark"},h("option",{value:"private"},"Private NSE/BSE watchlist"),h("option",{value:"index"},"Selected index constituents"),h("option",{value:"momentum"},"Loaded candle instruments"))),
        h("input",{id:"scannerSearch",className:"input-dark",placeholder:"Search symbol","aria-label":"Search scanner symbols"}),
        h("label",{className:"field-inline"},"Filter",h("select",{id:"scannerFilter",className:"input-dark"},...["All","Advancing","Declining","Unchanged","Bullish score","Bearish score","Golden zone"].map((n,i)=>h("option",{key:n,value:String(i)},n)))),
        h("label",{className:"field-inline"},"Sort",h("select",{id:"scannerSort",className:"input-dark"},...["Top gainers","Top losers","Strongest move","Highest rating","Lowest rating"].map((n,i)=>h("option",{key:n,value:String(i)},n))))
      ),
      h("p",{className:"small muted",id:"scannerSource",role:"status"}),
      h("div",{className:"table-scroll"},h("table",{className:"data-table"},h("thead",null,h("tr",null,...["Symbol","Last price","Change %","Rating","Source / time","Open"].map(n=>h("th",{key:n},n)))),h("tbody",{id:"scannerRows"}))),
      h("p",{className:"small muted"},"Index changes use the selected snapshot's previous close. Candle changes compare the last two completed candles. Demo and imported data are labeled; no real-time scan of all NSE stocks."),
      h("div",{className:"actions"},h("a",{href:"#pulse",className:"btn ghost"},"Load index data"),h("a",{href:"#strategy",className:"btn ghost"},"Fetch candles"),h("a",{href:"#quantMeter",className:"btn ghost"},"Import stock candles"))
    )
  );
}
function Portfolio() {
  const field=(id,label,props={})=>h("label",{className:"field-inline",style:{flex:"1 1 145px",display:"grid",gap:"5px"}},label,h("input",{id,className:"input-dark",required:true,...props}));
  return h("section",{className:"section",id:"portfolio"},
    h("div",{className:"heading"},h("h2",null,"Quant Portfolio"),h("span",{className:"tag"},"Manual holdings")),
    h("div",{className:"panel"},
      h("p",{className:"small muted",style:{marginTop:0}},"Track holdings on this browser. Enter your quantities, average cost and latest price manually. No broker holdings connection; matching INR holdings can temporarily use the loaded private quote snapshot."),
      h("form",{id:"portfolioForm"},h("div",{className:"market-controls"},
        field("pfSymbol","Symbol",{type:"text",maxLength:30,placeholder:"NSE:RELIANCE"}),
        h("label",{className:"field-inline",style:{flex:"0 1 105px",display:"grid",gap:"5px"}},"Currency",h("select",{id:"pfCurrency",className:"input-dark"},h("option",null,"INR"),h("option",null,"USD"))),
        field("pfQty","Quantity",{type:"number",min:"0.00000001",step:"any",placeholder:"10"}),
        field("pfAvg","Average buy price",{type:"number",min:"0.00000001",step:"any",placeholder:"1000"}),
        field("pfLast","Current price",{type:"number",min:0,step:"any",placeholder:"1050"})
      ),
      h("div",{className:"actions",style:{marginTop:"14px"}},h("button",{className:"btn",id:"pfSave",type:"submit"},"Add holding"),h("button",{className:"btn ghost",id:"pfCancel",type:"button",hidden:true},"Cancel edit")),
      h("p",{id:"pfStatus",className:"small",role:"status"})),
      h("div",{className:"actions"},h("button",{id:"pfPrivatePrices",className:"btn ghost",type:"button"},"Use loaded private quotes"),h("span",{id:"pfPrivateInfo",className:"small muted"},"Manual prices")),
      h("div",{id:"pfTotals",className:"tools",style:{marginBottom:"15px"}}),
      h("div",{className:"table-scroll"},h("table",{className:"data-table"},h("thead",null,h("tr",null,...["Symbol / currency","Quantity","Avg cost","Current","Invested","Value","P&L","P&L %","Actions"].map(n=>h("th",{key:n},n)))),h("tbody",{id:"pfRows"}))),
      h("p",{className:"small muted"},"Unrealized P&L excludes fees and taxes. INR and USD totals are kept separate; no FX conversion. Browser storage is visible to anyone with access to this browser profile.")
    )
  );
}

function Academy() {
  return h("section", {"className":"section","id":"academy"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Trading education"),
        h("h2", null, "Quant Academy")
      )
    ),
    h("div", {"className":"lesson-grid"},
      h("article", {"className":"panel"},
        h("h3", null, "Market foundations"),
        h("p", null, "Learn how equities, futures, options and forex differ."),
        h("button", {"className":"btn ghost lesson","data-lesson":"0"}, "Read lesson")
      ),
      h("article", {"className":"panel"},
        h("h3", null, "Technical analysis"),
        h("p", null, "Understand candlesticks, trends and moving averages."),
        h("button", {"className":"btn ghost lesson","data-lesson":"1"}, "Read lesson")
      ),
      h("article", {"className":"panel"},
        h("h3", null, "Risk management"),
        h("p", null, "Understand leverage, drawdowns and trade journaling."),
        h("button", {"className":"btn ghost lesson","data-lesson":"2"}, "Read lesson")
      )
    )
  );
}

function ContactSupport() {
  return h("section", {id:"support","aria-labelledby":"supportHeading",style:{
    margin:"24px 0 32px",padding:"clamp(24px,5vw,55px)",borderRadius:"18px",
    border:"1px solid #2a5360",background:"radial-gradient(ellipse at 95% 0%, #164f51 0%, transparent 55%), linear-gradient(130deg, #101d32, #102b36)"
  }},
    h("div", {style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"28px"}},
      h("div", {style:{flex:"1 1 320px",minWidth:0}},
        h("span", {style:{color:"#77e4bd",fontSize:"13px",fontWeight:700}}, "Contact & support"),
        h("h2", {id:"supportHeading",style:{fontSize:"clamp(26px,3.6vw,42px)",lineHeight:1.15,margin:"9px 0 12px"}}, "Have questions about Quant Capital?"),
        h("p", {style:{color:"#bdcedf",maxWidth:"540px",margin:0}}, "Contact us on WhatsApp for help with the platform, features and educational resources.")
      ),
      h("div", {style:{flex:"0 1 290px",maxWidth:"100%"}},
        h("a", {href:"https://wa.me/919835544249",target:"_blank",rel:"noopener noreferrer",
          "aria-label":"Chat on WhatsApp at +91 98355 44249",
          style:{display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:"10px",background:"#25d366",color:"#062a19",borderRadius:"10px",padding:"14px 18px",fontWeight:750,textAlign:"center",boxShadow:"0 8px 25px #061a2633"}},
          h("span", {"aria-hidden":"true",style:{fontSize:"20px"}}, "✆"), "Chat on WhatsApp"
        ),
        h("p", {style:{color:"#c3d9df",textAlign:"center",fontSize:"15px",margin:"10px 0 0"}}, "+91 98355 44249")
      )
    )
  );
}

// Original product animation; intentionally illustrative, not a market feed.
const proPreviewBars=[
 [24,38,20,44],[38,32,29,47],[32,40,25,45],[40,54,35,61],
 [54,47,43,62],[47,59,42,67],[59,68,53,74],[68,61,57,77],
 [61,50,46,70],[50,58,45,64],[58,70,50,75],[70,66,60,78],
 [66,79,62,85],[79,74,69,87],[74,86,70,94],[86,81,75,95]
];
function ProAlgoPreview(){
  const [paused,setPaused]=React.useState(false);
  const [visible,setVisible]=React.useState(false);
  React.useEffect(()=>{
    const el=document.getElementById("proAlgoPreview");
    if(!el||typeof IntersectionObserver==="undefined"){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){setVisible(true);observer.disconnect();}
    },{threshold:.2});
    observer.observe(el);return ()=>observer.disconnect();
  },[]);
  return h("figure",{id:"proAlgoPreview",className:"qa-preview"+(visible?" qa-preview-visible":"")+(paused?" qa-preview-paused":"")},
    h("div",{className:"qa-preview-head"},
      h("strong",null,"Indicator preview"),
      h("button",{type:"button",className:"qa-motion-control","aria-pressed":paused,onClick:()=>setPaused(v=>!v)},paused?"Play animation":"Pause animation")
    ),
    h("div",{className:"qa-chart",role:"img","aria-label":"Illustrative green and red candlesticks with example BUY and SELL signal labels. Not actual market data."},
      h("div",{className:"qa-chart-sweep","aria-hidden":"true"}),
      ...proPreviewBars.map(([open,close,low,high],i)=>{
        const color=close>=open?"#56e3b5":"#f57b8e",lo=Math.min(open,close),height=Math.abs(close-open);
        return h("div",{key:i,className:"qa-demo-candle","aria-hidden":"true",style:{left:(4+i*6.1)+"%",color,animationDelay:(i*.055)+"s"}},
          h("i",{className:"qa-wick",style:{bottom:low+"%",height:(high-low)+"%"}}),
          h("i",{className:"qa-body",style:{bottom:lo+"%",height:height+"%"}})
        );
      }),
      h("span",{className:"qa-chart-tag buy","aria-hidden":"true"},"BUY"),
      h("span",{className:"qa-chart-tag sell","aria-hidden":"true"},"SELL")
    ),
    h("figcaption",null,"Illustrative animation · Not live data or trading performance.")
  );
}
function FounderProfile(){
  return h("section",{id:"founder",className:"qct-founder","aria-labelledby":"founderHeading"},
    h("style",null,`
      .qct-founder{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:clamp(24px,5vw,64px);padding:clamp(24px,5vw,52px);margin:42px 0 28px;border-radius:22px;border:1px solid #2a405c;background:linear-gradient(125deg,#0d1c30,#132744 70%,#10283a);align-items:center}
      .qct-founder-identity{min-height:248px;display:grid;place-items:center;position:relative;isolation:isolate;overflow:hidden;border-radius:16px;background:radial-gradient(ellipse at center,#3765a644,transparent 70%),#0a1628;border:1px solid #35506d}
      .qct-founder-identity:before,.qct-founder-identity:after{content:"";position:absolute;z-index:-1;width:210px;height:210px;border:1px solid #628ed64d;border-radius:25%;transform:rotate(26deg)}.qct-founder-identity:after{width:270px;height:270px;transform:rotate(-20deg);border-color:#6bd3dd20}
      .qct-founder-monogram{font-size:clamp(3.5rem,8vw,6rem);font-weight:800;letter-spacing:-.09em;color:#d9eaff;text-shadow:0 10px 40px #4392ed55}
      .qct-founder-copy{min-width:0}.qct-founder-copy h2{font-size:clamp(1.9rem,4vw,3.6rem);line-height:1.07;letter-spacing:-.045em;margin:9px 0 12px;color:#eff6ff;overflow-wrap:anywhere}
      .qct-founder-role{margin:0;font-size:clamp(15px,2vw,19px);font-weight:750;color:#80c0fa}.qct-founder-copy p:not(.qct-founder-role){color:#c0cee1;line-height:1.7;max-width:670px}
      .qct-founder-vision{margin:20px 0 0;padding:16px 0 0;border-top:1px solid #34506b}.qct-founder-vision strong{color:#f0f6ff;font-size:17px}
      @media(max-width:750px){.qct-founder{grid-template-columns:1fr}.qct-founder-identity{min-height:200px}}
    `),
    h("div",{className:"qct-founder-identity","aria-hidden":"true"},h("span",{className:"qct-founder-monogram"},"SC")),
    h("div",{className:"qct-founder-copy"},
      h("span",{className:"kicker"},"Meet our founder"),
      h("h2",{id:"founderHeading"},"Subham Kumar Chaudhary"),
      h("p",{className:"qct-founder-role"},"Founder & CEO · Quant Capital Technology"),
      h("p",null,"With a background in computer science and independent market research, Subham Kumar Chaudhary is building Quant Capital Technology to make market analytics more accessible and easier to understand."),
      h("div",{className:"qct-founder-vision"},h("strong",null,"Our vision"),h("p",null,"Bring systematic research, market intelligence and practical trading education together in one platform, with a focus on clarity, transparency and disciplined analysis."))
    )
  );
}

function QuantAlgoPro(){
  const [username,setUsername]=React.useState("");
  const valid=/^[A-Za-z0-9_.-]{1,40}$/.test(username.trim());
  // Launch remains disabled until owner provides an approved hosted checkout.
  const checkoutURL=""; 
  const checkoutReady=/^https:\/\//.test(checkoutURL);
  const request=()=>{if(!valid)return;const message="Hello Quant Capital, I am interested in Quant Algo at ₹9,999/month. My TradingView username: "+username.trim()+". Please confirm availability and subscription terms before payment.";window.open("https://wa.me/919835544249?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");};
  return h("section",{id:"quant-algo",className:"qa-pro"},
    h("style",null,`
      .qa-pro{margin:48px 0;padding:36px;border:1px solid #355478;border-radius:24px;background:radial-gradient(ellipse at 15% 0%,#1a3558,#0b1526 65%);display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.85fr);gap:32px;align-items:center;position:relative;isolation:isolate;overflow:hidden}
      .qa-pro:before{content:"";position:absolute;inset:-45%;background:radial-gradient(ellipse at 70% 36%,#2873b833,transparent 45%),radial-gradient(ellipse at 20% 60%,#226b7733,transparent 40%);z-index:-1;pointer-events:none;animation:qaAmbient 4s ease-out both}
      @keyframes qaAmbient{to{transform:translate(4%,-3%) scale(1.05)}}
      .qa-pro h2{margin:8px 0 12px;font-size:clamp(2.4rem,5vw,4.2rem);letter-spacing:-.055em;line-height:1.05}
      .qa-pro h2 span{color:#94c6ff;background:linear-gradient(105deg,#78b9ff,#b9efff,#68d9dd);background-size:200% 100%;background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:qaTitle 4s ease-out both}@keyframes qaTitle{to{background-position:100% 50%}}.qa-pro .qa-sub{font-size:18px;color:#c0d2e9;max-width:540px}
      .qa-pro .qa-feature-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:24px 0}.qa-pro .qa-feature{border-top:1px solid #32475e;padding:14px 0;color:#adc2dc;font-size:13px}.qa-feature strong{display:block;font-size:16px;color:#edf4ff;margin-bottom:4px}
      .qa-pro .qa-price{background:#101e32;border:1px solid #3e608a;border-radius:18px;padding:25px;box-shadow:0 12px 35px #0003}
      .qa-pro .qa-price h3{margin:0 0 8px;font-size:18px}.qa-pro .qa-amount{font-size:clamp(2.2rem,4vw,3.2rem);font-weight:800;letter-spacing:-.055em;line-height:1.2}.qa-pro .qa-price small{font-size:13px;color:#abc0d9;letter-spacing:0;font-weight:400}
      .qa-pro .qa-price input{width:100%}.qa-pro .qa-price button{width:100%;margin-top:8px}.qa-pro .qa-price p{font-size:13px;color:#b1c3d9}.qa-pro .qa-steps{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13px;color:#91b6e6}
      .qa-preview{margin:18px 0 24px;background:#0a1527;border:1px solid #36506d;border-radius:13px;overflow:hidden;min-width:0;box-shadow:0 10px 30px #0004}
      .qa-preview-head{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;gap:8px;flex-wrap:wrap;font-size:12px;color:#dae9fb}
      .qa-motion-control{font-size:11px;color:#a5c7ee;background:#17283e;border:1px solid #405771;border-radius:6px;padding:5px 8px;cursor:pointer}
      .qa-chart{position:relative;height:152px;overflow:hidden;border-block:1px solid #263d58;background:repeating-linear-gradient(0deg,transparent 0,transparent 36px,#44678f2d 37px,#44678f2d 38px),repeating-linear-gradient(90deg,transparent 0,transparent 47px,#44678f20 48px,#44678f20 49px),#0a1729;margin:0 10px}
      .qa-demo-candle{position:absolute;top:5px;bottom:5px;width:3.7%;color:#56e3b5;transform-origin:50% 100%}.qa-preview-visible .qa-demo-candle{animation:qaCandleIn .55s cubic-bezier(.22,.7,.35,1) both}
      .qa-wick{position:absolute;width:1px;left:50%;background:currentColor}.qa-body{position:absolute;width:100%;background:currentColor;border-radius:2px;min-height:3px;box-shadow:0 0 12px currentColor}
      .qa-chart-tag{position:absolute;padding:3px 5px;border-radius:4px;font-weight:800;font-size:10px;letter-spacing:.04em}.qa-chart-tag.buy{left:14%;bottom:18%;background:#0c664e;color:#d9fff1}.qa-chart-tag.sell{left:48%;top:20%;background:#813b50;color:#ffe1e8}
      .qa-chart-sweep{position:absolute;inset:0 auto 0 0;width:12%;background:linear-gradient(90deg,transparent,#65bbff20,transparent);border-right:1px solid #68c6ff50;opacity:0;pointer-events:none}
      .qa-preview-visible .qa-chart-sweep{animation:qaScan 5s linear infinite}
      .qa-preview figcaption{padding:9px 12px;color:#aebfd4;font-size:11px}
      @keyframes qaCandleIn{from{transform:scaleY(.2);opacity:.15}to{transform:scaleY(1);opacity:1}}
      @keyframes qaScan{0%{transform:translateX(-100%);opacity:0}12%{opacity:1}88%{opacity:1}100%{transform:translateX(835%);opacity:0}}
      .qa-preview-paused .qa-demo-candle,.qa-preview-paused .qa-chart-sweep{animation-play-state:paused!important}
      @media(prefers-reduced-motion:reduce){.qa-pro:before,.qa-pro h2 span,.qa-preview .qa-demo-candle,.qa-preview .qa-chart-sweep{animation:none!important}.qa-motion-control{display:none}}
      @media(max-width:760px){.qa-pro{grid-template-columns:1fr;padding:20px}.qa-pro .qa-feature-grid{grid-template-columns:1fr}.qa-pro .qa-price{padding:18px}}
    `),
    h("div",null,h("span",{className:"kicker"},"TradingView indicator"),
      h("h2",null,"Quant ",h("span",null,"Algo")),
      h("p",{className:"qa-sub"},"A rules-based chart overlay for identifying trend continuation setups with liquidity sweeps, momentum and volatility filters."),
      h(ProAlgoPreview),
      h("div",{className:"qa-feature-grid"},
        ...[["BUY / SELL markers","Signals confirmed at candle close, not forecasts."],["Liquidity & momentum","34/89 EMA trend, sweep, RSI and breakout."],["1:2 planned R:R","ATR-based reference stop and target."],["Chart alerts","Works on standard OHLC chart timeframes."]].map(([title,desc])=>h("div",{key:title,className:"qa-feature"},h("strong",null,title),desc))
      ),
      h("div",{className:"qa-steps"},"Request access",h("span",{"aria-hidden":true},"→"),"Verified purchase",h("span",{"aria-hidden":true},"→"),"TradingView invitation"),
      h("p",{className:"small muted"},"Independent research tool; no automatic orders or guaranteed return. TradingView account and chart data are separate.")
    ),
    h("div",{className:"qa-price"},h("h3",null,"Monthly access"),h("div",{className:"qa-amount"},"₹9,999 ",h("small",null,"/ month")),
      h("p",null,checkoutReady?"Checkout available. Access is granted after verified payment.":"Planned price. Enrollment is not open yet; payments are not being collected."),
      h("form",{onSubmit:e=>{e.preventDefault();request();}},
        h("label",{className:"field"},"TradingView username",h("input",{type:"text",value:username,onChange:e=>setUsername(e.target.value),required:true,maxLength:40,placeholder:"Your TradingView username",autoComplete:"off",pattern:"[A-Za-z0-9_.-]{1,40}"})),
        h("button",{type:"submit",className:"btn",disabled:!valid},"Request access on WhatsApp")
      ),
      checkoutReady?h("a",{className:"btn ghost",href:checkoutURL,target:"_blank",rel:"noopener noreferrer"},"Open secure checkout"):null,
      h("p",null,"Do not share your TradingView password. Subscription terms and availability must be confirmed before purchase.")
    )
  );
}
function Footer() {
  return h("footer", {"className":"foot"},
    h("div", {"className":"row"},
      h("strong", null, "Quant Capital Technology"),
      h("a", {"href":"#founder","className":"link"}, "Our founder"),
      h("a", {"href":"#home","className":"link"}, "Back to top")
    ),
    h("p", null, "Research and educational website prototype. Market widgets are third-party content; availability and delay vary by exchange. No brokerage or investment advisory services are offered.")
  );
}

function AccountDialog() {
  return h("dialog", {"id":"authDialog"},
    h("div", {"className":"row"},
      h("h3", {"id":"authHeading"}, "Sign in"),
      h("button", {"className":"close","aria-label":"Close sign-in dialog","id":"closeAuth"}, "×")
    ),
    h("div", {"id":"authStatus","role":"status","className":"small muted"}),
    h("form", {"id":"authForm"},
      h("label", {"className":"field","id":"emailField"},
        "Email",
        h("input", {"id":"email","type":"email","autoComplete":"email","required":true,"placeholder":"name@example.com"})
      ),
      h("label", {"className":"field","id":"passField"},
        "Password",
        h("input", {"id":"password","type":"password","autoComplete":"current-password","required":true,"minLength":"8","placeholder":"At least 8 characters"})
      ),
      h("div", {"className":"form-actions"},
        h("button", {"type":"submit","className":"btn","id":"submitAuth"}, "Sign in"),
        h("button", {"type":"button","id":"googleBtn","className":"btn ghost"}, "Continue with Google"),
        h("button", {"type":"button","id":"switchAuth","className":"subtle"}, "Create an account"),
        h("button", {"type":"button","id":"resetBtn","className":"subtle"}, "Forgot password?")
      )
    ),
    h("style",null,`
      #authDialog.qct-account-drawer{position:fixed;inset:12px 12px 12px auto;margin:0;width:min(470px,calc(100% - 24px));height:calc(100dvh - 24px);max-height:calc(100dvh - 24px);max-width:none;padding:24px;border:1px solid #344c70;border-radius:20px;background:#0d182a;box-shadow:-12px 0 70px #0009;overflow-y:auto}
      #authDialog.qct-account-drawer[open]{display:flex;flex-direction:column;animation:qctDrawerIn .24s ease-out}
      @keyframes qctDrawerIn{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:translateX(0)}}
      @media(prefers-reduced-motion:reduce){#authDialog.qct-account-drawer[open]{animation:none}}
      #accountPanel:not([hidden]){display:flex;flex-direction:column;flex:1;gap:20px}
      .qct-account-identity{display:flex;gap:14px;align-items:center;background:#172b47;border:1px solid #304c70;border-radius:14px;padding:18px;margin-top:12px}
      .qct-avatar{display:grid;place-items:center;flex:none;width:54px;height:54px;border-radius:15px;background:#376dc7;color:white;font-size:21px;font-weight:800}
      .qct-account-identity strong{display:block;font-size:20px;overflow-wrap:anywhere}.qct-account-identity small{display:block;color:#b3c4dc;overflow-wrap:anywhere}
      .qct-account-nav{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .qct-account-nav button{min-width:0;cursor:pointer;display:flex;gap:9px;align-items:center;text-align:left;font:inherit;font-size:13px;font-weight:650;padding:12px 10px;color:#dce8fa;background:#111f34;border:1px solid #2c405d;border-radius:9px}
      .qct-account-nav button[aria-pressed=true]{background:#23456c;border-color:#75adff;color:#fff}.qct-account-icon{font-size:19px;color:#8bbaff;flex:none}
      .qct-account-detail{padding:18px;border:1px solid #2b4263;border-radius:14px;background:#101e33}.qct-account-detail h4{margin:0 0 12px;font-size:17px}
      .qct-account-detail .field{margin-bottom:12px}.qct-account-detail select,.qct-account-detail input{width:100%;min-width:0}.qct-account-detail p{overflow-wrap:anywhere}
      .qct-account-bottom{margin-top:auto;padding-top:16px;border-top:1px solid #2d405a;display:flex;justify-content:flex-end}
      #signOutBtn{border-color:#73505c;color:#ffb0ba;background:#291e2d}
      #authDialog [hidden]{display:none!important}
      @media(max-width:420px){#authDialog.qct-account-drawer{padding:16px}.qct-account-nav button{padding:10px 8px}.qct-account-icon{font-size:15px}}
    `),
    h("div", {"id":"accountPanel","hidden":true},
      h("div",{className:"qct-account-identity"},
        h("div",{className:"qct-avatar",id:"accountInitials","aria-hidden":true},"Q"),
        h("div",{style:{minWidth:0}},h("strong",{id:"accountGreeting"},"Your account"),h("small",{id:"accountEmail"}))
      ),
      h("nav",{className:"qct-account-nav","aria-label":"Account sections"},
        ...[["profile","◎","My Profile"],["preferences","⚙","Trading Preferences"],["billing","▤","Billing History"],["partner","◇","Partner Program"],["youtube","▶","YouTube Channel"],["telegram","➤","Telegram Alerts"]].map(([id,icon,label])=>h("button",{type:"button",key:id,"data-account-tab":id,"aria-pressed":id==="profile","aria-controls":"accountDetail"+id},h("span",{className:"qct-account-icon","aria-hidden":true},icon),label))
      ),
      h("section",{id:"accountDetailprofile",className:"qct-account-detail","data-account-detail":"profile"},
        h("h4",null,"Profile details"),
        h("form",{id:"accountProfileForm"},
          h("label",{className:"field"},"Display name",h("input",{id:"accountName",type:"text",required:true,maxLength:80,autoComplete:"name"})),
          h("p",{className:"muted small"},"Your sign-in email is shown above."),
          h("button",{id:"saveAccountProfile",className:"btn",type:"submit"},"Save profile")
        )
      ),
      h("section",{id:"accountDetailpreferences",className:"qct-account-detail","data-account-detail":"preferences",hidden:true},
        h("h4",null,"Quant Algorithm preferences"),
        h("form",{id:"accountPrefsForm"},
          h("label",{className:"field"},"Preferred instrument",h("select",{id:"prefAsset",className:"input-dark"},h("option",{value:"BTCUSD"},"Bitcoin · BTCUSD"),h("option",{value:"XAUUSD"},"Gold · XAUUSD"))),
          h("label",{className:"field"},"Default timeframe",h("select",{id:"prefTf",className:"input-dark"},...algoFrames.map(tf=>h("option",{key:tf,value:tf},tf)))),
          h("label",{className:"field"},"Research rule",h("select",{id:"prefMode",className:"input-dark"},h("option",{value:"filtered"},"SMC-inspired filter"),h("option",{value:"baseline"},"Breakout baseline"))),
          h("label",{className:"field"},"Model cost per fill (%)",h("input",{id:"prefCost",type:"number",min:0,max:10,step:0.001,required:true})),
          h("p",{className:"small muted"},"Risk/reward stays 1:2. Saving applies these settings to the research simulator only."),
          h("button",{id:"saveAccountPrefs",className:"btn",type:"submit"},"Save & apply")
        )
      ),
      h("section",{id:"accountDetailbilling",className:"qct-account-detail","data-account-detail":"billing",hidden:true},h("h4",null,"Billing history"),h("p",{className:"muted"},"Billing is not connected yet. Invoices and payment history will appear here once a payment service is configured.")),
      h("section",{id:"accountDetailpartner",className:"qct-account-detail","data-account-detail":"partner",hidden:true},h("h4",null,"Partner program"),h("p",{className:"muted"},"The partner program has not launched. Contact Quant Capital to enquire."),h("a",{className:"btn ghost",href:"https://wa.me/919835544249",target:"_blank",rel:"noopener noreferrer"},"Contact support")),
      ...[["youtube","YouTube channel"],["telegram","Telegram alerts"]].map(([id,title])=>h("section",{key:id,id:"accountDetail"+id,className:"qct-account-detail","data-account-detail":id,hidden:true},h("h4",null,title),h("p",{id:"accountCommunity"+id,className:"muted"},"Official link has not been configured yet."),h("a",{id:"accountLink"+id,className:"btn ghost",target:"_blank",rel:"noopener noreferrer",hidden:true},"Open "+title))),
      h("div",{className:"qct-account-bottom"},h("button", {className:"btn ghost",id:"signOutBtn",type:"button"}, "Sign out"))
    )
  );
}

function LessonDialog() {
  return h("dialog", {"id":"lessonDialog"},
    h("div", {"className":"row"},
      h("h3", {"id":"lessonTitle"}),
      h("button", {"className":"close","id":"closeLesson","aria-label":"Close lesson"}, "×")
    ),
    h("p", {"id":"lessonText"})
  );
}

function App() {
  React.useEffect(() => {
    try { window.startQuantDashboard(); }
    catch (error) {
      console.error("Dashboard setup failed", error);
      const notice = document.getElementById("startupError");
      notice.hidden = false;
      notice.textContent = "Dashboard could not initialize. Reload the page or check the browser console.";
    }
  }, []);
  return h(React.Fragment, null,
    h(Navigation), h(MarketTicker), h(Hero),
    h("p", {id:"startupError",role:"alert",className:"notice",hidden:true}),
    h("main",{className:"wrap"},h(MarketCoverage), h(IndianMarkets), h(MarketTerminal), h(MarketPulse), h(GeneeLab), h(QuantAlgoPro), h(SmcLab), h(ResearchTools), h(Scanner), h(Portfolio), h(Academy), h(FounderProfile), h(ContactSupport), h(Footer)),
    h(AccountDialog), h(LessonDialog)
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();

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
  const navLinks = [["markets","Markets"],["india-markets","NSE / BSE"],["terminal","Terminal"],["strategy","QTC Algo"],["smc","SMC Lab"],["academy","Academy"]];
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
  return h("section", {"className":"hero","id":"home"},
    h("div", {"className":"hero-inner"},
      h("div", null,
        h("span", {"className":"kicker"}, "Global market intelligence"),
        h("h1", null,
          "Make sense of ",
          h("em", null, "every market.")
        ),
        h("p", {"className":"lead"}, "A unified research workspace for Indian equities, global stocks, commodities, forex and digital assets."),
        h("div", {"className":"actions"},
          h("a", {"className":"btn","href":"#terminal"}, "Open Quant Terminal"),
          h("button", {"className":"btn ghost","id":"joinBtn"}, "Create account")
        ),
        h("p", {"className":"market-note"}, "Research and education. No real-money trading or paid recommendations.")
      ),
      h("div", {"className":"hero-visual"},
        h("div", {"className":"row"},
          h("span", {"className":"kicker"}, "Explore global assets"),
          h("span", {"className":"tag"}, "Multi-market")
        ),
        h("div", {"className":"map","aria-hidden":"true"},
          h("div", {"className":"bar-group"},
            h("i", {"style":{"height":"37%"}}),
            h("i", {"style":{"height":"61%"}}),
            h("i", {"style":{"height":"85%"}})
          ),
          h("div", {"className":"bar-group"},
            h("i", {"style":{"height":"44%"}}),
            h("i", {"style":{"height":"72%"}}),
            h("i", {"style":{"height":"58%"}})
          ),
          h("div", {"className":"bar-group"},
            h("i", {"style":{"height":"61%"}}),
            h("i", {"style":{"height":"39%"}}),
            h("i", {"style":{"height":"77%"}})
          ),
          h("div", {"className":"bar-group"},
            h("i", {"style":{"height":"32%"}}),
            h("i", {"style":{"height":"64%"}}),
            h("i", {"style":{"height":"93%"}})
          )
        ),
        h("div", {"className":"labels"},
          h("span", null, "Equities"),
          h("span", null, "Forex"),
          h("span", null, "Commodities"),
          h("span", null, "Crypto")
        ),
        h("p", {"className":"market-note"}, "Illustrative graphic, not market prices. Real provider charts are available in the terminal below.")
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

function GeneeLab() {
  return h("section", {"className":"section","id":"strategy"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Systematic research"),
        h("h2", null, "QTC Algo")
      ),
      h("div", {"className":"market-controls"},
        h("select", {"className":"input-dark","id":"strategyAsset","aria-label":"Strategy asset"},
          h("option", {"value":"XAUUSD"}, "Gold · XAU/USD"),
          h("option", {"value":"BTCUSD"}, "Bitcoin · BTC/USD")
        ),
        h("select", {"className":"input-dark","id":"strategyTf","aria-label":"Candle interval"},
          h("option", null, "5m"),
          h("option", null, "15m"),
          h("option", null, "1h")
        ),
        h("span", {"className":"sample-tag","id":"strategySource"}, "DEMO · synthetic candles"),
        h("button", {"id":"fetchCandles","className":"btn ghost"}, "Fetch selected timeframe"),
        h("button",{id:"fetchAllGenee",className:"btn",type:"button"},"Fetch all 3 timeframes")
      )
    ),
    h("div", {"className":"row","style":{"flexWrap":"wrap","marginBottom":"12px"}},
      h("p", {"className":"small muted","id":"candleFeedStatus","role":"status","style":{"margin":0.0}}, "Provider connection requires owner sign-in and API setup."),
      h("label", {"className":"field-inline"},
        h("input", {"type":"checkbox","id":"autoCandles"}),
        " Auto-refresh due timeframes (5 min check)"
      )
    ),
    h("style",null,`.genee-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 16px}.genee-card{cursor:pointer;text-align:left;color:#e7f1ff;background:#13243c;border:1px solid #344c6d;border-radius:12px;padding:16px;width:100%}.genee-card[aria-pressed=true]{border-color:#83bdff;background:#1a3353}.genee-card strong{display:block;font-size:26px;margin:9px 0}.genee-card small{display:block;line-height:1.45;color:#adbed5;overflow-wrap:anywhere}.genee-card .up{color:#38d9a0}.genee-card .down{color:#fa7288}@media(max-width:620px){.genee-cards{grid-template-columns:1fr}}`),
    h("div",{className:"genee-cards","aria-label":"Timeframe signal cards"},...["5m","15m","1h"].map(tf=>h("button",{key:tf,id:"geneeCard"+tf,type:"button",className:"genee-card","aria-pressed":tf==="5m",onClick:()=>{const select=document.getElementById("strategyTf");if(select.value!==tf){select.value=tf;select.dispatchEvent(new Event("change",{bubbles:true}))}}},h("span",null,tf==="1h"?"1 hour":tf==="5m"?"5 minutes":"15 minutes"),h("strong",{id:"geneeSignal"+tf},"NOT LOADED"),h("small",{id:"geneeMeta"+tf},"Fetch candles to calculate signal.")))),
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
        h("canvas", {"id":"emaChart","className":"strategy-chart","role":"img","aria-label":"Candlestick chart with QTC Algo signals"}),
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
        h("p", {"className":"small muted"}, "BUY: EMA 20 above EMA 50, RSI 14 ≥ 55 and close breaks the prior 10-bar high. SELL: reverse rules, RSI ≤ 45 and close below prior 10-bar low. Otherwise WAIT. A fresh breakout condition triggers once; otherwise WAIT. Confirmed candle only; simulated next-open entry. 1.5 ATR stop and 4R target."),
        h("p",{className:"small muted",id:"geneePlan"},"No simulated setup."),
        h("label", {"className":"field-inline"},
          "Cost per fill (%) ",
          h("input", {"type":"number","id":"strategyCost","className":"input-dark","min":"0","max":"10","step":".01","defaultValue":"0.10"})
        ),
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
        h("p", {"className":"meta-line"}, "Equal notional per trade; returns are summed, not compounded. Stops account for opening gaps; if both target and stop occur in one candle, stop takes precedence. Costs are illustrative; excludes funding, liquidation and tax. Open trade excluded. No real orders or profitability guarantee.")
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
        h("span", {"className":"tag"}, "1:4 planned R:R"),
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
      h("p", {"className":"meta-line"}, "Same completed candles and cost per fill as QTC Algo. Fixed rules; no parameter fitting. Last 30% = later-period trades classified by entry time, not independent proof of performance. R is each trade's initial stop distance; no leverage or live orders.")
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
            h("strong", null, "Fixed 1:4 exit plan"),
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

function Footer() {
  return h("footer", {"className":"foot"},
    h("div", {"className":"row"},
      h("strong", null, "Quant Capital Technology"),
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
    h("div", {"id":"accountPanel","hidden":true},
      h("p", {"className":"muted"}, "Signed-in account"),
      h("p", {"id":"accountEmail","style":{"overflowWrap":"anywhere"}}),
      h("button", {"className":"btn ghost","id":"signOutBtn"}, "Sign out")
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
    h("main",{className:"wrap"},h(MarketCoverage), h(IndianMarkets), h(MarketTerminal), h(MarketPulse), h(GeneeLab), h(SmcLab), h(ResearchTools), h(Scanner), h(Portfolio), h(Academy), h(ContactSupport), h(Footer)),
    h(AccountDialog), h(LessonDialog)
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();

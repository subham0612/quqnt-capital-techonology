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
function Navigation() {
  const [open, setOpen] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  React.useEffect(() => {
    const update = event => setSignedIn(Boolean(event.detail));
    window.addEventListener("qct:session", update);
    return () => window.removeEventListener("qct:session", update);
  }, []);
  const navLinks = [["markets","Markets"],["terminal","Terminal"],["pulse","Market Pulse"],["strategy","5 EMA Lab"],["smc","SMC Lab"],["tools","Tools"],["academy","Academy"]];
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

function MarketTerminal() {
  return h("section", {"className":"section","id":"terminal"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Research workspace"),
        h("h2", null, "Quant Terminal")
      ),
      h("span", {"className":"tag"}, "TradingView feed")
    ),
    h("div", {"className":"terminal-grid"},
      h("section", {"className":"panel"},
        h("div", {"className":"chart-head row"},
          h("div", null,
            h("h3", {"id":"chartName"}, "NIFTY 50"),
            h("div", {"className":"small muted","id":"chartCode"}, "NSE:NIFTY")
          ),
          h("a", {"className":"link small","id":"externalChart","target":"_blank","rel":"noopener noreferrer"}, "Open chart on TradingView")
        ),
        h("div", {"className":"tabs","id":"intervals"},
          h("button", {"className":"tab","data-int":"5"}, "5m"),
          h("button", {"className":"tab","data-int":"15"}, "15m"),
          h("button", {"className":"tab","data-int":"60"}, "1h"),
          h("button", {"className":"tab active","data-int":"D"}, "1D"),
          h("button", {"className":"tab","data-int":"W"}, "1W")
        ),
        h("iframe", {"className":"widget-frame chart-frame","title":"Interactive TradingView candlestick chart","id":"chart","sandbox":"allow-scripts allow-popups allow-popups-to-escape-sandbox"}),
        h("p", {"className":"market-note"}, "Charts and quotes are provided by TradingView. Some feeds may be delayed, unavailable, or require exchange permissions. If the widget fails, use the external chart link.")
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
    h("div", {"className":"analytics-grid","style":{"marginTop":"14px"}},
      h("div", {"className":"panel"},
        h("h3", {"className":"up"}, "Top Pullers"),
        h("p", {"className":"small muted"}, "Positive estimated impact on the index"),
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

function EmaLab() {
  return h("section", {"className":"section","id":"strategy"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Systematic research"),
        h("h2", null, "Quant 5 EMA Strategy Lab")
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
        h("button", {"id":"fetchCandles","className":"btn ghost"}, "Fetch market candles")
      )
    ),
    h("div", {"className":"row","style":{"flexWrap":"wrap","marginBottom":"12px"}},
      h("p", {"className":"small muted","id":"candleFeedStatus","role":"status","style":{"margin":0.0}}, "Provider connection requires owner sign-in and API setup."),
      h("label", {"className":"field-inline"},
        h("input", {"type":"checkbox","id":"autoCandles"}),
        " Auto-refresh completed candles"
      )
    ),
    h("div", {"className":"strategy-layout"},
      h("div", {"className":"panel"},
        h("div", {"className":"row"},
          h("div", null,
            h("h3", {"id":"strategyTitle"}, "Gold / USD"),
            h("div", {"className":"meta-line","id":"strategyMeta"})
          ),
          h("div", {"className":"small"},
            h("span", {"style":{"color":"#72c3ff"}}, "● Close"),
            " · ",
            h("span", {"style":{"color":"#f5c77b"}}, "● EMA 5")
          )
        ),
        h("canvas", {"id":"emaChart","className":"strategy-chart","role":"img","aria-label":"Close and exponential moving average chart"}),
        h("div", {"className":"metrics"},
          h("div", {"className":"metric"},
            h("span", null, "Latest close"),
            h("strong", {"id":"emaClose"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "EMA 5"),
            h("strong", {"id":"emaValue"}, "—")
          ),
          h("div", {"className":"metric"},
            h("span", null, "Last cross"),
            h("strong", {"id":"emaSignal"}, "—")
          )
        )
      ),
      h("div", {"className":"panel"},
        h("h3", null, "Rule & simulation"),
        h("div", {"className":"strategy-status","id":"strategyState"}, "—"),
        h("p", {"className":"small muted"}, "Cross above EMA 5: hypothetical long. Cross below: hypothetical short. Only completed candles; execute at the next candle's open, never the triggering close. Reverse on an opposite cross. Start flat; 20 candles warm up the EMA."),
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
        h("p", {"className":"meta-line"}, "Equal notional per trade; returns are summed, not compounded. Costs are illustrative; excludes funding, liquidation, gaps beyond candle opens and tax. Open trade excluded. No real orders or profitability guarantee.")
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
        h("p", {"className":"small muted"}, "Use completed, consecutive candles in UTC, oldest to newest, aligned with the chosen interval. Minimum 25 rows. Header: time,open,high,low,close. Example time: 2026-01-01T00:00:00Z. Use data from your authorized provider."),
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
      h("p", {"className":"meta-line"}, "Same completed candles and cost per fill as the EMA lab. Fixed rules; no parameter fitting. Last 30% = later-period trades classified by entry time, not independent proof of performance. R is each trade's initial stop distance; no leverage or live orders.")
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
  return h("section", {"className":"section","id":"tools"},
    h("div", {"className":"heading"},
      h("div", null,
        h("span", {"className":"kicker"}, "Analysis tools"),
        h("h2", null, "Research smarter")
      )
    ),
    h("div", {"className":"tools"},
      h("div", {"className":"panel"},
        h("h3", null, "Quant Scanner"),
        h("p", null, "Browse asset classes and open their charts for technical analysis. Automated screening rules will require a separate licensed data API."),
        h("a", {"href":"#markets","className":"btn ghost"}, "Browse markets")
      ),
      h("div", {"className":"panel"},
        h("h3", null, "Quant Meter"),
        h("p", null, "Explore market breadth and estimated constituent impact. Load an authorized snapshot or test the explicitly labeled fictional example."),
        h("a", {"href":"#pulse","className":"btn ghost"}, "Open Market Pulse")
      )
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
    h("main",{className:"wrap"},h(MarketCoverage), h(MarketTerminal), h(MarketPulse), h(EmaLab), h(SmcLab), h(ResearchTools), h(Academy), h(Footer)),
    h(AccountDialog), h(LessonDialog)
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();

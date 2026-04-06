const TICKERS = [
  { symbol: 'SPY',   price: '678.27', change: '+0.88%', up: true },
  { symbol: 'QQQ',   price: '607.76', change: '+1.34%', up: true },
  { symbol: 'NVDA',  price: '182.65', change: '+2.72%', up: true },
  { symbol: 'TSLA',  price: '398.68', change: '+0.49%', up: true },
  { symbol: 'AMD',   price: '202.68', change: '+5.33%', up: true },
  { symbol: 'META',  price: '647.39', change: '+0.39%', up: true },
  { symbol: 'AAPL',  price: '228.12', change: '-0.22%', up: false },
  { symbol: 'GOOGL', price: '178.45', change: '+1.15%', up: true },
  { symbol: 'MSFT',  price: '425.80', change: '+0.67%', up: true },
]

export default function Ticker() {
  // Duplicate for seamless loop
  const items = [...TICKERS, ...TICKERS]
  return (
    <div className="ticker-wrap">
      <div className="ticker">
        {items.map((t, i) => (
          <div className="ticker-item" key={i}>
            <span className="ticker-symbol">{t.symbol}</span>
            {t.price}
            <span className={t.up ? 'ticker-up' : 'ticker-down'}>{t.change}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

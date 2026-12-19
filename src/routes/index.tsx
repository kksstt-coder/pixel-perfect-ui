import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tether Gold Market" },
      { name: "description", content: "Tether Gold market trading interface." },
      { property: "og:title", content: "Tether Gold Market" },
      { property: "og:description", content: "Tether Gold market trading interface." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="market-screen">
      <div className="market-background" aria-hidden="true">
        <h1>Tether Gold Market</h1>
        <p className="market-subtitle">Options Trading</p>
        <div className="market-tabs"><span>Option</span><span>Contract</span></div>
        <div className="balance-card">
          <h2>Available Balance</h2>
          <strong>$0</strong>
          <p>≈0 XAUT</p>
          <div className="market-rate">● Today's Profit: $0.00</div>
        </div>
      </div>
      <div className="market-shade" />
      <section className="trade-sheet" aria-label="Tether Gold order">
        <div className="sheet-grip" aria-hidden="true" />
        <header className="asset-header">
          <svg className="gold-logo" viewBox="0 0 94 80" role="img" aria-label="Tether Gold logo">
            <path fill="currentColor" d="M18 2h58l18 30-47 46L0 32z" />
            <path className="logo-ink" d="M27 14h40v8H51v9c13 .4 22 3.5 22 7.5S61.4 46 47 46 21 42.7 21 38.5 30 31.4 43 31v-9H27zM43 33c-10.8.4-18 2.5-18 5s9.8 4.5 22 4.5S69 40.5 69 38s-7.2-4.6-18-5v7h-8zm0 14h8v22h-8z" />
          </svg>
          <div className="asset-name"><h2>Tether Gold</h2><p>XAUTUSDT</p></div>
          <div className="asset-price"><p>$2504.3306</p><span><i aria-hidden="true" />0.07%</span></div>
        </header>
        <div className="sheet-divider" />
        <h3 className="time-title">Time</h3>
        <div className="time-options" aria-label="Time options">
          {[{ seconds: 60, rate: 15 }, { seconds: 120, rate: 20 }, { seconds: 180, rate: 25 }, { seconds: 300, rate: 30 }].map(({ seconds, rate }) => (
            <button type="button" className="time-option" key={seconds}>
              <strong>{seconds} s</strong><span>Ror:{rate}%</span>
            </button>
          ))}
        </div>
        <div className="fee-row"><span>Transaction Fees:</span><span>$ 0.00</span></div>
        <div className="quantity-control">
          <button type="button" aria-label="Decrease quantity">−</button>
          <span>1</span>
          <button type="button" aria-label="Increase quantity">+</button>
        </div>
        <div className="available-row"><span>Available Balance:</span><span>0.00 USDT</span></div>
        <button type="button" className="continue-button">Continue</button>
      </section>
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { TetherGoldOrder } from "@/components/tether-gold-order";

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
      <div className="market-background">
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
      <TetherGoldOrder />
    </main>
  );
}

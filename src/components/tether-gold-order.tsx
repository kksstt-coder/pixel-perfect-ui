import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Dialog, DialogTrigger, DialogClose, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export interface GoldOrderSelection {
  symbol: "XAUTUSDT";
  side: "buy" | "sell";
  seconds: number;
  quantity: number;
}

interface TetherGoldOrderProps {
  onContinue?: (selection: GoldOrderSelection) => void;
}

/** Mount inside a sized, positioned container. The host handles real orders. */
export function TetherGoldOrder({ onContinue }: TetherGoldOrderProps) {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [seconds, setSeconds] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  function continueOrder() {
    if (seconds === null) {
      setFeedback("Please select a time to continue.");
      return;
    }
    if (onContinue) {
      onContinue({ symbol: "XAUTUSDT", side, seconds, quantity });
    } else {
      setFeedback(`Demo ${side}: ${seconds} s · Quantity ${quantity}. No order placed.`);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); setFeedback(""); }}>
      <div className="order-triggers">
        <DialogTrigger asChild><button type="button" className="open-order-button" onClick={() => setSide("buy")}>Buy</button></DialogTrigger>
        <DialogTrigger asChild><button type="button" className="open-order-button sell-order-button" onClick={() => setSide("sell")}>Sell</button></DialogTrigger>
      </div>
      <DialogPrimitive.Overlay className="market-shade" />
      <DialogPrimitive.Content className="trade-sheet">
        <DialogClose asChild><button type="button" className="sheet-grip" aria-label="Close order"><span /></button></DialogClose>
        <header className="asset-header">
          <svg className="gold-logo" viewBox="0 0 94 80" role="img" aria-label="Tether Gold logo">
            <path fill="currentColor" d="M18 2h58l18 30-47 46L0 32z" />
            <path className="logo-ink" d="M27 14h40v8H51v9c13 .4 22 3.5 22 7.5S61.4 46 47 46 21 42.7 21 38.5 30 31.4 43 31v-9H27zM43 33c-10.8.4-18 2.5-18 5s9.8 4.5 22 4.5S69 40.5 69 38s-7.2-4.6-18-5v7h-8zm0 14h8v22h-8z" />
          </svg>
          <div className="asset-name"><DialogTitle asChild><h2>Tether Gold</h2></DialogTitle><DialogDescription asChild><p>XAUTUSDT</p></DialogDescription></div>
          <div className="asset-price"><p>$2504.3306</p><span><i aria-hidden="true" />0.07%</span></div>
        </header>
        <div className="sheet-divider" />
        <h3 className="time-title">Time</h3>
        <div className="time-options" aria-label="Time options">
          {[{ seconds: 60, rate: 15 }, { seconds: 120, rate: 20 }, { seconds: 180, rate: 25 }, { seconds: 300, rate: 30 }].map((option) => (
            <button type="button" className="time-option" key={option.seconds} aria-pressed={seconds === option.seconds} onClick={() => { setSeconds(option.seconds); setFeedback(""); }}>
              <strong>{option.seconds} s</strong><span>Ror:{option.rate}%</span>
            </button>
          ))}
        </div>
        <div className="fee-row"><span>Transaction Fees:</span><span>$ 0.00</span></div>
        <div className="quantity-control">
          <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => { setQuantity((value) => Math.max(1, value - 1)); setFeedback(""); }}>−</button>
          <output aria-label="Quantity" aria-live="polite">{quantity}</output>
          <button type="button" aria-label="Increase quantity" onClick={() => { setQuantity((value) => value + 1); setFeedback(""); }}>+</button>
        </div>
        <div className="available-row"><span>Available Balance:</span><span>0.00 USDT</span></div>
        <button type="button" className="continue-button" onClick={continueOrder}>Continue</button>
        {feedback && <p className="order-feedback" role="status" aria-label="Order response">{feedback}</p>}
      </DialogPrimitive.Content>
    </Dialog>
  );
}
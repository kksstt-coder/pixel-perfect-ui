import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TetherGoldOrder } from "@/components/tether-gold-order";

afterEach(cleanup);

function openOrder() {
  fireEvent.click(screen.getByRole("button", { name: "Buy" }));
}

describe("Tether Gold UI responses", () => {
  it("starts closed and opens only when the trigger is pressed", () => {
    render(<TetherGoldOrder />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    openOrder();
    expect(screen.getByRole("dialog", { name: "Tether Gold" })).toBeInTheDocument();
  });

  it("selects exactly one duration", () => {
    render(<TetherGoldOrder />);
    openOrder();
    fireEvent.click(screen.getByRole("button", { name: "60 s Ror:15%" }));
    fireEvent.click(screen.getByRole("button", { name: "120 s Ror:20%" }));
    expect(screen.getByRole("button", { name: "60 s Ror:15%" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "120 s Ror:20%" })).toHaveAttribute("aria-pressed", "true");
  });

  it("adjusts quantity without allowing less than one", () => {
    render(<TetherGoldOrder />);
    openOrder();
    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(screen.getByLabelText("Quantity")).toHaveTextContent("2");
    fireEvent.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(screen.getByLabelText("Quantity")).toHaveTextContent("1");
    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
  });

  it("requires a duration before sending the selection to a host platform", () => {
    const onContinue = vi.fn();
    render(<TetherGoldOrder onContinue={onContinue} />);
    openOrder();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onContinue).not.toHaveBeenCalled();
    expect(screen.getByRole("status", { name: "Order response" })).toHaveTextContent("Please select a time");
    fireEvent.click(screen.getByRole("button", { name: "180 s Ror:25%" }));
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onContinue).toHaveBeenCalledWith({ symbol: "XAUTUSDT", side: "buy", seconds: 180, quantity: 2 });
  });

  it("clearly identifies the unconnected Continue response as a demo", () => {
    render(<TetherGoldOrder />);
    openOrder();
    fireEvent.click(screen.getByRole("button", { name: "300 s Ror:30%" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("status", { name: "Order response" })).toHaveTextContent("Demo buy: 300 s · Quantity 1. No order placed.");
  });

  it("opens from Sell and passes the sell side to the host", () => {
    const onContinue = vi.fn();
    render(<TetherGoldOrder onContinue={onContinue} />);
    fireEvent.click(screen.getByRole("button", { name: "Sell" }));
    expect(screen.getByRole("dialog", { name: "Tether Gold" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "60 s Ror:15%" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onContinue).toHaveBeenCalledWith({ symbol: "XAUTUSDT", side: "sell", seconds: 60, quantity: 1 });
  });
});
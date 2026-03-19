export type Currency = "USD" | "EUR";

// Base prices in USD. Adjust if you want live rates later.
export const FX: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
};

export function convertFromUsd(usd: number, to: Currency) {
  return usd * FX[to];
}

export function formatMoney(amount: number, currency: Currency) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}


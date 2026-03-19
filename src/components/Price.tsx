"use client";

import type { Currency } from "@/lib/currency";
import { convertFromUsd, formatMoney } from "@/lib/currency";
import { useCurrency } from "@/components/CurrencyProvider";

export function Price({
  usd,
  className,
  currency: forcedCurrency,
}: {
  usd: number;
  className?: string;
  currency?: Currency;
}) {
  const { currency } = useCurrency();
  const cur = forcedCurrency ?? currency;
  return <span className={className}>{formatMoney(convertFromUsd(usd, cur), cur)}</span>;
}


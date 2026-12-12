import { formatMoney } from "./format-money";

export function getItemPrices(
  price: number,
  oldPrice?: number,
  currency: string = "RUB",
) {
  return {
    formattedPrice: formatMoney(price, currency),
    formattedOldPrice: oldPrice ? formatMoney(oldPrice, currency) : null,
  };
}

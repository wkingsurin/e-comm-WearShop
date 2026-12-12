import { ICartItem } from "../types";

export function calculateCart(items: ICartItem[]) {
  let itemsCount = 0;
  let totalPrice = 0;
  let subtotalPrice = 0;
  let totalDiscount = 0;

  for (const item of items) {
    itemsCount += item.quantity;
    totalPrice +=
      item.discountedPrice !== null
        ? item.discountedPrice * item.quantity
        : item.price * item.quantity;
    subtotalPrice += item.price * item.quantity;
    totalDiscount +=
      item.discountedPrice !== null
        ? item.discountedPrice * item.quantity
        : item.price;
  }

  return {
    itemsCount,
    subtotalPrice,
    totalPrice,
    totalDiscount: subtotalPrice - totalDiscount,
  };
}

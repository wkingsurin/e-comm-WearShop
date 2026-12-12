import { CartItemWithVariant } from "@/features/cart/types";
import calculateDiscountedPrice from "@/lib/calculate-discounted-price";

export function calculateTotals(items: CartItemWithVariant[]) {
  const totalItemsPrice = items.reduce(
    (sum, item) => sum + item.variant.price * item.quantity,
    0,
  );

  const discountAmount = items.reduce(
    (sum, item) =>
      sum +
      calculateDiscountedPrice(item.variant.price, item.variant.discount) *
        item.quantity,
    0,
  );

  const deliveryPrice = 0;

  return {
    totalItemsPrice,
    discountAmount,
    deliveryPrice,
    totalPrice: discountAmount + deliveryPrice,
  };
}

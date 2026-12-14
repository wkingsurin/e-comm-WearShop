"use client";

import { useCart } from "@/features/cart/hooks/use-cart";
import { EMPTY_CART } from "@/features/cart/constants";
import Order from "@/features/checkout/components/order";
import { useCheckout } from "@/features/checkout/hooks/use-checkout";
import CheckoutSummary from "@/features/checkout/components/checkout-summary";
import CheckoutLoading from "./loading";

export default function CheckoutClinet() {
  const { data: cart = EMPTY_CART, isPending: isPendingCart } = useCart();
  const { isPending: isPendingCheckout } = useCheckout();

  if (isPendingCart || isPendingCheckout) {
    return <CheckoutLoading />;
  }

  return (
    <div className="relative flex flex-col md:flex-row items-start gap-5">
      <Order items={cart.items} totalItems={cart.itemsCount} />
      <div className="relative md:sticky md:top-[134px] flex flex-col gap-4 w-full md:w-1/3">
        <CheckoutSummary
          options={{
            itemsCount: cart.itemsCount,
            subtotalPrice: cart.subtotalPrice,
            totalPrice: cart.totalPrice,
            totalDiscount: cart.totalDiscount,
            currency: "RUB",
          }}
        />
      </div>
    </div>
  );
}

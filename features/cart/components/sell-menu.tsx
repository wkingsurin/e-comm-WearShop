import { ICart } from "@/features/cart/types";
import CartSummary from "./cart-summary";

export default function SellMenu({
  cart,
  payments,
  isStatic,
}: {
  cart: ICart;
  payments: { id: string; label: string; image: string }[];
  isStatic?: boolean;
}) {
  return (
    <div
      className={`${cart.items.length === 0 && "hidden md:flex"} ${isStatic ? "" : "md:sticky md:top-[134px]"} flex-col gap-5 w-full md:w-1/3`}
    >
      <CartSummary
        options={{
          itemsCount: cart.items.length ?? 0,
          subtotalPrice: cart.subtotalPrice,
          totalPrice: cart.totalPrice,
          totalDiscount: cart.totalDiscount,
          currency: cart.currency,
        }}
        isEmpty={cart.items.length === 0}
        payments={payments}
      />
    </div>
  );
}

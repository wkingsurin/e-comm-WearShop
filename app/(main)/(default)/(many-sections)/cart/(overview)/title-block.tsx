"use client";

import TitleBlock from "@/components/shared/title-block";
import { EMPTY_CART } from "@/features/cart/constants";
import { useCart } from "@/features/cart/hooks/use-cart";
import ClearButton from "./clear-cart-button";

export default function CartTitleBlock({
  authorized,
  disabled,
}: {
  authorized: boolean;
  disabled?: boolean;
}) {
  const { data: cart = EMPTY_CART } = useCart({
    enabled: authorized,
  });

  return (
    <TitleBlock title="Корзина" quantity={cart.items.length}>
      <ClearButton disabled={disabled} />
    </TitleBlock>
  );
}

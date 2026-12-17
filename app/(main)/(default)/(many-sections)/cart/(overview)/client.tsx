"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import Dummy from "@/components/shared/dummy";
import { Lock, ShoppingBag } from "lucide-react";
import { useCart } from "@/features/cart/hooks/use-cart";
import { EMPTY_CART } from "@/features/cart/constants";
import SellMenu from "@/features/cart/components/sell-menu";
import CartItem from "@/features/cart/components/cart-item";
import ProtectedState from "@/components/shared/protected-state";
import CartSkeleton from "@/features/cart/components/skeleton/cart-skeleton";
import { ICart } from "@/features/cart/types";
import CartTitleBlock from "./title-block";

export default function CartClient({
  payments,
  authorized,
  initialData,
}: {
  payments: { id: string; label: string; image: string }[];
  authorized: boolean;
  initialData?: ICart;
}) {
  const { data: cart = EMPTY_CART, isPending } = useCart({
    enabled: authorized,
    initialData,
  });

  const items = cart.items ?? [];

  if (!authorized) {
    return (
      <div
        className={`relative flex ${!authorized && "items-center justify-center"} w-full md:min-h-[430px] rounded-3xl overflow-hidden`}
      >
        <CartSkeleton className="absolute!" />
        <div className="z-100 bg-[#111827]/5 backdrop-blur-[4px] flex items-center justify-center w-full h-full min-h-[430px] rounded-3xl">
          <ProtectedState
            icon={Lock}
            description="Войдите, что-бы сохранить свою корзину, отслеживать заказы и быстро совершать покупки"
          />
        </div>
      </div>
    );
  }

  if (isPending) {
    return <CartSkeleton />;
  }

  return (
    <div
      className={`relative flex flex-col md:flex-row items-start gap-5 min-h-[430px] ${!authorized && "items-center! justify-center"}`}
    >
      <DashboardWrapper className="md:w-2/3">
        {cart.itemsCount > 0 && (
          <div className="lg:col-span-8 space-y-3.5">
            {cart.items.map((item) => (
              <CartItem key={item.cartItemId} data={item} isFavorite={false} />
            ))}
          </div>
        )}
        {items.length === 0 && (
          <Dummy
            icon={ShoppingBag}
            title="В корзине пока пусто"
            subtitle="Загляните в каталог, чтобы выбрать новинки, или добавьте товары из сохранённого списка"
            type="cart"
          />
        )}
      </DashboardWrapper>
      <SellMenu cart={cart} payments={payments} />
    </div>
  );
}

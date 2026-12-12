"use client";

import { CircleUserRound, Handbag, Heart, Package } from "lucide-react";
import ServiceLink from "./service-link";
import { usePathname } from "next/navigation";
import { useCart } from "@/features/cart/hooks/use-cart";
import { useFavorites } from "@/features/favorites/hooks/use-favorites";
import { useIsRestoring } from "@tanstack/react-query";

export default function UtilityNav() {
  const pathname = usePathname();
  const currentPage = pathname.split("/").pop();

  const isRestoring = useIsRestoring();

  const { data: cart, isPending: isPendingCart } = useCart();
  const { data: favorites, isPending: isPendingFavorites } = useFavorites();

  const list: { id: string; label: string; key: string; href: string }[] = [
    { id: "1", label: "Аккаунт", key: "Account", href: "/" },
    { id: "2", label: "Заказы", key: "Orders", href: "orders" },
    { id: "4", label: "Избранное", key: "Favorites", href: "favorites" },
    { id: "3", label: "Корзина", key: "Cart", href: "cart" },
  ];

  return (
    <nav className="hidden md:flex justify-center md:justify-normal gap-2">
      {list.map((item) => {
        const Icon =
          item.id === "1"
            ? CircleUserRound
            : item.id === "2"
              ? Package
              : item.id === "3"
                ? Handbag
                : Heart;

        const isOpened = currentPage === item.key.toLowerCase();

        return (
          <ServiceLink key={item.id} href={item.href} isOpened={isOpened}>
            <Icon
              className={`size-4 stroke-[2px] ${isOpened && "stroke-white"}`}
            />
            <p
              className={`text-base leading-base text-xs font-medium ${isOpened ? "text-white" : "text-[#374151]"}`}
            >
              {item.label}
            </p>
            {item.key === "Favorites" && (
              <span
                className={`block w-5 px-[6px] rounded-full text-xs text-center font-bold ${isOpened ? "bg-white text-[#111827]" : "group-hover/link:bg-white bg-[#F3F4F6] text-[#111827]"}`}
              >
                {!isRestoring && !isPendingFavorites && favorites
                  ? favorites.length > 9
                    ? "9+"
                    : favorites.length
                  : 0}
              </span>
            )}
            {item.key === "Cart" && (
              <span
                className={`block w-5 px-[6px] rounded-full text-xs text-center font-bold ${isOpened ? "bg-white text-[#111827]" : "group-hover/link:bg-white bg-[#F3F4F6] text-[#111827]"}`}
              >
                {!isRestoring && !isPendingCart && cart
                  ? cart.items.length > 9
                    ? "9+"
                    : cart.items.length
                  : 0}
              </span>
            )}
          </ServiceLink>
        );
      })}
    </nav>
  );
}

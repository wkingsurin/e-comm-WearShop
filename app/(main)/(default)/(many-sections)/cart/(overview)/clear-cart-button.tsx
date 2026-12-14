"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/features/cart/hooks/use-cart";
import { useClearCart } from "@/features/cart/hooks/use-clear-cart";
import { useUIStore } from "@/lib/store/ui.store";
import { Trash2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface Props {
  disabled?: boolean;
}

export default function ClearButton({ disabled }: Props) {
  const session = useSession();
  const unauthorized = session.status === "unauthenticated";

  const router = useRouter();

  const { mutate: clearCart } = useClearCart();
  const { data: cartData } = useCart();

  const openConfirm = useUIStore((s) => s.openConfirm);

  const handleClear = () => {
    openConfirm({
      title: "Очистить корзину?",
      content: (
        <p className="text-md text-[#6B7280]">
          Вы уверены? Отменить это действие невозможно!
        </p>
      ),
      confirmText: "Да",
      cancelText: "Отменить",
      onConfirm: async () => {
        clearCart();
      },
    });
  };

  return (
    <Button
      disabled={disabled || cartData?.itemsCount === 0}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();

        if (unauthorized) {
          openConfirm({
            title: "Что-бы продолжить, войдите в аккуант",
            content: "Перейти на страницу авторизации?",
            onConfirm: () => router.push("/auth"),
            confirmText: "Open auth",
          });
          return;
        }

        handleClear();
      }}
      className="h-9 text-xs font-medium text-[#4B5563] rounded-full bg-[#F3F4F6] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer"
    >
      <Trash2 className="size-3.5 stroke-[#4B5563] group-hover/button:stroke-[#DC2626] transition-brand" />
      Очистить корзину
    </Button>
  );
}

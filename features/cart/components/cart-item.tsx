"use client";

import { Trash2 } from "lucide-react";
import { useUIStore } from "@/lib/store/ui.store";
import { ICartItemProps } from "@/types/components/widgets/cart-item.types";
import useRemoveItem from "@/features/cart/hooks/use-remove-item";
import { useUpdateQunatity } from "@/features/cart/hooks/use-update-quantity";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import Counter from "@/components/shared/counter";
import Image from "next/image";

export default function CartItem({ data }: ICartItemProps) {
  const openConfirm = useUIStore((s) => s.openConfirm);

  const { mutate: updateQuantity } = useUpdateQunatity();
  const { mutate: removeItem } = useRemoveItem();

  const formattedPrice = formatMoney(
    data.quantity *
      ((data.discountedPrice !== null && data.discountedPrice) || data.price),
    data.currency,
  );

  const handleDelete = () => {
    openConfirm({
      title: "Удалить товар из корзины?",
      content: (
        <p className="text-md text-[#6B7280]">
          Вы уверены? Отменить это действие невозможно!
        </p>
      ),
      confirmText: "Да",
      cancelText: "Оставить",
      onConfirm: () => removeItem(data.cartItemId),
    });
  };

  return (
    <article
      key={data.cartItemId}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 pt-4 md:p-4 rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] hover:border-[#E5E7EB] transition-brand"
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-24 h-28 rounded-2xl bg-white flex items-center justify-center shrink-0 border border-[#F3F4F6]">
          <Image
            src={data.image}
            alt={data.title}
            width={94}
            height={110}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        <div className="flex flex-col items-start">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
            {data.brandName}
          </span>
          <h2 className="text-sm font-semibold text-[#111827] truncate mt-0.5">
            <a
              href={`/products/${data.slug}?color=${data.selectedColor.value.toLowerCase()}&size=${data.selectedSize}`}
              className="hover:underline"
            >
              {data.title.length > 30
                ? `${data.title.slice(0, 30).trim()}...`
                : data.title}
            </a>
          </h2>

          <div className="flex items-center gap-2 mt-1.5 text-xs text-[#6B7280]">
            <span>{data.selectedColor.value}</span>
            <span>•</span>
            <span>{data.selectedSize}</span>
          </div>

          <Counter
            className="mt-3"
            quantity={data.quantity}
            stock={data.maxStock}
            decrement={() =>
              updateQuantity({
                cartItemId: data.cartItemId,
                quantity: data.quantity - 1,
              })
            }
            increment={() =>
              updateQuantity({
                cartItemId: data.cartItemId,
                quantity: data.quantity + 1,
              })
            }
          />
        </div>
      </div>

      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-between self-stretch pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E5E7EB]/70 shrink-0">
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            aria-label="Remove item"
            className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] text-[#4B5563] hover:bg-[#FEF2F2] hover:border-[#FECACA] hover:text-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
            onClick={handleDelete}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>

        <span className="text-base font-bold font-mono tracking-tight text-[#111827]">
          {formattedPrice}
        </span>
      </div>
    </article>
  );
}

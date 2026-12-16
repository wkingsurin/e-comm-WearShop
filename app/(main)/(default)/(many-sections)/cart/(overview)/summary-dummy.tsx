import { ReceiptText } from "lucide-react";

export default function EmptyCartSummary() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="uppercase font-medium tracking-wide text-[#6B7280] text-xs">
          Сводка корзины
        </h2>
      </div>

      <div className="rounded-2xl bg-white border border-[#F3F4F6] p-4 flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
          <ReceiptText className="w-4 h-4 text-[#6B7280]" />
        </div>

        <p className="text-xs text-[#6B7280] leading-relaxed">
          Добавьте товары в корзину, чтобы рассчитать стоимость и оформить заказ
        </p>
      </div>
    </div>
  );
}

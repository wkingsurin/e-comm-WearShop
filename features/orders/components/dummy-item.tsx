import { IOrderItem } from "@/types/account/orders/orders.types";
import OrderItem from "./order-item";

export default function DummyItem({
  limitItemData,
  isFavorite,
}: {
  restItemsAmount: number;
  limitItemData: IOrderItem;
  isFavorite: boolean;
}) {
  return (
    <div className="relative select-none border-[1px] border-[#F3F4F6] rounded-2xl overflow-hidden">
      <div className="absolute bottom-0 flex items-center justify-center w-full h-full bg-linear-to-t via-white/5 from-white/50 to-transparent rounded-[0_0_24px_24px] backdrop-blur-[2px] text-xs font-bold">
        <div className="py-1 px-3 rounded-3xl bg-[#111827]/40 backgrop-blur-[12px] text-white">
          Ещё 2 товара
        </div>
      </div>
      <OrderItem
        data={limitItemData}
        isFavorite={isFavorite}
        currency={"RUB"}
      />
    </div>
  );
}

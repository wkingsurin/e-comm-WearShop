import OrderNumber from "./order-number";
import OrderStatus from "./order-status";
import { ArrowUpRight, Calendar, Package } from "lucide-react";
import Link from "next/link";
import { IOrder } from "@/types/account/orders/orders.types";
import { getItemPrices } from "@/lib/money/get-item-price";

export default function OrderMenu({ data }: { data: IOrder }) {
  const { formattedPrice } = getItemPrices(
    data.totals.total,
    data.totals.total,
    data.currency,
  );

  return (
    <div className="flex justify-between gap-4 md:gap-0 w-full pb-4">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-5">
        <OrderStatus status={data.status} />
        <OrderNumber orderNumber={data.orderNumber} />
        <div className="flex flex-col md:flex-row gap-2 md:gap-5">
          <div className="flex gap-2">
            <Calendar className="size-4 stroke-[2px] stroke-[#9CA3AF]" />
            <span className="text-xs text-[#6B7280]">24 Мая, 2026</span>
          </div>
          <div className="flex gap-2">
            <Package className="size-4 stroke-[2px] stroke-[#9CA3AF]" />
            <span className="text-xs text-[#6B7280]">Дата доставки 30 Мая</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="flex gap-2">
          <span className="text-base font-mono font-bold text-[#111827]">
            {formattedPrice}
          </span>
        </div>
        <Link
          href={`/account/orders/${data.id}`}
          className="group/order-back flex gap-2 items-center justify-center h-9 rounded-full px-4 bg-[#111827] hover:bg-[#111827]/90 text-white text-xs font-semibold transition-brand"
          draggable={false}
        >
          Детали заказа
          <ArrowUpRight className="size-4 stroke-white transition-brand" />
        </Link>
      </div>
    </div>
  );
}

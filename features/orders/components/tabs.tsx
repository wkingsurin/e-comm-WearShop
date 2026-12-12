import { IOrder } from "@/types/account/orders/orders.types";
import Link from "next/link";

interface OrdersPageTabsProps {
  orders: IOrder[];
  activeStatus: string;
}

export default function OrdersPageTabs({
  orders,
  activeStatus,
}: OrdersPageTabsProps) {
  const STATUSES = [
    { label: "Все заказы", value: "ALL" },
    { label: "Формируется", value: "PENDING" },
    { label: "Оплачен", value: "PAID" },
    { label: "В обработке", value: "PROCESSING" },
    { label: "Отправлен", value: "SHIPPED" },
    { label: "Доставлен", value: "DELIVERED" },
    { label: "Отменён", value: "CANCELLED" },
  ];

  return (
    <div className="flex flex-wrap gap-[6px] px-3 md:px-0">
      {STATUSES.map((status, index) => {
        const isActive = activeStatus === "ALL" && index === 0;

        const filteredOrders = orders.filter(
          (order) => order.status === status.value,
        );

        const length = filteredOrders.length;

        if (status.value !== "ALL" && length === 0) return null;

        return (
          <Link
            key={status.value}
            href={`?status=${status.value.toLowerCase()}`}
            className={`flex items-center justify-center gap-2 rounded-full px-3 h-7 ${activeStatus === status.value.toLowerCase() || isActive ? "bg-[#111827] text-white" : "bg-[#F3F4F6] text-[#4B5563]"} text-xs font-medium transition duration-100`}
          >
            {status.label}
            <span className="block rounded-full bg-white px-[6px] font-semibold text-xs text-[#374151]">
              {status.value === "ALL" ? orders.length : length}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

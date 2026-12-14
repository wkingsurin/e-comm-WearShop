"use client";

import { useOrder } from "@/features/orders/hooks/use-order";
import { EMPTY_ORDER } from "@/features/orders/constants";
import { useUIStore } from "@/lib/store/ui.store";
import OrderContent from "@/features/orders/components/details/order-content";
import OrderSummary from "@/features/orders/components/details/order-summary";
import { useCancelOrder } from "@/features/orders/hooks/use-cancel-order";
import OrderPageSkeleton from "@/features/orders/components/details/skeleton/order-page-skeleton";

export default function OrderPageClient({ orderId }: { orderId: string }) {
  const { data: order = EMPTY_ORDER, isPending } = useOrder(orderId);
  const { mutate: cancelOrder } = useCancelOrder();

  const openConfirm = useUIStore((s) => s.openConfirm);

  const handleCancel = () => {
    openConfirm({
      title: "Отменить заказ?",
      content: (
        <p className="text-md text-[#6B7280]">Это действие нельзя отменить!</p>
      ),
      onConfirm: () => cancelOrder({ orderId }),
      confirmText: "Да",
      cancelText: "Оставить",
    });
  };

  if (isPending) {
    return <OrderPageSkeleton />;
  }

  return (
    <div className="relative flex flex-col md:flex-row items-start gap-6 w-full">
      <OrderContent order={order} />
      <div className="relative md:sticky md:top-[134px] flex flex-col gap-4 w-full md:w-1/3">
        <OrderSummary
          status={order.status}
          currency={"RUB"}
          itemsAmount={order.items.length}
          totals={order.totals}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}

import { IOrder } from "@/types/account/orders/orders.types";

export default function OrderNumber({
  orderNumber,
}: {
  orderNumber: IOrder["orderNumber"];
}) {
  return (
    <div className="flex items-center gap-1 font-mono font-medium text-xs text-[#6B7280]">
      <span className="font-mono font-semibold text-[#111827]">
        #{orderNumber.split("-")[1]}
      </span>
    </div>
  );
}

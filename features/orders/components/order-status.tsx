import { ORDER_STATUS } from "@/features/orders/constants";
import { OrderStatus as Status } from "@/prisma/generated/prisma/enums";

export default function OrderStatus({ status }: { status: Status }) {
  const item = ORDER_STATUS[status];

  return (
    <div
      className={`flex items-center gap-1.5 h-[20px] px-3 rounded-full text-xs font-semibold leading-base ${item.color}`}
    >
      <span className={`block w-[6px] h-[6px] rounded-full ${item.dotColor}`} />
      <span>{item.label}</span>
    </div>
  );
}

import OrderContent from "./order-content";
import OrderMenu from "./order-menu";
import { IOrderProps } from "@/types/account/orders/orders.types";

export default function Order({ data }: IOrderProps) {
  return (
    <div
      className={`flex flex-col gap-4 w-full p-3 pt-4 md:p-6 rounded-3xl bg-[#F9FAFB] border-[1px] border-[#F3F4F6] transition-brand`}
    >
      <OrderMenu data={data} />
      <OrderContent data={data} />
    </div>
  );
}

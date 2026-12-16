import OrderItems from "./order-items";
import { IOrder } from "@/types/account/orders/orders.types";

export default function OrderContent({ data }: { data: IOrder }) {
  return (
    <>
      <div className="hidden md:block w-full">
        <OrderItems data={data.items} currency={data.currency} limit={5} />
      </div>
      <div className="md:hidden w-full">
        <OrderItems data={data.items} currency={data.currency} limit={3} />
      </div>
    </>
  );
}

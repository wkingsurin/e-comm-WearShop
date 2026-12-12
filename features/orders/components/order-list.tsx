import Dummy from "@/components/shared/dummy";
import { IOrder } from "@/types/account/orders/orders.types";
import Order from "./order";
import { Package } from "lucide-react";

interface OrderListProps {
  data: IOrder[];
}

export default function OrderList({ data }: OrderListProps) {
  return (
    <>
      {data.length > 0 && (
        <>
          {data.map((order) => {
            return <Order key={order.id} data={order} />;
          })}
        </>
      )}
      {data.length === 0 && <Dummy icon={Package} text="У ещё вас нет заказов" />}
    </>
  );
}

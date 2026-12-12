import { IOrder } from "@/types/account/orders/orders.types";
import Tracking from "./tracking";
import Delivery from "./delivery";
import ProductsList from "./products-list";

interface IProps {
  order: IOrder;
}

export default function OrderContent({ order }: IProps) {
  return (
    <div className="flex flex-col gap-5 w-full md:w-2/3">
      <Tracking currentStatus={order.status} />
      <Delivery />
      <ProductsList data={order.items} />
    </div>
  );
}

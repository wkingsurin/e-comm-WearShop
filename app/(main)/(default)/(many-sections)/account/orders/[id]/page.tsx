import TitleBlock from "@/components/shared/title-block";
import OrderPageClient from "./client";
import SectionTitle from "@/components/shared/section-title";
import OrderStatus from "@/features/orders/components/order-status";
import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import ItemID from "@/components/shared/item-id";
import { getOrderStatus } from "@/features/orders/services/order.service";

interface IProps {
  params: Promise<{ id: string }>;
}

export default async function OrderPage({ params }: IProps) {
  const { id } = await params;

  const order = (await getOrderStatus(id)) ?? { status: "PENDING" };

  return (
    <DashboardWrapper>
      <TitleBlock
        title={
          <div className="flex flex-wrap items-center gap-2.5">
            <SectionTitle>Детали заказа</SectionTitle>

            <OrderStatus status={order.status} />
          </div>
        }
      >
        <ItemID id={id} />
      </TitleBlock>
      <OrderPageClient orderId={id} />
    </DashboardWrapper>
  );
}

"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import { Lock } from "lucide-react";
import { useOrders } from "@/features/orders/hooks/use-orders";
import { EMPTY_ORDERS } from "@/features/orders/constants";
import { useSession } from "next-auth/react";
import ProtectedState from "@/components/shared/protected-state";
import OrdersSkeleton from "@/features/orders/components/skeleton/orders-skeleton";
import { useSearchParams } from "next/navigation";
import OrdersPageTitleBlock from "@/features/orders/components/title-block";
import OrdersPageTabs from "@/features/orders/components/tabs";
import OrderList from "@/features/orders/components/order-list";

export default function OrdersClient() {
  const session = useSession();
  const authorized = session.status === "authenticated";

  const searchParams = useSearchParams();
  const activeStatus = searchParams.get("status") ?? "ALL";

  const { data: orders = EMPTY_ORDERS, isPending } = useOrders({
    enabled: authorized,
  });

  if (!authorized) {
    return (
      <ProtectedState
        icon={Lock}
        description="Отслеживайте свои заказы и смотрите детали"
      />
    );
  }

  if (isPending) {
    return <OrdersSkeleton />;
  }

  const filteredOrders =
    activeStatus.toUpperCase() === "ALL"
      ? orders
      : orders.filter((order) => order.status === activeStatus.toUpperCase());

  return (
    <DashboardWrapper>
      <OrdersPageTitleBlock />

      <OrdersPageTabs orders={orders} activeStatus={activeStatus} />

      <OrderList data={filteredOrders} />
    </DashboardWrapper>
  );
}

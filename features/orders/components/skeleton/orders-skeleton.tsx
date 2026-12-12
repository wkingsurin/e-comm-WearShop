import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import OrderSkeleton from "./order-skeleton";
import OrdersPageTitleBlock from "../title-block";
import Skeleton from "@/components/shared/skeleton";

export default function OrdersSkeleton() {
  return (
    <DashboardWrapper>
      <OrdersPageTitleBlock />
      <div className="flex gap-1 h-7">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="w-25 h-full rounded-full!" />
        ))}
      </div>
      {[1, 2, 3].map((order) => {
        return <OrderSkeleton key={order} />;
      })}
    </DashboardWrapper>
  );
}

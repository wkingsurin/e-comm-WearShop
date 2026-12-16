import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import OrderSkeleton from "./order-skeleton";
import OrdersPageTitleBlock from "../title-block";
import Skeleton from "@/components/shared/skeleton";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function OrdersSkeleton() {
  const searchParams = useSearchParams();
  const activeStatus = searchParams.get("status");

  return (
    <DashboardWrapper>
      <OrdersPageTitleBlock />
      <div className="flex flex-wrap md:flex-nowrap gap-[6px] px-3 md:px-0 h-7">
        <Link
          href={`?status=all`}
          className={`flex items-center justify-center gap-2 rounded-full px-3 h-7 ${activeStatus === "all" || activeStatus == undefined ? "bg-[#111827] text-white" : "bg-[#f3f4f6] text-[#4b5563]"} text-xs font-medium transition duration-100`}
        >
          Все заказы
          <span className="block rounded-full bg-white px-[6px] font-semibold text-xs text-[#374151]">
            0
          </span>
        </Link>
        {[2, 3].map((i) => (
          <Skeleton key={i} className="w-25 h-full rounded-full!" />
        ))}
      </div>
      <div className="flex flex-col gap-4 h-[458px] overflow-hidden">
        {[1, 2].map((order) => {
          return <OrderSkeleton key={order} />;
        })}
      </div>
    </DashboardWrapper>
  );
}

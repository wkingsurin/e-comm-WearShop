"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import ProtectedState from "@/components/shared/protected-state";
import Skeleton from "@/components/shared/skeleton";
import OrderSkeleton from "@/features/orders/components/skeleton/order-skeleton";
import OrdersSkeleton from "@/features/orders/components/skeleton/orders-skeleton";
import OrdersPageTitleBlock from "@/features/orders/components/title-block";
import { Lock } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function OrdersLoading() {
  const { status } = useSession();

  if (status === "unauthenticated") {
    return (
      <DashboardWrapper>
        <OrdersPageTitleBlock />

        <div className="relative flex flex-col justify-center rounded-3xl overflow-hidden min-h-[430px]">
          <div className="absolute flex flex-col w-full rounded-xl bg-white">
            <div className="flex flex-wrap md:flex-nowrap gap-[6px] px-3 md:px-0 h-7">
              <Link
                href={`?status=all`}
                className={`flex items-center justify-center gap-2 rounded-full px-3 h-7 bg-[#111827] text-white text-xs font-medium transition duration-100`}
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
            <div className="flex flex-col mt-4 gap-4 h-[458px] overflow-hidden">
              {[1, 2].map((order) => {
                return <OrderSkeleton key={order} />;
              })}
            </div>
          </div>
          <div
            className={`relative z-100 bg-[#111827]/5 backdrop-blur-[4px] flex items-center justify-center w-full md:min-h-[430px] h-full rounded-3xl overflow-hidden`}
          >
            <ProtectedState
              icon={Lock}
              description="Отслеживайте свои заказы и смотрите детали заказа"
            />
          </div>
        </div>
      </DashboardWrapper>
    );
  }

  return <OrdersSkeleton />;
}

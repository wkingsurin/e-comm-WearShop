"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import ProtectedState from "@/components/shared/protected-state";
import ProductCardSkeleton from "@/components/widgets/product-card/skeleton/product-card-skeleton";
import FavoritesSkeleton from "@/features/favorites/components/skeleton/favorites-skeleton";
import FavoritesPageTitleBlock from "@/features/favorites/components/title-block";
import { Lock } from "lucide-react";
import { useSession } from "next-auth/react";

export default function FavoritesLoading() {
  const { status } = useSession();

  if (status === "unauthenticated") {
    return (
      <DashboardWrapper>
        <FavoritesPageTitleBlock/>

        <div className="relative flex flex-col items-center rounded-3xl overflow-hidden">
          <div className="absolute z-80 top-0 flex flex-col gap-4 w-full rounded-xl bg-white">
            <div className="hidden md:grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 lg:gap-5">
              {[1, 2, 3, 4, 5].map((item) => {
                return <ProductCardSkeleton key={item} />;
              })}
            </div>
            <div className="md:hidden grid grid-cols-2 md:grid-cols-4 gap-1 lg:gap-5">
              {[1, 2, 3, 4].map((item) => {
                return <ProductCardSkeleton key={item} />;
              })}
            </div>
          </div>
          <div className="relative z-100 bg-[#111827]/5 backdrop-blur-[4px] flex items-center justify-center w-full h-full min-h-[430px] rounded-3xl">
            <ProtectedState
              icon={Lock}
              description="Войдите в аккаунт, что-бы Избранное было доступно на всех устройствах."
            />
          </div>
        </div>
      </DashboardWrapper>
    );
  }

  return <FavoritesSkeleton />;
}

"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import Dummy from "@/components/shared/dummy";
import ProtectedState from "@/components/shared/protected-state";
import ProductCard from "@/components/widgets/product-card/product-card";
import ProductCardSkeleton from "@/components/widgets/product-card/skeleton/product-card-skeleton";
import FavoritesSkeleton from "@/features/favorites/components/skeleton/favorites-skeleton";
import FavoritesPageTitleBlock from "@/features/favorites/components/title-block";
import { useFavorites } from "@/features/favorites/hooks/use-favorites";
import { IProduct } from "@/types/store/ui.types";
import { Heart, Lock } from "lucide-react";
import { useSession } from "next-auth/react";

interface Props {
  initialData?: IProduct[];
}

export function FavoritesClient({ initialData }: Props) {
  const session = useSession();
  const authorized = session.status === "authenticated";

  const { data: favorites = [], isPending } = useFavorites({ initialData });

  if (!authorized) {
    return (
      <DashboardWrapper>
        <FavoritesPageTitleBlock quantity={favorites.length} />

        <div className="relative rounded-3xl overflow-hidden">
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

  if (isPending) {
    return <FavoritesSkeleton />;
  }

  return (
    <DashboardWrapper>
      <FavoritesPageTitleBlock quantity={favorites.length} />

      <div
        className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 lg:gap-5 ${favorites.length > 0 ? "h-auto" : "h-full"}`}
      >
        {favorites.length !== 0 && (
          <>
            {favorites.map((item) => {
              return (
                <ProductCard
                  key={item.id}
                  data={item}
                  isFavorite={true}
                  type="Favorite"
                  isPendingFavorite={false}
                />
              );
            })}
          </>
        )}
        {favorites.length === 0 && (
          <Dummy
            icon={Heart}
            title="У вас ещё нет избранного"
            subtitle="Загляните в каталог, чтобы выбрать новинки"
            className="col-span-full min-h-[376px]!"
          />
        )}
      </div>
    </DashboardWrapper>
  );
}

"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import Dummy from "@/components/shared/dummy";
import ProtectedState from "@/components/shared/protected-state";
import ProductCard from "@/components/widgets/product-card/product-card";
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
      <ProtectedState
        icon={Lock}
        description="Войдите в аккаунт, что-бы Избранное было доступно на всех устройствах."
      />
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

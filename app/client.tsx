"use client";

import TitleBlock from "@/components/shared/title-block";
import ProductCard from "@/components/widgets/product-card/product-card";
import { useFavoritesMap } from "@/features/favorites/hooks/use-favorites-map";
import { IProduct } from "@/types/store/ui.types";

interface PageProps {
  products: IProduct[];
}

export default function Client({ products }: PageProps) {
  const { data: favorites = {}, isPending } = useFavoritesMap();

  return (
    <div className="flex flex-col gap-4">
      <TitleBlock title="Все товары" quantity={products.length} />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1 lg:gap-5">
        {products.map((item) => {
          return (
            <ProductCard
              key={item.id}
              data={item}
              isFavorite={!!favorites[item.id]}
              isPendingFavorite={isPending}
            />
          );
        })}
      </div>
    </div>
  );
}

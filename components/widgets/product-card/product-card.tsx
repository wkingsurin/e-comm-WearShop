import Description from "./description";
import { IProductCardProps } from "@/types/components/widgets/product-card.types";
import { getDefaultVariant } from "@/lib/selectors/product.selectors";
import ProductCardSkeleton from "./skeleton/product-card-skeleton";
import GalleryMobile from "./gallery-mobile";

export default function ProductCard({
  data,
  isFavorite,
  isPendingFavorite,
  type = "Default",
}: IProductCardProps) {
  const defaultVariant = getDefaultVariant(data);

  if (isPendingFavorite) {
    return <ProductCardSkeleton />;
  }

  return (
    <div
      className={`group/card relative rounded-3xl w-full ${
        type === "Favorite" ? "" : "md:w-full"
      } transition-brand`}
    >
      <div className="flex flex-col gap-3 h-full bg-white rounded-3xl transition-brand">
        <GalleryMobile
          data={data}
          defaultVariant={defaultVariant}
          isFavorite={isFavorite}
        />
        <Description data={data} defaultVariant={defaultVariant} />
      </div>
    </div>
  );
}

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import ProductCardSkeleton from "@/components/widgets/product-card/skeleton/product-card-skeleton";
import FavoritesPageTitleBlock from "../title-block";

export default function FavoritesSkeleton() {
  return (
    <DashboardWrapper>
      <FavoritesPageTitleBlock quantity={0} />

      <div className="hidden md:grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 lg:gap-5">
        {[1, 2, 3, 4, 5].map((item) => {
          return <ProductCardSkeleton key={item} />;
        })}
      </div>
      <div className="md:hidden grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 lg:gap-5">
        {[1, 2].map((item) => {
          return <ProductCardSkeleton key={item} />;
        })}
      </div>
    </DashboardWrapper>
  );
}

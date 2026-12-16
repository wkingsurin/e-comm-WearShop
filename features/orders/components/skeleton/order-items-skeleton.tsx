import OrderItemSkeleton from "./order-item-skeleton";

export default function OrderItemsSkeleton() {
  return (
    <>
      <div className="hidden md:grid grid-cols-3 grid-cols-5 gap-3 h-full">
        {[1, 2, 3, 4, 5].map((item) => {
          return <OrderItemSkeleton key={item} />;
        })}
      </div>
      <div className="md:hidden grid grid-cols-1 gap-3 h-full">
        {[1].map((item) => {
          return <OrderItemSkeleton key={item} />;
        })}
      </div>
    </>
  );
}

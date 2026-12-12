import OrderContentSkeleton from "./order-content-skeleton";
import OrderMenuSkeleton from "./order-menu-skeleton";

export default function OrderSkeleton() {
  return (
    <div
      className={`flex flex-col gap-4 w-full px-3 py-4 md:p-6 rounded-3xl bg-[#F8F9FA] border border-transparent [&>*:not(:last-child)]:pb-4 [&>*:not(:last-child)]:border-b-[1px] [&>*:not(:last-child)]:border-[#E5E7EB]/80 transition-brand`}
    >
      <OrderMenuSkeleton />
      <OrderContentSkeleton />
    </div>
  );
}

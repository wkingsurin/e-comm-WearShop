import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import CartItemSkeleton from "./cart-item-skeleton";
import SellMenuSkeleton from "./sell-menu-skeleton";

interface Props {
  className?: string;
}

export default function CartSkeleton({ className = "" }: Props) {
  return (
    <div
      aria-label="cart-sekeleton"
      className={`relative flex flex-col md:flex-row items-start gap-5 w-full h-[430px] overflow-hidden ${className}`}
    >
      <DashboardWrapper className="md:w-2/3">
        {
          <div className="flex flex-col gap-4 flex-1 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:pb-4">
            {[1, 2, 3].map((item) => (
              <CartItemSkeleton key={item} />
            ))}
          </div>
        }
      </DashboardWrapper>
      <SellMenuSkeleton />
    </div>
  );
}

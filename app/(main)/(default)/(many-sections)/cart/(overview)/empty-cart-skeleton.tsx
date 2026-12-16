import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import EmptyCartState from "./cart-dummy";
import SellMenu from "@/features/cart/components/sell-menu";
import { EMPTY_CART } from "@/features/cart/constants";

export default function EmptyCartSkeleton() {
  const payments: { id: string; label: string; image: string }[] = [
    { id: "1", label: "ЮКасса", image: "pay-1.png" },
    { id: "2", label: "СБП", image: "pay-2.png" },
  ];

  return (
    <div
      className={`relative flex flex-col md:flex-row items-start gap-5 w-full min-h-[430px]`}
    >
      <DashboardWrapper className="md:w-2/3">
        <EmptyCartState />
      </DashboardWrapper>
      <SellMenu cart={EMPTY_CART} payments={payments} isStatic />
    </div>
  );
}

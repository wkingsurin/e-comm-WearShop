import Skeleton from "@/components/shared/skeleton";
import { ArrowUpRight } from "lucide-react";

export default function OrderMenuSkeleton() {
  return (
    <div className="flex justify-between w-full">
      <div className="flex items-center gap-5">
        <Skeleton className="w-[530px] h-4 rounded-full!" />
      </div>
      <div className="flex items-center gap-4">
        <Skeleton className="w-20 h-4 rounded-full!" />
        <button
          disabled={true}
          className="group/order-back flex gap-2 items-center justify-center h-9 rounded-full px-4 bg-[#111827] hover:bg-[#111827]/90 text-white text-xs font-semibold disabled:pointer-events-none disabled:opacity-50 transition-brand"
        >
          Детали заказа
          <ArrowUpRight className="size-4 stroke-white transition-brand" />
        </button>
      </div>
    </div>
  );
}

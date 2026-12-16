import Skeleton from "@/components/shared/skeleton";
import { ArrowUpRight } from "lucide-react";

export default function OrderMenuSkeleton() {
  return (
    <div className="flex justify-between w-full h-[109px] md:h-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-3 w-[160px] md:w-auto h-[109px] md:h-auto">
        <Skeleton className="w-[120px] h-4 rounded-full!" />
        <Skeleton className="w-[100px] h-4 rounded-full!" />
        <Skeleton className="w-[100px] h-4 rounded-full!" />
        <Skeleton className="w-[160px] h-4 rounded-full!" />
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <Skeleton className="w-18 md:w-14 h-6 md:h-4 rounded-full!" />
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

import Skeleton from "@/components/shared/skeleton";
import ImageSkeleton from "@/components/shared/image-skeleton";
import Counter from "@/components/shared/counter";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CartItemSkeleton() {
  return (
    <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-3xl bg-[#F9FAFB] border border-transparent">
      <div className="flex items-center gap-4 min-w-0">
        <ImageSkeleton className="w-24 h-28 rounded-2xl! border border-transparent" />

        <div className="flex flex-col items-start">
          <div className="flex items-center h-4">
            <Skeleton className="w-12 h-3 rounded-full!" />
          </div>
          <div className="flex items-center h-4 mt-[2px]">
            <Skeleton className="w-35 h-3 rounded-full!" />
          </div>

          <div className="flex items-center h-4 mt-1.5">
            <Skeleton className="w-23 h-3 rounded-full!" />
          </div>

          <Counter
            quantity={0}
            stock={0}
            increment={() => {}}
            decrement={() => {}}
            disabled
            className="mt-3"
          />
        </div>
      </div>

      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-between self-stretch pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E5E7EB]/70 shrink-0">
        <div className="flex items-center gap-1.5">
          <Button
            disabled={true}
            type="button"
            aria-label="Remove item"
            className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] text-[#4B5563] hover:bg-[#FEF2F2] hover:border-[#FECACA] hover:text-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="flex items-center h-6">
          <Skeleton className="w-13 h-4 rounded-full!" />
        </div>
      </div>
    </article>
  );
}

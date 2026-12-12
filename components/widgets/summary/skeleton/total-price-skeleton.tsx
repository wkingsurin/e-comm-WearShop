import Skeleton from "@/components/shared/skeleton";

export default function TotalPriceSkeleton() {
  return (
    <div className="flex items-center justify-between font-medium tracking-wider leading-lg border-t-[1px] border-[#E5E7EB] pt-4 ">
      <span className="font-semibold text-xs text-[#111827]">Итого</span>
      <div className="flex items-center h-7">
        <Skeleton className="w-19 h-5 rounded-full!" />
      </div>
    </div>
  );
}

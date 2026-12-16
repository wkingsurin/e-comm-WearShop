import Skeleton from "@/components/shared/skeleton";

export default function DescriptionSkeleton() {
  return (
    <div className="flex flex-col gap-[6px] px-2 md:px-3 md:h-[84px]">
      <div className="hidden md:flex justify-between items-center h-4">
        <Skeleton className="w-16 h-3" />
        <Skeleton className="w-10 h-3" />
      </div>
      <div className="flex flex-col gap-[6px] items-start leading-base text-sans uppercase tracking-wider">
        <Skeleton className="w-[60%] h-4" />
        <div className="flex flex-col gap-1 w-full py-0.5">
          <Skeleton className="w-[90%] md:w-[75%] h-3" />
          <Skeleton className="w-[45%] h-3" />
        </div>
      </div>
    </div>
  );
}

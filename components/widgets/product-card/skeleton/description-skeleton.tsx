import Skeleton from "@/components/shared/skeleton";

export default function DescriptionSkeleton() {
  return (
    <div className="flex flex-col gap-[6px] px-3 h-[84px]">
      <div className="flex justify-between items-center h-4">
        <Skeleton className="w-16 h-3" />
        <Skeleton className="w-10 h-3" />
      </div>
      <div className="flex flex-col gap-[6px] items-start leading-base text-sans uppercase tracking-wider">
        <Skeleton className="w-[60%] h-4" />
        <Skeleton className="w-[75%] h-4" />
      </div>
    </div>
  );
}

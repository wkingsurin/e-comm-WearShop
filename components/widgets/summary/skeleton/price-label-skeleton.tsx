import Skeleton from "@/components/shared/skeleton";

interface Props {
  label: string;
}

export default function PriceLabelSkeleton({ label }: Props) {
  return (
    <div className="flex justify-between">
      <div className="flex justify-between h-4 tracking-wider leading-5">
        <span className="text-xs text-[#4B5563]">{label}</span>
      </div>
      <div className="flex items-center h-4">
        <Skeleton className="w-16 h-3 rounded-full!" />
      </div>
    </div>
  );
}

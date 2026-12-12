import PriceListSkeleton from "./price-list-skeleton";
import TotalPriceSkeleton from "./total-price-skeleton";
import SummaryHeading from "../summary-heading";
import { Tag } from "lucide-react";

interface IProps {
  title: string;
  promocode?: boolean;
  children?: React.ReactNode;
}

export default function SummarySkeleton({
  title,
  promocode,
  children,
}: IProps) {
  return (
    <div className="flex flex-col gap-5 w-full">
      <div
        className={`flex flex-col gap-4 min-h-[122px] bg-[#F9FAFB] border-[1px] border-[#F3F4F6] rounded-2xl px-3 py-6 md:p-6`}
      >
        <SummaryHeading title={title} />

        {promocode && (
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6B7280] opacity-50 pointer-events-none" />
              <input
                disabled={true}
                type="text"
                placeholder="Промокод"
                className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E5E7EB] rounded-full text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#111827] transition-colors"
              />
            </div>
            <button
              disabled={true}
              type="button"
              className="h-9 px-4 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50"
            >
              Применить
            </button>
          </div>
        )}

        <PriceListSkeleton />
        <TotalPriceSkeleton />

        {children}
      </div>
    </div>
  );
}

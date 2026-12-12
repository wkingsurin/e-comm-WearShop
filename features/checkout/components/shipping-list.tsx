import { LucideIcon } from "lucide-react";

interface Props {
  data: { icon: LucideIcon; label: string; value: string }[];
}

export default function ShippingList({ data }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {data.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="min-h-21 p-3.5 rounded-2xl bg-white border border-[#F3F4F6] flex items-start gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#4B5563]" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-[#6B7280] block">
                {item.label}
              </span>
              <span className="text-xs font-semibold text-[#111827] block mt-0.5">
                {item.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

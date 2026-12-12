"use client";

import { Check, LucideIcon } from "lucide-react";

interface IDeliveryMethod {
  item: { id: string; label: string; icon: LucideIcon };
  selected: boolean;
  onClick: (methodId: string) => void;
}

export default function DeliveryMethod({
  item,
  selected,
  onClick,
}: IDeliveryMethod) {
  const Icon = item.icon;

  return (
    <button
      key={item.id}
      type="button"
      onClick={() => onClick(item.id)}
      className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl text-left cursor-pointer ${
        selected
          ? "bg-white ring-2 border border-transparent ring-[#111827] shadow-2xs"
          : "bg-white border border-[#E5E7EB] hover:border-[#D1D5DB]"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
            selected
              ? "bg-[#111827] text-white"
              : "border border-[#D1D5DB] bg-white"
          }`}
        >
          {selected && <Check className="w-2.5 h-2.5" />}
        </span>

        <div className="w-8 h-8 rounded-xl bg-[#F3F4F6] flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-[#374151]" />
        </div>

        <div className="min-w-0">
          <div className="text-xs font-bold text-[#111827]">{item.label}</div>
          <div className="text-[11px] text-[#6B7280] truncate">
            {item.label}
          </div>
        </div>
      </div>
    </button>
  );
}

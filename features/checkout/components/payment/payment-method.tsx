"use client";

import { Check } from "lucide-react";
import Image from "next/image";

interface IPaymentMethod {
  item: { id: string; label: string; image: string };
  selected: boolean;
  onClick: (methodId: string) => void;
}

export default function PaymentMethod({
  item,
  selected,
  onClick,
}: IPaymentMethod) {
  return (
    <button
      key={item.id}
      type="button"
      onClick={() => onClick(item.id)}
      className={`w-full min-h-16 flex items-center justify-between gap-3 p-3.5 rounded-2xl text-left cursor-pointer ${
        selected
          ? "bg-white border border-transparent ring-2 ring-[#111827] shadow-2xs"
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

        <div className="min-w-0">
          <div className="text-xs font-bold text-[#111827] truncate">
            {item.label}
          </div>
        </div>
      </div>

      <Image
        src={`/${item.image}`}
        alt={item.label}
        width={62}
        height={16}
        className="h-4 object-contain"
      />
    </button>
  );
}

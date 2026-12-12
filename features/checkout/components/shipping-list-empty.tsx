import { Calendar, MapPin, User } from "lucide-react";

interface Props {
  customerName: string;
}

export default function ShippingListEmpty({ customerName }: Props) {
  const data = [
    { icon: MapPin, label: "Address", value: null },
    { icon: Calendar, label: "Delivery date", value: null },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="p-3.5 rounded-2xl bg-white border border-[#F3F4F6] flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
          <User className="w-4 h-4 text-[#4B5563]" />
        </div>
        <div className="min-w-0">
          <span className="text-[11px] text-[#6B7280] block">Recipient</span>
          <span className="text-xs font-semibold text-[#111827] truncate block mt-0.5">
            {customerName}
          </span>
        </div>
      </div>
      {data.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="p-3.5 rounded-2xl bg-white border border-dashed border-[#F3F4F6] flex items-start gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#4B5563]" />
            </div>
            <div className="min-w-0 w-full">
              <span className="text-[11px] text-[#6B7280] block">
                {item.label}
              </span>
              <span
                className={`text-xs ${index === 0 ? "font-medium italic text-[#111827]/25" : "font-semibold text-[#111827]"} truncate block mt-0.5`}
              >
                {item.label.includes("date") ? "26-30 May" : "Not specified"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import ShippingForm from "@/features/checkout/components/shipping-form/form";
import { useUIStore } from "@/lib/store/ui.store";
import { Calendar, MapPin, Pencil, User } from "lucide-react";
import ShippingList from "./shipping-list";
import ShippingListEmpty from "./shipping-list-empty";

export default function Shipping({
  shippingData,
  customerName,
}: {
  shippingData: {
    country: string;
    city: string;
    address: string;
    postalCode: string;
  };
  customerName: string;
}) {
  const openDialog = useUIStore((s) => s.openDialog);

  const handleChange = () =>
    openDialog({
      title: "Адрес доставки",
      subtitle: "Обновите страну, почтовый индекс и адрес доставки",
      content: <ShippingForm initialValues={shippingData} />,
    });

  const hasAddress =
    shippingData.country &&
    shippingData.address &&
    shippingData.city &&
    shippingData.postalCode;

  function getFormattedAddress(data: {
    country: string;
    city: string;
    address: string;
    postalCode: string;
  }) {
    return `${data.address}, ${data.city}, ${data.postalCode}`;
  }

  const shippingList = [
    { icon: User, label: "Получатель", value: customerName },
    {
      icon: MapPin,
      label: "Адрес",
      value: getFormattedAddress(shippingData),
    },
    { icon: Calendar, label: "Ожидаемая дата доставки", value: "26 - 30 Мая" },
  ];

  return (
    <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
            Доставка
          </h2>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white border border-[#E5E7EB] text-[#4B5563]">
            В течении 3–5 дней
          </span>
        </div>

        <button
          onClick={handleChange}
          type="button"
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white border border-[#E5E7EB] text-xs font-medium text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer"
        >
          <Pencil className="w-3 h-3" />
          <span>Изменить</span>
        </button>
      </div>

      {hasAddress ? (
        <ShippingList data={shippingList} />
      ) : (
        <ShippingListEmpty customerName={customerName} />
      )}
    </section>
  );
}

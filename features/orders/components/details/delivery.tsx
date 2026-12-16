"use client";

import AddressForm from "@/features/profile/components/address-form/form";
import { EMPTY_USER_PROFILE } from "@/features/profile/constants";
import useUserProfile from "@/features/profile/hooks/use-user-profile";
import { useUIStore } from "@/lib/store/ui.store";
import { Calendar, MapPin, Pencil, User } from "lucide-react";
import Skeleton from "@/components/shared/skeleton";

export default function Delivery() {
  const openDialog = useUIStore((s) => s.openDialog);

  const { data: profile = EMPTY_USER_PROFILE, isPending } = useUserProfile();
  const shippingData = {
    recipient: profile.name,
    country: profile.address.country,
    city: profile.address.city,
    street: profile.address.street,
    postalCode: profile.address.postalCode,
  };

  const handleChange = () =>
    openDialog({
      title: "Адрес доставки",
      subtitle: "Обновите данные доставки",
      content: <AddressForm initialValues={shippingData} />,
    });

  function getFormattedAddress(data: {
    country: string;
    city: string;
    address: string;
    postalCode: string;
  }) {
    if (!data.city || !data.address || !data.postalCode) {
      return 'Не указан';
    }
    return `${data.city}, ${data.address}, ${data.postalCode}`;
  }

  return (
    <div className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 pt-4 md:p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Доставка
        </h2>

        <button
          type="button"
          disabled={isPending}
          onClick={handleChange}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white border border-[#E5E7EB] text-xs font-medium text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer"
        >
          <Pencil className="w-3 h-3" />
          <span>Изменить</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {isPending ? (
          <Skeleton className="min-h-16 md:min-h-21 p-3.5 rounded-2xl! border border-transparent flex items-start gap-3" />
        ) : (
          <div className="min-h-16 md:min-h-21 p-3.5 rounded-2xl bg-white border border-[#F3F4F6] flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-[#4B5563]" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-[#6B7280] block">
                Получатель
              </span>
              <span className="text-xs font-semibold text-[#111827] truncate block mt-0.5">
                {profile.name}
              </span>
            </div>
          </div>
        )}

        {isPending ? (
          <Skeleton className="min-h-16 md:min-h-21 p-3.5 rounded-2xl! border border-transparent flex items-start gap-3" />
        ) : (
          <div className="p-3.5 rounded-2xl bg-white border border-[#F3F4F6] flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#4B5563]" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-[#6B7280] block">Адрес</span>
              <span className="text-xs font-semibold text-[#111827] block mt-0.5">
                {getFormattedAddress({
                  country: profile.address.country,
                  city: profile.address.city,
                  address: profile.address.street,
                  postalCode: profile.address.postalCode,
                })}
              </span>
            </div>
          </div>
        )}

        {isPending ? (
          <Skeleton className="min-h-16 md:min-h-21 p-3.5 rounded-2xl! border border-transparent flex items-start gap-3" />
        ) : (
          <div className="p-3.5 rounded-2xl bg-white border border-[#F3F4F6] flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4 text-[#4B5563]" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] text-[#6B7280] block">
                Ожидаемая дата доставки
              </span>
              <span className="text-xs font-semibold text-[#111827] block mt-0.5">
                26 - 30 Мая
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

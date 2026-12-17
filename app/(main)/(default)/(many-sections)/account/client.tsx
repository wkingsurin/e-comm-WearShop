"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import ProtectedState from "@/components/shared/protected-state";
import { EMPTY_USER_PROFILE } from "@/features/profile/constants";
import useUserProfile from "@/features/profile/hooks/use-user-profile";
import {
  Globe,
  Hash,
  Lock,
  Mail,
  MapPin,
  Pencil,
  Plus,
  ShieldCheck,
  User,
} from "lucide-react";
import { useSession } from "next-auth/react";
import AccountPageTitleBlock from "@/features/profile/components/title-block";
import LogOutButton from "@/features/shared/log-out-button";
import AccountSkeleton from "@/features/profile/components/skeleton/account-skeleton";
import { useUIStore } from "@/lib/store/ui.store";
import ProfileForm from "@/features/profile/components/profile-form/form";
import AddressForm from "@/features/profile/components/address-form/form";
import Skeleton from "@/components/shared/skeleton";

export default function AccountClient() {
  const { data: profile = EMPTY_USER_PROFILE, isPending } = useUserProfile();

  const profileData = { name: profile.name, email: profile.email };

  const openDialog = useUIStore((s) => s.openDialog);

  const shippingData = {
    recipient: profile.name,
    country: profile.address.country,
    city: profile.address.city,
    street: profile.address.street,
    postalCode: profile.address.postalCode,
  };

  const handleChange = () =>
    openDialog({
      title: "Личные данные",
      subtitle: "Обновите имя и контактный адрес электронной почты",
      content: <ProfileForm initialValues={profileData} />,
    });

  const handleAddAddress = () =>
    openDialog({
      title: "Добавить адрес",
      subtitle: "Добавьте страну, почтовый индекс и адрес доставки",
      content: <AddressForm initialValues={shippingData} />,
    });

  const session = useSession();
  const authorized = session.status === "authenticated";

  if (!authorized) {
    return (
      <DashboardWrapper>
        <AccountPageTitleBlock />

        <div className="relative flex flex-col justify-center rounded-3xl overflow-hidden min-h-[430px]">
          <div className="absolute z-80 top-0 flex flex-col gap-4 w-full rounded-xl bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <aside className="lg:col-span-3 space-y-3">
                <div className="rounded-3xl bg-[#F9FAFB] p-3 border border-[#F3F4F6]">
                  {/* Мини-профиль пользователя */}
                  <div className="flex items-center gap-3 md:p-3">
                    <Skeleton className="w-10 h-10 rounded-full! shrink-0" />
                    <div className="flex flex-col w-full">
                      <div className="flex items-center h-4">
                        <Skeleton className="w-[35%] h-3" />
                      </div>
                      <div className="flex items-center h-4">
                        <Skeleton className="w-[50%] h-3" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Кнопка выхода из аккаунта */}
                <div className="hidden md:block">
                  <LogOutButton disabled />
                </div>
              </aside>

              <div className="lg:col-span-9 space-y-5">
                {/* 1. Карточка личной информации */}
                <section className="flex flex-col gap-5 rounded-3xl bg-[#F9FAFB] p-3 pt-4 md:p-6 md:h-[176px] border border-[#F3F4F6]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                        Личные данные
                      </h2>

                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#059669]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span className="hidden md:block">
                          Аутентификация: Email OTP
                        </span>
                        <span className="md:hidden">Email OTP</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={true}
                      className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50"
                    >
                      <Pencil className="w-3.5 h-3.5 text-[#4B5563]" />
                      <span>Изменить</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <Skeleton className="h-[70px] p-4 rounded-2xl! border border-transparent" />
                    <Skeleton className="h-[70px] p-4 rounded-2xl! border border-transparent" />
                  </div>
                </section>

                <section className="flex flex-col gap-5 rounded-3xl bg-[#F9FAFB] p-3 pt-4 md:p-6 md:h-[176px] border border-[#F3F4F6]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-col gap-0.5">
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                        Базовая информация о доставке
                      </h2>
                      <p className="text-[11px] text-[#6B7280] mt-0.5">
                        Используется автоматически при оформлении заказа
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={true}
                      className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-[#1F2937] transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Добавить адрес</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <Skeleton className="h-[70px] p-4 rounded-2xl! border border-transparent" />
                    <Skeleton className="h-[70px] p-4 rounded-2xl! border border-transparent" />
                    <Skeleton className="h-[70px] p-4 rounded-2xl! border border-transparent" />
                  </div>
                </section>
              </div>

              {/* Кнопка выхода из аккаунта */}
              <div className="md:hidden flex w-full justify-center">
                <LogOutButton disabled={true} />
              </div>
            </div>
          </div>
          <div
            className={`relative z-100 bg-[#111827]/5 backdrop-blur-[4px] flex items-center justify-center w-full min-h-[430px] h-full rounded-3xl overflow-hidden`}
          >
            <ProtectedState
              icon={Lock}
              description="Войдите, что-бы управлять своими личными данными"
            />
          </div>
        </div>
      </DashboardWrapper>
    );
  }

  if (isPending) {
    return <AccountSkeleton />;
  }

  return (
    <DashboardWrapper>
      <AccountPageTitleBlock />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Левая колонка (3 колонки): Навигация профиля + Выход */}
        <aside className="lg:col-span-3 space-y-3">
          <div className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3">
            {/* Мини-профиль пользователя */}
            <div className="flex items-center gap-3 md:p-3">
              <div className="w-10 h-10 rounded-full bg-[#111827] text-white flex items-center justify-center text-sm font-bold uppercase shrink-0">
                S
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#111827] truncate">
                  {profile.name}
                </div>
                <div className="text-[11px] text-[#6B7280] truncate">
                  {profile.email}
                </div>
              </div>
            </div>
          </div>

          {/* Кнопка выхода из аккаунта */}
          <div className="hidden md:block">
            <LogOutButton />
          </div>
        </aside>

        {/* Правая колонка (9 колонок): Карточки данных */}
        <div className="lg:col-span-9 space-y-5">
          {/* 1. Карточка личной информации */}
          <section className="flex flex-col gap-5 min-h-[176px] rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 pt-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  Личные данные
                </h2>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#059669]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="hidden md:block">
                    Аутентификация: Email OTP
                  </span>
                  <span className="md:hidden">Email OTP</span>
                </div>
              </div>

              <button
                onClick={handleChange}
                type="button"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 text-[#4B5563]" />
                <span>Изменить</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-white border border-[#F3F4F6] flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[#4B5563]" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-[#6B7280] block">Имя</span>
                  <span className="text-xs font-semibold text-[#111827] truncate block mt-0.5">
                    {profile.name}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#F3F4F6] flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#4B5563]" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-[#6B7280] block">
                    Почта
                  </span>
                  <span className="text-xs font-semibold text-[#111827] truncate block mt-0.5">
                    {profile.email}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Карточка адреса доставки по умолчанию */}
          <section className="flex flex-col gap-5 min-h-[176px] rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 pt-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  Базовая информация о доставке
                </h2>
                <p className="text-[11px] text-[#6B7280] mt-0.5">
                  Используется автоматически при оформлении заказа
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddAddress}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#111827] text-white text-xs font-semibold hover:bg-[#1F2937] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Добавить адрес</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div
                className={`p-4 rounded-2xl bg-white border ${profile.address.street ? "border-[#F3F4F6]" : "border-dashed"} border-[#E5E7EB] flex items-center gap-3.5`}
              >
                <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#9CA3AF]" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-[#6B7280] block">
                    Улица
                  </span>
                  <span
                    className={`text-xs ${profile.address.street ? "font-bold text-[#111827]" : "font-medium text-[#9CA3AF]"} block mt-0.5`}
                  >
                    {profile.address.street
                      ? profile.address.street
                      : "Не указано"}
                  </span>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl bg-white border ${profile.address.city && profile.address.country ? "border-[#F3F4F6]" : "border-dashed"} border-[#E5E7EB] flex items-center gap-3.5`}
              >
                <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-[#9CA3AF]" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-[#6B7280] block">
                    Город &amp; Страна
                  </span>
                  <span
                    className={`text-xs ${profile.address.city && profile.address.country ? "font-bold text-[#111827]" : "font-medium text-[#9CA3AF]"} block mt-0.5`}
                  >
                    {profile.address.city && profile.address.country
                      ? `${profile.address.city}, ${profile.address.country}`
                      : "Не указано"}
                  </span>
                </div>
              </div>

              <div
                className={`p-4 rounded-2xl bg-white border ${profile.address.postalCode ? "border-[#F3F4F6]" : "border-dashed"} border-[#E5E7EB] flex items-center gap-3.5`}
              >
                <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
                  <Hash className="w-4 h-4 text-[#9CA3AF]" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-[#6B7280] block">
                    Почтовый индекс
                  </span>
                  <span
                    className={`text-xs ${profile.address.postalCode ? "font-bold text-[#111827]" : "font-medium text-[#9CA3AF]"} block mt-0.5`}
                  >
                    {profile.address.postalCode
                      ? profile.address.postalCode
                      : "Не указано"}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="md:hidden flex w-full justify-center">
          <LogOutButton />
        </div>
      </div>
    </DashboardWrapper>
  );
}

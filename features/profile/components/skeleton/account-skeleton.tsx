import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import AccountPageTitleBlock from "../title-block";
import Skeleton from "@/components/shared/skeleton";
import { Pencil, Plus } from "lucide-react";
import LogOutButton from "@/features/shared/log-out-button";

export default function AccountSkeleton() {
  return (
    <DashboardWrapper>
      <AccountPageTitleBlock />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3 space-y-3">
          <div className="rounded-3xl bg-[#F9FAFB] p-3 h-[98px]">
            {/* Мини-профиль пользователя */}
            <div className="flex items-center gap-3 p-3 mb-2">
              <Skeleton className="w-10 h-10 rounded-full! shrink-0" />
              <div className="flex flex-col w-full">
                <div className="flex items-center h-4">
                  <Skeleton className="w-[35%] h-3" />
                </div>
                <div className="flex items-center h-4">
                  <Skeleton className="w-[75%] h-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Кнопка выхода из аккаунта */}
          <LogOutButton disabled={true} />
        </aside>

        <div className="lg:col-span-9 space-y-5">
          {/* 1. Карточка личной информации */}
          <section className="flex flex-col gap-5 rounded-3xl bg-[#F9FAFB] p-6 h-[176px] border border-transparent">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Skeleton className="w-45 h-3" />
                <Skeleton className="w-40 h-3" />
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

          <section className="flex flex-col gap-5 rounded-3xl bg-[#F9FAFB] p-6 h-[176px] border border-transparent">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center h-4">
                  <Skeleton className="w-60 h-3" />
                </div>
                <div className="flex items-center h-4">
                  <Skeleton className="w-80 h-3" />
                </div>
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
      </div>
    </DashboardWrapper>
  );
}

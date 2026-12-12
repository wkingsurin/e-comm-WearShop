"use client";

import Skeleton from "@/components/shared/skeleton";
import SummarySkeleton from "@/components/widgets/summary/skeleton/summary-skeleton";
import SummaryButton from "@/components/widgets/summary/summary-button";
import { Pencil } from "lucide-react";

export default function CheckoutSkeleton() {
  return (
    <div className="relative flex flex-col md:flex-row items-start gap-5">
      <div className="w-2/3 lg:col-span-8 space-y-5">
        {/* 3. Адрес доставки (Shipping) */}
        <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-6">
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
              disabled={true}
              type="button"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white border border-[#E5E7EB] text-xs font-medium text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50"
            >
              <Pencil className="w-3 h-3" />
              <span>Изменить</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[1, 2, 3].map((item) => {
              return (
                <Skeleton
                  key={item}
                  className="min-h-21 p-3.5 rounded-2xl! border border-transparent flex items-start gap-3"
                />
              );
            })}
          </div>
        </section>

        {/* 2. Способ оплаты и способ доставки */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Payment Method */}
          <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-4">
              Метод оплаты
            </h2>

            <div className="space-y-2.5">
              {[1, 2, 3].map((item) => {
                return (
                  <Skeleton
                    key={item}
                    className="w-full min-h-16 p-3.5 rounded-2xl! border border-transparent"
                  />
                );
              })}
            </div>
          </section>
          {/* <PaymentSelector method={checkout.paymentMethod} /> */}

          {/* Delivery Method */}
          <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-4">
              Метод доставки
            </h2>

            <div className="space-y-2.5">
              {[1, 2, 3].map((item) => {
                return (
                  <Skeleton
                    key={item}
                    className="w-full min-h-16 p-3.5 rounded-2xl! border border-transparent"
                  />
                );
              })}
            </div>
          </section>
        </div>

        {/* 1. Состав заказа (компактные горизонтальные карточки) */}
        <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-4">
            Товары
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[1, 2].map((item) => (
              <Skeleton
                key={item}
                className="min-h-21 p-3 rounded-2xl! border border-transparent"
              />
            ))}
          </div>
        </section>
      </div>
      <div className="relative md:sticky md:top-[134px] flex flex-col gap-4 w-full md:w-1/3">
        <SummarySkeleton title="Сводка заказа" promocode>
          <SummaryButton
            text="Создать заказ"
            terms
            disabled
            onClick={() => {}}
          />
        </SummarySkeleton>
      </div>
    </div>
  );
}

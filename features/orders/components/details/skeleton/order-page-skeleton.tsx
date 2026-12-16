"use client";

import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import { Pencil } from "lucide-react";
import SummarySkeleton from "@/components/widgets/summary/skeleton/summary-skeleton";
import { Button } from "@/components/ui/button";
import Skeleton from "@/components/shared/skeleton";

export default function OrderPageSkeleton() {
  const products = [
    {
      id: 1,
      brand: "ADIDAS",
      title: "Adidas Sneakers",
      color: "Black2",
      size: "41",
      qty: 1,
      price: "$77.90",
      isFavorite: false,
      image: "https://placeholder.com",
    },
  ];

  return (
    <DashboardWrapper>
      <div className="relative flex flex-col md:flex-row items-start gap-6 w-full">
        <div className="flex flex-col gap-5 w-full md:w-2/3">
          <Skeleton className="min-h-[229px] md:min-h-[121px] rounded-3xl! border border-[#E5E7EB]" />
          <div className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] px-3 pt-4 pb-3 md:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                Доставка
              </h2>

              <button
                type="button"
                disabled={true}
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
                    className="min-h-16 md:min-h-21 p-3.5 rounded-2xl! border border-transparent flex items-start gap-3"
                  />
                );
              })}
            </div>
          </div>
          <div className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] px-3 pb-3 pt-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  Товары
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              {products.map((product) => (
                <Skeleton
                  key={product.id}
                  className="min-h-28 rounded-2xl! border border-[#F3F4F6]"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="relative md:sticky md:top-[134px] flex flex-col gap-4 w-full md:w-1/3">
          <SummarySkeleton title="Подробная цена">
            <Button
              disabled
              className="h-[50px] bg-[#FEF2F2] rounded-full text-xs text-[#DC2626] md:bg-[#FEF2F2] font-semibold hover:bg-[#FFEDED] cursor-pointer"
              onClick={() => {}}
            >
              Отменить заказ
            </Button>
          </SummarySkeleton>
        </div>
      </div>
    </DashboardWrapper>
  );
}

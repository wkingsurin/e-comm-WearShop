"use client";

import PaymentMethod from "./payment-method";
import { ICheckout } from "@/features/checkout/types";
import { useUpdateCheckout } from "@/features/checkout/hooks/use-update-checkout";
import { PaymentMethod as PAYMENT_METHOD } from "@/prisma/generated/prisma/enums";
import { Image } from "lucide-react";

export default function PaymentSelector({
  method,
}: {
  method: ICheckout["paymentMethod"];
}) {
  const { mutate: updateCheckout } = useUpdateCheckout();

  const payments = [
    {
      id: "1",
      label: "ЮКасса",
      value: PAYMENT_METHOD.PAYPAL,
      image: "payments/pay-1.png",
    },
    {
      id: "2",
      label: "СБП",
      value: PAYMENT_METHOD.CARD,
      image: "payments/pay-2.png",
    },
  ];

  return (
    <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 md:p-6">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-4">
        Метод оплаты
      </h2>

      <div className="space-y-2.5">
        {payments.map((item) => {
          const selected = item.value === method;

          return (
            <PaymentMethod
              key={item.id}
              item={item}
              selected={selected}
              onClick={() => updateCheckout({ paymentMethod: item.value })}
            />
          );
        })}

        <button
          type="button"
          disabled={true}
          className={`w-full min-h-16 flex items-center justify-between gap-3 p-3.5 rounded-2xl text-left bg-white/75 border border-dashed border-[#E5E7EB]
    `}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 
             border border-[#D1D5DB] bg-white`}
            ></span>

            <div className="min-w-0">
              <div className="text-[11px] text-[#6B7280] truncate">
                Метод временно недоступен
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center w-15.5 h-8 rounded-xl border border-dashed border-[#E5E7EB]/50">
            <Image className="size-4 stroke-[1.5px] stroke-[#212121]/50" />
          </div>
        </button>
      </div>
    </section>
  );
}

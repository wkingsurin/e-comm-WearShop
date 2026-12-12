"use client";

import { ICheckout } from "@/features/checkout/types";
import { useUpdateCheckout } from "@/features/checkout/hooks/use-update-checkout";
import { DeliveryMethod as DELIVERY_METHOD } from "@/prisma/generated/prisma/enums";
import DeliveryMethod from "./delivery-method";
import { MapPinned, PackageCheck, Truck } from "lucide-react";

export default function DeliverySelector({
  method,
}: {
  method: ICheckout["deliveryMethod"];
}) {
  const { mutate: updateCheckout } = useUpdateCheckout();

  const delivery = [
    {
      id: "1",
      label: "Курьер",
      value: DELIVERY_METHOD.COURIER,
      icon: Truck,
    },
    {
      id: "2",
      label: "Самовывоз",
      value: DELIVERY_METHOD.PICKUP,
      icon: MapPinned,
    },
    {
      id: "3",
      label: "Почта",
      value: DELIVERY_METHOD.POST,
      icon: PackageCheck,
    },
  ];

  return (
    <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 md:p-6">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-4">
        Метод доставки
      </h2>

      <div className="space-y-2.5">
        {delivery.map((item) => {
          const selected = item.value === method;

          return (
            <DeliveryMethod
              key={item.id}
              item={item}
              selected={selected}
              onClick={() => updateCheckout({ deliveryMethod: item.value })}
            />
          );
        })}
      </div>
    </section>
  );
}

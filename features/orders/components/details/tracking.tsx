import { OrderStatus } from "@/prisma/generated/prisma/enums";
import { CheckCircle2, Clock, PackageCheck, Truck, X } from "lucide-react";

interface Props {
  currentStatus: OrderStatus;
}

export default function Tracking({ currentStatus }: Props) {
  const steps = [
    {
      label: "Заказ принят",
      date: "24 Мая",
      status: "PENDING",
      icon: CheckCircle2,
    },
    {
      label: "Обрабатывается",
      date: "В обработке",
      status: "PROCESSING",
      icon: Clock,
    },
    {
      label: "Отправлен",
      date: "Ориентир 26 мая",
      status: "SHIPPED",
      icon: Truck,
    },
  ];

  if (currentStatus !== "CANCELLED") {
    steps.push({
      label: "Готов к получению",
      date: "30 мая",
      status: "DELIVERED",
      icon: PackageCheck,
    });
  } else {
    steps.push({
      label: "Отменён",
      date: "25 Мая",
      status: "CANCELLED",
      icon: X,
    });
  }

  function getSpecificity(status: OrderStatus) {
    const specificity: Record<OrderStatus, number> = {
      PENDING: 0,
      PAID: 1,
      PROCESSING: 2,
      SHIPPED: 3,
      DELIVERED: 4,
      CANCELLED: 5,
    };

    return specificity[status];
  }

  return (
    <div className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 pt-4 sm:p-6">
      <div className="flex flex-col sm:grid sm:grid-cols-4 sm:gap-2">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === steps.length - 1;
          const isCancelled = step.status === "CANCELLED";
          const isCurrent = step.status === currentStatus;
          const isCompleted =
            !isCurrent &&
            !isCancelled &&
            getSpecificity(currentStatus) >=
              getSpecificity(step.status as OrderStatus);

          return (
            <div
              key={step.label}
              className="flex sm:flex-col items-stretch sm:items-start gap-3.5 sm:gap-2"
            >
              <div className="flex flex-col sm:flex-row items-center sm:w-full gap-1.5 sm:gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isCancelled
                      ? "bg-[#FEF2F2] text-[#EF4444] ring-1 ring-inset ring-[#EF4444]/25"
                      : isCompleted
                        ? "bg-[#111827] text-white"
                        : isCurrent
                          ? "bg-[#FFFBEB] text-[#B45309] ring-1 ring-inset ring-[#FDE68A]"
                          : "bg-[#F3F4F6] text-[#9CA3AF]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>

                {!isLast && (
                  <div
                    className={`w-0.5 flex-1 min-h-5 sm:min-h-0 sm:w-auto sm:h-0.5 rounded-full ${
                      isCompleted ? "bg-[#111827]" : "bg-[#E5E7EB]"
                    }`}
                  />
                )}
              </div>

              <div
                className={`${!isLast ? "pb-4 sm:pb-0" : ""} pt-0.5 sm:pt-0`}
              >
                <div
                  className={`text-xs font-semibold leading-snug ${
                    isCancelled
                      ? "text-[#EF4444]"
                      : isCompleted || isCurrent
                        ? "text-[#111827]"
                        : "text-[#9CA3AF]"
                  }`}
                >
                  {step.label}
                </div>
                <div className="text-[11px] text-[#6B7280] mt-0.5">
                  {step.date}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

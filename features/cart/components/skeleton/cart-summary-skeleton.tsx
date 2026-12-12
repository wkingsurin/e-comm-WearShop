import SummarySkeleton from "@/components/widgets/summary/skeleton/summary-skeleton";
import SummaryButton from "@/components/widgets/summary/summary-button";
import AvailablePayments from "../available-payments";

export default function CartSummarySkeleton() {
  const payments: { id: string; label: string; image: string }[] = [
    { id: "1", label: "ЮКасса", image: "pay-1.png" },
    { id: "2", label: "СБП", image: "pay-2.png" },
  ];

  return (
    <SummarySkeleton title="Сводка корзины" promocode>
      <SummaryButton text="Перейти к оплате" disabled onClick={() => {}} />
      <AvailablePayments payments={payments} />
    </SummarySkeleton>
  );
}

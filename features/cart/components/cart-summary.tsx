import Summary from "@/components/widgets/summary/summary";
import SummaryButton from "@/components/widgets/summary/summary-button";
import { useUpdateCheckout } from "@/features/checkout/hooks/use-update-checkout";
import { useRouter } from "next/navigation";
import AvailablePayments from "./available-payments";

interface ICartSummary {
  options: {
    itemsCount: number;
    subtotalPrice: number;
    totalPrice: number;
    totalDiscount: number;
    currency: string;
  };
  isEmpty: boolean;
  payments: { id: string; label: string; image: string }[];
}

export default function CartSummary({
  options,
  payments,
  isEmpty,
}: ICartSummary) {
  const { itemsCount, subtotalPrice, totalPrice, totalDiscount, currency } =
    options;

  const { isPending } = useUpdateCheckout();

  const router = useRouter();

  const prices: { label: string; value: number }[] = [
    { label: `Кол-во (${itemsCount})`, value: subtotalPrice },
    { label: `Доставка и обслуживание`, value: 0 },
    { label: `Общая скидка`, value: totalDiscount },
  ];

  return (
    <Summary
      title="Сводка корзины"
      prices={prices}
      currency={currency}
      totalPrice={totalPrice}
      isEmpty={isEmpty}
      promocode
    >
      <SummaryButton
        text="Перейти к оплате"
        disabled={isPending || isEmpty}
        onClick={() => router.push("/cart/checkout")}
      />
      <AvailablePayments payments={payments} />
    </Summary>
  );
}

import Summary from "@/components/widgets/summary/summary";
import SummaryButton from "@/components/widgets/summary/summary-button";
import { useCreateOrder } from "@/features/orders/hooks/use-create-order";

interface ICheckoutSummary {
  options: {
    itemsCount: number;
    subtotalPrice: number;
    totalPrice: number;
    totalDiscount: number;
    currency: string;
  };
}

export default function CheckoutSummary({ options }: ICheckoutSummary) {
  const { itemsCount, subtotalPrice, totalPrice, totalDiscount, currency } =
    options;

  const { mutate: createOrder, isPending } = useCreateOrder();

  const prices: { label: string; value: number }[] = [
    { label: `Кол-во (${itemsCount})`, value: subtotalPrice },
    { label: `Доставка и обслуживание`, value: 0 },
    { label: `Общая скидка`, value: totalDiscount },
  ];

  return (
    <Summary
      title="Сводка заказа"
      prices={prices}
      currency={currency}
      totalPrice={totalPrice}
      promocode
    >
      <SummaryButton
        text="Создать заказ"
        disabled={isPending}
        terms
        onClick={() => createOrder()}
      />
    </Summary>
  );
}

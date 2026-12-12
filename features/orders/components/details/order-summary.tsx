import Summary from "@/components/widgets/summary/summary";
import SummaryButton from "@/components/widgets/summary/summary-button";
import { OrderStatus } from "@/prisma/generated/prisma/enums";
import { IOrderTotals } from "@/types/account/orders/orders.types";
import OrderReturn from "./order-return";

interface IProps {
  status: OrderStatus;
  currency: string;
  totals: IOrderTotals;
  itemsAmount: number;
  onCancel: () => void;
}

export default function OrderSummary({
  status,
  currency,
  itemsAmount,
  totals,
  onCancel,
}: IProps) {
  const prices: { label: string; value: number }[] = [
    { label: `Кол-во (${itemsAmount})`, value: totals.items },
    { label: `Доставка и обслуживание`, value: 0 },
    { label: `Общая скидка`, value: totals.items - totals.discount },
  ];

  return (
    <Summary
      title="Подробная цена"
      prices={prices}
      currency={currency}
      totalPrice={totals.total}
    >
      {(status === OrderStatus.CANCELLED ||
        status === OrderStatus.DELIVERED) && (
        <SummaryButton text="Перезаказать" onClick={() => {}} />
      )}
      {status === OrderStatus.PENDING && <OrderReturn onCancel={onCancel} />}
    </Summary>
  );
}

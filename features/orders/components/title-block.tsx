import TitleBlock from "@/components/shared/title-block";

interface PageTitleBlockProps {
  quantity?: number;
}

export default function OrdersPageTitleBlock({
  quantity,
}: PageTitleBlockProps) {
  return <TitleBlock title="Заказы" quantity={quantity} />;
}

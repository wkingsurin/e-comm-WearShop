import TitleBlock from "@/components/shared/title-block";

interface PageTitleBlockProps {
  quantity?: number;
}

export default function AccountPageTitleBlock({
  quantity,
}: PageTitleBlockProps) {
  return <TitleBlock title="Аккаунт" quantity={quantity} />;
}

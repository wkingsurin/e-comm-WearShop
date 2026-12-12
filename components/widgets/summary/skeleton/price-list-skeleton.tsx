import PriceLabelSkeleton from "./price-label-skeleton";

export default function PriceListSkeleton() {
  const data = [
    { label: "Кол-во" },
    { label: "Доставка и обслуживание" },
    { label: "Общая скидка" },
  ];

  return (
    <div className="flex flex-col gap-3">
      {data.map((i) => {
        return <PriceLabelSkeleton key={i.label} label={i.label} />;
      })}
    </div>
  );
}

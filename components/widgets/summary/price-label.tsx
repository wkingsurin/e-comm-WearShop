import { getItemPrices } from "@/lib/money/get-item-price";

interface IProps {
  label: string;
  value: number;
  currency: string;
}

export default function PriceLabel({ label, value, currency }: IProps) {
  const { formattedPrice } = getItemPrices(value, value, currency);

  return (
    <div className="flex justify-between tracking-wider leading-5">
      <span className="text-xs text-[#4B5563]">{label}</span>
      <p className="font-medium font-mono text-xs text-[#111827]">
        {label.toLowerCase().includes("скидка") && "-"}
        {formattedPrice}
      </p>
    </div>
  );
}

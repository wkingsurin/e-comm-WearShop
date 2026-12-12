import { getItemPrices } from "@/lib/money/get-item-price";

interface IProps {
  label: string;
  value: number;
  currency: string;
}

export default function TotalPrice({ label, value, currency }: IProps) {
  const { formattedPrice } = getItemPrices(value, undefined, currency);

  return (
    <div className="flex items-center justify-between font-medium tracking-wider leading-lg border-t-[1px] border-[#E5E7EB] pt-4 ">
      <span className="font-semibold text-xs text-[#111827]">{label}</span>
      <p className="font-bold font-mono text-xl text-[#111827] -tracking-wide">
        {formattedPrice}
      </p>
    </div>
  );
}

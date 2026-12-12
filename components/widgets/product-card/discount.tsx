import { IDiscountProps } from "@/types/components/widgets/product-card.types";

export default function Discount({ value }: IDiscountProps) {
  return (
    <div
      className="flex items-center justify-center rounded-full font-mono font-bold text-sm text-[#F51E1E] leading-base cursor-default"
      onClick={(e) => e.stopPropagation()}
    >
      {value}
    </div>
  );
}

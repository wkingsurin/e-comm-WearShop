import { ICartItem } from "@/features/cart/types";
import { formatMoney } from "@/lib/money";
import Image from "next/image";
import Link from "next/link";

interface Props {
  data: ICartItem;
}

export default function ShipItem({ data }: Props) {
  const formattedPrice = formatMoney(
    data.discountedPrice !== null
      ? data.quantity * data.discountedPrice
      : data.quantity * data.price,
    data.currency,
  );

  return (
    <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#F3F4F6]">
      <div className="w-16 h-16 rounded-xl bg-[#F3F4F6] flex items-center justify-center shrink-0">
        <Image
          src={data.image}
          alt={data.title}
          width={170}
          height={240}
          className="w-full h-full object-cover rounded-xl"
        />
      </div>

      <div className="min-w-0 flex-1">
        <Link
          href={`/products/${data.slug}?color=${data.selectedColor.value.toLowerCase()}&size=${data.selectedSize}`}
          className="text-xs font-semibold text-[#111827] truncate hover:underline"
        >
          {data.title.length > 30
            ? data.title.slice(0, 30).trim() + "..."
            : data.title}
        </Link>
        <div className="text-[11px] text-[#6B7280] mt-0.5">
          {data.selectedColor.value} · {data.selectedSize}
        </div>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-xs font-bold font-mono text-[#111827]">
            {formattedPrice}
          </span>
          <span className="px-1.5 py-0.2 rounded-md bg-[#F3F4F6] text-[10px] font-mono font-medium text-[#4B5563]">
            ×{data.quantity}
          </span>
        </div>
      </div>
    </div>
  );
}

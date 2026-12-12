import { getItemPrices } from "@/lib/money/get-item-price";
import { IOrderItem } from "@/types/account/orders/orders.types";
import Image from "next/image";

export default function OrderItem({
  data,
  currency,
}: {
  data: IOrderItem;
  isFavorite: boolean;
  currency: string;
}) {
  const { formattedPrice } = getItemPrices(data.price, data.price, currency);

  const colorSize =
    data.selectedSize.toLowerCase() === "one-size"
      ? data.selectedColor
      : `${data.selectedColor} · ${data.selectedSize}`;

  return (
    <div
      key={data.id}
      className="flex flex-wrap md:flex-nowrap items-start gap-3 p-3 min-h-[90px] md:min-h-[102px] rounded-2xl bg-white border-[1px] border-[#F3F4F6] overflow-hidden"
    >
      <div
        className="flex flex-col gap-3 items-center justify-center min-w-16 w-16 h-16 bg-[#F3F4F6] rounded-lg"
        draggable={false}
      >
        <Image
          src={data.image}
          alt={data.title}
          width={170}
          height={240}
          className="w-full h-full object-cover select-none rounded-lg"
          draggable={false}
        />
      </div>
      <div className="md:flex flex-col gap-[2px] leading-lg">
        <p className="text-xs font-semibold text-[#111827]">
          {data.title.length > 25
            ? data.title.slice(0, 25).trim() + "..."
            : data.title}
        </p>
        <p className="text-xs leading-5 text-[#6B7280]">{colorSize}</p>
        <div className="flex items-center gap-1">
          <p className="text-[#111827] font-mono text-xs font-bold tracking-wide leading-5">
            {formattedPrice}
          </p>
          <p className="flex items-center justify-center px-2 h-full font-mono text-xs text-[#4B5563] font-medium tracking-wider leading-5 rounded-full bg-[#F3F4F6]">
            ×{data.quantity}
          </p>
        </div>
      </div>
    </div>
  );
}

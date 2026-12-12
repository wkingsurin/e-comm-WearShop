import { IOrderItem } from "@/types/account/orders/orders.types";
import { formatMoney } from "@/lib/money";
import HeartButton from "@/components/shared/heart-button";
import { useFavoritesMap } from "@/features/favorites/hooks/use-favorites-map";

interface Props {
  data: IOrderItem;
}

export default function Product({ data }: Props) {
  const { data: favoritesIds = {} } = useFavoritesMap({ enabled: true });

  const formattedPrice = formatMoney(data.price, "RUB");

  return (
    <div className="flex items-center justify-between gap-4 min-h-28 p-3.5 rounded-2xl bg-white border border-[#F3F4F6]">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-20 h-20 rounded-2xl bg-[#F3F4F6] flex items-center justify-center shrink-0">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        <div className="min-w-0">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
            {data.brandName}
          </span>
          <h3 className="text-sm font-semibold text-[#111827] truncate mt-0.5">
            <a href="#" className="hover:underline">
              {data.title.length > 30
                ? data.title.slice(0, 30).trim() + "..."
                : data.title}
            </a>
          </h3>

          <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-[#6B7280]">
            <span>{data.selectedColor}</span>
            <span>•</span>
            <span>{data.selectedSize}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-[#F3F4F6] font-mono text-[11px] font-medium text-[#374151]">
            ×{data.quantity}
          </span>

          <span className="text-sm font-bold font-mono text-[#111827]">
            {formattedPrice}
          </span>
        </div>

        <HeartButton
          productId={data.productId}
          isFavorite={!!favoritesIds[data.productId]}
          inline
        />
      </div>
    </div>
  );
}

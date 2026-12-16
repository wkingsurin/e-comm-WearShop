import Link from "next/link";
import { IProductDescriptionProps } from "@/types/components/widgets/product-card.types";
import { getColorById } from "@/lib/selectors/product.selectors";
import Discount from "./discount";
import { getItemPrices } from "@/lib/money/get-item-price";
import { addLastSeen } from "@/features/last-seen/services/last-seen.service";
import useUserProfile from "@/features/profile/hooks/use-user-profile";

export default function Description({
  data,
  defaultVariant,
}: IProductDescriptionProps) {
  const { data: userData } = useUserProfile();

  const defaultColorId = defaultVariant.attributes.colorId;
  const defaultColor = getColorById(data, defaultColorId)?.slug;
  const defaultSize = defaultVariant.attributes.size;

  const { formattedPrice, formattedOldPrice } = getItemPrices(
    defaultVariant.discountedPrice,
    defaultVariant.price,
    data.currency,
  );

  return (
    <div className="flex flex-col gap-[6px] px-2 md:px-3 mb:pb-3 md:h-[84px]">
      <div className="hidden md:flex justify-between">
        <span className="text-xs text-[#6B7280] font-medium leading-[16px]">
          {data.brand.name}
        </span>
        <span className="text-xs text-[#6B7280] font-medium leading-[16px]">
          {data.category.name}
        </span>
      </div>
      <div className="flex gap-1 items-center">
        <span className="font-bold leading-base text-[#111827]">
          {formattedPrice}
        </span>
        {data.variants[0].discount !== null && (
          <span className="font-bold text-sm text-[#111827]/35 line-through leading-base">
            {formattedOldPrice}
          </span>
        )}
        {data.variants[0].discount !== null && (
          <Discount value={"-" + String(data.variants[0].discount) + "%"} />
        )}
      </div>
      <div className="flex flex-col gap-[6px] items-start leading-base text-sans uppercase tracking-wider">
        <Link
          href={`/products/${data.slug}?color=${defaultColor}&size=${defaultSize}`}
          className="w-full font-semibold text-xs text-[#111827] tracking-wider leading-xl hover:underline"
          draggable={false}
          onClick={async () => {
            if (!userData) return;

            await addLastSeen(userData.id, data.id);
          }}
        >
          <p className="md:hidden">
            {data.title.length > 20
              ? `${data.title.slice(0, 20).trim()}...`
              : data.title}
          </p>
          <p className="hidden md:block">
            {data.title.length > 30
              ? `${data.title.slice(0, 30).trim()}...`
              : data.title}
          </p>
        </Link>
      </div>
    </div>
  );
}

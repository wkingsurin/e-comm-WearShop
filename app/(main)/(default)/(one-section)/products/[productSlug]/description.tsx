import { IDetails } from "./product-client";
import { IProduct, IVariant } from "@/types/store/ui.types";
import { useMemo } from "react";
import ColorSelector from "@/components/widgets/color-selector/color-selector";
import { getItemPrices } from "@/lib/money/get-item-price";
import Counter from "@/components/shared/counter";
import { SIZE_ORDER } from "@/lib/sort-sizes";
import SizeTile from "@/components/widgets/size-tile/size-tile";
import Discount from "@/components/widgets/product-card/discount";

interface IProps {
  product: IProduct;
  currentVariant: IVariant;
  detailsData: IDetails[];
  activeColorId: string;
  quantity: number;
  incrementItem: () => void;
  decrementItem: () => void;
  resetQuantity: () => void;
  getSizeByColor: (colorId: string) => string | undefined;
}

export default function Description({
  product,
  currentVariant,
  detailsData,
  activeColorId,
  quantity,
  incrementItem,
  decrementItem,
  resetQuantity,
  getSizeByColor,
}: IProps) {
  const { formattedPrice, formattedOldPrice } = getItemPrices(
    currentVariant.discountedPrice,
    currentVariant.oldPrice!,
    product.currency,
  );

  const colors = product.options.color;

  const availableSizes = useMemo(() => {
    return product.options.size.map((size) => ({
      value: size.value,
      isAvailable: product.variants.some(
        (variant) =>
          variant.attributes.colorId === activeColorId &&
          variant.attributes.size === size.value &&
          variant.stock > 0,
      ),
    }));
  }, [product, activeColorId]);

  const sortedSizes = availableSizes.sort((a, b) => {
    const indexA = SIZE_ORDER.indexOf(a.value.toUpperCase());
    const indexB = SIZE_ORDER.indexOf(b.value.toUpperCase());

    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return indexA - indexB;
  });

  const defaultSize = currentVariant.attributes.size;

  console.log(`[colors]:`, colors)

  return (
    <div className="flex flex-col gap-6 flex-1 w-full [&>*:not(:first-child)]:border-t [&>*:not(:first-child)]:border-[#F3F4F6] [&>*:not(:first-child)]:pt-5 px-3 md:px-0">
      <div className="flex flex-col gap-1 justify-between">
        <div className="lg:hidden flex gap-1 items-center">
          <span className="text-lg font-bold leading-base text-[#111827]">
            {formattedPrice}
          </span>
          {currentVariant.discount !== null && (
            <span className="font-bold text-sm text-[#111827]/35 line-through leading-base">
              {formattedOldPrice}
            </span>
          )}
          {currentVariant.discount !== null && (
            <Discount value={"-" + String(currentVariant.discount) + "%"} />
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#6B7280] uppercase font-semibold tracking-wider">
            {product.brand.name}
          </span>
          <p className="text-[#D1D5DB]">•</p>
          <span className="text-xs text-[#6B7280]">
            {product.category.name}
          </span>
        </div>
        <h3 className="text-xl font-bold tracking-wide leading-md">
          {product.title}
        </h3>
      </div>

      <ColorSelector
        colors={colors}
        type="Page"
        defaultSize={defaultSize}
        resetQuantity={resetQuantity}
        getSizeByColor={getSizeByColor}
      />

      {currentVariant.attributes.size.toLowerCase() !== "one-size" && (
        <SizeTile
          activeSize={currentVariant.attributes.size}
          sizes={sortedSizes}
          resetQuantity={resetQuantity}
        />
      )}

      <div className="flex gap-2 md:flex-row md:gap-0 md:hidden items-center justify-between">
        <span className="font-semibold text-xs text-[#111827] tracking-wider leading-none">
          Кол-во
        </span>
        <Counter
          quantity={quantity}
          stock={currentVariant.stock}
          increment={incrementItem}
          decrement={decrementItem}
        />
      </div>

      <div className="flex flex-col gap-[14px]">
        <span className="font-semibold text-xs tracking-wider leading-lg">
          Характерстики
        </span>
        <div className="flex flex-col gap-3">
          {detailsData.map((item) => {
            return (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 leading-md"
              >
                <span className="text-sans text-xs text-[#6B7280] text-black/50">
                  {item.label}
                </span>
                <p className="text-sans text-xs text-[#111827]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

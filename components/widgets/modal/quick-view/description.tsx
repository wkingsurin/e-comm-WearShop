import Link from "next/link";
import { useUIStore } from "@/lib/store/ui.store";
import { IColorOption, IProduct, IVariant } from "@/types/store/ui.types";
import PageLink from "./page-link";
import { useAddToCart } from "@/features/cart/hooks/use-add-to-cart";
import { mapProductToCartItem } from "@/app/mappers/mapper";
import { useEffect, useMemo } from "react";
import { getItemPrices } from "@/lib/money/get-item-price";
import Counter from "@/components/shared/counter";
import ButtonToCart from "../../button";
import { useAddToCartButton } from "../../use-add-to-cart-button";
import ColorSelector from "../../color-selector/color-selector";
import SizeSelector from "../../size-selector/size-selector";
import { SIZE_ORDER } from "@/lib/sort-sizes";

export default function Description({
  product,
  currentVariant,
  activeColorId,
  selectedSize,
  quantity,
  selectColor,
  selectSize,
  decrementQuantity,
  incrementQuantity,
}: {
  product: IProduct;
  currentColor: IColorOption;
  currentVariant: IVariant;
  activeColorId: string;
  selectedSize: string;
  quantity: number;
  selectColor: (colorId: string) => void;
  selectSize: (size: string) => void;
  decrementQuantity: () => void;
  incrementQuantity: () => void;
}) {
  const { formattedPrice } = getItemPrices(
    currentVariant.price,
    currentVariant.oldPrice!,
  );

  const { mutateAsync: addToCart } = useAddToCart();

  const { state, start, success, fail, reset } = useAddToCartButton();

  const selectedColorSlug = product.options.color.find(
    (c) => c.id === activeColorId,
  )?.slug;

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

  if (!selectedColorSlug) return;

  const itemToCart = mapProductToCartItem(
    product,
    {
      ...currentVariant,
      attributes: {
        ...currentVariant.attributes,
        colorId: activeColorId,
      },
    },
    quantity,
  );

  const handleAdd = async () => {
    if (state === "pending") return;

    try {
      start();

      await addToCart({
        variantId: currentVariant.id,
        quantity,
        item: itemToCart,
      });

      success();
    } catch (err) {
      fail();

      setTimeout(() => {
        reset();
      }, 1500);
    }
  };

  useEffect(() => reset(), [currentVariant.id, quantity]);

  return (
    <div className="flex flex-col items-center gap-6 w-full min-h-0 h-full p-7 bg-white rounded-[0_18px_18px_0]">
      <div className="flex flex-col gap-2 w-full">
        <div className="flex flex-col gap-3 items-start justify-start">
          <span className="text-lg font-bold tracking-wide leading-md">
            {formattedPrice}
          </span>
          <Link
            href={`/products/${product.slug}?color=${selectedColorSlug}&size=${selectedSize}`}
            className="text-lg font-medium uppercase tracking-wider leading-md hover:underline"
            onClick={() => {
              useUIStore.getState().updateOverlay({ open: false });
              useUIStore.getState().changeModalType(null);
            }}
            draggable={false}
          >
            {product.title}
          </Link>
        </div>
        <span className="text-md text-black/50 uppercase font-medium tracking-wider">
          {product.brand.name}
        </span>
      </div>
      <ColorSelector
        colors={product.options.color}
        activeColorId={activeColorId}
        changeActiveColorId={selectColor}
        getSizeByColor={(colorId: string) => {
          const variants = product.variants.filter(
            (variant) =>
              variant.attributes.colorId === colorId && variant.stock > 0,
          );

          const currentSizeExists = variants.some(
            (variant) => variant.attributes.size === selectedSize,
          );

          if (currentSizeExists) return selectedSize;

          return variants[0]?.attributes.size;
        }}
        type="Modal"
      />
      <div className="flex flex-col items-center gap-3 w-full">
        {currentVariant.attributes.size.toLowerCase() !== "one-size" && (
          <SizeSelector
            sizes={sortedSizes}
            initialSize={selectedSize}
            onChangeSize={selectSize}
          />
        )}
        {currentVariant.stock !== 0 && (
          <div className="flex items-center gap-3 w-full">
            <Counter
              quantity={quantity}
              stock={currentVariant.stock}
              decrement={decrementQuantity}
              increment={incrementQuantity}
            />
            <ButtonToCart state={state} onClick={handleAdd} />
          </div>
        )}
        {currentVariant.stock === 0 && (
          <span className="flex items-center justify-center w-full h-10 rounded-xl bg-black/10 tracking-wide">
            Out of stock
          </span>
        )}
        <PageLink
          productSlug={product.slug}
          selectedColor={selectedColorSlug}
          selectedSize={selectedSize}
        />
      </div>
    </div>
  );
}

import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { IProduct, IVariant } from "@/types/store/ui.types";
import HeartButton from "@/components/shared/heart-button";
import { useAddToCart } from "@/features/cart/hooks/use-add-to-cart";
import { getItemPrices } from "@/lib/money/get-item-price";
import Counter from "@/components/shared/counter";
import { ICartItem } from "@/features/cart/types";
import ButtonToCart from "@/components/widgets/button";
import { useAddToCartButton } from "@/components/widgets/use-add-to-cart-button";
import Discount from "@/components/widgets/product-card/discount";

interface IProps {
  product: IProduct;
  currentVariant: IVariant;
  isFavorite: boolean;
  quantity: number;
  itemToCart: ICartItem;
  incrementItem: () => void;
  decrementItem: () => void;
}

export default function SellMenu({
  product,
  currentVariant,
  isFavorite,
  quantity,
  itemToCart,
  incrementItem,
  decrementItem,
}: IProps) {
  const { formattedPrice, formattedOldPrice } = getItemPrices(
    currentVariant.discountedPrice,
    currentVariant.price,
    product.currency,
  );

  const { mutateAsync: addItem } = useAddToCart();
  const { state, start, success, fail, reset } = useAddToCartButton();

  const handleAdd = async () => {
    if (state === "pending") return;

    try {
      start();

      await addItem({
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
    } finally {
      setTimeout(() => {
        reset();
      }, 1500);
    }
  };

  return (
    <div className="hidden md:flex relative lg:sticky lg:top-[134px] flex-col gap-5 flex-1 min-h-[145px] p-6 bg-[#F9FAFB] border-[1px] border-[#F3F4F6] rounded-2xl transition-brand">
      <div className="flex flex-col gap-5 rounded-xl [&>*:not(:first-child)]:border-t [&>*:not(:first-child)]:border-[#E5E7EB] [&>*:not(:first-child)]:pt-4">
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            {currentVariant.discount !== null && (
              <div className="flex items-center gap-1">
                <span className="font-bold text-sm text-[#111827]/35 line-through leading-base">
                  {formattedOldPrice}
                </span>
                {currentVariant.discount !== null && (
                  <Discount
                    value={"-" + String(currentVariant.discount) + "%"}
                  />
                )}
              </div>
            )}
            <span className="text-xl font-bold tracking-wider leading-base">
              {formattedPrice}
            </span>
          </div>
          <div
            className={`flex items-center gap-[6px] font-semibold text-xs rounded-full px-[10px] py-[2px] ${currentVariant.stock > 0 ? "text-[#059669] bg-[#ECFDF5]" : "text-[#960505] bg-[#FDECEC]"}`}
          >
            <span
              className={`block w-[6px] h-[6px] rounded-full ${currentVariant.stock > 0 ? "bg-[#059669]" : "bg-[#960505]"}`}
            />
            {currentVariant.stock > 0 ? "В наличии" : "Товар закончился"}
          </div>
        </div>
        <div className="flex flex-col gap-[10px]">
          {currentVariant.stock > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#4B5563]">Кол-во</span>
              <Counter
                quantity={quantity}
                stock={currentVariant.stock}
                increment={() => {
                  incrementItem();
                  reset();
                }}
                decrement={() => {
                  decrementItem();
                  reset();
                }}
              />
            </div>
          )}
          <div className="flex flex-col gap-2">
            <div className="relative flex gap-3">
              <ButtonToCart
                state={state}
                onClick={handleAdd}
                disabled={currentVariant.stock === 0}
              />
              <HeartButton
                productId={product.id}
                isFavorite={isFavorite}
                inline
              />
            </div>
          </div>
        </div>
        {currentVariant.stock > 0 && (
          <div className="flex flex-col items-center justify-between gap-2">
            <div className="flex justify-between w-full">
              <div className="flex items-center gap-2">
                <Truck className="size-4 stroke-[2px]" />
                <span className="text-xs text-[#4B5563]">Доставим до</span>
              </div>
              <p className="font-semibold text-xs text-[#111827]">30 Мая</p>
            </div>
            <div className="flex items-center gap-2 w-full opacity-50">
              <ShieldCheck className="size-4 stroke-[2px] stroke-[#059669]" />
              <p className="font-medium text-sm text-[#059669] leading-md">
                Бесплатная доставка
              </p>
            </div>
            <div className="flex items-center gap-2 w-full opacity-50">
              <RotateCcw className="size-4 stroke-[2px] stroke-[#4B5563]" />
              <p className="font-medium text-sm text-[#4B5563] leading-md">
                14 дней на возврат
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import HeartButton from "@/components/shared/heart-button";
import { Button } from "@/components/ui/button";
import { useAddToCart } from "@/features/cart/hooks/use-add-to-cart";
import { ICartItem } from "@/features/cart/types";
import { IProduct, IVariant } from "@/types/store/ui.types";
import { ShoppingBag } from "lucide-react";

interface IProps {
  product: IProduct;
  currentVariant: IVariant;
  quantity: number;
  itemToCart: ICartItem;
  isFavorite: boolean;
}

export default function ProductMenu({
  product,
  currentVariant,
  quantity,
  itemToCart,
  isFavorite,
}: IProps) {
  const { mutate: addItem } = useAddToCart();

  return (
    <div className="lg:hidden fixed left-0 bottom-[50px] z-100 flex gap-2 w-dvw py-2 px-1 bg-white border-t-[0.5px] border-[#111827]/15">
      <Button
        className="flex-1 bg-[#111827] h-[50px] rounded-full text-white text-xs font-semibold hover:bg-[#111827]"
        disabled={currentVariant.attributes.size === ""}
        onClick={() => {
          if (!currentVariant.attributes.size)
            return console.log(`Select size!!!`);

          addItem({
            variantId: currentVariant.id,
            quantity,
            item: itemToCart,
          });
        }}
      >
        <ShoppingBag className="size-4 stroke-[1px]" />
        Pack
      </Button>
      <HeartButton
        productId={product.id}
        isFavorite={isFavorite}
        inline
        size="lg"
      />
    </div>
  );
}

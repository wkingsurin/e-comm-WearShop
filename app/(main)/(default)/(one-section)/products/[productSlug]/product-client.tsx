"use client";

import Description from "./description";
import SellMenu from "./sell-menu";
import { IProduct } from "@/types/store/ui.types";
import { useSearchParams } from "next/navigation";
import {
  getColorBySlug,
  getCurrentVariant,
} from "@/lib/selectors/product.selectors";
import { useFavoritesMap } from "@/features/favorites/hooks/use-favorites-map";
import { useState } from "react";
import ProductMenu from "./product-menu";
import { mapProductToCartItem } from "@/app/mappers/mapper";
import GalleryDesktop from "./gallery-desktop";
import GalleryMobile from "./gallery-mobile";
import Container from "@/components/shared/container";

interface IProps {
  product: IProduct;
}

export interface IDetails {
  id: string;
  label: string;
  description: string;
}

export default function ProductClient({ product }: IProps) {
  const { data: favorites = {} } = useFavoritesMap();

  const searchParams = useSearchParams();
  const selectedColorSlug = searchParams.get("color");
  const selectedSize = searchParams.get("size");

  const [quantity, setQuantity] = useState<number>(1);

  const detailsData: IDetails[] = [
    {
      id: "1",
      label: "Материал",
      description: "80% хлопок, 20% полиэстер",
    },
    {
      id: "2",
      label: "Уход",
      description: "Стирка автомат",
    },
    {
      id: "3",
      label: "Производство",
      description: "Импорт",
    },
  ];

  if (!selectedColorSlug) return null;

  const currentColor = getColorBySlug(product, selectedColorSlug);
  const selectedColorId = currentColor?.id;

  if (!currentColor || !selectedSize || !selectedColorId) return;

  const currentVariant = getCurrentVariant(
    product,
    selectedColorId,
    selectedSize,
  );

  const images = currentColor.images;

  if (!currentVariant || !images) return;

  const incrementItem = () => {
    setQuantity(Math.min(quantity + 1, currentVariant.stock));
  };
  const decrementItem = () => {
    setQuantity(quantity > 1 ? quantity - 1 : quantity);
  };
  const resetQuantity = () => setQuantity(1);

  const itemToCart = mapProductToCartItem(
    product,
    {
      ...currentVariant,
      attributes: {
        ...currentVariant.attributes,
        colorId: selectedColorId,
      },
    },
    quantity,
  );

  return (
    <>
      <Container>
        <div className="flex flex-col gap-4 px-1 md:px-0 w-full">
          <div className="flex flex-col lg:flex-row gap-5 min-h-[545px] md:min-h-[640px]">
            <div className="hidden md:block w-1/2 h-[545px] md:h-[640px]">
              <GalleryDesktop
                key={currentVariant.id}
                productName={product.title}
                images={images}
              />
            </div>
            <div className="block md:hidden w-full max-w-[572px] h-[440px]">
              <GalleryMobile images={images} />
            </div>
            <div className="flex flex-col lg:flex-row gap-10 items-start justify-between md:w-1/2">
              <Description
                product={product}
                currentVariant={currentVariant}
                detailsData={detailsData}
                activeColorId={selectedColorId}
                incrementItem={incrementItem}
                decrementItem={decrementItem}
                resetQuantity={resetQuantity}
                quantity={quantity}
                getSizeByColor={(colorId: string) => {
                  const variants = product.variants.filter(
                    (variant) =>
                      variant.attributes.colorId === colorId &&
                      variant.stock > 0,
                  );

                  const currentSizeExists = variants.some(
                    (variant) => variant.attributes.size === selectedSize,
                  );

                  if (currentSizeExists) return selectedSize;

                  return variants[0]?.attributes.size;
                }}
              />
              <SellMenu
                product={product}
                currentVariant={currentVariant}
                isFavorite={!!favorites[product.id]}
                quantity={quantity}
                itemToCart={itemToCart}
                incrementItem={incrementItem}
                decrementItem={decrementItem}
              />
            </div>
          </div>
        </div>
        <ProductMenu
          product={product}
          currentVariant={currentVariant}
          quantity={quantity}
          isFavorite={!!favorites[product.id]}
          itemToCart={itemToCart}
        />
      </Container>
    </>
  );
}

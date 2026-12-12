import { CartItemWithRelations } from "@/types/prisma/product-db-type";
import { ICartItem } from "../types";
import calculateDiscountedPrice from "@/lib/calculate-discounted-price";

export const mapCartItem = (cartItem: CartItemWithRelations): ICartItem => {
  return {
    id: cartItem.id,
    title: cartItem.variant.product.title,
    slug: cartItem.variant.product.slug,
    currency: cartItem.variant.product.currency,
    cartItemId: cartItem.id,

    variantId: cartItem.variantId,
    sku: cartItem.variant.sku,

    price: cartItem.variant.price,
    oldPrice: cartItem.variant.oldPrice,
    discountedPrice: calculateDiscountedPrice(
      cartItem.variant.price,
      cartItem.variant.discount,
    ),

    image: cartItem.variant.color.images[0].src,

    selectedColor: {
      id: cartItem.variant.colorId,
      value: cartItem.variant.color.name,
    },
    selectedSize: cartItem.variant.size,

    quantity: cartItem.quantity,

    maxStock: cartItem.variant.stock,

    brandName: cartItem.variant.product.brand.name,
    categoryName: cartItem.variant.product.category.name,

    createdAt: cartItem.createdAt,
  };
};

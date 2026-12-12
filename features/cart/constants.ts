import { ICart } from "./types";

export const EMPTY_CART: ICart = {
  items: [],
  itemsCount: 0,
  subtotalPrice: 0,
  totalPrice: 0,
  totalDiscount: 0,
  currency: "RUB",
};

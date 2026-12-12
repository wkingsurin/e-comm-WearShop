import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart } from "../api/client";
import { queryKeys } from "@/lib/react-query/query-keys";
import { AddToCartInput, ICart } from "../types";

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ variantId, quantity }: AddToCartInput) =>
      addToCart({ variantId, quantity }),

    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cart });

      const previousCart = queryClient.getQueryData<ICart>(queryKeys.cart);

      queryClient.setQueryData<ICart>(queryKeys.cart, (old) => {
        if (!old) return old;

        const items = [...old.items];

        const index = items.findIndex(
          (item) => item.variantId === input.variantId,
        );

        if (index >= 0) {
          items[index] = {
            ...items[index],
            quantity: items[index].quantity + input.quantity,
          };
        } else {
          items.unshift(input.item);
        }

        const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

        const subtotalPrice = items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        );
        const totalPrice = items.reduce(
          (sum, item) =>
            item.discountedPrice !== null
              ? sum + item.discountedPrice * item.quantity
              : item.price * item.quantity,
          0,
        );

        return {
          ...old,
          items,
          itemsCount,
          subtotalPrice,
          totalPrice: totalPrice,
          totalDiscount: subtotalPrice - totalPrice,
        };
      });

      return { previousCart };
    },

    onError: (_, __, context) => {
      queryClient.setQueryData(queryKeys.cart, context?.previousCart);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },
  });
}

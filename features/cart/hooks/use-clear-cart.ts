import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clearCart } from "../api/client";
import { queryKeys } from "@/lib/react-query/query-keys";
import { ICart } from "../types";

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => clearCart(),

    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cart });

      const previousCart = queryClient.getQueryData<ICart>(queryKeys.cart);

      queryClient.setQueryData<ICart>(queryKeys.cart, (old) => {
        if (!old) return old;

        return { ...old, items: [] };
      });

      return { previousCart };
    },

    onError: (_error, _variables, context) => {
      queryClient.setQueryData(queryKeys.cart, context?.previousCart);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },
  });
}

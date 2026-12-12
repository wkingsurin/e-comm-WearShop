import { queryKeys } from "@/lib/react-query/query-keys";
import { queryOptions } from "@tanstack/react-query";
import { getCart } from "./api/client";
import { ICart } from "./types";

export const cartQueries = {
  all: (initialData?: ICart) =>
    queryOptions({
      queryKey: queryKeys.cart,
      queryFn: getCart,
      staleTime: 5 * 60 * 1000,
      initialData,
    }),
};

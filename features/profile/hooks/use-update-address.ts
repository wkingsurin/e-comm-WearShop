import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserAddress } from "../api/client";
import { queryKeys } from "@/lib/react-query/query-keys";
import { IUser } from "../types";

export default function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserAddress,

    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.profile });

      const previousAddress = queryClient.getQueryData<IUser>(
        queryKeys.profile,
      );

      queryClient.setQueryData<IUser>(queryKeys.profile, (old) => {
        if (!old) return old;

        return { ...old, ...data };
      });

      return { previousAddress };
    },

    onError: (_, __, context) => {
      queryClient.setQueryData(queryKeys.profile, context?.previousAddress);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      queryClient.invalidateQueries({ queryKey: queryKeys.checkout });
    },
  });
}

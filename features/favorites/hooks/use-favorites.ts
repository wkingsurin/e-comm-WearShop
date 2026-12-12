import { useQuery } from "@tanstack/react-query";
import { favoriteQueries } from "../query-options";
import { IProduct } from "@/types/store/ui.types";

interface IProps {
  enabled?: boolean;
  initialData?: IProduct[];
}

export function useFavorites({ enabled = true, initialData }: IProps = {}) {
  return useQuery({ ...favoriteQueries.all(initialData), enabled });
}

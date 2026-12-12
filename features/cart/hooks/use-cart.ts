import { useQuery } from "@tanstack/react-query";
import { cartQueries } from "../query-options";
import { ICart } from "../types";

interface IProps {
  enabled?: boolean;
  initialData?: ICart;
}

export function useCart({ enabled = true, initialData }: IProps = {}) {
  return useQuery({ ...cartQueries.all(initialData), enabled });
}

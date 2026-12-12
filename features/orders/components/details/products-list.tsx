import { IOrderItem } from "@/types/account/orders/orders.types";
import Product from "./product";

interface Props {
  data: IOrderItem[];
}

export default function ProductsList({ data }: Props) {
  return (
    <div className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 pt-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
            Товары
          </h2>
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#111827] rounded-md bg-white px-1">
            ×{data.length}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {data.map((product) => {
          return <Product key={product.id} data={product} />;
        })}
      </div>
    </div>
  );
}

import PriceList from "./price-list";
import SummaryHeading from "./summary-heading";
import TotalPrice from "./total-price";
import { IPriceLabel } from "@/types/components/widgets/summary.types";
import Promocode from "./promocode";

interface ISummary {
  title: string;
  prices: IPriceLabel[];
  currency: string;
  totalPrice: number;
  promocode?: boolean;
  isEmpty?: boolean;
  children: React.ReactNode;
}

export default function Summary({
  title,
  prices,
  currency,
  totalPrice,
  isEmpty,
  promocode,
  children,
}: ISummary) {
  return (
    <div className="flex flex-col gap-5 w-full">
      <div
        className={`flex flex-col ${isEmpty ? "gap-3" : "gap-4"} min-h-[122px] bg-[#F9FAFB] border-[1px] border-[#F3F4F6] rounded-2xl px-3 py-6 md:p-6 transition-brand`}
      >
        {isEmpty ? (
          <span className="w-full py-2 rounded-md bg-black/5 tracking-wide text-black/75 text-center">
            Добавьте товары, что-бы оформить заказ
          </span>
        ) : (
          <>
            <SummaryHeading title={title} />
            {promocode && !isEmpty && <Promocode />}
            <PriceList prices={prices} currency={currency} />
            <TotalPrice label="Итого" value={totalPrice} currency={currency} />
          </>
        )}
        {children}
      </div>
    </div>
  );
}

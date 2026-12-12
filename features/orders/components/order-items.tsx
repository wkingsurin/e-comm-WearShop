import { IOrder } from "@/types/account/orders/orders.types";
import OrderItem from "./order-item";
import { useFavoritesMap } from "@/features/favorites/hooks/use-favorites-map";
import DummyItem from "./dummy-item";

export default function OrderItems({
  data,
}: {
  data: IOrder["items"];
  currency: string;
}) {
  const { data: favorites = {} } = useFavoritesMap();

  const LIMIT_AMOUNT = 5;

  const shortData =
    data.length > LIMIT_AMOUNT ? [...data].splice(0, LIMIT_AMOUNT - 1) : data;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
      {shortData.map((item) => {
        return (
          <OrderItem
            key={item.id}
            data={item}
            isFavorite={!!favorites[item.id]}
            currency={"RUB"}
          />
        );
      })}
      {data.length > LIMIT_AMOUNT && (
        <DummyItem restItemsAmount={data.length - shortData.length} />
      )}
    </div>
  );
}

import { IOrder } from "@/types/account/orders/orders.types";
import OrderItem from "./order-item";
import { useFavoritesMap } from "@/features/favorites/hooks/use-favorites-map";
import DummyItem from "./dummy-item";

export default function OrderItems({
  data,
  limit,
}: {
  data: IOrder["items"];
  limit: number;
  currency: string;
}) {
  const { data: favorites = {} } = useFavoritesMap();

  const shortData = data.length > limit ? [...data].splice(0, limit - 1) : data;

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-5 gap-3">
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
      {data.length > limit && (
        <DummyItem
          restItemsAmount={data.length - shortData.length}
          limitItemData={data[limit - 1]}
          isFavorite={!!favorites[data[limit - 1].id]}
        />
      )}
    </div>
  );
}

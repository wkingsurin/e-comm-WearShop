import Shipping from "../../../features/checkout/components/shipping";
import { ICartItem } from "@/features/cart/types";
import { useCheckout } from "@/features/checkout/hooks/use-checkout";
import { EMPTY_CHECKOUT } from "@/features/checkout/constants";
import DeliverySelector from "./delivery/delivery-selector";
import useUserProfile from "@/features/profile/hooks/use-user-profile";
import { EMPTY_USER_PROFILE } from "@/features/profile/constants";
import PaymentSelector from "./payment/payment-selector";
import ShipItem from "./ship-item";

export default function Order({
  items,
}: {
  items: ICartItem[];
  totalItems: number;
}) {
  const { data: checkout = EMPTY_CHECKOUT } = useCheckout();
  const { data: profile = EMPTY_USER_PROFILE } = useUserProfile();

  const defaultAddress: {
    country: string;
    city: string;
    address: string;
    postalCode: string;
  } = {
    country: profile.address.country,
    city: profile.address.city,
    address: `${profile.address.street}, ${profile.address.city}, ${profile.address.postalCode}`,
    postalCode: profile.address.postalCode,
  };

  return (
    <div className="w-full md:w-2/3 lg:col-span-8 space-y-5">
      {/* 3. Адрес доставки (Shipping) */}
      <Shipping
        shippingData={checkout.address ? checkout : defaultAddress}
        customerName={checkout.customerName}
      />

      {/* 2. Способ оплаты и способ доставки */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Payment Method */}
        <PaymentSelector method={checkout.paymentMethod} />

        {/* Delivery Method */}
        <DeliverySelector method={checkout.deliveryMethod} />
      </div>

      {/* 1. Состав заказа (компактные горизонтальные карточки) */}
      <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-3 md:p-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-4">
          Товары
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((item) => (
            <ShipItem key={item.id} data={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

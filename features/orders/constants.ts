import { OrderStatus } from "@/prisma/generated/prisma/browser";
import { IOrder } from "@/types/account/orders/orders.types";

export const EMPTY_ORDERS: IOrder[] = [];
export const EMPTY_ORDER: IOrder = {
  id: "",
  orderNumber: "",
  createdAt: "",
  updatedAt: "",

  customer: {
    name: "",
    email: "",
  },

  shipping: {
    address: "",
    city: "",
    country: "",
    postalCode: "",
  },

  items: [],

  currency: "",

  totals: { items: 0, discount: 0, delivery: 0, total: 0 },

  status: "PENDING",

  payment: { method: "CARD", isPaid: false },
  delivery: { method: "COURIER" },
};

export const ORDER_STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: [OrderStatus.PAID, OrderStatus.CANCELLED],

  PAID: [OrderStatus.PROCESSING, OrderStatus.CANCELLED],

  PROCESSING: [OrderStatus.SHIPPED, OrderStatus.CANCELLED],

  SHIPPED: [OrderStatus.DELIVERED],

  DELIVERED: [],

  CANCELLED: [],
};

export function canChangeOrderStatus(current: OrderStatus, next: OrderStatus) {
  return ORDER_STATUS_TRANSITIONS[current].includes(next);
}

export const ORDER_STATUS = {
  PENDING: {
    label: "Формируется",
    color: "bg-[#FFFBEB] text-[#B45309]",
    dotColor: "bg-[#F59E0B]",
  },

  PAID: {
    label: "Оплачен",
    color: "bg-[#ECFEFF] text-[#0E7490]",
    dotColor: "bg-[#06B6D4]",
  },

  PROCESSING: {
    label: "В обработке",
    color: "bg-[#EEF2FF] text-[#4338CA]",
    dotColor: "bg-[#6366F1]",
  },

  SHIPPED: {
    label: "Отправлен",
    color: "bg-[#EFF6FF] text-[#1D4ED8]",
    dotColor: "bg-[#3B82F6]",
  },

  DELIVERED: {
    label: "Доставлен",
    color: "bg-[#ECFDF5] text-[#047857]",
    dotColor: "bg-[#10B981]",
  },

  CANCELLED: {
    label: "Отменён",
    color: "bg-[#FEF2F2] text-[#B91C1C]",
    dotColor: "bg-[#EF4444]",
  },
} satisfies Record<
  OrderStatus,
  { label: string; color: string; dotColor: string }
>;

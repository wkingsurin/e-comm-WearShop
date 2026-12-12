export default function calculateDiscountedPrice(
  price: number,
  discount: number | null,
) {
  if (!discount) return price;

  return Math.round(price * (1 - discount / 100));
}

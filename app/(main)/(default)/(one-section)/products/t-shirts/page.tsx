import { getProducts } from "@/lib/get-products";
import TShirtsClient from "./client";
import Container from "@/components/shared/container";

export default async function TShirts() {
  const products = await getProducts({ categorySlug: "t-shirts" });

  return (
    <Container>
      <TShirtsClient products={products} />
    </Container>
  );
}

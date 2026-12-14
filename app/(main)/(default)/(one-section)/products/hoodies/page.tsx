import { getProducts } from "@/lib/get-products";
import HoodiesClient from "./client";
import Container from "@/components/shared/container";

export default async function Hoodies() {
  const products = await getProducts({ categorySlug: "hoodies" });

  return (
    <Container>
      <HoodiesClient products={products} />
    </Container>
  );
}

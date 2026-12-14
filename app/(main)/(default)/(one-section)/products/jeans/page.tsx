import { getProducts } from "@/lib/get-products";
import JeansClient from "./client";
import Container from "@/components/shared/container";

export default async function Jeans() {
  const products = await getProducts({ categorySlug: "jeans" });

  return (
    <Container>
      <JeansClient products={products} />
    </Container>
  );
}

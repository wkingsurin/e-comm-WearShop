import { getProducts } from "@/lib/get-products";
import CapsClient from "./client";
import Container from "@/components/shared/container";

export default async function Caps() {
  const products = await getProducts({ categorySlug: "caps" });

  return (
    <Container>
      <CapsClient products={products} />
    </Container>
  );
}

import { getProducts } from "@/lib/get-products";
import SneakersClient from "./client";
import Container from "@/components/shared/container";

export default async function Sneakers() {
  const products = await getProducts({ categorySlug: "sneakers" });

  return (
    <Container>
      <SneakersClient products={products} />
    </Container>
  );
}

import Footer from "@/components/footer";
import Header from "@/components/header/header";
import Main from "@/components/main";
import Menu from "@/features/menu/components/menu";
import { getProducts } from "@/lib/get-products";
import { shuffle } from "@/lib/shuffle";
import Container from "@/components/shared/container";
import Client from "./client";

export default async function Home() {
  const products = await getProducts();

  const shuffledProducts = shuffle(products);

  return (
    <>
      <Header />
      <Main>
        <Container>
          <Client products={shuffledProducts} />
        </Container>
        <Menu />
      </Main>
      <Footer />
    </>
  );
}

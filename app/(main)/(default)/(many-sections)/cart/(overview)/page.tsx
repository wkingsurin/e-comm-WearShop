import Container from "@/components/shared/container";
import Section from "@/components/shared/section";
import CartClient from "./client";
import getCurrentUser from "@/lib/auth/get-current-user";
import CartTitleBlock from "./title-block";
import { getCartItems } from "@/features/cart/services/cart.service";

export default async function Cart() {
  const user = await getCurrentUser();

  const payments: { id: string; label: string; image: string }[] = [
    { id: "1", label: "ЮКасса", image: "pay-1.png" },
    { id: "2", label: "СБП", image: "pay-2.png" },
  ];

  const cart = user ? await getCartItems(user.id) : undefined;

  return (
    <Section>
      <Container>
        <div className="flex flex-col gap-4">
          <CartTitleBlock authorized={!!user} disabled={!user} />

          <CartClient
            initialData={cart}
            payments={payments}
            authorized={!!user}
          />
        </div>
      </Container>
    </Section>
  );
}

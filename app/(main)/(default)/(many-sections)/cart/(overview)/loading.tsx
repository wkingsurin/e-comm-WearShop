"use client";

import CartSkeleton from "@/features/cart/components/skeleton/cart-skeleton";
import Section from "@/components/shared/section";
import Container from "@/components/shared/container";
import { useSession } from "next-auth/react";
import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import CartTitleBlock from "./title-block";

export default function CartLoading() {
  const { status } = useSession();

  if (status === "unauthenticated") {
    return (
      <Section>
        <Container>
          <div
            className={`relative flex flex-col md:flex-row items-start gap-5 justify-center`}
          >
            <DashboardWrapper>
              <CartTitleBlock authorized={false} />

              <CartSkeleton />
            </DashboardWrapper>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <div
          className={`relative flex flex-col md:flex-row items-start gap-5 justify-center overflow-hidden`}
        >
          <DashboardWrapper>
            <CartTitleBlock authorized={status === "authenticated"} disabled />

            <div className="flex items-start w-full min-h-[430px]">
              <CartSkeleton />
            </div>
          </DashboardWrapper>
        </div>
      </Container>
    </Section>
  );
}

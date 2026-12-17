"use client";

import CartSkeleton from "@/features/cart/components/skeleton/cart-skeleton";
import Section from "@/components/shared/section";
import Container from "@/components/shared/container";
import { useSession } from "next-auth/react";
import DashboardWrapper from "@/components/shared/dashboard-wrapper";
import CartTitleBlock from "./title-block";
import ProtectedState from "@/components/shared/protected-state";
import { Lock } from "lucide-react";

export default function CartLoading() {
  const { status } = useSession();

  if (status === "unauthenticated") {
    return (
      <Section>
        <Container>
          <div
            className={`relative flex items-center justify-center w-full md:min-h-[430px] rounded-3xl overflow-hidden`}
          >
            <DashboardWrapper>
              <CartTitleBlock authorized={false} disabled />

              <div className="relative flex flex-col items-center">
                <CartSkeleton className="absolute!" />
                <div className="z-100 bg-[#111827]/5 backdrop-blur-[4px] flex items-center justify-center w-full h-full min-h-[430px] rounded-3xl">
                  <ProtectedState
                    icon={Lock}
                    description="Войдите, что-бы сохранить свою корзину, отслеживать заказы и быстро совершать покупки"
                  />
                </div>
              </div>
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

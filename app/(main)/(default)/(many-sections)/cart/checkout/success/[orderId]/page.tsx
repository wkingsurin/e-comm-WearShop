import Container from "@/components/shared/container";
import Section from "@/components/shared/section";
import SuccessClient from "./client";
import { auth } from "@/auth";

interface IProps {
  params: Promise<{ orderId: string }>;
}

export default async function SuccessPage({ params }: IProps) {
  const session = await auth();

  if (!session?.user.id) {
    throw new Error("Unauthorized");
  }

  const { orderId } = await params;

  return (
    <Section>
      <Container className="px-0! md:px-4!">
        <SuccessClient orderId={orderId} />
      </Container>
    </Section>
  );
}

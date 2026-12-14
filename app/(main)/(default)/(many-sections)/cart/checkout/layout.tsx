import Container from "@/components/shared/container";
import Section from "@/components/shared/section";
import TitleBlock from "@/components/shared/title-block";

interface IProps {
  children: React.ReactNode;
}

export default function CheckoutLayout({ children }: IProps) {
  return (
    <Section>
      <Container>
        <div className="flex flex-col gap-4">
          <TitleBlock title="Оформление и подтверждение заказа" />

          {children}
        </div>
      </Container>
    </Section>
  );
}

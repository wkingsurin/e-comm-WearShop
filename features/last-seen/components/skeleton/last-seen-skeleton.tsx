import Container from "@/components/shared/container";
import Section from "@/components/shared/section";
import TitleBlock from "@/components/shared/title-block";
import ProductCardSkeleton from "@/components/widgets/product-card/skeleton/product-card-skeleton";
import { useSession } from "next-auth/react";

export default function LastSeenSkeleton() {
  const { status } = useSession();

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <Section>
      <Container className="h-[441px]">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 md:gap-0 md:flex-row items-start md:items-center justify-between px-2 md:px-0!">
            <TitleBlock title="Последние просмотренные" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1 lg:gap-5">
            {[1, 2, 3, 4, 5].map((product) => {
              return <ProductCardSkeleton key={product} />;
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}

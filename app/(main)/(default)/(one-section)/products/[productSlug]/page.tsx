import { getProduct } from "@/lib/get-product";
import ProductClient from "./product-client";
import LastSeenSection from "@/features/last-seen/components/last-seen-section";

interface IProps {
  params: Promise<{ productSlug: string }>;
  searchParams: Promise<{ [key: string]: string }>;
}

export default async function ProductPage({ params }: IProps) {
  const { productSlug } = await params;

  const product = await getProduct({ productSlug });

  if (!product) return;

  return (
    <div className="flex flex-col gap-30 mb-[90px] max-w-[1280px] w-full">
      <ProductClient key={productSlug} product={product} />
      <LastSeenSection />
    </div>
  );
}

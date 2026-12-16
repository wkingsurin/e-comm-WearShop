"use client";

import Link from "next/link";
import { IProductFaceProps } from "@/types/components/widgets/product-card.types";
import HeartButton from "@/components/shared/heart-button";
import ProductCarousel from "./carousel";
import { addLastSeen } from "@/features/last-seen/services/last-seen.service";
import useUserProfile from "@/features/profile/hooks/use-user-profile";

export default function GalleryMobile({
  data,
  defaultVariant,
  isFavorite,
}: IProductFaceProps) {
  const { data: userData } = useUserProfile();

  const defaultColorId = defaultVariant.attributes.colorId;
  const defaultColor = data.options.color.find((c) => c.id === defaultColorId);
  const defaultSize = defaultVariant.attributes.size;

  if (!defaultColor) return;

  return (
    <Link
      href={`/products/${data.slug}?color=${defaultColor.slug}&size=${defaultSize}`}
      className="relative flex items-center justify-center w-full h-[240px] md:h-[280px] bg-[#F4F4F6] rounded-3xl overflow-hidden trnasition-all duration-300 cursor-pointer select-none"
      onClick={async () => {
        if (!userData) return;

        await addLastSeen(userData.id, data.id);
      }}
      draggable={false}
    >
      <HeartButton productId={data.id} isFavorite={isFavorite} size="sm" />
      <ProductCarousel images={defaultColor.images} />
    </Link>
  );
}

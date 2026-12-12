import { IColorsLinkProps } from "@/types/components/widgets/colors.types";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ColorsLink({
  id,
  name,
  slug,
  isActive,
  previewImage,
  defaultSize,
  resetQuantity,
}: IColorsLinkProps) {
  const pathname = usePathname();
  const productSlug = pathname.split("/").filter(Boolean).pop() ?? "";

  return (
    <Link
      key={id}
      data-id={slug}
      href={`./${productSlug}?color=${slug}&size=${defaultSize}`}
      replace
      scroll={false}
      draggable={false}
      aria-label={`Цвет: ${name}`}
      aria-current={isActive ? "true" : undefined}
      onClick={() => {
        if (!isActive) {
          resetQuantity();
        }
      }}
      className="group/color flex flex-col items-center gap-1.5 shrink-0 select-none touch-manipulation active:scale-95 transition-transform"
    >
      <div
        className={`relative flex items-center justify-center w-14 h-[68px] md:w-[50px] md:h-[60px] rounded-xl overflow-hidden bg-[#F3F4F6] transition-all duration-150 ${
          isActive
            ? "ring-2 ring-[#111827] bg-white shadow-2xs"
            : "ring-1 ring-transparent group-hover/color:ring-[#111827]/40 opacity-85 group-hover/color:opacity-100"
        }`}
      >
        <Image
          src={previewImage}
          alt={name}
          width={169}
          height={240}
          className="w-[88%] h-[88%] object-contain rounded-lg"
        />
      </div>

      <span
        className={`w-full px-1 text-center truncate text-[11px] leading-none transition-colors ${
          isActive
            ? "font-semibold text-[#111827]"
            : "font-medium text-[#6B7280] group-hover/color:text-[#111827]"
        }`}
      >
        {name}
      </span>
    </Link>
  );
}

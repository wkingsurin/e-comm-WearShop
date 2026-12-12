import { IColorsWrapperProps } from "@/types/components/widgets/colors.types";
import ColorsOption from "./option";
import ColorsLink from "./link";
import { useSearchParams } from "next/navigation";

export default function ColorSelectorWrapper({
  colors,
  activeColorId,
  changeActiveColorId,
  defaultSize,
  type,
  resetQuantity,
  getSizeByColor,
}: IColorsWrapperProps) {
  const searchParams = useSearchParams();
  const urlSlug = searchParams.get("color");

  function correctColorName(name: string) {
    return name[0].toUpperCase() + name.slice(1);
  }

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-xs tracking-wider leading-lg">
          Цвет
        </span>
        <p className="text-xs text-[#6B7280] font-mono tracking-wide text-center">
          {correctColorName(urlSlug ?? "")}
        </p>
      </div>

      <div
        className={`grid ${type === "Page" ? "grid-cols-5" : "grid-cols-4"} gap-2 md:gap-[6px]`}
      >
        {colors.map((color) => {
          if (type === "Modal" && changeActiveColorId !== undefined) {
            return (
              <ColorsOption
                key={color.id}
                id={color.id}
                name={color.name}
                slug={color.slug}
                previewImage={color.images[0]?.src ?? "/"}
                changeActiveColorId={changeActiveColorId}
                isActive={color.id === activeColorId}
              />
            );
          } else {
            if (!defaultSize || !getSizeByColor) return null;

            const nextSize = getSizeByColor(color.id);

            if (!nextSize) return null;

            return (
              <ColorsLink
                key={color.id}
                id={color.id}
                name={color.name}
                slug={color.slug}
                previewImage={color.images[0]?.src ?? "/"}
                defaultSize={nextSize}
                isActive={urlSlug === color.slug}
                resetQuantity={resetQuantity ? resetQuantity : () => {}}
              />
            );
          }
        })}
      </div>
    </div>
  );
}

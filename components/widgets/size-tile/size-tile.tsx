import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";

export default function SizeTile({
  activeSize,
  sizes,
  resetQuantity,
}: {
  activeSize: string;
  sizes: { value: string; isAvailable: boolean }[];
  resetQuantity?: () => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const onChangeSize = (size: string) => {
    if (size === activeSize) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("size", size);

    if (resetQuantity) {
      resetQuantity();
    }

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-xs text-[#111827] tracking-wider leading-none">
          Размер
        </span>
        <Button
          type="button"
          className="h-auto py-1.5 -my-1.5 text-xs text-[#6B7280] hover:text-[#111827] font-mono tracking-wide cursor-pointer px-0"
          variant="link"
        >
          Размерная сетка
        </Button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {sizes.map((size) => {
          const isSelected = size.value === activeSize;
          const isUnavailable = !size.isAvailable;

          return (
            <Button
              key={size.value}
              type="button"
              disabled={isUnavailable}
              aria-pressed={isSelected}
              onClick={() => onChangeSize(size.value)}
              className={`relative flex items-center justify-center h-11 sm:h-10 rounded-xl text-xs font-semibold select-none touch-manipulation transition-all active:scale-95 ${
                isUnavailable
                  ? "bg-[#F9FAFB] text-[#9CA3AF] border border-dashed border-[#E5E7EB] line-through opacity-75 cursor-not-allowed"
                  : isSelected
                    ? "bg-[#111827] hover:bg-[#111827] text-white shadow-2xs"
                    : "bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB] active:bg-[#D1D5DB]"
              }`}
            >
              {size.value}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

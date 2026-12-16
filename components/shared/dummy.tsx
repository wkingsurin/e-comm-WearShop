import { IDummyProps } from "@/types/components/shared/shared.types";
import { Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Dummy({
  icon,
  title,
  subtitle,
  type,
  className = "",
}: IDummyProps) {
  const Icon = icon;

  return (
    <section
      className={`rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] px-6 py-12 sm:py-16 flex flex-col items-center justify-center text-center min-h-[430px] font-sans antialiased ${className}`}
    >
      <div className="w-14 h-14 rounded-full bg-white border border-[#F3F4F6] shadow-2xs flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-[#111827] stroke-[1.75]" />
      </div>

      <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#111827]">
        {title}
      </h2>

      <p className="text-xs text-[#6B7280] mt-1.5 max-w-xs leading-relaxed">
        {subtitle}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        <Link
          href="/"
          className="h-10 px-5 rounded-full bg-[#111827] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#1F2937] active:scale-95 transition-all"
        >
          <span>Перейти в каталог</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        {type === "cart" && (
          <Link
            href="/account/favorites"
            className="h-10 px-4 rounded-full bg-white border border-[#E5E7EB] text-[#111827] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#F3F4F6] active:scale-95 transition-all"
          >
            <Heart className="w-3.5 h-3.5 text-[#4B5563]" />
            <span>Избранное</span>
          </Link>
        )}
      </div>
    </section>
  );
}

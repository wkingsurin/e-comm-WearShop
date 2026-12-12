import { ISectionTitleProps } from "@/types/components/shared/shared.types";

export default function SectionTitle({ children }: ISectionTitleProps) {
  return (
    <h3 className="text-xl font-bold text-[#111827] tracking-tight leading-base">
      {children}
    </h3>
  );
}

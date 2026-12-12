import SectionTitle from "@/components/shared/section-title";
import { ReactNode } from "react";

interface TitleBlockProps {
  title: string | ReactNode;
  quantity?: number;
  children?: ReactNode;
}

export default function TitleBlock({
  title,
  quantity,
  children,
}: TitleBlockProps) {
  return (
    <div className="flex items-center justify-between px-3 md:px-0">
      <div className="flex items-center gap-2 min-h-9">
        {typeof title === "string" ? (
          <SectionTitle>{title}</SectionTitle>
        ) : (
          title
        )}

        {!!quantity && quantity != 0 && (
          <span className="flex items-center justify-center px-2.5 py-0.5 text-xs font-semibold bg-[#F3F4F6] text-[#4B5563] rounded-full">
            {quantity}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

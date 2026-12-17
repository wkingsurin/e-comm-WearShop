import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface IProps {
  icon: LucideIcon;
  title?: string;
  description?: React.ReactNode;
  buttonText?: string;
}

export default function ProtectedState({
  icon,
  title,
  description,
  buttonText = "Войти",
}: IProps) {
  const Icon = icon;

  return (
    <div className="col-span-full flex flex-col justify-center items-center w-full md:w-[480px] md:h-[280px] min-h-[280px] bg-[#F9FAFB]/90 background-blur-[12px] border border-[#F3F4F6] rounded-3xl p-6 z-100">
      <div className="flex flex-col items-center gap-4 text-base sm:text-lg font-bold text-center tracking-tight text-[#111827]">
        <div className="w-14 h-14 rounded-full bg-white border border-[#F3F4F6] shadow-2xs flex items-center justify-center">
          <Icon className="size-6 text-[#111827] stroke-[1.75]" />
        </div>
        {title ? title : "Войдите, что-бы посмотреть страницу"}
      </div>
      {description && (
        <p className="text-center text-xs text-[#6B7280] mt-1.5 leading-relaxed">
          {description}
        </p>
      )}
      <Link
        href="/auth"
        className="min-w-40 h-10 px-5 mt-6 rounded-full bg-[#111827] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#1F2937] active:scale-95 transition-all"
      >
        {buttonText}
      </Link>
    </div>
  );
}

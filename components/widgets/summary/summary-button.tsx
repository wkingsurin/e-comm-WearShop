import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ISummaryButton {
  text: string;
  disabled?: boolean;
  terms?: boolean;
  onClick: () => void;
}

export default function SummaryButton({
  text,
  disabled,
  terms,
  onClick,
}: ISummaryButton) {
  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        onClick={onClick}
        disabled={disabled}
        className="gap-2 w-full h-[50px] rounded-full bg-[#111827] hover:bg-[#111827]/90 text-xs text-white font-semibold cursor-pointer"
      >
        {text} <ArrowRight className="size-4 stroke-white" />
      </Button>
      {terms && (
        <div className="flex justify-center flex-wrap truncate w-full font-mono text-[10px] text-[#111827]/50 leading-md">
          <p className="flex-0 mr-1">Нажимая, вы соглашаетесь с</p>
          <Link
            href="/"
            className="flex-0 font-medium text-[#111827] hover:underline"
          >
            Правилами продажи
          </Link>{" "}
          <p className="flex-0 ml-1 mr-1">и</p>
          <Link
            href="/"
            className="flex-0 font-medium text-[#111827] hover:underline"
          >
            Политикой конфиденциальности
          </Link>
          .
        </div>
      )}
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { IConfirmModalButtonProps } from "@/types/components/widgets/modal.types";

export default function ConfirmModalButton({
  text,
  className = "",
  onClick,
}: IConfirmModalButtonProps) {
  return (
    <Button
      className={`flex-1 h-10 px-5 rounded-full bg-[#111827] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#1F2937] transition-colors cursor-pointer ${className}`}
      onClick={onClick}
    >
      {text}
    </Button>
  );
}

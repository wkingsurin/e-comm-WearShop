import { Minus, Plus } from "lucide-react";
import { Button } from "../ui/button";

interface IProps {
  quantity: number;
  stock: number;
  className?: string;
  increment: () => void;
  decrement: () => void;
  disabled?: boolean;
}

export default function Counter({
  quantity,
  stock,
  increment,
  decrement,
  disabled,
  className = "",
}: IProps) {
  return (
    <div
      className={`group/counter inline-flex items-center h-10 sm:h-8 px-1.5 rounded-full bg-[#111827]/5 md:bg-white border-[0.5px] border-[#E5E7EB] select-none touch-manipulation transition-brand ${
        disabled ? "pointer-events-none opacity-50" : ""
      } ${className}`}
    >
      <Button
        type="button"
        aria-label="Уменьшить количество"
        className="w-8 h-8 sm:w-6 sm:h-6 p-0 bg-white rounded-full hover:bg-[#F3F4F6] active:bg-[#E5E7EB] active:scale-95 transition-transform"
        onClick={decrement}
        disabled={disabled || quantity <= 1}
      >
        <Minus className="size-3.5 sm:size-3 stroke-[#111827]" />
      </Button>

      <span className="min-w-8 sm:min-w-7 px-1 font-mono font-bold text-center text-[#111827] text-sm sm:text-xs tracking-wider leading-none">
        {quantity}
      </span>

      <Button
        type="button"
        aria-label="Увеличить количество"
        className="w-8 h-8 sm:w-6 sm:h-6 p-0 bg-white rounded-full hover:bg-[#F3F4F6] active:bg-[#E5E7EB] active:scale-95 transition-transform"
        onClick={increment}
        disabled={disabled || quantity >= stock}
      >
        <Plus className="size-3.5 sm:size-3 stroke-[#111827]" />
      </Button>
    </div>
  );
}

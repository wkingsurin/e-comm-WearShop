import { Button } from "@/components/ui/button";
import { Ban, Loader, ShoppingBag } from "lucide-react";

const config = {
  idle: { icon: ShoppingBag, text: "В корзину", className: "" },
  pending: {
    icon: Loader,
    text: "Загрузка",
    className: "bg-black/25 text-white",
  },
  success: {
    icon: ShoppingBag,
    text: "Товар добавлен",
    className:
      "bg-[#1AA759]/25 text-[#1AA759] border-[0.5px] border-[#1AA759]/50 hover:bg-[#1AA759]/25 hover:border-[#1AA759]/50",
  },
  error: {
    icon: Ban,
    text: "Товар не добавлен",
    className: "bg-[#F51E1E]/25 text-[#F51E1E]",
  },
};

interface IProps {
  state: "idle" | "pending" | "success" | "error";
  disabled?: boolean;
  onClick: () => {};
}

export default function ButtonToCart({ state, disabled, onClick }: IProps) {
  const Icon = config[state].icon;
  const text = config[state].text;

  return (
    <Button
      className={`flex-1 bg-[#111827] rounded-full text-white text-xs font-semibold hover:bg-[#111827] ${config[state].className}`}
      disabled={disabled || state !== "idle"}
      onClick={onClick}
    >
      <Icon className="size-4 stroke-[2px]" />
      {text}
    </Button>
  );
}

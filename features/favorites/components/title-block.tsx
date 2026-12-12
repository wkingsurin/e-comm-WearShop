import TitleBlock from "@/components/shared/title-block";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Trash2 } from "lucide-react";

interface PageTitleBlockProps {
  quantity: number;
}

export default function FavoritesPageTitleBlock({ quantity }: PageTitleBlockProps) {
  return (
    <TitleBlock title="Избранное" quantity={quantity}>
      {/* <div className="flex gap-2">
        <Button disabled={!quantity} className="h-9 text-xs font-medium text-[#4B5563] rounded-full bg-[#F3F4F6] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer">
          <Trash2 className="size-3.5 stroke-[#4B5563] group-hover/button:stroke-[#DC2626] transition-brand" />
          Очистить
        </Button>
        <Button disabled={!quantity} className="h-9 text-xs font-semibold text-white rounded-full bg-[#111827] hover:bg-[#111827]/90 cursor-pointer">
          <ShoppingBag className="size-3.5 stroke-white transition-brand" />
          Все в корзину
        </Button>
      </div> */}
    </TitleBlock>
  );
}

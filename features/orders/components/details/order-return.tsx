import { Button } from "@/components/ui/button";

interface IProps {
  onCancel: () => void;
}

export default function OrderReturn({ onCancel }: IProps) {
  return (
    <Button
      className="h-[50px] bg-[#FEF2F2] rounded-full text-xs text-[#DC2626] md:bg-[#FEF2F2] font-semibold hover:bg-[#FFEDED] cursor-pointer"
      onClick={() => onCancel()}
    >
      Отменить заказ
    </Button>
  );
}

import { ShieldCheck } from "lucide-react";
import Image from "next/image";

interface IProps {
  payments: { id: string; label: string; image: string }[];
}

export default function AvailablePayments({ payments }: IProps) {
  return (
    <div className="flex flex-col gap-2.5 pt-4 border-t border-[#E5E7EB]">
      <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
        <span className="uppercase tracking-wider font-semibold">
          Методы оплаты
        </span>
        <span className="inline-flex items-center gap-1 text-[#059669] font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          SSL Secure
        </span>
      </div>

      <div className="flex gap-2">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="w-1/3 h-9 py-2 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-xs font-bold italic text-[#003087]"
          >
            <Image
              width={82}
              height={20}
              src={`/payments/${payment.image}`}
              alt={payment.label}
              className="w-full h-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

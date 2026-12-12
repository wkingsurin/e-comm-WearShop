import { IModalProps } from "@/types/components/widgets/modal.types";
import CloseButton from "./close-button";

export default function Modal({ className = "", children }: IModalProps) {
  return (
    <div className={`relative w-full md:w-auto ${className}`}>
      <div
        className="w-full p-6 md:p-7 bg-white rounded-3xl shadow-2xl border border-[#F3F4F6] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <CloseButton />
      </div>
    </div>
  );
}

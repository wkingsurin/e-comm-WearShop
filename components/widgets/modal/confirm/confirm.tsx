import Modal from "../modal";
import { useUIStore } from "@/lib/store/ui.store";
import ConfirmModalButton from "./button";

export default function ConfirmModal() {
  const confirmData = useUIStore((s) => s.confirmData);
  const clearConfirm = useUIStore((s) => s.clearConfirm);

  if (!confirmData) return;

  const onConfirm = () => {
    confirmData.onConfirm();
    clearConfirm();
  };
  const onCancel = () => {
    clearConfirm();
  };

  return (
    <Modal className="max-w-[460px]">
      <div className="flex flex-col items-end justify-between gap-6 w-full w-[calc(100%-56px)] md:min-w-[calc(460px-56px)] min-h-[160px]">
        <div className="flex flex-col gap-3 w-full">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold tracking-tight text-[#111827]">
              {confirmData.title}
            </span>
          </div>
          <div className="flex flex-col gap-4">{confirmData.content}</div>
        </div>
        <div className="flex gap-3 w-full">
          <ConfirmModalButton
            text={confirmData.confirmText || "Yes"}
            onClick={onConfirm}
            className="bg-[#FEF2F2] text-[#DC2626] hover:bg-[#FFEDED]"
          />
          <ConfirmModalButton
            text={confirmData.cancelText || "Back"}
            onClick={onCancel}
          />
        </div>
      </div>
    </Modal>
  );
}

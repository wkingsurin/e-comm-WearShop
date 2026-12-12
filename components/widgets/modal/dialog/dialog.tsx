"use client";

import { useUIStore } from "@/lib/store/ui.store";
import Modal from "../modal";

interface DialogModal {
  className?: string;
}

export default function DialogModal({ className = "" }: DialogModal) {
  const dialogData = useUIStore((s) => s.dialogData);

  if (!dialogData) return;

  return (
    <Modal className={`${className} max-w-[460px]`}>
      <div className="flex flex-col items-end justify-between gap-6 w-full w-[calc(100%-56px)] md:w-[calc(460px-56px)] min-h-[160px]">
        <div className="flex flex-col gap-6 w-full">
          <div>
            <h2
              id="modal-title"
              className="text-lg font-bold tracking-tight text-[#111827]"
            >
              {dialogData.title}
            </h2>
            {dialogData.subtitle && (
              <p className="text-xs text-[#6B7280] mt-1">
                {dialogData.subtitle}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-4 w-full">{dialogData.content}</div>
        </div>
      </div>
    </Modal>
  );
}

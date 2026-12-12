"use client";

import { useUIStore } from "@/lib/store/ui.store";
import { Button } from "@base-ui/react/button";
import { X } from "lucide-react";

export default function CloseButton() {
  const closeModal = () => {
    useUIStore.getState().updateOverlay({ open: false });
    useUIStore.getState().changeModalType(null);
  };

  return (
    <Button
      className="hidden md:flex absolute top-6.5 right-7 items-center justify-center w-8 h-8 p-0 bg-white rounded-full bg-[#F3F4F6]! text-[#4B5563] hover:bg-[#E5E7EB]! hover:text-[#111827] transition-brand cursor-pointer"
      onClick={closeModal}
    >
      <X className="size-4 stroke-[1.5px] stroke-black" />
    </Button>
  );
}

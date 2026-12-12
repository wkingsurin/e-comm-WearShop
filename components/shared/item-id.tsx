"use client";

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { Check, Copy } from "lucide-react";

export default function ItemID({ id }: { id: string }) {
  const { isCopied, copy } = useCopyToClipboard();

  return (
    <div className="flex items-center gap-2 text-xs text-[#6B7280]">
      <span>ID:</span>
      <span className="font-mono font-medium text-[#111827]/75">
        {id.slice(0, 8) + "..." + id.slice(id.length - 3)}
      </span>
      <button
        type="button"
        aria-label="Copy order ID"
        className="p-1 rounded-md text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer"
        onClick={() => copy(id)}
      >
        {isCopied ? <Check className="size-3" /> : <Copy className="w-3 h-3" />}
      </button>
    </div>
  );
}

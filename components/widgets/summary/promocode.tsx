"use client";

import { Tag } from "lucide-react";
import { ChangeEvent, useState } from "react";

export default function Promocode() {
  const [code, setCode] = useState("");
  const [codeStatus, setCodeStatus] = useState<
    "pending" | "success" | "error"
  >();
  const validCode = "WS2027";

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();

    setCode((prev) => (prev === value ? prev : value.toUpperCase()));
  };

  const handleApplyCode = () => {
    setCodeStatus("error");

    setTimeout(() => {
      setCodeStatus("pending");
    }, 2000);
    return;

    const isValidCode = validCode === code;

    if (isValidCode) {
      setCodeStatus("success");
      return;
    }

    if (code === "") {
      setCodeStatus("pending");
      return;
    }

    if (!isValidCode) {
      setCodeStatus("error");
      return;
    }
  };

  return (
    <div className="flex items-center gap-2">
      {codeStatus === "success" && (
        <div className="flex items-center justify-center w-full h-9 text-xs bg-[#1AA759]/25 border border-[#1AA759]/50 rounded-full font-semibold text-[#1AA759] transition-colors">
          Скидка 10% применена
        </div>
      )}
      {codeStatus !== "success" && (
        <>
          <div className="relative flex-1">
            <Tag
              className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${codeStatus === "error" ? "text-[#F51E1E]" : "text-[#6B7280]"} pointer-events-none transition-brand`}
            />
            <input
              type="text"
              placeholder="Промокод"
              value={code}
              onChange={handleChange}
              className={`w-full h-9 pl-9 pr-3 text-xs bg-white border ${codeStatus === "error" ? "border-[#F51E1E] text-[#F51E1E] focus:border-[#F51E1E]" : "border-[#E5E7EB] text-[#111827] focus:border-[#111827]"} rounded-full placeholder:text-[#9CA3AF] focus:outline-none transition-brand`}
            />
          </div>
          <button
            type="button"
            onClick={handleApplyCode}
            className="h-9 px-4 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            Применить
          </button>
        </>
      )}
    </div>
  );
}

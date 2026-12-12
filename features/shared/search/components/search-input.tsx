"use client";

import { Input } from "@/components/ui/input";

interface IProps {
  query: string;
  changeQuery: (value: string) => void;
  setOpened: (open: boolean) => void;
}

export default function SearchInput({ query, changeQuery, setOpened }: IProps) {
  return (
    <div className="flex gap-4 flex-1">
      <Input
        id="search"
        type="text"
        placeholder="Поиск товара..."
        className="bg-[#F3F4F6] rounded-full border-[1px] border-[#000000]/0 text-xs placeholder:text-[#6B7280] placeholder:text-xs placeholder:font-medium"
        value={query}
        onChange={(e) => changeQuery(e.target.value)}
        onFocus={() => setOpened(true)}
      />
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CategoryNavigation() {
  const pathname = usePathname();
  const currentPage = pathname.split("/").pop();

  const list: { label: string; text: string }[] = [
    { label: "", text: "Все категории" },
    { label: "hoodies", text: "Худи" },
    { label: "jeans", text: "Джинсы" },
    {
      label: "t-shirts",
      text: "Футболки",
    },
    {
      label: "sneakers",
      text: "Кроссовки",
    },
    { label: "caps", text: "Кепки" },
  ];

  function getPageUrl(label: string) {
    return label === "" ? `/` : `/products/${label}`;
  }

  function getCorrectLabel(label: string) {
    return label === "" ? "products" : label;
  }

  return (
    <nav className="hidden md:flex flex-wrap justify-between md:flex-nowrap md:justify-normal gap-1 text-black/50 py-2">
      {list.map((item, index) => {
        const isFirst = currentPage === "" && index === 0;

        return (
          <Link
            key={item.label}
            href={getPageUrl(item.label)}
            className={`flex items-center justify-center rounded-full px-3 h-7 text-xs font-medium transition-brand ${
              currentPage === getCorrectLabel(item.label) || isFirst
                ? "text-white bg-[#111827]"
                : "text-black/50 hover:bg-[#f3f4f6] hover:text-black"
            }`}
            prefetch={false}
          >
            {item.text}
          </Link>
        );
      })}
    </nav>
  );
}

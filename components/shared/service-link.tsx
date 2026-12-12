"use client";

import Link from "next/link";
import { IServiceLinkProps } from "@/types/components/shared/shared.types";

export default function ServiceLink({
  isOpened,
  href,
  children,
}: IServiceLinkProps) {
  return (
    <Link
      href={href.includes("cart") ? `/${href}` : `/account/${href}`}
      className={`group/link flex gap-[6px] items-center h-10 px-3 rounded-full ${isOpened ? "bg-[#111827] hover:bg-[#111827]" : "hover:bg-[#f3f4f6]"} transition duration-100`}
      prefetch={false}
      draggable={false}
    >
      {children}
    </Link>
  );
}

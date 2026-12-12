"use client";

import Container from "../shared/container";
import Logo from "../shared/logo";
import UtilityNav from "../shared/utility-nav";
import CategoryNavigation from "./category-navigation";
import Search from "@/features/shared/search/components/search";

export default function Header() {
  return (
    <header className="fixed z-10000 w-full bg-white md:bg-white/75 backdrop-blur-[20px] border-b-[1px] border-[#E5E7EB] box-border">
      <div className="flex flex-col">
        <Container className="px-1 py-1 min-h-12 md:px-2 md:min-h-16 md:py-3">
          <div className="flex flex-col md:flex-row justify-between gap-5 md:gap-[50px]">
            <div className="flex flex-col md:flex-row items-center gap-6 flex-1">
              <div className="hidden md:block">
                <Logo />
              </div>
              <Search />
            </div>
            <UtilityNav />
          </div>
        </Container>
        <div className="w-full h-[1px] bg-[#F3F4F6]" />
        <Container className="px-2">
          <CategoryNavigation />
        </Container>
      </div>
    </header>
  );
}

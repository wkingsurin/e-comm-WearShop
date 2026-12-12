import Link from "next/link";
import Container from "./shared/container";
import Github from "./shared/icons/github";
import Telegram from "./shared/icons/telegram";

export default function Footer() {
  const navigationData: { id: string; label: string; ref: string }[] = [
    { id: "1", label: "Условия использования", ref: "/" },
    { id: "2", label: "Политика конфиденциальности", ref: "/" },
  ];
  const socialData: { id: string; icon: React.ReactNode; href: string }[] = [
    { id: "1", icon: <Github />, href: "https://github.com/wkingsurin" },
    { id: "2", icon: <Telegram />, href: "https://t.me/code8d" },
  ];

  return (
    <footer className="hidden md:h-12 py-[30px] bg-white mb-[50px] md:flex md:w-full md:items-center md:justify-between md:py-0 md:mb-0 border-t-[0.5px] border-black/5 box-border">
      <Container>
        <div className="flex flex-col gap-5 items-center lg:gap-auto lg:flex-row lg:gap-auto lg:items-start justify-between">
          <p className="order-3 lg:order-1 font-medium tracking-wide leading-md text-black/50 text-xs">
            © Wear Shop 2026
          </p>
          <nav className="order-1 lg:order-2 flex gap-5">
            {navigationData.map((item) => (
              <Link
                key={item.id}
                href={item.ref}
                className="text-xs leading-base opacity-75 hover:opacity-100 transition-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="order-2 lg:order-3 flex gap-3">
            {socialData.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="opacity-75 hover:opacity-100 transition-brand"
                  target="_black"
                >
                  {Icon}
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
}

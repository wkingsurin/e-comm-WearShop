import Container from "@/components/shared/container";
import Section from "@/components/shared/section";
import CategoriesClient from "./client";
import { headers } from "next/headers";
import { userAgent } from "next/server";
import { notFound } from "next/navigation";

export default async function Categories() {
  const ua = await headers();
  const { device } = userAgent({ headers: ua });

  if (device.type !== "mobile") {
    notFound();
  }

  const categories: { id: string; label: string; href: string }[] = [
    { id: "1", label: "Все товары", href: "/products" },
    { id: "2", label: "Худи", href: "/products/hoodies" },
    { id: "3", label: "Джинсы", href: "/products/jeans" },
    { id: "4", label: "Футболки", href: "/products/t-shirts" },
    { id: "5", label: "Кросовки", href: "/products/sneakers" },
    { id: "6", label: "Кепки", href: "/products/caps" },
  ];

  return (
    <Section className="h-[calc(100dvh-48px-76px-35px)]">
      <Container className="h-full">
        <CategoriesClient categories={categories} />
      </Container>
    </Section>
  );
}

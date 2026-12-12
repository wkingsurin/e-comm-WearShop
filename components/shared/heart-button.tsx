"use client";

import { Button } from "../ui/button";
import { Heart } from "lucide-react";
import { IHeartButtonProps } from "@/types/components/shared/shared.types";
import { useUIStore } from "@/lib/store/ui.store";
import { useToggleFavorite } from "@/features/favorites/hooks/use-toggle-favorite";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function HeartButton({
  productId,
  isFavorite,
  inline = false,
  size = "md",
}: IHeartButtonProps) {
  const session = useSession();
  const unauthorized = session.status === "unauthenticated";

  const router = useRouter();

  const { mutate: toggle, isPending } = useToggleFavorite();

  const openConfirm = useUIStore((s) => s.openConfirm);

  const sizeStyle =
    size === "md"
      ? "w-10 h-10"
      : size === "lg"
        ? "w-[50px] h-[50px]"
        : "w-[30px] h-[30px]";

  const handleDelete = () => {
    openConfirm({
      title: "Удалить из избранного?",
      content: (
        <p className="text-md text-[#6B7280]">
          Вы уверены? Отменить это действие невозможно!
        </p>
      ),
      confirmText: "Да",
      cancelText: "Оставить",
      onConfirm: async () => {
        toggle(productId);
      },
    });
  };

  return (
    <Button
      size="icon-lg"
      className={`group/tag rounded-full bg-white ${
        inline
          ? "w-10 h-10 border-[1px] border-[#E5E7EB] hover:bg-transparent hover:bg-[#F51E1E]/10! hover:border-transparent! duration-0"
          : "absolute z-2 top-[8px] right-[8px] w-8 h-8 hover:bg-white "
      } ${sizeStyle} ${isFavorite && inline && "bg-[#F51E1E]/10! border-transparent!"}`}
      disabled={isPending}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();

        if (unauthorized) {
          openConfirm({
            title: "Open the login page?",
            content: "Please sign in to save the item to your favorites.",
            onConfirm: () => router.push("/auth"),
            confirmText: "Open auth",
          });
          return;
        }

        if (isFavorite) {
          handleDelete();
        } else {
          toggle(productId);
        }
      }}
    >
      <Heart
        className={`size-4 stroke-black stroke-[2px] group-hover/tag:stroke-[#F51E1E] group-hover/tag:fill-[#F51E1E] ${
          isFavorite && "fill-[#F51E1E] stroke-[#F51E1E]!"
        } transition duration-100`}
      />
    </Button>
  );
}

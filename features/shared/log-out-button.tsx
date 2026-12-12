"use client";

import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface LogOutButtonProps {
  disabled?: boolean;
}

export default function LogOutButton({ disabled }: LogOutButtonProps) {
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const router = useRouter();

  const handleLogout = async () => {
    queryClient.clear();

    if (session?.user.id) {
      localStorage.removeItem(`wearshop-cache-user-${session.user.id}`);
    }

    await signOut({ redirect: false });

    router.replace("/auth");
    router.refresh();
  };

  return (
    <Button
      type="button"
      disabled={disabled}
      className="w-2/4 md:w-full md:h-10 px-4 rounded-full bg-[#FEF2F2] text-[#DC2626] text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#FEE2E2] transition-colors cursor-pointer"
      onClick={async () => await handleLogout()}
    >
      <LogOut className="w-3.5 h-3.5" />
      <span>Выйти</span>
    </Button>
  );
}

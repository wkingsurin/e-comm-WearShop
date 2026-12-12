import { auth } from "@/auth";
import { clearCart } from "@/features/cart/services/cart.service";
import { NextResponse } from "next/server";

export async function DELETE() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await clearCart(session.user.id);

  return NextResponse.json({ success: true });
}

import CheckoutClinet from "./client";
import getCurrentUser from "@/lib/auth/get-current-user";
import { notFound } from "next/navigation";

export default async function Checkout() {
  const user = await getCurrentUser();

  if (!user) {
    return notFound();
  }

  return <CheckoutClinet />;
}

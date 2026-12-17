import getCurrentUser from "@/lib/auth/get-current-user";
import { redirect } from "next/navigation";

interface IProps {
  children: React.ReactNode;
}

export default async function DetailsLayout({ children }: IProps) {
  const user = await getCurrentUser();

  // if (!user) {
  //   redirect("/auth");
  // }

  return (
    <div className="flex items-start gap-4">
      <div className="flex w-full">{children}</div>
    </div>
  );
}

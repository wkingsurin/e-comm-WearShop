import Container from "@/components/shared/container";
import { IAccountProps } from "@/types/account/account.types";

export default async function AccountLayout({ children }: IAccountProps) {
  return <Container>{children}</Container>;
}

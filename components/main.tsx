import { IMainProps } from "@/types/components/main.types";
import Overlay from "./shared/overlay";

export default function Main({ children }: IMainProps) {
  return (
    <main
      className={`pb-[50px] md:pb-0 relative flex flex-col items-center min-h-[calc(100dvh-76px-159px)] md:min-h-[calc(100dvh-134px-48px-60px)] mt-[76px] mb-[30px] md:mb-0 md:mt-[134px]`}
    >
      {children}
      <Overlay />
    </main>
  );
}

import Header from "@/components/header/header";
import Footer from "@/components/footer";
import Menu from "@/features/menu/components/menu";
import Main from "@/components/main";
import LastSeenSection from "@/features/last-seen/components/last-seen-section";

interface IProps {
  children: React.ReactNode;
}

export default async function MainLayout({ children }: IProps) {
  return (
    <>
      <Header />
      <Main>
        <div className="flex flex-col gap-30 w-full">
          {children}
          <LastSeenSection />
        </div>
        <Menu />
      </Main>
      <Footer />
    </>
  );
}

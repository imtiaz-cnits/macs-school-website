import { TopUtilityBar } from "./TopUtilityBar";
import { BrandHeader } from "./BrandHeader";
import { MainNavbar } from "./MainNavbar";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function SiteHeader() {
  return (
    <>
      <TopUtilityBar />
      <header className="print:hidden sticky top-0 z-40 shadow-md">
        <BrandHeader />
        <MainNavbar />
      </header>
      <MobileNavDrawer />
    </>
  );
}

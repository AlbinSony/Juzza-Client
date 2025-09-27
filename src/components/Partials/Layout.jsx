import { useState } from "react";
import DiscountBanner from "../HomeTwo/DiscountBanner";
import Drawer from "../Mobile/Drawer";
import Footer from "./Footers/FooterTwo";
import Header from "./Headers/HeaderTwo";
import whatsApp from "../../../public/assets/icons/whatsAppLogo.png";

export default function Layout({ children, childrenClasses }) {
  const [drawer, setDrawer] = useState(false);
  return (
    <>
      <Drawer open={drawer} action={() => setDrawer(!drawer)} />
      <div className="w-full overflow-x-hidden">
        <Header drawerAction={() => setDrawer(!drawer)} />
        <div className={`w-full  ${childrenClasses || "pt-[30px] pb-[60px]"}`}>
          {children && children}
        </div>
        <div className="fixed bottom-5 md:bottom-10 right-5 md:right-10">
          <a href="https://wa.me/916282281056?text=hi...">
            <img src={whatsApp} alt="" className="w-14 md:w-20" />
          </a>
        </div>
        <DiscountBanner />
        <Footer />
      </div>
    </>
  );
}

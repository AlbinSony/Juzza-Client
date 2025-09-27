import { Link } from "react-router-dom";
import Facebook from "../../../Helpers/icons/Facebook";
import Instagram from "../../../Helpers/icons/Instagram";
import Youtube from "../../../Helpers/icons/Youtube";
import { IoLocation } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";

export default function Footer() {
  return (
    <footer className="footer-section-wrapper bg-white">
      <div className="container-x block mx-auto pt-[83px]">
        <div className="lg:flex justify-between mb-[95px]">
          <div className="lg:w-4/10 w-full mb-10 lg:mb-0">
            {/* logo area */}
            <div className="mb-5">
              <Link to="/">
                <img
                  src={`${import.meta.env.VITE_PUBLIC_URL
                    }/assets/images/logo-juzza.png`}
                  alt="logo"
                  className="w-14"
                />
              </Link>
              <ul className="flex flex-col space-y-1 md:space-y-2  mt-4">
                <li>
                  <Link to="tel:+916282281056">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      +(91) 6282281056
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="mailto:juzafoods@gmail.com">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      juzafoods@gmail.com
                    </span>
                  </Link>
                </li>
                <li>
                  <a href="https://maps.app.goo.gl/kp6nTSaLekJFmckU6" target="_blank" rel="noopener noreferrer">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      JUZA Foods, Urangattiri, <br /> Kerala 673639, India
                    </span>
                  </a>
                </li>
                <li>
                  <Link to="https://www.google.com/search?client=ms-android-xiaomi-rvo2b&sca_esv=2f61a0c390a4d1ff&sca_upv=1&hl=en-IN&cs=1&sxsrf=ACQVn08F81EGJj-kZhwisjk8Gu0sg3A3Yg%3A1714549695414&q=JUZA%20FOODS-ORGANIC%20BABY%20FOODS&ludocid=12557367325370042546&lsig=AB86z5UbFJinWwc1aOAr5GGCCIxO&kgs=79e677f6f485dad6&shndl=30&source=sh%2Fx%2Floc%2Fact%2Fm4%2F2#wptab=si:AKbGX_oXOTjHK3vNPxrwAU4tsC2W_rsdJDrrSHpqUAOdbOh1q0SK5KJyJ0lHbb9M04rHxTUP-fwD9j7DIDE8_Pjo8yQfVit9WWSV4cz4jvjR40DplPBNrlsO44vXhLspVWXWhVfWKWWYvVgolyicTbHHLK8uGaCoTqAdSYT4QVA-4VyYYzSLtoI%3D ">
                    <span className="text-[#9A9A9A] text-[15px] flex items-center gap-2 hover:text-qblack border-b border-transparent hover:border-qblack">
                      <FcGoogle size={18} /> Give a rating on google
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="lg:w-2/10 w-full mb-10 lg:mb-0">
            <div className="mb-5">
              <h6 className="text-[18] font-500 text-[#2F2F2F]">About us</h6>
            </div>
            <div>
              <ul className="flex flex-col space-y-1 md:space-y-5 ">
                <li>
                  <Link to="/about">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Our Story
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/contact">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Contact With Us
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/profile">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Profile
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">

                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="lg:w-2/10 w-full mb-10 lg:mb-0 ">
            <div className="mb-5">
              <h6 className="text-[18] font-500 text-[#2F2F2F]">Online Shop</h6>
            </div>
            <div>
              <ul className="flex flex-col space-y-1 md:space-y-5 ">
                <li>
                  <Link to="/shop">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Products
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/shop">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Shop
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Wishlist
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Home
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="lg:w-2/10 w-full mb-10 lg:mb-0">
            <div className="mb-5">
              <h6 className="text-[18] font-500 text-[#2F2F2F]">
                Useful Links
              </h6>
            </div>
            <div>
              <ul className="flex flex-col space-y-1 md:space-y-5 ">
                <li>
                  <Link to="/shipping-policy">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Shipping Policy
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/return-refund">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Return & Refund
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Privacy Policy
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/terms-condition">
                    <span className="text-[#9A9A9A] text-[15px] hover:text-qblack border-b border-transparent hover:border-qblack">
                      Terms of Use
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bottom-bar border-t border-qgray-border lg:h-[82px] lg:flex justify-between items-center p-3">
          <div className="flex flex-col md:flex-row lg:space-x-5 justify-between items-center mb-3  gap-2">
            <div className="flex space-x-5 items-center" target="blank">
              <a href="https://www.instagram.com/juzafoods?igsh=YXphc2VwODJsYzAx">
                <Instagram className="fill-current text-qgray hover:text-qblack" />
              </a>
              <a href="https://www.facebook.com/juzafoods">
                <Facebook className="fill-current text-qgray hover:text-qblack" />
              </a>
              <a href="https://goo.gl/maps/DnBdAT3MRbaz8vrD7">
                <IoLocation
                  size={18}
                  className="fill-current text-qgray hover:text-qblack "
                />
              </a>
            </div>
            <span className="sm:text-base text-[10px] text-qgray text-center font-300">
              ©2024 Juza All rights reserved. Developed By{" "}
              <a
                href="https://qmarktechnolabs.com/"
                target="_blank"
                rel="noreferrer"
                className="font-500 text-qblack"
              >
                Qmark Technolabs
              </a>
            </span>
          </div>
          <div className="">
            <a href="#">
              <img
                width="100"
                height="100"
                src={`/assets/images/phonepe-logo.png`}
                alt="payment-getways"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

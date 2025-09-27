import Cart from "../../../Cart";
import ThinBag from "../../../Helpers/icons/ThinBag";
import ThinLove from "../../../Helpers/icons/ThinLove";
import ThinPeople from "../../../Helpers/icons/ThinPeople";
import SearchBox from "../../../Helpers/SearchBox";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import useAxiosPrivate from "../../../../hooks/useAxiosPrivate";
import { GetCart } from "../../../../utils/TheEndPoints";
import { CgProfile } from "react-icons/cg";
import logo from "../../../../../public/logo-juzza.png"

export default function Middlebar({ className }) {
  const user = useSelector((state) => state?.auth?.userInfo);
  const [cartProducts, setCartProducts] = useState([]);
  const axios = useAxiosPrivate();
  useEffect(() => {
    axios
      .get(GetCart)
      .then((res) => {
        setCartProducts(res?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [user]);

  return (
    <div className={`w-full h-[86px] bg-white ${className}`}>
      <div className="container-x mx-auto h-full">
        <div className="relative h-full">
          <div className="flex justify-between items-center h-full">
            <div>
              <Link to="/">
                <img
                  src={logo}
                  alt="logo"
                  className="w-16"
                />
              </Link>
            </div>

            <div className="w-[517px] h-[44px]">
              <SearchBox className="search-com" />
            </div>

            <div className="flex space-x-6 items-center">
              <div className="favorite relative">
                <Link to="/wishlist">
                  <span>
                    <ThinLove />
                  </span>
                </Link>
                <span className="w-[18px] h-[18px] rounded-full bg-qh2-green absolute -top-2.5 -right-2.5 flex justify-center items-center text-[9px] text-white">
                  {user ? user?.wishlist?.length : 0}
                </span>
              </div>
              <div className="cart-wrapper group relative py-4">
                <div className="cart relative cursor-pointer">
                  <Link to="/cart">
                    <span>
                      <ThinBag />
                    </span>
                  </Link>
                  <span className="w-[18px] h-[18px] rounded-full bg-qh2-green absolute -top-2.5 -right-2.5 flex justify-center items-center text-[9px] text-white">
                    {user ? cartProducts?.cartProducts?.length : 0}
                  </span>
                </div>
                {/* <div className="fixed left-0 top-0 w-full h-full z-40"></div> */}
                {/* hidden group-hover:block" */}
                <Cart
                  cart={user && cartProducts}
                  className="absolute -right-[45px] top-11 z-50 hidden group-hover:block"
                />
              </div>
              <div>
                <Link to="/profile">
                  <span>
                    {user?.name ? (
                      <CgProfile size={24} className="text-[#2D6F6D]" />
                    ) : (
                      <ThinPeople />
                    )}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

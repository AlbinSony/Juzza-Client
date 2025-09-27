import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import BreadcrumbCom from "../../BreadcrumbCom";
import Layout from "../../Partials/Layout";
import IcoAdress from "./icons/IcoAdress";
import IcoCart from "./icons/IcoCart";
import IcoDashboard from "./icons/IcoDashboard";
import IcoLogout from "./icons/IcoLogout";
import IcoPassword from "./icons/IcoPassword";
import IcoPeople from "./icons/IcoPeople";
import AddressesTab from "./tabs/AddressesTab";
import Dashboard from "./tabs/Dashboard";
import OrderTab from "./tabs/OrderTab";
import PasswordTab from "./tabs/PasswordTab";
import ProfileTab from "./tabs/ProfileTab";
import Axios from "../../../api/Axios";
import { LogoutRoute } from "../../../utils/TheEndPoints";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../redux/slices/AuthSlicer";
import { toast } from "react-toastify";
import CouponTab from "./tabs/CouponTab";
import { RiCoupon3Fill } from "react-icons/ri";

export default function Profile() {
  const [active, setActive] = useState("dashboard");
  const location = useLocation();
  const getHashContent = location.hash.split("#");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setActive(
      getHashContent && getHashContent.length > 1
        ? getHashContent[1]
        : "dashboard"
    );
  }, [getHashContent]);

  const LogoutHandler = async () => {
    await Axios.get(LogoutRoute)
      .then((res) => {
        toast.success(res?.data?.msg || "Logged Out");
        dispatch(logout());
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        toast.error(error?.response?.data?.msg);
      });
  };

  return (
    <Layout childrenClasses="pt-0 pb-0">
      <div className="profile-page-wrapper w-full">
        <div className="container-x mx-auto">
          <div className="w-full my-10">
            <BreadcrumbCom
              paths={[
                { name: "home", path: "/" },
                { name: "profile", path: "/profile" },
              ]}
            />
            <div className="w-full bg-white px-4 md:px-10 py-9">
              <div className="title-area w-full flex justify-between items-center">
                <h1 className="text-[22px] font-bold text-qblack">
                  Your Dashboard
                </h1>
              </div>
              <div className="mt-5">
                <div className="flex md:hidden gap-8">
                  <div className="item group">
                    <Link to="/profile#dashboard">
                      <div
                        className={`flex space-x-3 items-center hover:text-qblack ${active === "dashboard" ? "text-qblack" : " text-qgray"
                          }`}
                      >
                        <span>
                          <IcoDashboard />
                        </span>
                      </div>
                    </Link>
                  </div>
                  <div className="item group">
                    <Link to="/profile#profile">
                      <div
                        className={`flex space-x-3 items-center hover:text-qblack ${active === "profile" ? "text-qblack" : " text-qgray"
                          }`}
                      >
                        <span>
                          <IcoPeople />
                        </span>
                      </div>
                    </Link>
                  </div>
                  <div className="item group">
                    <Link to="/profile#order">
                      <div
                        className={`flex space-x-3 items-center hover:text-qblack ${active === "order" ? "text-qblack" : " text-qgray"
                          }`}
                      >
                        <span>
                          <IcoCart />
                        </span>
                      </div>
                    </Link>
                  </div>
                  <div className="item group">
                    <Link to="/profile#coupon">
                      <div
                        className={`flex space-x-3 items-center hover:text-qblack ${active === "coupon" ? "text-qblack" : " text-qgray"
                          }`}
                      >
                        <span>
                          <RiCoupon3Fill />
                        </span>
                      </div>
                    </Link>
                  </div>
                  <div className="item group">
                    <Link to="/profile#address">
                      <div
                        className={`flex space-x-3 items-center hover:text-qblack ${active === "address" ? "text-qblack" : " text-qgray"
                          }`}
                      >
                        <span>
                          <IcoAdress />
                        </span>
                      </div>
                    </Link>
                  </div>
                  <div className="item group">
                    <Link to="/profile#password">
                      <div
                        className={`flex space-x-3 items-center hover:text-qblack ${active === "password" ? "text-qblack" : " text-qgray"
                          }`}
                      >
                        <span>
                          <IcoPassword />
                        </span>
                      </div>
                    </Link>
                  </div>
                  <div className="item group">
                    <div
                      onClick={LogoutHandler}
                      className="cursor-pointer flex space-x-3 items-center text-qgray hover:text-qblack"
                    >
                      <span>
                        <IcoLogout />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="profile-wrapper w-full mt-8 flex md:space-x-10">
                <div className="md:w-[236px] md:min-h-[600px] md:border-r md:border-[rgba(0, 0, 0, 0.1)]">
                  <div className="md:flex flex-col space-y-10 hidden">
                    <div className="item group">
                      <Link to="/profile#dashboard">
                        <div
                          className={`flex space-x-3 items-center hover:text-qblack ${active === "dashboard"
                            ? "text-qblack"
                            : " text-qgray"
                            }`}
                        >
                          <span>
                            <IcoDashboard />
                          </span>
                          <span className=" font-normal text-base">
                            Dashbaord
                          </span>
                        </div>
                      </Link>
                    </div>
                    <div className="item group">
                      <Link to="/profile#profile">
                        <div
                          className={`flex space-x-3 items-center hover:text-qblack ${active === "profile" ? "text-qblack" : " text-qgray"
                            }`}
                        >
                          <span>
                            <IcoPeople />
                          </span>
                          <span className=" font-normal text-base">
                            Personal Info
                          </span>
                        </div>
                      </Link>
                    </div>
                    <div className="item group">
                      <Link to="/profile#order">
                        <div
                          className={`flex space-x-3 items-center hover:text-qblack ${active === "order" ? "text-qblack" : " text-qgray"
                            }`}
                        >
                          <span>
                            <IcoCart />
                          </span>
                          <span className=" font-normal text-base">Orders</span>
                        </div>
                      </Link>
                    </div>
                    <div className="item group">
                      <Link to="/profile#coupon">
                        <div
                          className={`flex space-x-3 items-center hover:text-qblack ${active === "coupon" ? "text-qblack" : " text-qgray"
                            }`}
                        >
                          <span>
                            <RiCoupon3Fill />
                          </span>
                          <span className=" font-normal text-base">Coupons</span>
                        </div>
                      </Link>
                    </div>
                    <div className="item group">
                      <Link to="/profile#address">
                        <div
                          className={`flex space-x-3 items-center hover:text-qblack ${active === "address" ? "text-qblack" : " text-qgray"
                            }`}
                        >
                          <span>
                            <IcoAdress />
                          </span>
                          <span className=" font-normal text-base">
                            Address
                          </span>
                        </div>
                      </Link>
                    </div>
                    <div className="item group">
                      <Link to="/profile#password">
                        <div
                          className={`flex space-x-3 items-center hover:text-qblack ${active === "password"
                            ? "text-qblack"
                            : " text-qgray"
                            }`}
                        >
                          <span>
                            <IcoPassword />
                          </span>
                          <span className=" font-normal text-base">
                            Change Password
                          </span>
                        </div>
                      </Link>
                    </div>
                    <div className="item group">
                      <div
                        onClick={LogoutHandler}
                        className="cursor-pointer flex space-x-3 items-center text-qgray hover:text-qblack"
                      >
                        <span>
                          <IcoLogout />
                        </span>
                        <span className=" font-normal text-base">Logout</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* right Side */}

                <div className="md:flex-1">
                  <div className="item-body dashboard-wrapper w-full">
                    {
                      active === "dashboard" ?
                        (
                          <Dashboard />
                        ) : active === "profile" ?
                          (
                            <>
                              <ProfileTab />
                            </>
                          )
                          : active === "order" ?
                            (
                              <>
                                <OrderTab />
                              </>
                            )
                            : active === "coupon" ?
                              (
                                <>
                                  <CouponTab />
                                </>
                              )
                              : active === "address" ? (
                                <>
                                  <AddressesTab />
                                </>
                              ) : active === "password" ? (
                                <>
                                  <PasswordTab />
                                </>
                              ) : (
                                ""
                              )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

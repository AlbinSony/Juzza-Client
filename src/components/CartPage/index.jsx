import { Link } from "react-router-dom";
import BreadcrumbCom from "../BreadcrumbCom";
import EmptyCardError from "../EmptyCardError";
import PageTitle from "../Helpers/PageTitle";
import Layout from "../Partials/Layout";
import ProductsTable from "./ProductsTable";
import { useEffect, useState } from "react";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { GetCart } from "../../utils/TheEndPoints";
import ReqLoader from "../Loading/ReqLoader";

export default function CardPage() {
  const [pLoading, setPLoading] = useState(false);
  const axios = useAxiosPrivate();
  const [cart, setCart] = useState({});
  const [total, setTotal] = useState(0);

  const [cartItems, setCartItems] = useState([]);

  const getCartData = async () => {
    setPLoading(true);
    await axios
      .get(GetCart)
      .then((res) => {
        console.log(res)
        setCart(res?.data);
        setTotal(res?.data?.payable);
        setCartItems(res?.data?.cartProducts);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setPLoading(false);
      });
  };

  useEffect(() => {
    getCartData();
  }, []);

  return (
    <Layout childrenClasses={cart ? "pt-0 pb-0" : ""}>
      {cart?.cartCount > 0 ? (
        <div className="cart-page-wrapper w-full bg-white pb-[60px]">
          <div className="w-full">
            <PageTitle
              title="Your Cart"
              breadcrumb={[
                { name: "home", path: "/" },
                { name: "cart", path: "/cart" },
              ]}
            />
          </div>
          <div className="w-full mt-[23px]">
            <div className="container-x mx-auto">
              <ProductsTable
                cartItems={cartItems}
                setCartItems={setCartItems}
                cartData = {cart?.cartItems}
                total={total}
                setTotal={setTotal}
                cb={getCartData}
                className="mb-[30px]"
              />
              <div className="w-full sm:flex justify-between">
                <div className="w-full flex sm:justify-end">
                  <div className="sm:w-[370px] w-full border border-[#EDEDED] px-[30px] py-[26px]">
                    <div className="total mb-6">
                      <div className=" flex justify-between">
                        <p className="text-[18px] font-medium text-qblack">
                          Total
                        </p>
                        <p className="text-[18px] font-medium text-qred">
                          {total}
                        </p>
                      </div>
                    </div>
                    <Link to="/checkout">
                      <div className="w-full h-[50px] black-btn flex justify-center items-center">
                        <span className="text-sm font-semibold">
                          Proceed to Checkout
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="cart-page-wrapper w-full py-10">
          <div className="container-x mx-auto">
            <BreadcrumbCom
              paths={[
                { name: "home", path: "/" },
                { name: "cart", path: "/cart" },
              ]}
            />
            <EmptyCardError />
          </div>
        </div>
      )}
      {pLoading && <ReqLoader />}
    </Layout>
  );
}

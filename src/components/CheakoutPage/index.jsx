import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import {
  AddAddressRoute,
  BuyDirectCheckout,
  GetCheckoutData,
  PostCheckout,
  ValidateCoupon,
} from "../../utils/TheEndPoints";
import { useNavigate, useParams } from "react-router-dom";
import knowMore from "../../../public/assets/icons/knowMore.png";
import PageTitle from "../Helpers/PageTitle";
import Layout from "../Partials/Layout";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import InputCom from "../Helpers/InputCom";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/AuthSlicer";
import ReqLoader from "../Loading/ReqLoader";

export default function CheakoutPage() {
  const [pLoading, setPLoading] = useState(false);
  const user = useSelector((state) => state?.auth?.userInfo);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const axios = useAxiosPrivate();
  const { id, count } = useParams();

  const [newAddress, setNewAddress] = useState({
    houseName: "",
    street: "",
    city: "",
    state: "",
    phone: "",
    postalCode: "",
    postOffice: "",
  });

  const regex = {
    houseName: /^[A-Za-z0-9\s\-,.]{2,50}$/,
    street: /^[A-Za-z0-9\s\-,.]{2,100}$/,
    city: /^[A-Za-z\s]{2,50}$/,
    state: /^[A-Za-z\s]{2,50}$/,
    phone: /^[6789]\d{9}$/,
    postalCode: /^\d{6}$/,
    postOffice: /^[A-Za-z0-9\s\-,.]{2,50}$/,
  };

  const [cartProducts, setCartProducts] = useState([]);
  const [subTotal, setSubTotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [shipping, setShipping] = useState("");
  const [shipCharge, setShipCharge] = useState(0);
  const [paymode, setPaymode] = useState("");
  const [addressId, setAddressId] = useState(user?.address[0]?._id || "");

  const [couponcode, setCouponcode] = useState("");
  const [totalStdShipCharge, setTotalStdShipCharge] = useState(0);
  const defaultStdCharge = 20;
  const defaultExpressCharge = 50;

  const [coupon, setCoupon] = useState({
    _id: '',
    couponValue: ''
  })

  const getBuyProduct = async () => {
    setPLoading(true);
    await axios
      .get(`${BuyDirectCheckout}/${id}/${count}/${user?._id}`)
      .then((res) => {
        console.log(res);
        const cartProducts = res?.data?.cartProducts || [];
        setCartProducts(cartProducts);
        const subTotal = res?.data?.payable;
        setSubTotal(subTotal);

        const totalStdShipCharge = cartProducts.reduce((acc, item) => {
          const shipCharVar = item?.stdShipCharge ?? defaultStdCharge;
          return (shipCharVar * item.quantity) + acc;
        }, 0);

        setTotalStdShipCharge(totalStdShipCharge);

      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setPLoading(false);
      });
  };


  const getData = async () => {
    setPLoading(true);
    await axios
      .get(GetCheckoutData)
      .then((res) => {
        const cartProducts = res?.data?.cartProducts || [];

        setCartProducts(cartProducts);
        const subTotal = res?.data?.payable;
        setSubTotal(subTotal);

        const totalStdShipCharge = cartProducts.reduce((acc, item) => {
          const shipCharVar = item?.stdShipCharge ?? defaultStdCharge;
          return (shipCharVar * item.quantity) + acc;
        }, 0);

        setTotalStdShipCharge(totalStdShipCharge);

      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setPLoading(false);
      });
  };

  useEffect(() => {
    if (count) {
      getBuyProduct();
    } else {
      getData();
    }
  }, []);

  const shippingHandler = (e) => {
    if (e.target.checked) {

      if (e.target.id === "standard") {
        setShipping("standard");
        setShipCharge(totalStdShipCharge)

      } else if (e.target.id === "express") {
        setShipping("express");
        setShipCharge(defaultExpressCharge)
      }
    }
  };

  const paymodeHandler = (e) => {
    if (e.target.checked) {
      if (e.target.id === "cod") {
        setPaymode("cod");
      } else if (e.target.id === "InternetBanking") {
        setPaymode("InternetBanking");
      }
    }
  };

  const applyCoupon = async () => {
    try {
      if (!couponcode) return toast.info("Enter coupon code");

      const response = await axios
        .post(ValidateCoupon, { coupon: couponcode?.trim(), amount: subTotal })

      if (response?.data?.status === "success") {
        toast.success(response?.data?.msg || "Successfully Added Coupon Discount");
        setCouponcode("");
        setCoupon(response?.data?.coupon);

        const discountPercent = response?.data?.coupon?.couponValue;
        setDiscountPercent(discountPercent)
        setDiscount(subTotal * discountPercent / 100);

      }

    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.msg);

    }
  };

  const placeOrder = () => {
    if ((subTotal + shipCharge - discount) < 1) return toast.error("Invalid amount");

    if (addressId === "") return toast.error("Add an address");
    if (shipping === "") return toast.error("Choose a shipping method");
    if (paymode === "") return toast.error("Choose a payment method");

    setPLoading(true);

    axios
      .post(PostCheckout, {
        addressId: addressId,
        method: paymode,
        deliveryType: shipping,
        deliveryCharge: shipCharge,
        productId: id,
        quantity: count,
        coupon,
      })
      .then((res) => {
        if (paymode === "InternetBanking" && res?.data?.redirectInfo?.url) {
          setPLoading(false);
          window.location.href = res.data.redirectInfo.url;
        } else {
          toast.success(res?.data?.msg || "Order Placed Successfully");
          navigate("/profile#order");
        }
      })
      .catch((error) => {
        console.log(error);
        toast.error(error?.response?.data?.msg);
      })
      .finally(() => {
        setPLoading(false);
      })
  };

  const changeHandler = (e) => {
    setNewAddress((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const AddNewAddress = async (e) => {
    e.preventDefault();
    if (!Object.values(newAddress).every(value => Boolean(value))) {
      return toast.info("All the fields required")
    }

    if (!regex.houseName.test(newAddress.houseName)) {
      return toast.info("Invalid House name")
    }
    if (!regex.street.test(newAddress.street)) {
      return toast.info("Invalid street")
    }
    if (!regex.city.test(newAddress.city)) {
      return toast.info("Invalid city")
    }
    if (!regex.state.test(newAddress.state)) {
      return toast.info("Invalid state")
    }
    if (!regex.phone.test(newAddress.phone)) {
      return toast.info("Invalid phone number")
    }
    if (!regex.postalCode.test(newAddress.postalCode)) {
      return toast.info("Invalid Postal Code")
    }
    if (!regex.postOffice.test(newAddress.postOffice)) {
      return toast.info("Invalid Post Office")
    }

    setPLoading(true);
    await axios
      .post(AddAddressRoute, { name: user?.name, ...newAddress })
      .then((res) => {
        setAddressId(res?.data?.updatedUser?.address[0]?._id);
        dispatch(setUser(res?.data?.updatedUser));
        toast.success(res?.data?.msg);
      })
      .catch((error) => {
        console.log(error);
        toast.error(error?.response?.data?.msg);
      })
      .finally(() => {
        setPLoading(false);
      });
  };

  return (
    <Layout childrenClasses="pt-0 pb-0">
      <div className="checkout-page-wrapper w-full bg-white pb-[60px]">
        <div className="w-full mb-5">
          <PageTitle
            title="Checkout"
            breadcrumb={[
              { name: "home", path: "/" },
              { name: "checkout", path: "/checkout" },
            ]}
          />
        </div>
        <div className="checkout-main-content w-full">
          <div className="container-x mx-auto">
            <div className="w-full sm:mb-10 mb-5">
              <div className="sm:flex sm:space-x-[18px] s">
                {/* <div className="flex-1 h-[70px]">
                  <a href="#">
                    <div className="w-full h-full bg-[#F6F6F6] text-qblack flex justify-center items-center">
                      <span className="text-[15px] font-medium">
                        Enter Coupon Code
                      </span>
                    </div>
                  </a>
                </div> */}

                <div className="discount-code sm:w-[270px] w-full mb-5 sm:mb-0 h-[50px] flex">
                  <div className="flex-1 h-full">
                    <InputCom
                      type="text"
                      placeholder="Discount Code"
                      value={couponcode}
                      inputHandler={(e) => setCouponcode(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    disabled={!!coupon?._id}
                    onClick={applyCoupon}
                    className={`w-[90px] h-[50px] ${!!coupon?._id ? 'bg-qh5-bwhite text-white' : 'black-btn'} `}
                  >
                    <span className="text-sm font-semibold">Apply</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="w-full lg:flex lg:space-x-[30px]">
              <div className="lg:w-1/2 w-full">
                <h1 className="sm:text-2xl text-xl text-qblack font-medium mb-5">
                  Billing Details
                </h1>
                <div className="form-area">
                  <form>
                    <div className="sm:flex sm:space-x-5 items-center mb-6">
                      <div className="sm:w-1/2  mb-5 sm:mb-0">
                        <InputCom
                          label="First Name*"
                          placeholder=""
                          inputClasses="w-full h-[50px]"
                          value={user?.name.split(" ")[0]}
                        />
                      </div>
                      <div className="flex-1">
                        <InputCom
                          label="Last Name*"
                          placeholder=""
                          inputClasses="w-full h-[50px]"
                          value={
                            user?.name.split(" ").length > 1
                              ? user?.name.split(" ").pop()
                              : ""
                          }
                        />
                      </div>
                    </div>
                    <div className="flex space-x-5 items-center mb-6">
                      <div className="w-1/2">
                        <InputCom
                          label="Email Address*"
                          placeholder="example@gmail.com"
                          inputClasses="w-full h-[50px]"
                          value={user?.email}
                        />
                      </div>
                      <div className="flex-1">
                        <InputCom
                          label="Phone Number*"
                          placeholder="012 3  *******"
                          inputClasses="w-full h-[50px]"
                          value={user?.number}
                        />
                      </div>
                    </div>

                    {user?.address?.length > 0 ? (
                      <>
                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              label="House Name*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={user?.address[0]?.houseName}
                            />
                          </div>
                          <div className="flex-1">
                            <InputCom
                              label="Street*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={user?.address[0]?.street}
                            />
                          </div>
                        </div>
                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              label="City/Town*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={user?.address[0]?.city}
                            />
                          </div>
                          <div className="flex-1">
                            <InputCom
                              label="State*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={user?.address[0]?.state}
                            />
                          </div>
                        </div>

                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              label="Contact No.*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={user?.address[0]?.phone}
                            />
                          </div>
                          <div className="flex-1">
                            <InputCom
                              label="Postcode / ZIP*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={user?.address[0]?.postalCode}
                            />
                          </div>
                        </div>

                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              label="Post Office*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={user?.address[0]?.postOffice}
                            />
                          </div>
                        </div>

                      </>
                    ) : (
                      <>
                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              inputHandler={changeHandler}
                              label="House Name*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={newAddress?.houseName}
                              name="houseName"
                            />
                          </div>
                          <div className="flex-1">
                            <InputCom
                              inputHandler={changeHandler}
                              label="Street*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={newAddress?.street}
                              name="street"
                            />
                          </div>
                        </div>
                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              inputHandler={changeHandler}
                              label="City/Town*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={newAddress?.city}
                              name="city"
                            />
                          </div>
                          <div className="flex-1">
                            <InputCom
                              inputHandler={changeHandler}
                              label="State*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={newAddress?.state}
                              name="state"
                            />
                          </div>
                        </div>

                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              inputHandler={changeHandler}
                              label="Contact No.*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={newAddress?.phone}
                              name="phone"
                            />
                          </div>
                          <div className="flex-1">
                            <InputCom
                              inputHandler={changeHandler}
                              label="Postcode / ZIP*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={newAddress?.postalCode}
                              name="postalCode"
                            />
                          </div>
                        </div>

                        <div className="flex space-x-5 items-center mb-6">
                          <div className="flex-1">
                            <InputCom
                              inputHandler={changeHandler}
                              label="Post Office*"
                              placeholder=""
                              inputClasses="w-full h-[50px]"
                              value={newAddress?.postOffice}
                              name="postOffice"
                            />
                          </div>
                        </div>

                        <button
                          onClick={AddNewAddress}
                          className="w-full h-[50px] black-btn flex justify-center items-center text-sm font-semibold cursor-pointer"
                        >
                          Add new Address
                        </button>
                      </>
                    )}
                  </form>
                </div>
              </div>
              <div className="flex-1">
                <h1 className="sm:text-2xl text-xl text-qblack font-medium mb-5">
                  Order Summary
                </h1>

                <div className="w-full px-10 py-[30px] border border-[#EDEDED]">
                  <div className="sub-total mb-6">
                    <div className=" flex justify-between mb-5">
                      <p className="text-[13px] font-medium text-qblack uppercase">
                        Product
                      </p>
                      <p className="text-[13px] font-medium text-qblack uppercase">
                        total
                      </p>
                    </div>
                    <div className="w-full h-[1px] bg-[#EDEDED]"></div>
                  </div>
                  <div className="product-list w-full mb-[30px]">
                    <ul className="flex flex-col space-y-5">
                      {cartProducts.map((item, i) => (
                        <li key={i}>
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="text-[15px] text-qblack mb-2.5">
                                {item.p_name || "Product Name"}
                                <sup className="text-[13px] text-qgray ml-2 mt-2">
                                  x{item.quantity}
                                </sup>
                              </h4>
                              <p className="text-[13px] text-qgray">
                                {item?.weight}
                              </p>
                            </div>
                            <div>
                              <span className="text-[15px] text-qblack font-medium">
                                ₹{item?.price * item.quantity}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="w-full h-[1px] bg-[#EDEDED]"></div>

                  <div className="mt-[30px]">
                    <div className=" flex justify-between mb-1">
                      <p className="text-[13px] font-medium text-qblack uppercase">
                        SUBTOTAL
                      </p>
                      <p className="text-[15px] font-medium text-qblack uppercase">
                        ₹{subTotal}
                      </p>
                    </div>
                  </div>



                  <div className="w-full mt-[30px]">
                    <div className="sub-total mb-6">
                      <div className=" flex justify-between mb-1">
                        <div className="flex space-x-2.5 items-center mb-1">
                          <div className="input-radio">
                            <input
                              type="radio"
                              name="shipping"
                              className="accent-green-500 cursor-pointer"
                              id="standard"
                              onChange={shippingHandler}
                              checked={shipping === "standard"}

                            />
                          </div>
                          <label
                            htmlFor="standard"
                            className="text-[16px] text-normal text-qblack flex gap-3 relative cursor-pointer"
                          >
                            Standard shipping{" "}
                            <img
                              src={knowMore}
                              alt="know more icon"
                              className="w-5 object-contain hover:cursor-pointer"
                            />
                            <span className="hidden absolute top-[-30px] left-0 bg-white p-2 border border-gray-300 shadow-md rounded text-sm z-10 w-full md:w-[400px]">
                              Shipping Cost Depending On Each Product Quantity!
                            </span>
                          </label>
                        </div>
                        <p className="text-[15px] font-medium text-qblack">
                          +₹{totalStdShipCharge}
                        </p>
                      </div>

                      <div className=" flex justify-between mb-1">
                        <div className="flex space-x-2.5 items-center mb-1">
                          <div className="input-radio">
                            <input
                              type="radio"
                              name="shipping"
                              className="accent-green-500"
                              id="express"
                              onChange={shippingHandler}
                              checked={shipping === "express"}
                            />
                          </div>
                          <label
                            htmlFor="express"
                            className="text-[16px] text-normal text-qblack"
                          >
                            Speed Post
                          </label>
                        </div>
                        <p className="text-[15px] font-medium text-qblack">
                          +₹{defaultExpressCharge}
                        </p>
                      </div>

                      <div className="w-full h-[1px] bg-[#EDEDED]"></div>
                    </div>
                  </div>

                  <div className="mt-1">
                    <div className=" flex justify-between mb-5">
                      <p className="text-[13px] font-medium text-qblack uppercase">
                        DISCOUNT
                      </p>
                      <p className="text-[15px] font-medium text-qblack uppercase">
                        -₹{discount}
                      </p>
                    </div>
                  </div>

                  <div className="mt-[30px]">
                    <div className=" flex justify-between mb-5">
                      <p className="text-2xl font-medium text-qblack">Total</p>
                      <p className="text-2xl font-medium text-qred">₹{subTotal + shipCharge - discount}</p>
                    </div>
                  </div>
                  <div className="shipping mt-[30px]">
                    <ul className="flex flex-col space-y-1">
                      <li>
                        <div className="flex space-x-2.5 items-center mb-5">
                          <div className="input-radio">
                            <input
                              type="radio"
                              name="paymode"
                              className="accent-pink-500"
                              id="cod"
                              onChange={paymodeHandler}
                              checked={paymode === "cod"}
                            />
                          </div>
                          <label
                            htmlFor="cod"
                            className="text-[18px] text-normal text-qblack"
                          >
                            Cash on Delivery
                          </label>
                        </div>
                      </li>
                      <li>
                        <div className="flex space-x-2.5 items-center mb-5">
                          <div className="input-radio">
                            <input
                              type="radio"
                              name="paymode"
                              className="accent-pink-500"
                              id="InternetBanking"
                              onChange={paymodeHandler}
                              checked={paymode === "InternetBanking"}
                            />
                          </div>
                          <label
                            htmlFor="InternetBanking"
                            className="text-[18px] text-normal text-qblack"
                          >
                            Credit/Debit Cards or Paypal
                          </label>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div
                    onClick={placeOrder}
                    className="w-full h-[50px] black-btn flex justify-center items-center text-sm font-semibold cursor-pointer"
                  >
                    {/* <span className="text-sm font-semibold"> */}
                    Place Order Now
                    {/* </span> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {pLoading && <ReqLoader />}
    </Layout>
  );
}

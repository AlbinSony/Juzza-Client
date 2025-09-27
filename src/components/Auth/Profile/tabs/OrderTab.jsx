import React, { useEffect, useState } from "react";
import useAxiosPrivate from "../../../../hooks/useAxiosPrivate";
import ReqLoader from "../../../Loading/ReqLoader";
import { FetchProfile, OrderCancel, OrderList } from "../../../../utils/TheEndPoints";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { setUser } from "../../../../redux/slices/AuthSlicer";

export default function OrderTab() {
  const user = useSelector((state) => state.auth.userInfo);
  const [pLoading, setPLoading] = useState(false);
  const [orderData, setOrderData] = useState([]);
  const axios = useAxiosPrivate();
  const dispatch = useDispatch();


  const getOderList = () => {
    setPLoading(true);
    axios
      .get(`${OrderList}/${user?._id}`)
      .then((res) => {
        console.log(res);
        setOrderData(res?.data?.order);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setPLoading(false);
      });
  };

  const getProfile = ()=>{
    axios
      .get(FetchProfile)
      .then((res) => {
        console.log(res);
        dispatch(setUser(res?.data?.user))
      })
      .catch((error) => {
        console.log(error);
      })
     
  }

  useEffect(() => {
    getOderList();
    getProfile()
  }, []);

  const handleCancel = async (id) => {
    setPLoading(true);
    await axios
      .post(`${OrderCancel}/${id}`, { userId: user?._id })
      .then((res) => {
        console.log(res);
        getOderList();
        toast.success(res?.data?.msg);
      })
      .catch((error) => {
        toast.error(error?.response?.data?.msg);
        console.log(error);
      })
      .finally(() => {
        setPLoading(false);
      });
  };

  console.log(orderData);

  return (
    <>
      <div className="relative w-[360px] md:w-full overflow-x-auto sm:rounded-lg px-3">
        <table className="w-full  text-sm text-left text-gray-500 dark:text-gray-400">
          <tbody>
            {/* table heading */}

            {/* table heading end */}
            {orderData?.length > 0 ? (
              <>
                <tr className="text-base text-qgray whitespace-nowrap md:px-2 border-b default-border-bottom ">
                  <td className="py-4 block whitespace-nowrap text-left">
                    Products
                  </td>
                  <td className="py-4 whitespace-nowrap text-center">
                    Expected Date
                  </td>
                  <td className="py-4 whitespace-nowrap text-center">Status</td>
                  <td className="py-4 whitespace-nowrap text-center">Amount</td>
                  <td className="py-4 whitespace-nowrap  text-center">
                    Action
                  </td>
                </tr>
                {orderData?.map((items) => (
                  <>
                    <tr
                      key={items?._id}
                      className="bg-white border-b hover:bg-gray-50"
                    >
                      <td className="text-left py-4">
                        <span className="text-base text-qgray font-medium">
                          {(items?.products?.length > 1) ? `${items?.products[0]?.p_name} +more` : items?.products[0]?.p_name}
                        </span>
                      </td>
                      <td className="text-center py-4 px-2">
                        <span className="text-base text-qgray  whitespace-nowrap">
                          {new Date(
                            items?.expectedDelivery
                          ).toLocaleDateString('en-IN')}
                        </span>
                      </td>
                      <td className="text-center py-4 px-2 capitalize">
                        <span
                          className={`text-sm rounded ${
                            items?.status === "cancelled"
                              ? "text-red-500 bg-red-100"
                              : items?.status === "processing"
                              ? "text-yellow-500 bg-yellow-100"
                              : items?.status === "shipped"
                              ? "text-orange-500 bg-orange-100"
                              : "text-green-500 bg-green-100"
                          }  p-2`}
                        >
                          {items?.status}
                        </span>
                      </td>
                      <td className="text-center py-4 px-2">
                        <span className="text-base text-qblack whitespace-nowrap px-2 ">
                          Rs. {items?.payment?.amount}
                        </span>
                      </td>
                      <td className="text-center py-4">
                        {items?.status === "processing" ? (
                          <button
                          onClick={() => handleCancel(items?._id)}
                          type="button"
                          className={`p-3  bg-red-600 text-white text-xs rounded`}
                        >
                          Cancel Order
                        </button>
                        ) : (
                          <Link
                            to={"/"}
                            type="button"
                            className={`p-3   bg-primaryColor text-white text-xs rounded`}
                          >
                            Shop Now
                          </Link>
                        )}
                      </td>
                    </tr>
                  </>
                ))}
              </>
            ) : (
              <div className="w-full bg-white  hover:bg-gray-50 text-center">
                <h1>No orders are available ..................</h1>
                <Link to={"/"}>
                  <button className="mt-5 p-3 px-5 bg-qyellow rounded text-white">
                    Shop now
                  </button>
                </Link>
              </div>
            )}
          </tbody>
        </table>
      </div>
      {pLoading && <ReqLoader />}
    </>
  );
}

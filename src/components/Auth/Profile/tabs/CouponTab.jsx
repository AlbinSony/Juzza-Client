import React, { useEffect, useState } from "react";
import useAxiosPrivate from "../../../../hooks/useAxiosPrivate";
import ReqLoader from "../../../Loading/ReqLoader";
import { FetchCouponsRoute } from "../../../../utils/TheEndPoints";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export default function CouponTab() {
  const user = useSelector((state) => state.auth.userInfo);
  const [pLoading, setPLoading] = useState(false);
  const [couponData, setcouponData] = useState([]);
  const axios = useAxiosPrivate();

  const getCouponList = async () => {
    setPLoading(true);
    axios
      .get(FetchCouponsRoute)
      .then((res) => {
        console.log(res);
        setcouponData([...res?.data?.coupons]);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setPLoading(false);
      });
  };

  useEffect(() => {
    getCouponList();
  }, []);

  

  console.log(couponData);

  return (
    <>
      <div className="relative w-[360px] md:w-full overflow-x-auto sm:rounded-lg px-3">
        <table className="w-full  text-sm text-left text-gray-500 dark:text-gray-400">
          <tbody>
            {/* table heading */}

            {/* table heading end */}
            {couponData?.length > 0 ? (
              <>
                <tr className="text-base text-qgray whitespace-nowrap md:px-2 border-b default-border-bottom ">
                  <td className="py-4 block whitespace-nowrap text-center">
                    Coupon Name
                  </td>
                  <td className="py-4 whitespace-nowrap text-center">Discount %</td>
                  <td className="py-4 whitespace-nowrap text-center">
                    Expiry Date
                  </td>
                  
                </tr>
                {couponData?.map((item) => (
                  <>
                    <tr
                      key={item?._id}
                      className="bg-white border-b hover:bg-gray-50"
                    >
                      <td className="text-center py-4">
                        <span className="text-lg text-qgray font-medium">
                          {item?.couponName}
                        </span>
                      </td>
                      
                      <td className="text-center py-4 px-2">
                        <span className="text-base text-qblack whitespace-nowrap px-2 ">
                           {item?.couponValue}%
                        </span>
                      </td>

                      <td className="text-center py-4 px-2">
                        <span className="text-base text-qgray  whitespace-nowrap">
                          {new Date(
                            item?.expiryDate
                          ).toLocaleDateString('en-IN')}
                        </span>
                      </td>
                      
                    </tr>
                  </>
                ))}
              </>
            ) : (
              <div className="w-full bg-white  hover:bg-gray-50 text-center">
                <h1>No Coupons are available ..................</h1>
                {/* <Link to={"/"}>
                  <button className="mt-5 p-3 px-5 bg-qyellow rounded text-white">
                    Shop now
                  </button>
                </Link> */}
              </div>
            )}
          </tbody>
        </table>
      </div>
      {pLoading && <ReqLoader />}
    </>
  );
}

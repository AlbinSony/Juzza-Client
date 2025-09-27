import { useEffect, useState } from "react";
import { MdDeleteForever, MdPlaylistAdd } from "react-icons/md";
import {
  AddWhishToCart,
  DeleteWhish,
  GetWishlist,
} from "../../utils/TheEndPoints";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/AuthSlicer";
import { toast } from "react-toastify";
import ReqLoader from "../Loading/ReqLoader";

export default function ProductsTable({ className }) {
  const [data, setData] = useState();
  const [pLoading, setPLoading] = useState(false);
  const axios = useAxiosPrivate();
  const dispatch = useDispatch();

  const getData = async () => {
    await axios
      .get(GetWishlist)
      .then((res) => {
        setData(res?.data);
        dispatch(setUser(res?.data?.user));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  const addHandler = async (id) => {
    try {
      setPLoading(true);
      const response = await axios.post(`${AddWhishToCart}/${id}`);
      if (response.status === 200 || response.status === 201) {
        console.log(response.data);
        getData();
        dispatch(setUser(response?.data?.user));
        toast.success(response?.data?.msg);
      } else {
        toast.error(response?.data?.msg || "Something Went Wrong");
      }
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Something Went Wrong");
      console.error(error);
    } finally {
      setPLoading(false);
    }
  };

  const deleteHandler = async (id) => {
    try {
      setPLoading(true);
      const response = await axios.delete(`${DeleteWhish}/${id}`);
      if (response.status === 200 || response.status === 201) {
        console.log(response.data);
        getData();
        dispatch(setUser(response?.data?.user));
        toast.success(response?.data?.msg);
      } else {
        toast.error(response?.data?.msg || "Something Went Wrong");
      }
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Something Went Wrong");
      console.error(error);
    } finally {
      setPLoading(false);
    }
  };

  return (
    <div className={`w-full ${className || ""}`}>
      <div className="relative w-full overflow-x-auto border border-[#EDEDED]">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <tbody>
            {/* table heading */}
            <tr className="text-[13px] font-medium text-black bg-[#F6F6F6] whitespace-nowrap px-2 border-b default-border-bottom uppercase">
              <td className="py-4 pl-10 block whitespace-nowrap  w-[380px]">
                product
              </td>
              <td className="py-4 whitespace-nowrap text-center">weight</td>
              <td className="py-4 whitespace-nowrap text-center">price</td>
              <td className="py-4 whitespace-nowrap  text-center">total</td>
              <td className="py-4 whitespace-nowrap text-right w-[114px] block">
                Action
              </td>
            </tr>
            {/* table heading end */}
            {data?.productDetails?.map((items) => (
              <tr
                key={items?._id}
                className="bg-white border-b hover:bg-gray-50"
              >
                <td className="pl-10  py-4 ">
                  <div className="flex space-x-6 items-center">
                    <div className="w-[80px] h-[80px] overflow-hidden flex justify-center items-center border border-[#EDEDED]">
                      <img
                        src={`${items?.images[0]?.location}`}
                        alt="product"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <p className="font-medium text-[15px] text-qblack">
                        {items?.p_name}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="text-center py-4 px-2">
                  <div className=" flex justify-center items-center">
                    {items?.weight}
                  </div>
                </td>
                <td className="text-center py-4 px-2">
                  <div className="flex space-x-1 items-center justify-center">
                    <span className="text-[15px] font-normal">
                      Rs. {items?.price}
                    </span>
                  </div>
                </td>
                <td className="text-right py-4">
                  <div className="flex space-x-1 items-center justify-center">
                    <span className="text-[15px] font-normal">
                      Rs. {items?.finalPrice}
                    </span>
                  </div>
                </td>
                <td className="text-right py-4">
                  <div className="flex space-x-1 items-center justify-center gap-5">
                    <MdDeleteForever
                      onClick={() => deleteHandler(items?._id)}
                      size={30}
                      className="text-red-600 cursor-pointer"
                    />
                    <MdPlaylistAdd
                      onClick={() => addHandler(items?._id)}
                      size={30}
                      className="text-green-600 cursor-pointer"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pLoading && <ReqLoader />}
    </div>
  );
}

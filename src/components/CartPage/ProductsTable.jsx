import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { toast } from "react-toastify";
import { AddCartQuantity, DeleteCart } from "../../utils/TheEndPoints";
import { useSelector, useDispatch } from "react-redux";
import InputQuantityCom from "../Helpers/InputQuantityCom";
import ReqLoader from "../Loading/ReqLoader";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { setUser } from "../../redux/slices/AuthSlicer";

export default function ProductsTable({
  className,
  cartItems,
  setCartItems,
  total,
  setTotal,
  cartData,
  cb,
}) {
  const [pLoading, setPLoading] = useState(false);
  const user = useSelector((state) => state?.auth?.userInfo);
  const axios = useAxiosPrivate();
  const dispatch = useDispatch();

  

  // quantity onchange from child component
  const handleQuantityChange = (productId, newQuantity) => {
    const updatedCart = cartItems.map((item) =>
      item._id === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
  };
   

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + item.unitPrice * item.quantity;
    }, 0);
  };

  // Quantity Update from the child Component
  const QuantityUpdate = async (quantity,productId) => {
    setPLoading(true);
    console.log(quantity,productId)
    const data = { quantity };
    try {
      const response = await axios.post(
        `${AddCartQuantity}/${productId}`,
        data
      );
      console.log(response)
      cb();
      toast.success(response?.data?.msg);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.msg);
    } finally {
      setPLoading(false);
    }
  };

  useEffect(() => {
    const total = calculateTotal();
    setTotal(total);
  }, [cartItems]);

  const handleDelete = async (id) => {
    setPLoading(true);
    const cartDeleteData = { userId: user?._id };
    try {
      const response = await axios.post(`${DeleteCart}/${id}`, cartDeleteData);
      dispatch(setUser(response?.data?.user));
      cb();
      toast.success(response?.data?.msg);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.msg);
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
              <td className="py-4 pl-10 block whitespace-nowrap min-w-[300px]">
                product
              </td>
              <td className="py-4 whitespace-nowrap text-center">Weight</td>
              <td className="py-4 whitespace-nowrap text-center">price</td>
              <td className="py-4 whitespace-nowrap  text-center">quantity</td>
              <td className="py-4 whitespace-nowrap  text-center">total</td>
              <td className="py-4 whitespace-nowrap text-right w-[114px]"></td>
            </tr>
            {/* table heading end */}
            {cartItems.map((item) => {
             const cartIdData = cartData?.find(
                (items) => items?.productId === item?._id
              );
              return (
                <tr
                  key={item._id}
                  className="bg-white border-b hover:bg-gray-50"
                >
                  <td className="pl-10  py-4  w-[380px]">
                    <div className="flex space-x-6 items-center">
                      {item?.images?.length > 0 && (
                        <div className="w-[80px] h-[80px] overflow-hidden flex justify-center items-center border border-[#EDEDED]">
                          <img
                            src={`${item.images[0]?.location}`}
                            alt="product"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}

                      <div className="flex-1 flex flex-col">
                        <p className="font-medium text-[15px] text-qblack">
                          {item.p_name}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="text-center py-4 px-2">
                    <div className="flex space-x-1 items-center justify-center">
                      <span className="text-[15px] font-normal">
                        {item.weight}
                      </span>
                    </div>
                  </td>
                  <td className="text-center py-4 px-2">
                    <div className="flex space-x-1 items-center justify-center">
                      <span className="text-[15px] font-normal">
                        Rs.{item.unitPrice}
                      </span>
                    </div>
                  </td>
                  <td className=" py-4">
                    <div className="flex justify-center items-center">
                      <InputQuantityCom
                        productId={cartIdData?._id}
                        quantity={item.quantity}
                        onQuantityChange={handleQuantityChange}
                        setPLoading={setPLoading}
                        QuantityUpdate={QuantityUpdate}
                      />
                    </div>
                  </td>
                  <td className="text-right py-4">
                    <div className="flex space-x-1 items-center justify-center">
                      <span className="text-[15px] font-normal">
                        Rs.{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </td>
                  <td className="text-right py-4">
                    <div
                      onClick={() => handleDelete(item?._id)}
                      className="flex space-x-1 items-center justify-center cursor-pointer"
                    >
                      <IoClose />
                    </div>
                  </td>
                </tr>
              );
            })}
            <tr>
              <td colSpan="4" className="text-right pr-2 py-4">
                Total:
              </td>
              <td className="text-right py-4">Rs.{total}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
      {pLoading && <ReqLoader />}
    </div>
  );
}

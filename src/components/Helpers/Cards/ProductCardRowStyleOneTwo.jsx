import { Link } from "react-router-dom";
import Compair from "../icons/Compair";
import QuickViewIco from "../icons/QuickViewIco";
import ThinLove from "../icons/ThinLove";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import useAxiosPrivate from "../../../hooks/useAxiosPrivate";
import { AddCart, AddWishlist } from "../../../utils/TheEndPoints";
import { setUser } from "../../../redux/slices/AuthSlicer";
import { toast } from "react-toastify";
import { IoMdHeart } from "react-icons/io";
import { CiHeart } from "react-icons/ci";

export default function ProductCardRowStyleOneTwo({ className, datas }) {
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state?.auth?.userInfo);
  const axios = useAxiosPrivate();
  const dispatch = useDispatch();
  const addCartHandler = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${AddCart}/${datas?._id}`);
      dispatch(setUser(response?.data?.user));
      console.log(response);
      toast.success(response?.data?.msg);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const wishlistHandler = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${AddWishlist}/${datas?._id}`);
      dispatch(setUser(response?.data?.user));
      console.log(response);
      toast.success(response?.data?.msg);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const isProductInWishlist = user?.wishlist?.some(
    (item) => item.productId === datas?._id
  );

  return (
    <div
      data-aos="fade-left"
      className={`product-row-card-style-one-two w-full h-[250px] bg-white group relative overflow-hidden ${className || ""
        }`}
    >
      <div className="flex space-x-5 items-center w-full h-full p-[16px]">
        <div className="w-1/3 h-full">
          {(datas?.cover || datas?.images?.length > 0) && (
            <img
              src={datas?.cover?.location || datas?.images[0]?.location}
              alt=""
              className="w-full h-full object-cover"
            />
          )}

        </div>
        <div className="flex-1 flex flex-col justify-center h-full">
          <div>
            <Link to={`/single-product/${datas?._id}`}>
              <p className="title mb-2 sm:text-[20px] text-[15px] font-600 text-qblack leading-[24px] line-clamp-2 hover:text-primaryColor">
                {datas?.p_name}
              </p>
            </Link>
            <p className="price flex space-x-2 items-center  mb-2.5">
              <span className="offer-price text-qred font-600 sm:text-[24px] text-base">
                Rs. {datas.finalPrice}
              </span>
              <span className="main-price text-qgray line-through font-600 sm:text-[18px] text-base">
                Rs. {datas.price}
              </span>
            </p>
            <button
              onClick={addCartHandler}
              type="button"
              className="w-[116px] h-[40px]"
            >
              <span className="yellow-btn"> Add To Cart</span>
            </button>
          </div>
        </div>
      </div>
      {/* quick-access-btns */}
      <div className="quick-access-btns flex flex-col space-y-2 absolute group-hover:right-4 -right-10 top-[30px]  transition-all duration-300 ease-in-out">
        <Link to={`/single-product/${datas?._id}`}>
          <span className="w-10 h-10 flex justify-center items-center bg-primarygray rounded">
            <QuickViewIco />
          </span>
        </Link>
        <div>
          <span
            onClick={wishlistHandler}
            className="w-10 h-10 flex justify-center items-center bg-primarygray rounded"
          >
            {isProductInWishlist ? (
              <IoMdHeart size={30} className="text-red-600 cursor-pointer" />
            ) : (
              <CiHeart
                size={30}
                className="hover:text-red-600 cursor-pointer"
              />
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

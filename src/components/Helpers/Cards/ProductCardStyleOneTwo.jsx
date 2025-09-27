import { Link } from "react-router-dom";
import QuickViewIco from "../icons/QuickViewIco";
import { useDispatch, useSelector } from "react-redux";
import useAxiosPrivate from "../../../hooks/useAxiosPrivate";
import { toast } from "react-toastify";
import LoaderStyleOne from "../Loaders/LoaderStyleOne";
import { useState } from "react";
import { AddCart, AddWishlist } from "../../../utils/TheEndPoints";
import { setUser } from "../../../redux/slices/AuthSlicer";
import { CiHeart } from "react-icons/ci";
import { IoMdHeart } from "react-icons/io";

export default function ProductCardStyleOneTwo(props) {
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state?.auth?.userInfo);
  const data = props.datas;
  const dispatch = useDispatch();
  const axios = useAxiosPrivate();
  const addCartHandler = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${AddCart}/${data?._id}`);
      dispatch(setUser(response?.data?.user));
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
      const response = await axios.post(`${AddWishlist}/${data?._id}`);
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
    (item) => item.productId === data?._id
  );

  return (
    <div
      className="product-card-style-one-two w-full h-full bg-white relative group overflow-hidden"
      style={{ boxShadow: "0px 15px 64px 0px rgba(0, 0, 0, 0.05)" }}
    >
      {loading && LoaderStyleOne}
      <div className="product-card-img w-full h-[322px] object-fill">
        <Link to={`/single-product/${data?._id}`}>
        {(data?.cover || data?.images?.length > 0) && (
          <img
            src={data?.cover?.location || data?.images[0]?.location}
            alt=""
            className="w-full h-[360px] p-4 object-cover"
          />
        )}
        </Link>
        
      </div>

      <div className="product-card-details flex justify-center h-[102px] items-center  relative bg-white">
        {/* add to card button */}
        <div className="absolute w-[204px] h-[54px] left-[80px] -bottom-20 group-hover:bottom-[85px] transition-all duration-300 ease-in-out ">
          <button type="button" className="yellow-btn rounded">
            <div onClick={addCartHandler}>
              <span className="text-white">Add To Cart</span>
            </div>
          </button>
        </div>
        <div>
          <p className="title mb-2.5 text-[18px] font-600 text-center text-qblack leading-[24px] line-clamp-2 hover:text-primaryColor">
            {data?.p_name}
          </p>

          <div className="flex justify-center ">
            <div className="price">
              <span className="offer-price text-center text-qred font-600 text-[18px] mr-1 inline-block">
              Rs. {data?.finalPrice}
              </span>
              <span className="main-price text-qgray line-through font-600 text-center text-[18px]">
                Rs. {data?.price}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* quick-access-btns */}
      <div className="quick-access-btns flex flex-col space-y-2 absolute group-hover:right-[50px] -right-[50px] top-20  transition-all duration-300 ease-in-out">
      <Link to={`/single-product/${data?._id}`}>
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

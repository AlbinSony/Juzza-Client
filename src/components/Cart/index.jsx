import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";

export default function Cart({ className, type, cart }) {

const totalPrice = cart?.cartProducts?.reduce((acc, item)=>{
  return acc + (item.unitPrice * item.quantity)
},0)

  return (
    <>
      <div
        style={{ boxShadow: " 0px 15px 50px 0px rgba(0, 0, 0, 0.14)" }}
        className={`w-[300px] bg-white border-t-[3px] ${
          type === 3 ? "border-qh3-blue" : "cart-wrappwer"
        }  ${className || ""}`}
      >
        <div className="w-full h-full">
          <div className="product-items h-[310px] overflow-y-scroll">
            {cart?.cartProducts?.length > 0 ? (
              <>
                <ul className="p-2">
                  {cart?.cartProducts.map((items) => (
                    <li
                      key={items?._id}
                      className="w-full h-full flex relative border-2 border-primaryColor rounded-lg shadow-lg mb-1"
                    >
                      <div className="flex space-x-[6px] justify-center items-center px-4 my-[20px]">
                        {items?.images?.length > 0 && (
                          <div className="w-[65px] h-full">
                            <img
                              src={`${items?.images[0]?.location}`}
                              alt=""
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )}
                        <div className="flex-1 h-full flex flex-col justify-center ">
                          <p className="title mb-2 text-[13px] font-600 text-qblack leading-4 line-clamp-2 hover:text-blue-600">
                            Product : {items?.p_name}
                          </p>
                          <p className="title mb-2 text-[13px] font-600 text-qblack leading-4 line-clamp-2 hover:text-blue-600">
                            Quantity : {items?.quantity}
                          </p>

                          <p className="price">
                            <span className="offer-price text-qred font-600 text-[15px] ">
                              Rs. {items.unitPrice * items.quantity}
                            </span>
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="w-full px-4 mt-[20px] mb-[12px]">
                  <div className="h-[1px] bg-[#F0F1F3]"></div>
                </div>
                <div className="product-actions px-4 mb-[30px] ">
                  {/* <hr className="bg-black h-0.5 mb-2" /> */}
                  <div className="p-2 ">
                    <div className="total-equation flex justify-between items-center mb-[5px]">
                      <span className="text-[15px] font-500 text-qblack">
                        Total Price
                      </span>
                      <span className="text-[15px] font-500 text-qred ">
                        Rs. {totalPrice}
                      </span>
                    </div>

                    {/* <div className="total-equation flex justify-between items-center mb-[5px]">
                      <span className="text-[15px] font-500 text-qblack">
                        Discount
                      </span>
                      <span className="text-[15px] font-500 text-qred ">
                        Rs. {cart?.discount}
                      </span>
                    </div>

                    <div className="total-equation flex justify-between items-center mb-[28px]">
                      <span className="text-[15px] font-500 text-qblack">
                        Subtotal
                      </span>
                      <span className="text-[15px] font-500 text-qred ">
                        Rs. {cart?.payable}
                      </span>
                    </div> */}

                  </div>

                  <div className="product-action-btn">
                    <Link to="/cart">
                      <div className="gray-btn w-full h-[50px] mb-[10px] ">
                        <span>View Cart</span>
                      </div>
                    </Link>
                    <Link to="/checkout">
                      <div className="w-full h-[50px]">
                        <div className={type === 3 ? "blue-btn" : "yellow-btn"}>
                          <span className="text-sm">Checkout Now</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center  text-gray-400 mt-10">
                Cart Is Empty
              </div>
            )}
          </div>

          <div className="w-full px-4 mt-[20px]">
            <div className="h-[1px] bg-[#F0F1F3]"></div>
          </div>
          <div className="flex justify-center py-[15px]">
            <p className="text-[13px] font-500 text-qgray">
              Get Return within <span className="text-qblack">30 days</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

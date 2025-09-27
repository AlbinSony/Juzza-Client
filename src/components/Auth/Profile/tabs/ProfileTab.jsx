import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import InputCom from "../../../Helpers/InputCom";
import useAxiosPrivate from "../../../../hooks/useAxiosPrivate";
import ReqLoader from "../../../Loading/ReqLoader";
import { toast } from "react-toastify";
import { ProfileUpdate } from "../../../../utils/TheEndPoints";
import { setUser } from "../../../../redux/slices/AuthSlicer";
import { useNavigate } from "react-router-dom";

export default function ProfileTab() {
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.userInfo);
  const [pLoading, setPLoading] = useState(false);
  const axios = useAxiosPrivate();
  const dispatch = useDispatch();
  const [inputData, setInputdata] = useState({
    name: user?.name,
    email: user?.email,
    number: user?.number,
  });
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setInputdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitHandler = async () => {
    try {
      setPLoading(true);
      const response = await axios.post(ProfileUpdate, inputData);
      if (response.status === 200 || response.status === 201) {
        console.log(response.data);
        dispatch(setUser(response?.data?.user))
        toast.success(response?.data?.msg)
      } else {
        toast.error(response?.data?.msg || "Something Went Wrong");
      }
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Something Went Wrong");
      console.error(error);
    } finally {
      setPLoading(false);
    }
    window.scrollTo({
      top: 0,
    });
  };

  return (
    <>
      <div className="flex md:space-x-8">
        <div className="w-[570px] ">
          <div className="input-item flex flex-col md:flex-row md:space-x-2.5 mb-8">
            <div className="w-full md:w-1/2 h-full mb-2 md:mb-0">
              <InputCom
                label="Name*"
                placeholder="Name"
                type="text"
                inputClasses="h-[50px]"
                name="name"
                inputHandler={inputHandler}
                value={inputData?.name}
              />
            </div>
            <div className="w-full md:w-1/2 h-full">
              <InputCom
                label="Email*"
                placeholder="emial@gmail.com"
                type="email"
                inputClasses="h-[50px]"
                name="email"
                inputHandler={inputHandler}
                value={inputData?.email}
              />
            </div>
          </div>
          <div className="input-item flex space-x-2.5 mb-8">
            <div className="w-full md:w-1/2 h-full">
              <InputCom
                label="Phone Number*"
                placeholder="9876******"
                type="text"
                inputClasses="h-[50px]"
                name="number"
                inputHandler={inputHandler}
                value={inputData?.number}
              />
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="update-logo w-full mb-9">
            <h1 className="text-xl tracking-wide font-bold text-qblack flex items-center mb-2">
              Update Profile
              <span className="ml-1">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 0C4.47457 0 0 4.47791 0 10C0 15.5221 4.47791 20 10 20C15.5221 20 20 15.5221 20 10C19.9967 4.48126 15.5221 0.00669344 10 0ZM10 16.67C9.53815 16.67 9.16667 16.2985 9.16667 15.8367C9.16667 15.3748 9.53815 15.0033 10 15.0033C10.4618 15.0033 10.8333 15.3748 10.8333 15.8367C10.8333 16.2952 10.4618 16.67 10 16.67ZM11.6098 10.425C11.1078 10.7396 10.8132 11.2952 10.8333 11.8842V12.5033C10.8333 12.9652 10.4618 13.3367 10 13.3367C9.53815 13.3367 9.16667 12.9652 9.16667 12.5033V11.8842C9.14324 10.6861 9.76907 9.56827 10.8032 8.96586C11.4357 8.61781 11.7704 7.90161 11.6366 7.19545C11.5027 6.52276 10.9772 5.99732 10.3046 5.8668C9.40094 5.69946 8.5308 6.29853 8.36346 7.20214C8.34673 7.30254 8.33668 7.40295 8.33668 7.50335C8.33668 7.96519 7.9652 8.33668 7.50335 8.33668C7.0415 8.33668 6.67002 7.96519 6.67002 7.50335C6.67002 5.66265 8.16265 4.17001 10.0067 4.17001C11.8474 4.17001 13.34 5.66265 13.34 7.50669C13.3333 8.71821 12.674 9.83601 11.6098 10.425Z"
                    fill="#374557"
                    fillOpacity="0.6"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-sm text-qgraytwo mb-5 ">
              Profile of at least Size
              <span className="ml-1 text-qblack">300x300</span>. Gifs work too.
              <span className="ml-1 text-qblack">Max 5mb</span>.
            </p>
          </div>
        </div>
      </div>
      <div className="action-area flex space-x-4 items-center">
        <button
          type="button"
          onClick={() => navigate("/profile#dashboard")}
          className="text-sm text-qred font-semibold">
          Cancel
        </button>
        <button
          type="button"
          onClick={submitHandler}
          className="w-[164px] h-[50px] bg-qblack text-white text-sm"
        >
          Update Profile
        </button>
      </div>
      {pLoading && <ReqLoader />}
    </>
  );
}

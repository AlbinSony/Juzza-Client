import { useState, useEffect } from "react";
import InputCom from "../../Helpers/InputCom";
import Layout from "../../Partials/Layout";
import Thumbnail from "./Thumbnail";
import Axios from "../../../api/Axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  ChangePassword,
  LoginRoute,
  SendOtp,
  VerifyOtp,
} from "../../../utils/TheEndPoints";
import { toast } from "react-toastify";
import { setUser } from "../../../redux/slices/AuthSlicer";
import {
  setAccessToken,
  setRefreshToken,
} from "../../../redux/slices/TokenReducer";
import ReqLoader from "../../Loading/ReqLoader";

export default function ForgotPwd() {
  const [oldPass, setOldPass] = useState("hide-password");
  const [newPass, setNewPass] = useState("hide-password");
  const [loading, setLoading] = useState(false);
  const [confirmPass, setConfirmPass] = useState("hide-password");

  const showPassword = (value) => {
    const password = document.getElementById(`${value}`);
    if (value && value === "old_password") {
      if (password.type === "password") {
        password.type = "text";
        setOldPass("show-password");
      } else {
        password.type = "password";
        setOldPass("hide-password");
      }
    }
    if (value && value === "new_password") {
      if (password.type === "password") {
        password.type = "text";
        setNewPass("show-password");
      } else {
        password.type = "password";
        setNewPass("hide-password");
      }
    }
    if (value && value === "confirm_password") {
      if (password.type === "password") {
        password.type = "text";
        setConfirmPass("show-password");
      } else {
        password.type = "password";
        setConfirmPass("hide-password");
      }
    }
  };

  const [error, setError] = useState({});

  const [userInput, setUserInput] = useState({
    email: "",
    otp: "",
    password: "",
    confirm_password: "",
  });

  const [userId, setUserId] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.userInfo);

  const changeHandler = (e) => {
    setUserInput({
      ...userInput,
      [e.target.name]: e.target.value,
    });
  };

  const sendOTPFunc = async (e) => {
    e.preventDefault();

    if (!userInput.email.trim()) {
      return toast.error("email is required");
    } else if (!/\S+@\S+\.\S+/.test(userInput.email)) {
      return toast.error("email is not valid");
    }

    setLoading(true);
    await Axios.post(SendOtp, { email: userInput.email })
      .then((res) => {
        toast.success("OTP sent to your mail");
      })
      .catch((error) => {
        toast.error(error.response.data.msg);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const verifyOTPFunc = async (e) => {
    e.preventDefault();

    if (!userInput.otp.trim()) {
      return toast.error("Please enter the OTP");
    }

    await Axios.post(VerifyOtp, { otp: userInput.otp, email: userInput.email })
      .then((res) => {
        toast.success("Mail id verified");
        setUserId(res.data.userId);
      })
      .catch((error) => {
        toast.error(error.response.data.msg);
      });
  };

  const changePwdFunc = async (e) => {
    e.preventDefault();

    if (!userId) return toast.error("Verify your Mail Id");

    if (!userInput.password.trim()) {
      return toast.error("Password is required");
    } else if (userInput.password !== userInput.confirm_password) {
      return toast.error("Passwords doesn't match");
    } else if (
      userInput.password.length < 6 ||
      userInput.password.length > 20
    ) {
      return toast.error(
        "Password length should be between 6 to 20 characters"
      );
    }

    await Axios.post(ChangePassword, {
      password: userInput.password,
      userId: userId,
    })
      .then((res) => {
        toast.success(res.data.msg);
        navigate("/login");
      })
      .catch((error) => {
        toast.error(error.response.data.msg);
      });
  };

 

  return (
    <Layout childrenClasses="pt-0 pb-0">
      <div className="login-page-wrapper w-full py-10">
        <div className="container-x mx-auto">
          <div className="lg:flex items-center relative">
            <div className="lg:w-[572px] w-full h-[783px] bg-white flex flex-col justify-center sm:p-10 p-5 border border-[#E0E0E0]">
              <div className="w-full">
                <div className="title-area flex flex-col justify-center items-center relative text-center mb-7">
                  <h1 className="text-[34px] font-bold leading-[74px] text-qblack">
                    Forgot Password
                  </h1>
                  <div className="shape -mt-6">
                    <svg
                      width="172"
                      height="29"
                      viewBox="0 0 172 29"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 5.08742C17.6667 19.0972 30.5 31.1305 62.5 27.2693C110.617 21.4634 150 -10.09 171 5.08727"
                        stroke="#FFBB38"
                      />
                    </svg>
                  </div>
                </div>
                <div className="input-area">
                  <div className="input-item mb-5 flex items-end gap-4">
                    <InputCom
                      placeholder="example@email.com"
                      label="Email Address*"
                      name="email"
                      type="email"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />

                    <button
                      type="button"
                      onClick={sendOTPFunc}
                      className="black-btn text-sm text-white w-full h-[40px] font-semibold flex justify-center bg-purple items-center"
                    >
                      Send OTP
                    </button>
                  </div>

                  <div className="input-item mb-5 flex items-end gap-4">
                    <InputCom
                      placeholder=""
                      label="Enter OTP *"
                      name="otp"
                      type="otp"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />

                    <button
                      type="button"
                      onClick={verifyOTPFunc}
                      className="black-btn text-sm text-white w-full h-[40px] font-semibold flex justify-center bg-purple items-center"
                    >
                      Verify
                    </button>
                  </div>

                  <label
                    className={`input-label capitalize block  mb-2  text-qgray text-[13px] font-normal`}
                    htmlFor="password"
                  >
                    New Password
                  </label>
                  <div className="input-wrapper border border-[#E8E8E8] w-full  p-2 overflow-hidden relative mb-5">
                    <input
                      placeholder="● ● ● ● ● ●"
                      className="input-field placeholder:text-base text-bese text-dark-gray w-full h-full focus:ring-0 focus:outline-none px-5"
                      type="password"
                      name="password"
                      required
                      id="new_password"
                      onChange={changeHandler}
                    />
                    <div
                      className="absolute right-6 bottom-[17px] z-10 cursor-pointer top-2"
                      onClick={() => showPassword("new_password")}
                    >
                      {newPass === "show-password" ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      ) : (
                        <svg
                          width="25"
                          height="21"
                          viewBox="0 0 25 21"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M20.5483 16.3524C20.156 15.9557 19.7696 15.5605 19.3802 15.1683C18.7802 14.5653 18.1787 13.9638 17.5728 13.3667C17.4972 13.2911 17.4871 13.2388 17.5379 13.1415C19.3482 9.66037 17.2125 5.46008 13.3332 4.87747C12.1143 4.69441 10.9534 4.89636 9.85791 5.46299C9.78672 5.49931 9.73587 5.53563 9.65596 5.45572C8.88157 4.67262 8.10136 3.89678 7.32261 3.11803C7.30082 3.09624 7.28338 3.07154 7.24561 3.0265C7.5667 2.90591 7.8689 2.78387 8.17837 2.67926C10.0758 2.03563 12.0242 1.83513 14.0132 2.05161C18.879 2.58337 23.1752 5.85381 24.9768 10.3926C25 10.4522 25.0073 10.5379 24.9826 10.596C24.0484 12.8916 22.5955 14.792 20.6282 16.2986C20.6137 16.3117 20.5963 16.3219 20.5483 16.3524Z"
                            fill="#797979"
                          />
                          <path
                            d="M4.44163 4.65918C4.91528 5.13573 5.3773 5.6021 5.84222 6.06703C6.36962 6.59442 6.89703 7.12327 7.42733 7.64776C7.49853 7.7175 7.51015 7.7669 7.4622 7.85989C5.81462 11.0228 7.40118 14.873 10.801 15.9336C12.2829 16.3956 13.7271 16.2576 15.1161 15.5573C15.1626 15.534 15.2076 15.5093 15.2468 15.489C16.0735 16.3186 16.893 17.1424 17.724 17.9778C17.6862 17.9952 17.6383 18.0199 17.5874 18.0403C15.5069 18.8844 13.3493 19.1909 11.1162 18.9657C6.18511 18.4674 1.87 15.2275 0.02773 10.6364C0.000124928 10.5666 -0.0114982 10.4693 0.0146539 10.4039C0.941602 8.12286 2.38433 6.23411 4.33557 4.73328C4.36317 4.71003 4.39514 4.69114 4.44163 4.65918Z"
                            fill="#797979"
                          />
                          <path
                            d="M2.04297 1.0577C2.36406 0.732254 2.72292 0.370486 3.09051 0C9.71717 6.64695 16.3482 13.2968 22.9749 19.9438C22.645 20.2721 22.2833 20.631 21.9128 21C15.2905 14.3531 8.66237 7.70174 2.04297 1.0577Z"
                            fill="#797979"
                          />
                          <path
                            d="M13.5471 13.7324C12.655 14.071 11.1164 14.0158 10.0093 12.8433C9.16664 11.9512 8.80197 10.3283 9.27125 9.46387C10.698 10.8877 12.116 12.3028 13.5471 13.7324Z"
                            fill="#797979"
                          />
                          <path
                            d="M11.519 7.24656C12.3123 6.80779 13.9425 7.17247 14.8389 8.01369C16.0172 9.11933 16.071 10.6638 15.7528 11.4933C14.342 10.0797 12.9269 8.66022 11.519 7.24656Z"
                            fill="#797979"
                          />
                        </svg>
                      )}
                    </div>
                  </div>

                  <label
                    className={`input-label capitalize block  mb-2  text-qgray text-[13px] font-normal`}
                    htmlFor="confirm_password"
                  >
                    Confirm Password
                  </label>
                  <div className="input-wrapper border border-[#E8E8E8] w-full  p-2 overflow-hidden relative mb-5">
                    <input
                      placeholder="● ● ● ● ● ●"
                      className="input-field placeholder:text-base text-bese text-dark-gray w-full h-full focus:ring-0 focus:outline-none px-5"
                      type="password"
                      name="confirm_password"
                      required
                      id="confirm_password"
                      onChange={changeHandler}
                    />
                    <div
                      className="absolute right-6 bottom-[17px] z-10 cursor-pointer top-2"
                      onClick={() => showPassword("confirm_password")}
                    >
                      {confirmPass === "show-password" ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      ) : (
                        <svg
                          width="25"
                          height="21"
                          viewBox="0 0 25 21"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M20.5483 16.3524C20.156 15.9557 19.7696 15.5605 19.3802 15.1683C18.7802 14.5653 18.1787 13.9638 17.5728 13.3667C17.4972 13.2911 17.4871 13.2388 17.5379 13.1415C19.3482 9.66037 17.2125 5.46008 13.3332 4.87747C12.1143 4.69441 10.9534 4.89636 9.85791 5.46299C9.78672 5.49931 9.73587 5.53563 9.65596 5.45572C8.88157 4.67262 8.10136 3.89678 7.32261 3.11803C7.30082 3.09624 7.28338 3.07154 7.24561 3.0265C7.5667 2.90591 7.8689 2.78387 8.17837 2.67926C10.0758 2.03563 12.0242 1.83513 14.0132 2.05161C18.879 2.58337 23.1752 5.85381 24.9768 10.3926C25 10.4522 25.0073 10.5379 24.9826 10.596C24.0484 12.8916 22.5955 14.792 20.6282 16.2986C20.6137 16.3117 20.5963 16.3219 20.5483 16.3524Z"
                            fill="#797979"
                          />
                          <path
                            d="M4.44163 4.65918C4.91528 5.13573 5.3773 5.6021 5.84222 6.06703C6.36962 6.59442 6.89703 7.12327 7.42733 7.64776C7.49853 7.7175 7.51015 7.7669 7.4622 7.85989C5.81462 11.0228 7.40118 14.873 10.801 15.9336C12.2829 16.3956 13.7271 16.2576 15.1161 15.5573C15.1626 15.534 15.2076 15.5093 15.2468 15.489C16.0735 16.3186 16.893 17.1424 17.724 17.9778C17.6862 17.9952 17.6383 18.0199 17.5874 18.0403C15.5069 18.8844 13.3493 19.1909 11.1162 18.9657C6.18511 18.4674 1.87 15.2275 0.02773 10.6364C0.000124928 10.5666 -0.0114982 10.4693 0.0146539 10.4039C0.941602 8.12286 2.38433 6.23411 4.33557 4.73328C4.36317 4.71003 4.39514 4.69114 4.44163 4.65918Z"
                            fill="#797979"
                          />
                          <path
                            d="M2.04297 1.0577C2.36406 0.732254 2.72292 0.370486 3.09051 0C9.71717 6.64695 16.3482 13.2968 22.9749 19.9438C22.645 20.2721 22.2833 20.631 21.9128 21C15.2905 14.3531 8.66237 7.70174 2.04297 1.0577Z"
                            fill="#797979"
                          />
                          <path
                            d="M13.5471 13.7324C12.655 14.071 11.1164 14.0158 10.0093 12.8433C9.16664 11.9512 8.80197 10.3283 9.27125 9.46387C10.698 10.8877 12.116 12.3028 13.5471 13.7324Z"
                            fill="#797979"
                          />
                          <path
                            d="M11.519 7.24656C12.3123 6.80779 13.9425 7.17247 14.8389 8.01369C16.0172 9.11933 16.071 10.6638 15.7528 11.4933C14.342 10.0797 12.9269 8.66022 11.519 7.24656Z"
                            fill="#797979"
                          />
                        </svg>
                      )}
                    </div>
                  </div>

                  <div className="signin-area mb-3.5">
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={changePwdFunc}
                        className="black-btn mb-6 text-sm text-white w-full h-[50px] font-semibold flex justify-center bg-purple items-center"
                      >
                        Change Password
                      </button>
                    </div>
                  </div>
                  <div className="signup-area flex justify-center">
                    <p className="text-base text-qgraytwo font-normal">
                      Already have an Account?
                      <Link to="/login" className="ml-2 text-qblack">
                        Log In
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 lg:flex hidden transform scale-60 xl:scale-100   xl:justify-center ">
              <div
                className="absolute xl:-right-20 -right-[138px]"
                style={{ top: "calc(50% - 258px)" }}
              >
                <Thumbnail />
              </div>
            </div>
          </div>
        </div>
      </div>
      {loading && <ReqLoader />}
    </Layout>
  );
}

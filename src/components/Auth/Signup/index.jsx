import { useState } from "react";
import InputCom from "../../Helpers/InputCom";
import Layout from "../../Partials/Layout";
import Thumbnail from "./Thumbnail";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Axios from "../../../api/Axios";
import { CreateUser } from "../../../utils/TheEndPoints";
import { toast } from "react-toastify";
import OAuth from "../OAuth";

export default function Signup() {
  const [checked, setValue] = useState(false);
  const rememberMe = () => {
    setValue(!checked);
  };

  const [error, setError] = useState({});

  const [userInput, setUserInput] = useState({
    fname: "",
    lname: "",
    email: "",
    number: "",
    password: "",
    repassword: "",
  });

  const changeHandler = (e) => {
    setUserInput({
      ...userInput,
      [e.target.id]: e.target.value,
    });
  };

  const navigate = useNavigate()

  const submitHandler = async (e) => {

    e.preventDefault();
    try {
      const validationError = {};

      if (!userInput.fname.trim()) {
        validationError.fname = "First name is required";
        toast.error("First name is required");
        return;
      } else if (!/^[a-zA-Z]+$/.test(userInput.fname.trim())) {
        validationError.fname = "First name should only contain letters";
        toast.error("First name should only contain letters");
        return;
      }
  
      if (!userInput.lname.trim()) {
        validationError.lname = "Last name is required";
        toast.error("Last name is required");
        return;
      } else if (!/^[a-zA-Z]+$/.test(userInput.lname.trim())) {
        validationError.lname = "Last name should only contain letters";
        toast.error("Last name should only contain letters");
        return;
      }
  
      

      if (!userInput.email.trim()) {
        validationError.email = "email is required";
        toast.error("email is required")
        return

      } else if (!/\S+@\S+\.\S+/.test(userInput.email)) {
        validationError.email = "email is not valid";
        toast.error("email is not valid")
        return

      }

      if (!userInput.number || !/^\d{10}$/.test(userInput.number)) { 
        validationError.number = "Invalid phone number format. Please enter 10 digits.";
        toast.error("Invalid phone number format. Please enter 10 digits.");
        return;
      }

      if (!userInput.password.trim()) {
        validationError.password = "password is required";
        toast.error("password is required")
        return

      } else if (userInput.password.length < 6 || userInput.password.length > 20) {
        validationError.password = "Password should contain 6 to 20 characters";
        toast.error("Password should contain 6 to 20 characters");
        return

      } else if (userInput.password !== userInput.repassword) {
        validationError.password = "Passwords doesn't match";
        toast.error("Passwords doesn't match");
        return

      }
      setError(validationError);


      // Backend call for user Validation
      if (Object.keys(validationError).length === 0) {
        await Axios.post(CreateUser,
          {
            name: userInput?.fname + ' ' + userInput?.lname,
            email: userInput?.email,
            number: userInput?.number,
            password: userInput?.password,
          })
          .then((response) => {
            toast.success(response?.data?.msg);
            navigate('/login')
          })
          .catch((err) => {
            toast.error(err?.response?.data?.msg);
            console.log(err)
          })
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.msg);
    }
  }

  return (
    <Layout childrenClasses="pt-0 pb-0">
      <div className="login-page-wrapper w-full py-10">
        <div className="container-x mx-auto">
          <div className="lg:flex items-center relative">
            <div className="lg:w-[572px] w-full lg:h-[783px] bg-white flex flex-col justify-center sm:p-10 p-5 border border-[#E0E0E0]">
              <div className="w-full">
                <div className="title-area flex flex-col justify-center items-center relative text-center mb-7">
                  <h1 className="text-[34px] font-bold leading-[74px] text-qblack">
                    Create Account
                  </h1>
                  <div className="shape -mt-6">
                    <svg
                      width="354"
                      height="30"
                      viewBox="0 0 354 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 28.8027C17.6508 20.3626 63.9476 8.17089 113.509 17.8802C166.729 28.3062 341.329 42.704 353 1"
                        stroke="#FFBB38"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
                <div className="input-area">
                  <div className="flex sm:flex-row flex-col space-y-5 sm:space-y-0 sm:space-x-5 mb-5">
                    <InputCom
                      placeholder="First Name"
                      label="First Name*"
                      name="fname"
                      type="text"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />

                    <InputCom
                      placeholder="Last Name"
                      label="Last Name*"
                      name="lname"
                      type="text"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />
                  </div>
                  <div className="flex sm:flex-row flex-col space-y-5 sm:space-y-0 sm:space-x-5 mb-5">
                    <InputCom
                      placeholder="example@email.com"
                      label="Email Address*"
                      name="email"
                      type="email"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />

                    <InputCom
                      placeholder="0213*********"
                      label="Phone*"
                      name="number"
                      type="text"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />
                  </div>

                  <div className="flex sm:flex-row flex-col space-y-5 sm:space-y-0 sm:space-x-5 mb-5">
                    <InputCom
                      placeholder="● ● ● ● ● ●"
                      label="Password*"
                      name="password"
                      type="password"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />

                    <InputCom
                      placeholder="● ● ● ● ● ●"
                      label="Confirm Password*"
                      name="repassword"
                      type="password"
                      inputHandler={changeHandler}
                      inputClasses="h-[50px]"
                    />
                  </div>

                  {/* <div className="input-item mb-5">
                    <h6 className="input-label text-qgray capitalize text-[13px] font-normal block mb-2 ">
                      Country*
                    </h6>
                    <div className="w-full h-[50px] border border-[#EDEDED] px-5 flex justify-between items-center mb-2">
                      <span className="text-[13px] text-qgraytwo">
                        Select Country
                      </span>
                      <span>
                        <svg
                          width="11"
                          height="7"
                          viewBox="0 0 11 7"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5.4 6.8L0 1.4L1.4 0L5.4 4L9.4 0L10.8 1.4L5.4 6.8Z"
                            fill="#222222"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <div className="input-item mb-5">
                    <InputCom
                      placeholder="Your address Here"
                      label="Address*"
                      name="address"
                      type="text"
                      inputClasses="h-[50px]"
                    />
                  </div>
                  <div className="flex sm:flex-row flex-col space-y-5 sm:space-y-0 sm:space-x-5 mb-5">
                    <div className="w-1/2">
                      <h6 className="input-label text-qgray capitalize text-[13px] font-normal block mb-2 ">
                        Town / City*
                      </h6>
                      <div className="w-full h-[50px] border border-[#EDEDED] px-5 flex justify-between items-center mb-2">
                        <span className="text-[13px] text-qgraytwo">
                          Maiyami
                        </span>
                        <span>
                          <svg
                            width="11"
                            height="7"
                            viewBox="0 0 11 7"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M5.4 6.8L0 1.4L1.4 0L5.4 4L9.4 0L10.8 1.4L5.4 6.8Z"
                              fill="#222222"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="w-full h-[50px] mb-5 sm:mb-0">
                        <InputCom
                          label="Postcode / ZIP*"
                          inputClasses="w-full h-full"
                          type="text"
                          placeholder="00000"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="forgot-password-area mb-7">
                    <div className="remember-checkbox flex items-center space-x-2.5">
                      <button
                        onClick={rememberMe}
                        type="button"
                        className="w-5 h-5 text-qblack flex justify-center items-center border border-light-gray"
                      >
                        {checked && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </button>
                      <span
                        onClick={rememberMe}
                        className="text-base text-black"
                      >
                        I agree all
                        <span className="text-qblack">terms and conditions</span>
                        in Juza.
                      </span>
                    </div>
                  </div> */}

                  <div className="signin-area mb-3">
                    <div className="flex justify-center">
                      <button
                        onClick={submitHandler}
                        type="button"
                        className="black-btn text-sm text-white w-full h-[50px] font-semibold flex justify-center bg-purple 
                        items-center mb-6"
                      >
                        <span>Create Account</span>
                      </button>
                    </div>
                  </div>

                  <OAuth/>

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
            <div className="flex-1 lg:flex hidden transform scale-60 xl:scale-100   xl:justify-center">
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
    </Layout>
  );
}

import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const user = useSelector((state) => state?.auth?.userInfo);

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  
  return (
    <>
      <div className="welcome-msg w-full">
        <div>
          <p className="text-qblack text-lg">Hello, {user?.name}</p>
          <h1 className="font-bold text-[24px] text-qblack">
            Welcome to your Profile
          </h1>
        </div>
      </div>
      <div className="dashboard-info mt-8 flex justify-between items-center bg-primarygray px-10 md:px-7 py-7">
        <div className="">
          <p className="title text-[22px] font-semibold">
            Personal Information
          </p>
          <div className="mt-5">
            <table>
              <tbody className="flex flex-col">
                <tr className="inline-flex mb-5">
                  <td className="text-base text-qgraytwo w-[100px] block">
                    <div>Name:</div>
                  </td>
                  <td className="text-base text-qblack font-medium">
                    {user?.name}
                  </td>
                </tr>
                <tr className="inline-flex mb-5">
                  <td className="text-base text-qgraytwo w-[100px] block">
                    <div>Email:</div>
                  </td>
                  <td className="text-base text-qblack font-medium">
                    {user?.email}
                  </td>
                </tr>
                <tr className="inline-flex mb-5">
                  <td className="text-base text-qgraytwo w-[100px] block">
                    <div>Phone:</div>
                  </td>
                  <td className="text-base text-qblack font-medium">
                    {user?.number}
                  </td>
                </tr>
                <tr className="inline-flex mb-5">
                  <td className="text-base text-qgraytwo w-[100px] block">
                    <div>Address:</div>
                  </td>
                  <td className="text-base text-qblack font-medium">
                    {user?.address?.length > 0 ? user?.address[0]?.houseName : "Please Update Your Address"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="w-[1px] h-[164px] bg-[#E4E4E4]"></div>
      </div>
    </>
  );
}

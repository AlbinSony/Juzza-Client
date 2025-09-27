import Layout from "../Partials/Layout";
import PageTitle from "../Helpers/PageTitle";
import { useEffect } from "react";

const index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <Layout childrenClasses="pt-0 pb-0">
      <div className="terms-condition-page w-full bg-white pb-[30px]">
        <div className="w-full mb-[30px]">
          <PageTitle
            breadcrumb={[
              { name: "home", path: "/" },
              { name: "Shipping Policy", path: "shipping-policy" },
            ]}
            title="Shipping Policy & Delivery Policy"
          />
        </div>
        <div className="w-full">
          <div className="container-x mx-auto">
            <div className="content-item w-full mb-10">
              <h3 className="mb-2">Last updated: March 26, 2024</h3>
              <p className="text-[15px] text-qgraytwo leading-7">
                This Shipping & Delivery Policy is part of our Terms and
                Conditions (“Terms”) and should be therefore read alongside our
                main Terms: www.juzafoods.com/termsandconditions. <br /> Please
                carefully review our Shipping & Delivery Policy when purchasing
                our products. This policy will apply to any order you place with
                us.
              </p>
            </div>

            <div className="content-item w-full mb-10">
              <h2 className="text-[18px] font-medium text-qblack mb-5">
                1. WHAT ARE MY SHIPPING & DELIVERY OPTIONS?
              </h2>
              <p className="text-[15px] text-qgraytwo leading-7">
                We offer various shipping options. In some cases a third-party
                supplier may be managing our inventory and will be responsible
                for shipping your products.
              </p>
              <ul className="list-disc ml-5">
                <li className="text-[15px] text-qgraytwo leading-7">
                  Free Shipping: We offer free Standard shipping on Orders above
                  Rs. 1000
                </li>
                <li className="text-[15px] text-qgraytwo leading-7">
                  Expedited Shipping Fees: We also offer expedited shipping at
                  the following rates:
                  <ul className="list-disc ml-5">
                    <li>Standard: Rs 40</li>
                    <li>Express: Rs 100</li>
                  </ul>
                </li>
              </ul>
              <p className="text-[15px] text-qgraytwo leading-7">
                Our standard delivery service ensures your order will be
                delivered within 7 days, providing reliable shipping for those
                who prefer a flexible timeline. For those in need of expedited
                delivery, our express delivery option guarantees your order will
                arrive within just 3 days, perfect for when time is of the
                essence. No matter which option you choose, rest assured that
                your package will be handled with care and delivered promptly
                to your doorstep
              </p>
              <p className="text-[15px] text-qgraytwo leading-7">
                If you select an expedited shipping option, we will follow up
                after you have placed the order with any additional shipping
                information.
              </p>
              <p className="text-[15px] text-qgraytwo leading-7">
                All times and dates given for delivery of the products are given
                in good faith but are estimates only.
              </p>
            </div>

            <div className="content-item w-full mb-10">
              <h2 className="text-[18px] font-medium text-qblack mb-5">
                2. DO YOU DELIVER INTERNATIONALLY?
              </h2>
              <p className="text-[15px] text-qgraytwo leading-7 mb-10">
                We offer worldwide shipping. Free Standard shipping is not valid
                on international orders.
              </p>
              <p className="text-[15px] text-qgraytwo leading-7 mb-10">
                Please note, we may be subject to various rules and restrictions
                in relation to some international deliveries and you may be
                subject to additional taxes and duties over which we have no
                control. If such cases apply, you are responsible for complying
                with the laws applicable to the country where you live and will
                be responsible for any such additional costs or taxes.
              </p>
              <p className="text-[15px] text-qgraytwo leading-7 mb-10">
                If you have questions about returns, please review our Return
                Policy: juzafoods.com/returnpolicy.
              </p>
            </div>

            <div className="content-item w-full mb-10">
              <h2 className="text-[18px] font-medium text-qblack mb-5">
                3. HOW CAN YOU CONTACT US ABOUT THIS POLICY?
              </h2>
              <p className="text-[15px] text-qgraytwo leading-7">
                If you have any further questions or comments, you may contact
                us by:
              </p>
              <ul className="list-disc ml-5">
                <li className="text-[15px] text-qgraytwo leading-7">
                  Email: qmarktechnolabs@gmail.com
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default index;

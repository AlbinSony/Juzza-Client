import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./components/About";
import AllProductPage from "./components/AllProductPage";
import Login from "./components/Auth/Login/index";
import ForgotPwd from "./components/Auth/ForgotPwd/index";
import Profile from "./components/Auth/Profile";
import Signup from "./components/Auth/Signup";
import Blogs from "./components/Blogs";
import Blog from "./components/Blogs/Blog.jsx";
import CardPage from "./components/CartPage";
import CheakoutPage from "./components/CheakoutPage";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import FlashSale from "./components/FlashSale";
import FourZeroFour from "./components/FourZeroFour";
import HomeTwo from "./components/HomeTwo";
import Wishlist from "./components/Wishlist";
import TrackingOrder from "./components/TrackingOrder";
import SingleProductPage from "./components/SingleProductPage";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsCondition from "./components/TermsCondition/index";
import ShippingPolicy from "./components/ShippingPolicy/index.jsx";
import ReturnRefund from "./components/ReturnRefund/index.jsx";
import AuthProtector from "./protectors/AuthProtector.jsx";

const router = createBrowserRouter([
  { path: "/", element: <HomeTwo /> },
  { path: "/login", element: <Login /> },
  { path: "/forgot-password", element: <ForgotPwd/> },
  { path: "/signup", element: <Signup /> },
  { path: "/shop", element: <AllProductPage /> },
  { path: "/single-product/:p_id", element: <SingleProductPage /> },
  { path: "/cart", element: <CardPage /> },
  {
    path: "/checkout/:id?/:count?", element: (
      <AuthProtector>
        <CheakoutPage />
      </AuthProtector>
    )
  },
  { path: "/wishlist", element: <Wishlist /> },
  { path: "/flash-sale", element: <FlashSale /> },
  { path: "/about", element: <About /> },
  { path: "/blogs", element: <Blogs /> },
  { path: "/blogs/blog", element: <Blog /> },
  { path: "/contact", element: <Contact /> },
  { path: "/faq", element: <Faq /> },
  { path: "/tracking-order", element: <TrackingOrder /> },
  {
    path: "/profile", element: (
      <AuthProtector>
        <Profile />
      </AuthProtector>
    )
  },
  { path: "/privacy-policy", element: <PrivacyPolicy /> },
  { path: "/terms-condition", element: <TermsCondition /> },
  { path: "/return-refund", element: <ReturnRefund /> },
  { path: "/shipping-policy", element: <ShippingPolicy /> },
  { path: "*", element: <FourZeroFour /> },
]);

function Routers() {
  return <RouterProvider router={router} />;
}

export default Routers;

//  export const BaseUrl = "https://server.juzafoods.com"
//  export const BaseUrl = "https://server1.juzafoods.com"
// export const BaseUrl = "http://localhost:9000"
export const BaseUrl = "https://juzza-backend-virid.vercel.app/"

// GUEST User API
export const GetHomeData = "/api/get-home-data"

// Get Single Product Details
export const GetDetailedView = "/api/detailed-view"

export const GetCategories = "/api/category";

export const GetShopView = "/api/shop";

export const FetchProducts = "/api/fetch-products"


// POST
export const CreateUser = "/api/signup";

// GET
export const SearchProducts = "/api/search";

// POST
export const ProductFilter = "/api/product-filter";

// POST
export const ShopSort = "/api/shop-sort";

// POST
export const FilterRoute = "/api/filter";
export const AddCart = "/api/user/cart"; //=> productId
export const AddToCart = "/api/user/add-cart"; 
export const AddCartQuantity = "/api/user/cart/quantity-update";  //=>id
export const GetCart = "/api/user/cart"; 
export const DeleteCart = "/api/user/cart-delete";  //=>id

export const GetWishlist = "/api/user/wishlist"; 
export const AddWishlist = "/api/user/wishlist"; //=>productId

export const AddAddressRoute = "/api/user/profile/add-address"

// Authentication Routes

// POST
export const LoginRoute = "/api/auth/login";

// GET
export const LogoutRoute = "/api/auth/logout";

// GET
export const RefreshRoute = "/api/auth/refresh-token"



// USER API
export const ProfileUpdate = '/api/user/profile-update'
export const OrderList = '/api/user/profile/order' //=>user
export const OrderCancel = 'api/user/profile/order-cancel' //=>id
export const AddressList = '/api/user/profile/all-address' //=>user
export const AddWhishToCart= '/api/user/wishlist/cart' //=>product id
export const DeleteWhish= '/api/user/wishlist' //=>product id

// Validate Coupon
export const ValidateCoupon = "/api/user/coupons/validation"

export const GetCheckoutData = "/api/user/checkout-data"

export const PostCheckout = "/api/user/checkout";
export const BuyDirectCheckout = "/api/user/buy"; //:id/:count

export const SendOtp = "/api/send-otp"
export const VerifyOtp = "/api/verify-otp"
export const ChangePassword = "/api/change-password"

export const ContactUs = "/api/contact-us"

export const FetchCouponsRoute = '/api/user/coupon'

export const FetchProfile = '/api/user/profile';

export const googleAuthRoute = '/api/auth/google';



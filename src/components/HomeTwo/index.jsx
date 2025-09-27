import { GetHomeData } from "../../utils/TheEndPoints";
import { useEffect, useState } from "react";
import Layout from "../Partials/Layout";
import SectionStyleFour from "../Helpers/SectionStyleFour";
import SectionStyleThreeHomeTwo from "../Helpers/SectionStyleThreeHomeTwo";
import SectionStyleTwo from "../Helpers/SectionStyleTwoHomeTwo";
import ViewMoreTitle from "../Helpers/ViewMoreTitle";
import ProductsAds from "../Home/ProductsAds";
import Banner from "./Banner";
import CampaignCountDown from "./CampaignCountDown";
import axiosInstance from "../../api/Axios";
import Loading from "../Loading/Loading";

export default function HomeTwo() {
  const [loading, setLoading] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState();

  const getHomeData = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`${GetHomeData}`);
      setFeaturedProducts(response?.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getHomeData();
  }, []);

  return (
    <Layout>
      <Banner className="banner-wrapper mb-[46px]" />
      {loading ? (
        <div className=" h-[80vh] flex justify-center items-center">
          <Loading />
        </div>
      ) : (
        <SectionStyleThreeHomeTwo
          products={featuredProducts}
          showProducts={6}
          sectionTitle="Featured Products"
          seeMoreUrl="/shop"
          className="new-products mb-[60px]"
        />
      )}

      <CampaignCountDown className="mb-[60px]" lastDate="2024-10-04 4:00:00" />

      <ViewMoreTitle
        className="top-selling-product mb-[60px]"
        seeMoreUrl="/shop"
        categoryTitle="Top Selling Products"
      >
        {loading ? (
          <div className=" h-[80vh] flex justify-center items-center">
            <Loading />
          </div>
        ) : (
          <SectionStyleTwo products={featuredProducts} />
        )}
      </ViewMoreTitle>

      {loading ? (
        <div className=" h-[80vh] flex justify-center items-center">
          <Loading />
        </div>
      ) : (
        <SectionStyleThreeHomeTwo
          products={featuredProducts}
          showProducts={9}
          sectionTitle="New Arrivals"
          seeMoreUrl="/shop"
          className="new-arrivals mb-[60px]"
        />
      )}

      <ProductsAds
        sectionHeight="150"
        ads={[
          `${import.meta.env.VITE_PUBLIC_URL}/assets/images/banners/addBanner2.jpg`,
        ]}
        className="products-ads-section mb-[60px] object-cover"
      />

      {loading ? (
        <div className=" h-[80vh] flex justify-center items-center">
          <Loading />
        </div>
      ) : (
        <SectionStyleFour
          products={featuredProducts}
          sectionTitle="Popular Sales"
          seeMoreUrl="/shop"
          className="category-products mb-[60px]"
        />
      )}
    </Layout>
  );
}

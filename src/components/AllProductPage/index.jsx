import { useEffect, useState } from "react";
import BreadcrumbCom from "../BreadcrumbCom";
import ProductCardStyleOne from "../Helpers/Cards/ProductCardStyleOne";
import DataIteration from "../Helpers/DataIteration";
import Layout from "../Partials/Layout";
import ProductsFilter from "./ProductsFilter";
import Axios from "../../api/Axios";
import { FetchProducts, GetCategories } from "../../utils/TheEndPoints";
import { useLocation } from "react-router-dom";
import Empty from "../EmptyCardError/Empty";
import { RotatingLines } from "react-loader-spinner";

export default function AllProductPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get("q");
  const [loader, setLoader] = useState(false);

  const [filters, setFilter] = useState({});

  useEffect(() => {
    Axios.get(GetCategories)
      .then((res) => {
        const filterData = res?.data?.filter((items) => items?.isAvailable);

        const catNames = filterData?.map((item) => item.categoryName);

        const obj = {};
        catNames?.forEach((item) => (obj[item] = false));

        setFilter(obj);

        return obj;
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const [products, setProducts] = useState([]);

  const [wgtFilters, setWgtFilters] = useState({
    "600g": false,
    "1kg": false,
    "2kg": false,
  });

  const checkboxHandler = (e) => {
    const { name } = e.target;
    setFilter((prevState) => ({
      ...prevState,
      [name]: !prevState[name],
    }));
  };

  const wgtCheckboxHandler = (e) => {
    const { name } = e.target;
    setWgtFilters((prevState) => ({
      ...prevState,
      [name]: !prevState[name],
    }));
  };

  const [volume, setVolume] = useState({ min: 0, max: 10000 });

  const [storage, setStorage] = useState(null);

  const filterStorage = (value) => {
    setStorage(value);
  };

  const [filterToggle, setToggle] = useState(false);

  const getProducts = async () => {
    const categoryNames = Object.keys(filters).filter((key) => filters[key]);

    console.log(categoryNames)

    const weights = Object.keys(wgtFilters).filter((key) => wgtFilters[key]);
    setLoader(true);
    await Axios.get(FetchProducts, {
      params: {
        cats: categoryNames,
        min: volume.min,
        max: volume.max,
        weights: weights,
        search: query,
      },
    })
      .then((res) => {
        console.log(res);
        setProducts(res?.data?.product);
        setLoader(false);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoader(false);
      });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    getProducts();
  }, [filters, wgtFilters, query]);

  useEffect(() => {
    getProducts();
  }, [volume]);

  return (
    <>
      <Layout>
        <div className="products-page-wrapper w-full">
          <div className="container-x mx-auto">
            <BreadcrumbCom />
            <div className="w-full lg:flex lg:space-x-[30px]">
              <div className="lg:w-[270px]">
                <ProductsFilter
                  filterToggle={filterToggle}
                  filterToggleHandler={() => setToggle(!filterToggle)}
                  filters={filters}
                  wgtFilters={wgtFilters}
                  checkboxHandler={checkboxHandler}
                  wgtCheckboxHandler={wgtCheckboxHandler}
                  volume={volume}
                  volumeHandler={(value) =>
                    setVolume({ min: value[0], max: value[1] })
                  }
                  storage={storage}
                  filterstorage={filterStorage}
                  className="mb-[30px]"
                />
              </div>

              <div className="flex-1">
                {products?.length > 0 ? (
                  <div className="grid xl:grid-cols-3 sm:grid-cols-2 grid-cols-1  xl:gap-[30px] gap-5 mb-[40px]">
                    <DataIteration
                      datas={products}
                      startLength={0}
                      // endLength={6}
                    >
                      {({ datas }) => (
                        <div data-aos="fade-up" key={datas._id}>
                          <ProductCardStyleOne datas={datas} />
                        </div>
                      )}
                    </DataIteration>
                  </div>
                ) : products?.length <= 0 && loader === false  ? (
                  <div className="w-full h-full flex flex-col items-center justify-center ">
                    <h1 className="mb-5 text-xl font-bold">
                      No products available ...
                    </h1>
                    <Empty />
                  </div>
                ):("")}
              </div>
            </div>
          </div>
        </div>

        {loader && (
          <div className="w-screen h-screen fixed top-0 left-0 bg-black/60 z-40 flex items-center justify-center">
            <RotatingLines
              visible={true}
              height="96"
              width="96"
              color="grey"
              strokeWidth="5"
              animationDuration="0.75"
              ariaLabel="rotating-lines-loading"
              wrapperStyle={{}}
              wrapperClass=""
            />
          </div>
        )}
      </Layout>
    </>
  );
}

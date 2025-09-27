import { useEffect, useState } from "react";
import axiosInstance from "../../api/Axios";
import { GetCategories } from "../../utils/TheEndPoints";
import { icons } from "../../data/icon";
import { Link } from "react-router-dom";

export default function CategoriesSection() {
  const [category, setCategory] = useState([]);

  useEffect(() => {
    axiosInstance
      .get(GetCategories)
      .then((res) => {
        const filterData = res?.data.filter(
          (items) => !items?.isAvailable === false
        );
        setCategory(filterData);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);


  return (
    <>
      <div className="categories-section-wrapper w-full mt-10">
        <div className="container-x mx-auto">
          <div className="w-full categories-iems">
            <div className="grid xl:grid-cols-8 sm:grid-cols-4 grid-cols-2 gap-10 mb-[46px]">
              {category.length > 0 &&
                category.map((categoryItem) => {
                  const matchingIcon = icons.find(
                    (icon) => icon.name === categoryItem.categoryName
                  );

                  return (
                    
                    <Link to={`/shop?q=${categoryItem?._id}`}
                      key={categoryItem._id}
                      className="item w-full group cursor-pointer"
                    >
                      <div className="w-full flex justify-center">
                        <div className="w-[110px] h-[110px] rounded-full bg-[#EEF1F1] group-hover:bg-qh2-green mb-2.5 flex justify-center items-center">
                          {(matchingIcon || categoryItem?.image) ? (
                            <img
                              src={matchingIcon?.image || categoryItem?.image?.location}
                              alt="icon"
                              className="w-16 text-center"
                            />
                          ) : (
                            <div>Loading...</div> // Placeholder for loading state
                          )}
                        </div>
                      </div>
                      <div className="w-full flex justify-center">
                        <p className="text-base text-qblack whitespace-nowrap text-wrap text-center">
                          {categoryItem.categoryName}
                        </p>
                      </div>
                    </Link>

                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

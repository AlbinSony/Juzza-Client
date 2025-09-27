import RangeSlider from "react-range-slider-input";
import Checkbox from "../Helpers/Checkbox";

export default function ProductsFilter({
  filters,
  wgtFilters,
  checkboxHandler,
  wgtCheckboxHandler,
  volume,
  volumeHandler,
  storage,
  filterstorage,
  className,
  filterToggle,
  filterToggleHandler,
}) {


  return (
    <>
      <div
        className={`filter-widget w-full fixed lg:relative left-0 top-0 h-screen z-10 lg:h-auto overflow-y-scroll lg:overflow-y-auto bg-white px-[30px] pt-[40px] ${
          className || ""
        }  ${filterToggle ? "block" : "hidden lg:block"}`}
      >
        <div className="filter-subject-item pb-10 border-b border-qgray-border">
          <div className="subject-title mb-[30px]">
            <h1 className="text-black text-base font-500">
              Product categories
            </h1>
          </div>
          <div className="filter-items">
            <ul>
              {
                Object.keys(filters)?.map((item,i)=>(
                <li key={i} className="item flex justify-between items-center mb-5">
                  <div className="flex space-x-[14px] items-center">
                    <div>
                      <Checkbox
                        id={item}
                        name={item}
                        handleChange={(e) => checkboxHandler(e)}
                        checked={filters[item]}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={item}
                        className="text-xs font-black font-400 capitalize"
                      >
                      {item}
                      </label>
                    </div>
                  </div>
                  
                </li>

                ))
              }

              {/* <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="Arrowaroot"
                      name="Arrowaroot"
                      handleChange={(e) => checkboxHandler(e)}
                      checked={filters['Arrowaroot']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="Arrowaroot"
                      className="text-xs font-black font-400 capitalize"
                    >
                      Arrowaroot
                    </label>
                  </div>
                </div>
                
              </li>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="Masala Powder"
                      name="Masala Powder"
                      handleChange={(e) => checkboxHandler(e)}
                      checked={filters['Masala Powder']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="Masala Powder"
                      className="text-xs font-black font-400 capitalize"
                    >
                      Masala Powder
                    </label>
                  </div>
                </div>
                
              </li>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="Baby Food"
                      name="Baby Food"
                      handleChange={(e) => checkboxHandler(e)}
                      checked={filters['Baby Food']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="Baby Food"
                      className="text-xs font-black font-400 capitalize"
                    >
                      Baby Food
                    </label>
                  </div>
                </div>
                
              </li>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="Millets"
                      name="Millets"
                      handleChange={(e) => checkboxHandler(e)}
                      checked={filters['Millets']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="Millets"
                      className="text-xs font-black font-400 capitalize"
                    >
                      Millets
                    </label>
                  </div>
                </div>
                
              </li>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="Beauty And Herbals"
                      name="Beauty And Herbals"
                      handleChange={(e) => checkboxHandler(e)}
                      checked={filters['Beauty And Herbals']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="Beauty And Herbals"
                      className="text-xs font-black font-400 capitalize"
                    >
                      Beauty And Herbals
                    </label>
                  </div>
                </div>
                
              </li>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="Nadens (Traditional Items)"
                      name="Nadens (Traditional Items)"
                      handleChange={(e) => checkboxHandler(e)}
                      checked={filters['Nadens (Traditional Items)']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="Nadens (Traditional Items)"
                      className="text-xs font-black font-400 capitalize"
                    >
                      Nadens (Traditional Items)
                    </label>
                  </div>
                </div>
                
              </li> */}

            </ul>
          </div>
        </div>
        {/* <div className="filter-subject-item pb-10 border-b border-qgray-border mt-10">
          <div className="subject-title mb-[30px]">
            <h1 className="text-black text-base font-500">Price Range</h1>
          </div>
          <div className="price-range mb-5">
            <RangeSlider
              value={[volume.min, volume.max]}
              onInput={volumeHandler}
              min={100}
              max={1000}
            />
          </div>
          <p className="text-xs text-qblack font-400">
            Price: ₹{volume.min} - ₹{volume.max}
          </p>
        </div> */}

        {/* <div className="filter-subject-item pb-10 mt-10">
          <div className="subject-title mb-[30px]">
            <h1 className="text-black text-base font-500">Weights</h1>
          </div>
          <div className="filter-items">
            <ul>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="600g"
                      name="600g"
                      handleChange={(e) => wgtCheckboxHandler(e)}
                      checked={wgtFilters['600g']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="600g"
                      className="text-xs font-black font-400 capitalize"
                    >
                      600g
                    </label>
                  </div>
                </div>
              </li>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="1kg"
                      name="1kg"
                      handleChange={(e) => wgtCheckboxHandler(e)}
                      checked={wgtFilters['1kg']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="1kg"
                      className="text-xs font-black font-400 capitalize"
                    >
                      1kg
                    </label>
                  </div>
                </div>
              </li>
              <li className="item flex justify-between items-center mb-5">
                <div className="flex space-x-[14px] items-center">
                  <div>
                    <Checkbox
                      id="2kg"
                      name="2kg"
                      handleChange={(e) => wgtCheckboxHandler(e)}
                      checked={wgtFilters['2kg']}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="2kg"
                      className="text-xs font-black font-400 capitalize"
                    >
                      2kg
                    </label>
                  </div>
                </div>
              </li>

            </ul>
          </div>
        </div> */}

        
        <button
          onClick={filterToggleHandler}
          type="button"
          className="w-10 h-10 fixed top-5 right-5 z-50 rounded  lg:hidden flex justify-center items-center border border-qred text-qred"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </>
  );
}

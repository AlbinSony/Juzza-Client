import { Link } from "react-router-dom";
import ProductCardStyleOneTwo from "./Cards/ProductCardStyleOneTwo";
import DataIteration from "./DataIteration";
import ViewMoreTitle from "./ViewMoreTitle";

export default function SectionStyleThreeHomeTwo({
  className,
  sectionTitle,
  seeMoreUrl,
  products = [],
  showProducts,
}) {
  return (
    <div className={`section-style-one ${className || ""}`}>
      <ViewMoreTitle categoryTitle={sectionTitle} seeMoreUrl={seeMoreUrl}>
        <div className="products-section w-full">
          <div className="grid  lg:grid-cols-3 sm:grid-cols-2 grid-cols-1  gap-10">
            <DataIteration
              datas={products}
              startLength={0}
              endLength={products.length > showProducts ? showProducts : products.length}
            >
              {({ datas }) => (
                <div data-aos="fade-up" key={datas?._id} className="item">
                    <ProductCardStyleOneTwo datas={datas} />
                </div>
              )}
            </DataIteration>
          </div>
        </div>
      </ViewMoreTitle>
    </div>
  );
}

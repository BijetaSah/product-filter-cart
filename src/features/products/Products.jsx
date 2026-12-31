import { useQuery } from "@tanstack/react-query";
import ProductItem from "./ProductItem";
import { getCategory, getProductsData } from "../../services/apiProduct";

function Products({ onCartTogggleView }) {
  const { data: { products: productItems } = {} } = useQuery({
    queryKey: ["product"],
    queryFn: getProductsData,
  });
  const { data } = useQuery({
    queryKey: ["category"],
    queryFn: getCategory,
  });
  // console.log(productItems);
  console.log(data);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 lg:px-40 px-4">
      {productItems?.map((product) => (
        <ProductItem
          product={product}
          key={product.id}
          onToggleCartView={onCartTogggleView}
        />
      ))}
    </div>
    // <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:px-40 px-4">
    //   {products.map((product) => (
    //     <ProductItem
    //       product={product}
    //       key={product.id}
    //       onToggleCartView={onCartTogggleView}
    //     />
    //   ))}
    // </div>
  );
}

export default Products;

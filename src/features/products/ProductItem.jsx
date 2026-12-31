import { useDispatch, useSelector } from "react-redux";

import { formatCurrency } from "../../helpers";
import { addItem, getItemIsInCart } from "../cart/cartSlice";
import Button from "../../ui/Button";

function ProductItem({ product, onToggleCartView }) {
  const dispatch = useDispatch();
  const { thumbnail, title, price, category, id } = product;
  const isInCart = useSelector(getItemIsInCart(id));

  function handleAddToCart() {
    const quantity = 1;
    const newItem = {
      id,
      thumbnail,
      quantity,
      title,
      price,
      category,
      totalPrice: price * quantity,
    };

    dispatch(addItem(newItem));
  }

  return (
    <div className="shadow-lg rounded-xl flex flex-col bg-surface hover:translate-y-1 trasnition-translate duration-200 px-4 pb-4 ">
      <img
        src={thumbnail}
        alt={`Image of ${title}`}
        className="w-30 h-30 self-center py-2"
      />

      <div className="flex justify-between px-4 py-1">
        <h2 className="text-sm font-semibold">
          {title?.split(" ")?.slice(0, 4)?.join(" ")}
        </h2>
        {/* <span className="bg-indigo-50 text-indigo-600 text-sm px-4 py-1 lowercase rounded-full">
          {category}
        </span> */}
      </div>
      <p className="text-md font-bold text-dark px-4 py-1">
        {formatCurrency(price)}{" "}
      </p>

      {isInCart ? (
        <Button onClick={onToggleCartView} style={"text-sm"}>
          Go to cart
        </Button>
      ) : (
        <Button onClick={handleAddToCart}>Add to cart</Button>
      )}
    </div>
  );
}

export default ProductItem;

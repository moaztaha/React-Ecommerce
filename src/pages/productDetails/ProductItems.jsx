import { useContext } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";
import { CartContext } from "../../components/context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function ProductItems({ product }) {
  const { cartItems, addToCart, favItems, addToFav, removeFavItem } =
    useContext(CartContext);

  const isInCart = cartItems.some((i) => i.id === product.id);
const isInFav = favItems.some((i) => i.id === product.id);
  const navigate = useNavigate();

  const handleAddCart = () => {
    addToCart(product);

    toast.success(
      <div className="toast">
        <img src={product.images[0]} alt="" />

        <div className="toast-content">
          <strong>{product.title}</strong>
          <span>add To cart</span>
          <div>
            <button
              onClick={() => {
                navigate("/cart");
              }}
              className="toast-btn">
              View Cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 }
    );
  };

  const hanldeAddToFav = () => {
    if (isInFav) {
      removeFavItem(product.id);
      toast.error(
        <div className="toast">
          <img src={product.images[0]} alt="" />

          <div className="toast-content">
            <strong>{product.title}</strong>
            <span> Removed From Favorites </span>
            <div>
              <button
                onClick={() => {
                  navigate("/cart");
                }}
                className="toast-btn">
                View Favorites
              </button>
            </div>
          </div>
        </div>,
        { duration: 3500 }
      );
    } else {
      addToFav(product);

      toast.success(
        <div className="toast">
          <img src={product.images[0]} alt="" />

          <div className="toast-content">
            <strong>{product.title}</strong>
            <span> Add To Favorites </span>
            <div>
              <button
                onClick={() => {
                  navigate("/cart");
                }}
                className="toast-btn">
                View Favorites
              </button>
            </div>
          </div>
        </div>,
        { duration: 3500 }
      );
    }
  };

  return (
    <div className="details-item">
      <h1 className="name">{product.title}</h1>

      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>

      <p className="price">$ {product.price}</p>
      <h5>
        Availability: <span>{product.availabilityStatus}</span>
      </h5>
      <h5>
        Brand: <span>{product.brand}</span>
      </h5>
      <p>{product.description}</p>
      <h5 className="stock">
        <span>Hurry Up! Only {product.stock} products left in stock</span>
      </h5>

      <button
        onClick={handleAddCart}
        className={`btn ${isInCart ? "in-cart" : ""} `}>
        {isInCart ? "Item In Cart" : " Add To Cart "} <FaShoppingCart />
      </button>

      <div className="item-icons">
        <span
          className={`${isInFav ? "in-fav" : ""} `}
          onClick={hanldeAddToFav}>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default ProductItems;

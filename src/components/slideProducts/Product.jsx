import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown, FaShare, FaRegHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";

function Product({ item }) {
  const {
    cartItems,
    addToCart,
    removeCartItem,
    addToFav,
    favItems,
    removeFavItem,
  } = useContext(CartContext);

  const isInCart = cartItems.some((i) => i.id === item.id);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (isInCart) {
      removeCartItem(item.id);
      toast.error(
        <div className="toast">
          <img src={item.images[0]} alt="" />

          <div className="toast-content">
            <strong>{item.title}</strong>
            <span> Removed From Cart </span>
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
    } else {
      addToCart(item);

      toast.success(
        <div className="toast">
          <img src={item.images[0]} alt="" />

          <div className="toast-content">
            <strong>{item.title}</strong>
            <span> Add To Cart </span>
            <div>
              <button
                onClick={() => {
                  navigate("/cart");
                }}
                className="toast-btn">
                {" "}
                View Cart{" "}
              </button>
            </div>
          </div>
        </div>,
        { duration: 3500 }
      );
    }
  };

  const isInFav = favItems.some((i) => i && i.id === item.id);

  const hanldeAddToFav = () => {
    if (isInFav) {
      removeFavItem(item.id);
      toast.error(
        <div className="toast">
          <img src={item.images[0]} alt="" />

          <div className="toast-content">
            <strong>{item.title}</strong>
            <span> Removed From Favorites </span>
            <div>
              <button
                onClick={() => {
                  navigate("/favorite");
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
      addToFav(item);

      toast.success(
        <div className="toast">
          <img src={item.images[0]} alt="" />

          <div className="toast-content">
            <strong>{item.title}</strong>
            <span> Add To Favorites </span>
            <div>
              <button
                onClick={() => {
                  navigate("/favorite");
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
    <div className={`product ${isInCart ? "inCart" : ""}`}>
      <Link to={`/products/${item.id}`}>
        <span className="status-cart">
          {" "}
          <FaCheck /> in cart{" "}
        </span>

        <div className="img-product">
          <img src={item.images[0]} alt="" />
        </div>

        <p className="name-product">{item.title}</p>

        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>

        <p className="price">
          <span> ${item.price} </span>
        </p>
      </Link>

      <div className="icons">
        <span className="addtocart" onClick={handleAddToCart}>
          {" "}
          <FaCartArrowDown />{" "}
        </span>
        <span className={`  ${isInFav ? "in-fav" : ""}`} onClick={hanldeAddToFav}>
          <FaRegHeart />
        </span>
        <span>
          {" "}
          <FaShare />{" "}
        </span>
      </div>
    </div>
  );
}

export default Product;

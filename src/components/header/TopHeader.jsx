  import { Link } from "react-router-dom";
  import { FaRegHeart } from "react-icons/fa";
  import { TiShoppingCart } from "react-icons/ti";
  import "./header.css";
  import { useContext } from "react";
  import { CartContext } from "../context/CartContext";
  import SearchBar from "../SearchBar";

  export default function TopHeader() {
    const { cartItems, favItems } = useContext(CartContext);

    return (
      <div className="top-header">
        <div className="container">
          <Link to="/">
            <img src="/shopLogo.png" className="logo" />
          </Link>

          <SearchBar />

          <div className="header-icon">
            <div className="icon">
              <Link to="/favorite">
                <FaRegHeart />
                <span className="count">{favItems.length}</span>
              </Link>
            </div>

            <div className="icon">
              <Link to="/cart">
                <TiShoppingCart />
                <span className="count">{cartItems.length}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

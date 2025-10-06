import { useContext } from "react";
import { CartContext } from "../../components/context/CartContext";
import { FaTrashAlt } from "react-icons/fa";
import "./cart.css";
import PageTransition from "../../components/PageTransition";

function Cart() {
  const { cartItems, inCrease, deCrease, deleteCartItem } = useContext(CartContext);
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <PageTransition>
      <div className="checkout">
        <div className="order">
          <h1> Order Summary </h1>

          <div className="items">
            {cartItems.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              cartItems.map((item, index) => {
                return (
                  <div className="item-cart" key={index}>
                    <div className="item-div">
                      <img src={item.images[0]} alt="" />

                      <div className="content">
                        <h4>{item.title}</h4>
                        <p className="price-item">${item.price}</p>
                        <div className="quantity-contoller">
                          <button onClick={() => deCrease(item.id)}>-</button>
                          <span className="quantity">{item.quantity}</span>
                          <button onClick={() => inCrease(item.id)}>+</button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteCartItem(item.id)}
                      className="delete">
                      {" "}
                      <FaTrashAlt />{" "}
                    </button>
                  </div>
                );
              })
            )}
          </div>
          <div className="bottom-cart">
            <div className="total">
              <p>Total: </p>
              <span>{total.toFixed(2)}</span>
            </div>

            <div className="order-btn">
              <button className="place-order">Place Order</button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default Cart;

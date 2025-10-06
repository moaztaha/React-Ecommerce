import React, { createContext, useEffect, useState } from "react";
export const CartContext = createContext();

export default function CartProvider({ children }) {
  //==  CART ==//
  const [cartItems, setCartItems] = useState(() => {
    const savedcart = localStorage.getItem("cartItems");
    return savedcart ? JSON.parse(savedcart) : [];
  });

  const addToCart = (item) => {
    setCartItems((prevItems) => [...prevItems, { ...item, quantity: 1 }]);
  };

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const inCrease = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const deCrease = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeCartItem = (id) => {
    setCartItems((prev) => prev.filter((i) => i && i.id !== id));
  };

  const deleteCartItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  //== FAV ==//

  const [favItems, setFavItems] = useState(() => {
    const savedFavcart = localStorage.getItem("favItems");
    return savedFavcart ? JSON.parse(savedFavcart) : [];
  });

  const addToFav = (item) => {
    setFavItems((prev) => {
      if (prev.some((i) => i && i.id == item.id)) return prev;
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  useEffect(() => {
    localStorage.setItem("favItems", JSON.stringify(favItems));
  }, [favItems]);

  const removeFavItem = (id) => {
    setFavItems((prev) => prev.filter((i) => i && i.id !== id));
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeCartItem,
        inCrease,
        deCrease,
        deleteCartItem,
        favItems,
        addToFav,
        removeFavItem,

      }}>
      {children}
    </CartContext.Provider>
  );
}

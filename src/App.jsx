import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART LOGIC
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // ✅ REMOVE ITEM
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // ✅ UPDATE QUANTITY
  const updateQty = (id, qty) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: Number(qty) } : item
      )
    );
  };

  // 🔐 LOGIN FIRST
  if (!user) return <Login setUser={setUser} />;

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* 🏠 HOME */}
        <Route path="/" element={<Home addToCart={addToCart} />} />

        {/* 🛒 CART */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQty={updateQty}
            />
          }
        />

        {/* 🔁 REDIRECT */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
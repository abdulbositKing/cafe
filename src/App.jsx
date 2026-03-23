import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Komponentlarni import qilish
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Sahifalarni import qilish
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  // Savatcha holati (Global State)
  const [cart, setCart] = useState([]);

  // Savatchaga qo'shish funksiyasi
  const addToCart = (product) => {
    setCart([...cart, product]);
    // Bildirishnoma (ixtiyoriy)
    console.log(`${product.name} savatchaga qo'shildi`);
  };

  // Savatchadan o'chirish funksiyasi
  const removeFromCart = (productId) => {
    // Faqat bitta elementni o'chirish (agar bir xil taomdan bir nechta bo'lsa)
    const index = cart.findIndex((item) => item.id === productId);
    if (index !== -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  // Savatchani butunlay tozalash
  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <div className="app-container">
        {/* Navbar har doim tepada turadi */}
        <Navbar cartCount={cart.length} />

        {/* Sahifalar almashadigan qism */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu addToCart={addToCart} />} />
            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  onRemove={removeFromCart}
                  onClear={clearCart}
                />
              }
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Footer har doim pastda turadi */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;

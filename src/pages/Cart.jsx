import React from "react";
import CartItem from "../components/CartItem";
import Button from "../components/Button";
import "./Cart.css";

function Cart({ cart, onRemove, onClear }) {
  // Jami summani hisoblash
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // Savatcha bo'sh bo'lsa ko'rsatiladigan qism
  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Savatchangiz hozircha bo'sh 🛒</h2>
        <p>Menyu bo'limiga o'tib, mazali taomlar tanlang!</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Savatchangiz</h1>

      <div className="cart-container">
        {/* Tanlangan taomlar ro'yxati */}
        <div className="cart-items-list">
          {cart.map((item, index) => (
            <CartItem key={index} item={item} onRemove={onRemove} />
          ))}

          <div className="cart-actions">
            <Button variant="danger" size="sm" onClick={onClear}>
              Savatchani tozalash
            </Button>
          </div>
        </div>

        {/* Buyurtma hisob-kitobi (Checkout) */}
        <div className="cart-summary">
          <h3>Buyurtma tafsiloti</h3>
          <div className="summary-row">
            <span>Taomlar soni:</span>
            <span>{cart.length} ta</span>
          </div>
          <div className="summary-row total">
            <span>Jami summa:</span>
            <span>{totalPrice.toLocaleString()} so'm</span>
          </div>

          <Button
            variant="success"
            size="lg"
            onClick={() => alert("Buyurtmangiz qabul qilindi!")}
          >
            Buyurtma berish
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Cart;

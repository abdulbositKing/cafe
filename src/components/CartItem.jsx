import React from "react";
import "./CartItem.css";

function CartItem({ item, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <img src={item.image} alt={item.name} className="cart-item-img" />
        <div>
          <h4>{item.name}</h4>
          <p>{item.price.toLocaleString()} so'm</p>
        </div>
      </div>

      <div className="cart-item-actions">
        {/* Agar sonini ko'paytirmoqchi bo'lsangiz, bu yerga +/- tugmalarini ham qo'shish mumkin */}
        <span className="item-qty">1 ta</span>
        <button className="remove-btn" onClick={() => onRemove(item.id)}>
          O'chirish
        </button>
      </div>
    </div>
  );
}

export default CartItem;

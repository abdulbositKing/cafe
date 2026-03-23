import React from 'react';
import './FoodCard.css'; // Stillar uchun alohida fayl

function FoodCard({ food, onAdd }) {
  return (
    <div className="food-card">
      <div className="food-image">
        <img src={food.image} alt={food.name} />
        <span className="category-tag">{food.category}</span>
      </div>
      
      <div className="food-info">
        <h3>{food.name}</h3>
        <p className="description">{food.description || "Mazali va yangi tayyorlangan taom."}</p>
        
        <div className="food-footer">
          <span className="price">{food.price.toLocaleString()} so'm</span>
          <button className="add-btn" onClick={() => onAdd(food)}>
            + Qo'shish
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;

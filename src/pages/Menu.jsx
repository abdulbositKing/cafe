import React, { useState } from "react";
import { foods } from "../data/foods"; // Ma'lumotlarni import qilamiz
import FoodCard from "../components/FoodCard"; // Kartochkani import qilamiz
import "./Menu.css";

function Menu({ addToCart }) {
  const [category, setCategory] = useState("Hammasi");

  // Kategoriyalarni filtr qilish
  const filteredFoods =
    category === "Hammasi"
      ? foods
      : foods.filter((item) => item.category === category);

  // Takrorlanmas kategoriyalar ro'yxatini olish
  const categories = [
    "Hammasi",
    ...new Set(foods.map((item) => item.category)),
  ];

  return (
    <div className="menu-page">
      <h1 className="menu-title">Bizning Taomlar</h1>

      {/* Filter tugmalari */}
      <div className="filter-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Taomlar ro'yxati */}
      <div className="food-list">
        {filteredFoods.map((food) => (
          <FoodCard key={food.id} food={food} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Menu;

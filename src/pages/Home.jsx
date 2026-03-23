import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      {/* 1. Hero Section - Asosiy qism */}
      <section className="hero">
        <div className="hero-content">
          <h1>Haqiqiy ta'm, unutilmas lahzalar!</h1>
          <p>
            Toshkentning qoq markazidagi eng shinam kafe. Bizda har bir taom
            mehr bilan tayyorlanadi.
          </p>
          <Link to="/menu">
            <Button variant="primary" size="lg">
              Menyuni ko'rish
            </Button>
          </Link>
        </div>
      </section>

      {/* 2. Features Section - Afzalliklar */}
      <section className="features">
        <div className="feature-card">
          <div className="icon">🥗</div>
          <h3>Sifatli mahsulotlar</h3>
          <p>Faqatgina yangi va tabiiy mahsulotlardan foydalanamiz.</p>
        </div>
        <div className="feature-card">
          <div className="icon">👨‍🍳</div>
          <h3>Mohir oshpazlar</h3>
          <p>
            Tajribali oshpazlarimiz siz uchun eng sara taomlarni tayyorlaydi.
          </p>
        </div>
        <div className="feature-card">
          <div className="icon">🚚</div>
          <h3>Tezkor yetkazish</h3>
          <p>Buyurtmangizni issiq holida manzilingizga yetkazib beramiz.</p>
        </div>
      </section>

      {/* 3. CTA - Harakatga chorlov */}
      <section className="cta-section">
        <h2>Bugun nima yeymiz?</h2>
        <p>Hoziroq buyurtma bering va keshbekka ega bo'ling!</p>
        <Link to="/menu">
          <Button variant="secondary" size="md">
            Hozir buyurtma berish
          </Button>
        </Link>
      </section>
    </div>
  );
}

export default Home;

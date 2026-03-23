import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2>Voy! Sahifa topilmadi</h2>
        <p>
          Siz qidirayotgan sahifa mavjud emas yoki o'chirib tashlangan bo'lishi
          mumkin.
        </p>

        <Link to="/">
          <Button variant="primary" size="lg">
            Asosiy sahifaga qaytish
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;

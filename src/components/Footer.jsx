import React from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Kafe haqida qisqacha */}
        <div className="footer-section">
          <h3 className="footer-logo">Gourmet Cafe</h3>
          <p>
            Eng mazali taomlar va shinam muhit faqat bizda. Tashrifingizdan
            mamnunmiz!
          </p>
        </div>

        {/* Ish vaqti */}
        <div className="footer-section">
          <h4>Ish vaqti</h4>
          <p>Dushanba - Juma: 09:00 - 22:00</p>
          <p>Shanba - Yakshanba: 10:00 - 23:00</p>
        </div>

        {/* Aloqa */}
        <div className="footer-section">
          <h4>Bog'lanish</h4>
          <p>📍 Toshkent sh., Amir Temur ko'chasi, 12-uy</p>
          <p>📞 +998 90 123 45 67</p>
          <div className="social-links">
            <a href="#">Instagram</a>
            <a href="#">Telegram</a>
            <a href="#">Facebook</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Gourmet Cafe. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
}

export default Footer;

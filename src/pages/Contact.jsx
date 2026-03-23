import React, { useState } from "react";
import Button from "../components/Button";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Rahmat, ${formData.name}! Xabaringiz qabul qilindi.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      <h1>Biz bilan bog'laning</h1>

      <div className="contact-container">
        {/* Kontakt Ma'lumotlari */}
        <div className="contact-info">
          <div className="info-card">
            <h4>Manzilimiz</h4>
            <p>📍 Toshkent sh., Chilonzor tumani, 1-mavze, 25-uy</p>
          </div>
          <div className="info-card">
            <h4>Telefon</h4>
            <p>📞 +998 90 123 45 67</p>
            <p>📞 +998 71 200 00 00</p>
          </div>
          <div className="info-card">
            <h4>Elektron pochta</h4>
            <p>📧 info@gourmetcafe.uz</p>
          </div>
        </div>

        {/* Aloqa Formasi */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Xabar qoldiring</h3>
          <input
            type="text"
            placeholder="Ismingiz"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email manzilingiz"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <textarea
            placeholder="Xabaringizni yozing..."
            rows="5"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
          ></textarea>
          <Button variant="primary" size="lg" type="submit">
            Yuborish
          </Button>
        </form>
      </div>

      {/* Xarita qismi (Placeholder sifatida) */}
      <div className="map-placeholder">
        <h3>Bizning joylashuvimiz</h3>
        <div className="fake-map">
          {/* Bu yerga Google Maps iframe qo'shish mumkin */}
          <p>Xarita bu yerda yuklanadi...</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;

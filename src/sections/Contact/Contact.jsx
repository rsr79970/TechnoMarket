// src/sections/Contact/Contact.jsx
import React, { useState } from "react";
import "./Contact.css";
import { toast } from "react-toastify";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.warning("⚠️ Заполните все поля");
      return;
    }

    setSending(true);
    try {
      await new Promise((res) => setTimeout(res, 1500));
      toast.success("✅ Сообщение отправлено!");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("❌ Ошибка отправки");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-card">
        <h1>📩 Связаться с TechnoMarket</h1>
        <p className="subtitle">
          Напишите нам — и мы ответим в ближайшее время.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="input-group">
            <label htmlFor="name">Имя</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Введите ваше имя"
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@mail.com"
            />
          </div>

          <div className="input-group">
            <label htmlFor="message">Сообщение</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Введите ваше сообщение..."
              rows="5"
            />
          </div>

          <button type="submit" className="send-btn" disabled={sending}>
            {sending ? "Отправка..." : "Отправить 💌"}
          </button>
        </form>

        <div className="contact-info">
          <h3>📞 Контакты</h3>
          <p>📧 support@technomarket.com</p>
          <p>📍 Ташкент, Узбекистан</p>
          <p>📱 +998 (90) 123-45-67</p>
        </div>
      </div>
      <div className="wave-footer">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,64 C300,120 900,0 1200,80 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </div>
  );
}

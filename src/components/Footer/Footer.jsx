import "./Footer.css";
import React from "react";

export default function Footer({ dark }) {
  return (
    <footer className={`footer ${dark ? "dark" : "light"}`}>
      <div className="footer-wrapper">
        <div className="footer-top">
          {/* Левая часть */}
          <div className="footer-about">
            <h3 className="footer-logo">⚙️ ТехноМаркет</h3>
            <p className="footer-text">
              ТехноМаркет — ваш надёжный источник электроники, гаджетов и аксессуаров.
              Мы объединяем инновации, качество и доступные цены.
            </p>
            <div className="footer-socials">
              <a href="https://t.me">💬</a>
              <a href="https://instagram.com">📸</a>
              <a href="https://youtube.com">▶️</a>
              <a href="https://facebook.com">🌐</a>
            </div>
          </div>

          {/* Правая часть */}
          <div className="footer-links">
            <div className="footer-column">
              <h4>Навигация</h4>
              <ul>
                <li><a href="/catalog">Каталог</a></li>
                <li><a href="/favorites">Избранное</a></li>
                <li><a href="/cart">Корзина</a></li>
                <li><a href="/contact">Контакты</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Категории</h4>
              <ul>
                <li>📱 Смартфоны</li>
                <li>💻 Ноутбуки</li>
                <li>🎧 Аудио</li>
                <li>🏠 Умный дом</li>
                <li>🖥️ Компьютеры</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Поддержка</h4>
              <ul>
                <li><a href="mailto:support@technomarket.com">📧 support@technomarket.com</a></li>
                <li><a href="/delivery">🚚 Доставка и оплата</a></li>
                <li><a href="/warranty">🧾 Гарантия</a></li>
                <li><a href="/privacy">🔒 Конфиденциальность</a></li>
                <li><a href="/terms">📋 Условия</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Нижняя часть */}
        <div className="footer-bottom">
          <p>© 2025 ТехноМаркет. Все права защищены.</p>
          <p>Сделано с ⚡ любовью к технологиям</p>
          <div className="footer-status">
            <span>Версия 1.0</span>
            <div className="footer-online">
              <span className="dot"></span>
              <span>Онлайн</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
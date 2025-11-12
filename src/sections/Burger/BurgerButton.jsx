import React from "react";
import './Burger.css'

export default function BurgerButton({ open, onClick }) {
  return (
    <button
      className={`burger-button ${open ? "open" : ""}`}
      onClick={onClick}
      aria-label={open ? "Закрыть меню" : "Открыть меню"}
    >
      <div className="burger-icon">
        <span className="burger-line top"></span>
        <span className="burger-line middle"></span>
        <span className="burger-line bottom"></span>
      </div>
    </button>
  );
}

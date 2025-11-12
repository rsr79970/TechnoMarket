import React, { useEffect, useRef, useState } from "react";
import './Burger.css'


export default function Sidebar({
  open,
  onClose,
  categories,
  onSelectCategory,
}) {
  const ref = useRef();

  useEffect(() => {
    function handleClick(e) {
      if (open && ref.current && !ref.current.contains(e.target)) onClose();
    }
    function handleKey(e) {
      if (e.key === "Escape" && open) onClose();
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`sidebar-overlay ${open ? "" : "hidden"}`}/>

      <aside ref={ref} className={`sidebar ${open ? "open" : ""}` }>
        <div className="sidebar-header">
          <h3 className="sidebar-title">Категории</h3>
          <button className="Close" onClick={onClose}>Закрыть</button>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {categories.map((cat) => (
              <li key={cat.id}>
                <button 
                  onClick={() => {
                    onSelectCategory?.(cat);
                    onClose();
                  }}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

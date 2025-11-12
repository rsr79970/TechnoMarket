import React, { useState } from "react";
import BurgerButton from "./BurgerButton";
import Sidebar from "./Sidebar";
import categories from "../../data/categories"  
import './Burger.css'

export default function Burger() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <header
        style={{ padding: "1rem", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}
      >
        <BurgerButton open={open} onClick={() => setOpen(!open)} />
      </header>

      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
        categories={categories}
        onSelectCategory={setSelected}
        
      />
    </div>
  );
}

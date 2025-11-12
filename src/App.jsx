import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import { useState, useEffect } from "react";
import "./App.css";
import BtnToTop from "./components/Button/BtnToTop";
import Home from "./sections/catalog/Home";
import Product from "./sections/Products/Product";
import LikedProducts from "./sections/Products/Like/Like";
import Contact from "./sections/Contact/Contact";
import Cart from "./sections/Cart/Cart";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminPage from "./admin-page/AdminPage";
import Auth from "./Login/Auth";
import ProductDetails from "./sections/Products/ProductDetails";
import { useAuth, AuthProvider } from "./components/context/AuthContext";

const AppContent = () => {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");


  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
  }, [dark]);

  return (
    <div className={`app ${dark ? "dark" : "light"}`}>
      {/* 🌗 Переключатель темы */}
      <div className="header-controls">
        <label className="theme-toggle-container">
          <input
            type="checkbox"
            className="theme-checkbox"
            checked={dark}
            onChange={toggleTheme}
          />
          <span className="slider" />
        </label>
      </div>

      <ToastContainer position="top-right" autoClose={2500} theme="colored" />

      <Routes>
        <Route path="/" element={<Home dark={dark} />} />
        <Route path="/product" element={<Product dark={dark} />} />
        <Route path="/product/:id" element={<ProductDetails dark={dark} />} />
        <Route path="/liked" element={<LikedProducts dark={dark} />} />
        <Route path="/contact" element={<Contact dark={dark} />} />
        <Route path="/cart" element={<Cart dark={dark} />} />
        <Route path="/admin" element={<AdminPage dark={dark}  />} />
        <Route path="/login" element={<Auth />} />
      </Routes>

      <BtnToTop />
      <Footer dark={dark} />
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <AppContent  />
  </AuthProvider>
);

export default App;
import "./Home.css";
import Product from "../Products/Product";
import Swiper from "../../components/Swiper/Swiper";
import Filter from "../Filter/Filter";
import { useAuth } from "../../components/context/AuthContext";

export default function Home() {
  const { user, logout } = useAuth();
  return (
    <div className="Home">
      {/* 👤 Кнопка Login / имя пользователя */}
      {user ? (
        <button className="login-btn" onClick={logout}>
          Привет, {user.name} (Выйти)
        </button>
      ) : (
        <button
          className="login-btn"
          onClick={() => (window.location.href = "/login")}
        >
          Войти
        </button>
      )}
      <Swiper />
      <Filter />
      <Product />
    </div>
  );
}
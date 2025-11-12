import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Auth.css";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { useAuth } from "../components/context/AuthContext";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  // 🧠 Авторизация по email / password
  const handleLogin = (e) => {
    e.preventDefault();

    // Проверяем админа
    if (email === "rsr79970@gmail.com" && password === "admin123") {
      toast.success("Добро пожаловать, Админ 👑");
      login(email, password, "admin");
      localStorage.setItem("isAuth", true);
      navigate("/admin");
      return;
    }

    // Клиент (обычный)
    const result = login(email, password, "client");
    if (result.success) {
      toast.success("Добро пожаловать, клиент 👋");
      navigate("/");
    } else {
      toast.error("Неверный email или пароль ❌");
    }
  };

  // ⚙️ Социальные входы (демо)
  const handleSocialLogin = (provider) => {
    toast.success(`Успешный вход через ${provider} ✅`);
    login(`${provider.toLowerCase()}@techmarket.com`, "social", "client");
    navigate("/");
  };

  return (
    <div className="auth-container dark-theme">
      <div className="auth-card">
        <h2 className="auth-title">Вход в Tech Market</h2>

        <form className="auth-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Введите email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="auth-btn" type="submit">
            Войти
          </button>
        </form>

        <div className="divider">или</div>

        <div className="social-login">
          <button className="google" onClick={() => handleSocialLogin("Google")}>
            <FcGoogle size={22} /> Войти через Google
          </button>
          <button className="github" onClick={() => handleSocialLogin("GitHub")}>
            <FaGithub size={22} /> Войти через GitHub
          </button>
        </div>

        <p className="hint">
          👑 <b>Админ:</b> rsr79970@gmail.com <br /> 🔑 <b>Пароль:</b> admin123
        </p>
      </div>
    </div>
  );
}

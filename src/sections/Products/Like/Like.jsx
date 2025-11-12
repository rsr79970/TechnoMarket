import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdFavorite, MdDeleteOutline } from "react-icons/md";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Like.css";

export default function LikedProducts({ dark }) {
  const [products, setProducts] = useState([]);
  const [confirmStep, setConfirmStep] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const likedIds = JSON.parse(localStorage.getItem("likedProducts")) || [];
    if (likedIds.length === 0) {
      setProducts([]);
      return;
    }
    fetch("https://6dabb61fefeee81f.mokky.dev/protehniku")
      .then((res) => res.json())
      .then((all) => {
        const liked = all.filter((item) => likedIds.includes(item.id));
        setProducts(liked);
      });
  }, []);

  const clearLiked = () => {
    if (!confirmStep) {
      toast.warn("Нажмите ещё раз для подтверждения 💬", {
        position: "top-center",
        autoClose: 2500,
      });
      setConfirmStep(true);
      setTimeout(() => setConfirmStep(false), 4000);
      return;
    }

    localStorage.removeItem("likedProducts");
    setProducts([]);
    toast.success("Избранное успешно очищено 💨", {
      position: "bottom-right",
      autoClose: 3000,
    });
  };

  const removeFromLiked = (id) => {
    const likedIds = JSON.parse(localStorage.getItem("likedProducts")) || [];
    const updated = likedIds.filter((itemId) => itemId !== id);
    localStorage.setItem("likedProducts", JSON.stringify(updated));
    setProducts((prev) => prev.filter((item) => item.id !== id));

    toast.info("Товар удалён из избранного 💔", {
      position: "bottom-right",
      autoClose: 2500,
    });
  };

  if (products.length === 0) {
    return (
      <div className="liked-empty">
        <MdFavorite className="liked-empty-icon" />
        <h2>Нет избранных товаров</h2>
        <p>Добавьте понравившиеся товары, чтобы они появились здесь.</p>
        <button className="liked-btn" onClick={() => navigate("/")}>
          🏠 На главную
        </button>
        <ToastContainer theme={dark ? "dark" : "light"} />
      </div>
    );
  }

  return (
    <section className={`liked-wrapper ${dark ? "dark" : ""}`}>
      <ToastContainer theme={dark ? "dark" : "light"} />
      <div className="liked-header">
        <h1>💖 Избранные товары</h1>
        <button
          className={`liked-clear-btn ${confirmStep ? "confirming" : ""}`}
          onClick={clearLiked}
        >
          <MdDeleteOutline size={20} />
          {confirmStep ? "Подтвердите очистку" : "Очистить всё"}
        </button>
      </div>

      <div className="liked-grid">
        {products.map((product) => (
          <div key={product.id} className="liked-card fade-in">
            <button
              className="liked-remove"
              title="Убрать из избранного"
              onClick={() => removeFromLiked(product.id)}
            >
              <MdFavorite />
            </button>

            <div
              className="liked-img-box"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <img src={product.image} alt={product.title} />
            </div>

            <div className="liked-info">
              <h3>{product.title}</h3>
              <p className="liked-price">{product.price} $</p>
              <p className="liked-installment">
                Рассрочка: {product.installment}
              </p>
              <button
                className="liked-btn"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                Подробнее
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { MdFavorite, MdFavoriteBorder } from "react-icons/md";
import { useCart } from "../../components/context/CartContext";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [liked, setLiked] = useState(() => {
    const saved = localStorage.getItem("likedProducts");
    return saved ? JSON.parse(saved) : [];
  });
  const [related, setRelated] = useState([]);

  useEffect(() => {
    fetch(`https://6dabb61fefeee81f.mokky.dev/protehniku/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        // Загружаем похожие товары
        fetch("https://6dabb61fefeee81f.mokky.dev/protehniku")
          .then((r) => r.json())
          .then((all) => {
            const filtered = all.filter(
              (item) => item.categories === data.categories && item.id !== data.id
            );
            setRelated(filtered.slice(0, 4));
          });
      })
      .catch(() => toast.error("Ошибка загрузки товара 😔"));
  }, [id]);

  useEffect(() => {
    localStorage.setItem("likedProducts", JSON.stringify(liked));
  }, [liked]);

  const toggleLike = (id, title) => {
    setLiked((prev) => {
      if (prev.includes(id)) {
        toast.info(`❌ ${title} удалён из избранного`);
        return prev.filter((i) => i !== id);
      } else {
        toast.success(`💖 ${title} добавлен в избранное`);
        return [...prev, id];
      }
    });
  };

  if (!product) return <div className="loading">Загрузка...</div>;

  return (
    <div className="details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="details-card">
        <div className="image-side">
          <img src={product.image} alt={product.title} className="details-img" />
        </div>

        <div className="info-side">
          <div className="title-row">
            <h1>{product.title}</h1>
            <div
              className={`like-btn ${liked.includes(product.id) ? "active" : ""}`}
              onClick={() => toggleLike(product.id, product.title)}
            >
              {liked.includes(product.id) ? (
                <MdFavorite size={28} />
              ) : (
                <MdFavoriteBorder size={28} />
              )}
            </div>
          </div>

          <p className="price">{product.price} ₽</p>
          <p className="desc">
            {product.description ||
              "Описание временно отсутствует, но это отличный товар 😉"}
          </p>

          <button
            className="add-btn"
            onClick={() => {
              addToCart(product);
              toast.success(`🛒 ${product.title} добавлен в корзину!`);
            }}
          >
            Добавить в корзину
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related">
          <h2>Похожие товары</h2>
          <div className="related-grid">
            {related.map((item) => (
              <div
                className="related-item"
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.price} ₽</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
import { useEffect, useState } from "react";
import { MdFavorite } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import "./Product.css";
import { useCart } from "../../components/context/CartContext";
import { useCategory } from "../../components/context/CategoryContext";
import { toast } from "react-toastify";

function Product() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [liked, setLiked] = useState(() => {
    const saved = localStorage.getItem("likedProducts");
    return saved ? JSON.parse(saved) : [];
  });

  const { category } = useCategory();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("https://6dabb61fefeee81f.mokky.dev/protehniku")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Ошибка загрузки:", err));
  }, []);

  useEffect(() => {
    localStorage.setItem("likedProducts", JSON.stringify(liked));
  }, [liked]);

  const toggleLike = (id, title) => {
    setLiked((prev) => {
      if (prev.includes(id)) {
        toast.info(`❌ ${title} удалён из избранного`, {
          position: "top-right",
          autoClose: 1800,
          theme: "colored",
        });
        return prev.filter((itemId) => itemId !== id);
      } else {
        toast.success(`💖 ${title} добавлен в избранное`, {
          position: "top-right",
          autoClose: 1800,
          theme: "colored",
        });
        return [...prev, id];
      }
    });
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`🛒 ${item.title} добавлен в корзину!`, {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });
  };

  const goToDetails = (id) => {
    navigate(`/product/${id}`);
  };

  // ✅ Фильтрация по поиску и категории
  const filteredData = data.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());

    // Сопоставляем категории (русские — английским в данных)
    const mapCategories = {
      Телефоны: "Phone",
      Планшеты: "Ipad",
      Ноутбуки: "Notebook",
      Наушники: "Headphones",
      Телевизоры: "TV",
      Аксессуары: "Accessories",
      "Игровые консоли": "GameConsoles",
    };

    const selectedCategory = mapCategories[category];
    const matchesCategory =
      category === "Все" ||
      item.categories?.toLowerCase() === selectedCategory?.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="product-page">
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Поиск товаров..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="products">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div className="product" key={item.id}>
              <div
                className={`liked-remove ${liked.includes(item.id) ? "active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(item.id, item.title);
                }}
              >
                <MdFavorite className="svg" />
              </div>

              <div
                className="product-content"
                onClick={() => goToDetails(item.id)}
                style={{ cursor: "pointer" }}
              >
                <img style={{ minHeight: "300px" }} src={item.image} alt={item.title} />
                <h1>{item.title}</h1>
                <p>{item.price} ₽</p>
              </div>

              <button className="btn" onClick={() => handleAddToCart(item)}>
                В корзину
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">Ничего не найдено 😕</p>
        )}
      </div>
    </div>
  );
}

export default Product;

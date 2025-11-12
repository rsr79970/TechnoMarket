import "../Filter/Filter.css";
import Header from "../../components/Header/Header";
import Burger from "../Burger/Burger";
import { Link } from "react-router-dom";
import { MdFavorite } from "react-icons/md";
import { useCategory } from "../../components/context/CategoryContext";

const Filter = () => {
  const { category, setCategory } = useCategory();

  // ✅ Категории на русском
  const categories = [
    "Все",
    "Телефоны",
    "Планшеты",
    "Ноутбуки",
    // "Наушники",
    // "Телевизоры",
    // "Аксессуары",
    // "Игровые консоли",
  ];

  return (
    <div className="Objects">
      <div className="Head">
        <Header />
      </div>

      <div className="add">
        {/* 🔍 Категории */}
        <div className="categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* <div className="burger">
          <Burger />
        </div> */}

        <Link to="/cart" className="cart-link">
          🛒 Корзина
        </Link>

        <div className="favorite">
          <Link to="/liked">
            <button
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                background: "#ff1e4d",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <MdFavorite />
              <span>Избранное</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Filter;

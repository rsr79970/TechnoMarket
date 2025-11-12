import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./AdminPage.css";
import { useNavigate } from "react-router-dom";

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
    color: "",
    model: "",
    installment: "",
    description: "",
  });

  const API_URL = "https://6dabb61fefeee81f.mokky.dev/protehniku";

  // 📦 Загрузка товаров
  const fetchProducts = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
    } catch {
      toast.error("Ошибка загрузки данных");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // 🧾 Открыть модалку (новая или редактирование)
  const openModal = (product = null) => {
    if (product) {
      setIsEditMode(true);
      setEditId(product.id);
      setForm({
        title: product.title,
        price: product.price,
        image: product.image,
        color: product.color || "",
        model: product.model || "",
        installment: product.installment || "",
        description: product.description || "",
      });
    } else {
      setIsEditMode(false);
      setEditId(null);
      setForm({
        title: "",
        price: "",
        image: "",
        color: "",
        model: "",
        installment: "",
        description: "",
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  // 💾 Добавить / Обновить товар
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.image) {
      toast.warn("Заполните обязательные поля");
      return;
    }

    try {
      const method = isEditMode ? "PATCH" : "POST";
      const url = isEditMode ? `${API_URL}/${editId}` : API_URL;

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      toast.success(isEditMode ? "📝 Товар обновлён!" : "✅ Товар добавлен!");
      closeModal();
      fetchProducts();
    } catch {
      toast.error("Ошибка при сохранении");
    }
  };

  // ❌ Удалить товар
  const deleteProduct = async (id) => {
    if (!window.confirm("Удалить этот товар?")) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      toast.info("🗑️ Товар удалён");
      fetchProducts();
    } catch {
      toast.error("Ошибка при удалении");
    }
  };

  // 🚪 Выход из аккаунта
  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    toast.info("🚪 Вы вышли из аккаунта");
    navigate("/login");
  };

  // 🔒 Проверка авторизации
  useEffect(() => {
    const isAuth = JSON.parse(localStorage.getItem("isAuth"));
    if (!isAuth) navigate("/login");
  }, [navigate]);

  return (
    <div className="admin-container">
      <div className="admin-top">
        <input
          type="text"
          placeholder="🔍 Поиск товара..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="admin-actions">
          <button className="btn-add" onClick={() => openModal()}>
            ➕ Добавить
          </button>
          <button className="btn-logout" onClick={handleLogout} style={{ fontSize: "17px" }}>
            🚪Log Out
          </button>
        </div>
      </div>

      <div className="admin-grid">
        {filteredProducts.map((item) => (
          <div key={item.id} className="admin-card dark-card">
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.price} $</p>
            {item.color && <p>Цвет: {item.color}</p>}
            {item.model && <p>Модель: {item.model}</p>}
            {item.installment && (
              <p className="installment">Рассрочка: {item.installment}</p>
            )}

            <div className="card-actions">
              <button className="btn-edit" onClick={() => openModal(item)}>
                ✏️
              </button>
              <button
                className="btn-delete"
                onClick={() => deleteProduct(item.id)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🖤 Модальное окно */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2>{isEditMode ? "Редактировать товар" : "Добавить товар"}</h2>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="modal-image">
                {form.image ? (
                  <img src={form.image} alt="preview" />
                ) : (
                  <p>📷 Вставьте ссылку на изображение</p>
                )}
              </div>

              <input
                type="text"
                placeholder="Название"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              <input
                type="number"
                placeholder="Цена ($)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
              <input
                type="text"
                placeholder="Ссылка на изображение"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
              <input
                type="text"
                placeholder="Цвет"
                value={form.color}
                onChange={(e) => setForm({ ...form, color: e.target.value })}
              />
              <input
                type="text"
                placeholder="Модель"
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
              />
              <input
                type="text"
                placeholder="Рассрочка"
                value={form.installment}
                onChange={(e) =>
                  setForm({ ...form, installment: e.target.value })
                }
              />
              <textarea
                placeholder="Описание"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <div className="modal-actions">
                <button type="submit" className="btn-save">
                  💾 {isEditMode ? "Сохранить изменения" : "Сохранить"}
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={closeModal}
                >
                  ✖ Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
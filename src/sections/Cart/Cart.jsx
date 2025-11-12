import React from "react";
import "./Cart.css";
import { useCart } from "../../components/context/CartContext";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  // безопасно привести цены к Number
  const items = cart.map((it) => ({ ...it, price: Number(it.price ?? 0), quantity: it.quantity ?? 1 }));

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const formatPrice = (value) =>
    Number(value).toLocaleString("ru-RU", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    });

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.info("Ваша корзина пуста", { theme: "colored" });
      return;
    }
    // здесь можно добавить интеграцию оплаты
    toast.success("✅ Заказ успешно оформлен!", { theme: "colored", autoClose: 2200 });
    clearCart();
  };

  return (
    <div className="cart-wrapper">
      {/* Цунами — декоративная волна сверху */}
      <div className="wave-wrap">
        <svg className="wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,32 C150,120 350,0 600,32 C850,64 1050,20 1200,48 L1200 120 L0 120 Z" />
        </svg>
      </div>

      <div className="cart-page">
        <header className="cart-header">
          <h1>TechnoMarket — Корзина</h1>
          <Link to="/" className="btn-back">⬅️ Вернуться в магазин</Link>
        </header>

        {items.length === 0 ? (
          <div className="empty-cart">
            <h2>🛒 Корзина пуста</h2>
            <p>Добавьте товары в каталог, чтобы они появились здесь.</p>
            <Link to="/" className="back-home-btn">Перейти в каталог</Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-list">
              {items.map((item) => (
                <div className="cart-card" key={item.id}>
                  <img src={item.image} alt={item.title} className="card-img" />
                  <div className="card-body">
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-price">{formatPrice(item.price)}</p>

                    <div className="controls-row">
                      <div className="qty-controls" aria-label={`Quantity controls for ${item.title}`}>
                        <button className="qty-btn" onClick={() => decreaseQuantity(item.id)}>-</button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => increaseQuantity(item.id)}>+</button>
                      </div>

                      <p className="line-item-total">{formatPrice(item.price * item.quantity)}</p>
                    </div>

                    <div className="card-actions">
                      <button
                        className="remove-btn"
                        onClick={() => {
                          removeFromCart(item.id);
                          toast.info(`${item.title} удалён`, { theme: "colored" });
                        }}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Итого</h2>
              <div className="summary-row">
                <span>Товары:</span>
                <span>{items.length}</span>
              </div>

              <div className="summary-row total">
                <span>Сумма</span>
                <span className="total-price">{formatPrice(total)}</span>
              </div>

              <div className="summary-actions">
                <button
                  className="clear-btn"
                  onClick={() => {
                    clearCart();
                    toast.warning("Корзина очищена", { theme: "colored" });
                  }}
                >
                  Очистить
                </button>

                <button className="checkout-btn" onClick={handleCheckout}>
                  Оформить заказ
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Небольшая волна внизу */}
      <div className="wave-bottom">
        <svg className="wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,48 C150,0 350,120 600,48 C850,-24 1050,40 1200,12 L1200 120 L0 120 Z" />
        </svg>
      </div>
    </div>
  );
}
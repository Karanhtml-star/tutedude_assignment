import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import CartItems from "../components/CartItems";
import { formatPrice } from "../utils/format";

export default function Shop() {
  const { count, addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="layout">
      <section className="grid">
        {products.map((p) => (
          <article className="card" key={p.id}>
            <div className="emoji">{p.emoji}</div>
            <h3>{p.name}</h3>
            <p>{formatPrice(p.price)}</p>
            <button onClick={() => addToCart(p)}>Add to cart</button>
          </article>
        ))}
      </section>
      <aside className="panel">
        <h2>Your cart ({count})</h2>
        {count === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <CartItems editable />
            <button className="primary" onClick={() => navigate("/payment")}>
              Proceed to Payment
            </button>
          </>
        )}
      </aside>
    </div>
  );
}

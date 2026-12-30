import { useState } from "react";
import "./App.css";

const shoes = [
  { id: 1, name: "Street Runner", price: 2499, color: "#dc2626", bg: "#fee2e2" },
  { id: 2, name: "Classic Canvas", price: 1299, color: "#2563eb", bg: "#dbeafe" },
  { id: 3, name: "Court Pro", price: 3199, color: "#16a34a", bg: "#dcfce7" },
  { id: 4, name: "Trail Blazer", price: 3999, color: "#92400e", bg: "#fef3c7" },
  { id: 5, name: "Daily Walker", price: 1799, color: "#7c3aed", bg: "#ede9fe" },
  { id: 6, name: "Night Sprint", price: 2899, color: "#0f172a", bg: "#e2e8f0" },
];

const formatPrice = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function ShoeImage({ shoe }) {
  return (
    <svg className="shoe-image" viewBox="0 0 200 150" role="img" aria-label={shoe.name}>
      <rect width="200" height="150" fill={shoe.bg} />
      <path d="M30 60 Q45 50 60 62 Q75 72 95 58 L135 85 Q175 90 175 108 L30 108 Z" fill={shoe.color} />
      <path d="M28 108 H176 Q176 122 160 122 H40 Q28 122 28 108 Z" fill="#fff" stroke="#1c1917" strokeWidth="2" />
      <path d="M97 68 l-10 10 M108 76 l-10 10 M119 83 l-10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function App() {
  // Each cart item is a shoe plus a quantity: { id, name, price, color, bg, quantity }
  const [cart, setCart] = useState([]);

  // Add a new shoe, or increase the quantity if it is already in the cart
  const addToCart = (shoe) => {
    setCart((prev) => {
      const exists = prev.some((item) => item.id === shoe.id);
      if (exists) {
        return prev.map((item) =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...shoe, quantity: 1 }];
    });
  };

  // Decrease the quantity by 1, and drop the item when it reaches 0
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove the item completely, whatever its quantity
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Derived from the cart, so they don't need their own state
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <header>
        <h1>Shoe Store</h1>
        <span>{itemCount} in cart</span>
      </header>
      <main>
        <section className="shoe-list">
          {shoes.map((shoe) => (
            <article className="card" key={shoe.id}>
              <ShoeImage shoe={shoe} />
              <h3>{shoe.name}</h3>
              <p className="price">{formatPrice(shoe.price)}</p>
              <button className="primary" onClick={() => addToCart(shoe)}>
                Add to Cart
              </button>
            </article>
          ))}
        </section>

        <aside className="cart">
          <h2>Your Cart</h2>

          {cart.length === 0 ? (
            <p className="muted">Your cart is empty.</p>
          ) : (
            <ul>
              {cart.map((item) => (
                <li key={item.id}>
                  <div className="row">
                    <strong>{item.name}</strong>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                  <div className="muted">{formatPrice(item.price)} each</div>
                  <div className="row">
                    <div className="qty">
                      <button aria-label={`Decrease ${item.name}`} onClick={() => decreaseQuantity(item.id)}>
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button aria-label={`Increase ${item.name}`} onClick={() => addToCart(item)}>
                        +
                      </button>
                    </div>
                    <button className="link" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </aside>
      </main>
    </div>
  );
}

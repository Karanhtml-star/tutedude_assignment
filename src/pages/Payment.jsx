import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItems from "../components/CartItems";
import CardForm from "../components/CardForm";
import { formatPrice } from "../utils/format";

export default function Payment() {
  const { count, total, clearCart } = useCart();
  const [paidAmount, setPaidAmount] = useState(null);

  function handleSuccess() {
    setPaidAmount(total); // save before the cart is emptied
    clearCart();
  }

  if (paidAmount !== null) {
    return (
      <div className="panel center">
        <h2>Payment successful ✅</h2>
        <p>You paid {formatPrice(paidAmount)} (demo, no money was charged).</p>
        <Link to="/">Continue shopping</Link>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="panel center">
        <p>Your cart is empty.</p>
        <Link to="/">Return to shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <section className="panel">
        <h2>Order summary</h2>
        <CartItems />
        <Link to="/">← Return to shopping</Link>
      </section>
      <section className="panel">
        <CardForm amount={total} onSuccess={handleSuccess} />
      </section>
    </div>
  );
}

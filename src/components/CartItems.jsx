import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";

// editable=true in the shop cart, false for the summary on the payment page
export default function CartItems({ editable = false }) {
  const { items, total, setQuantity, removeFromCart } = useCart();

  return (
    <>
      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id}>
            <span>
              {item.emoji} {item.name}
              {!editable && ` × ${item.quantity}`}
            </span>
            {editable && (
              <span className="qty">
                <button aria-label={`Decrease ${item.name}`} onClick={() => setQuantity(item.id, item.quantity - 1)}>−</button>
                {item.quantity}
                <button aria-label={`Increase ${item.name}`} onClick={() => setQuantity(item.id, item.quantity + 1)}>+</button>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </span>
            )}
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </li>
        ))}
      </ul>
      <p className="total">Total: {formatPrice(total)}</p>
    </>
  );
}

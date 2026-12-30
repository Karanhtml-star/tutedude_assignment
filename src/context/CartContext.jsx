import { createContext, useContext, useEffect, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "shoe-cart";

function cartReducer(items, action) {
  switch (action.type) {
    case "add": {
      const found = items.find((i) => i.id === action.product.id);
      if (!found) return [...items, { ...action.product, quantity: 1 }];
      return items.map((i) =>
        i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    }
    case "setQuantity":
      return items
        .map((i) => (i.id === action.id ? { ...i, quantity: action.quantity } : i))
        .filter((i) => i.quantity > 0);
    case "remove":
      return items.filter((i) => i.id !== action.id);
    case "clear":
      return [];
    default:
      return items;
  }
}

// Keeps the cart after a page refresh
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = {
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),
    total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    addToCart: (product) => dispatch({ type: "add", product }),
    setQuantity: (id, quantity) => dispatch({ type: "setQuantity", id, quantity }),
    removeFromCart: (id) => dispatch({ type: "remove", id }),
    clearCart: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

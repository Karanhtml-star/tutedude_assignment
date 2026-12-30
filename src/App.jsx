import { Link, Navigate, Route, Routes } from "react-router-dom";
import Shop from "./pages/Shop";
import Payment from "./pages/Payment";
import { useCart } from "./context/CartContext";

export default function App() {
  const { count } = useCart();

  return (
    <>
      <header>
        <Link to="/">👟 Shoe Store</Link>
        <span>Cart: {count}</span>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

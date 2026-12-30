import { useState } from "react";
import { formatCardNumber, formatExpiry, onlyDigits, validateCard } from "../utils/validate";
import { formatPrice } from "../utils/format";

const empty = { name: "", number: "", expiry: "", cvv: "" };

const fields = [
  { key: "name", label: "Name on card", autoComplete: "cc-name", format: (v) => v },
  { key: "number", label: "Card number", autoComplete: "cc-number", inputMode: "numeric", format: formatCardNumber },
  { key: "expiry", label: "Expiry (MM/YY)", autoComplete: "cc-exp", inputMode: "numeric", format: formatExpiry },
  { key: "cvv", label: "CVV", autoComplete: "cc-csc", inputMode: "numeric", type: "password", format: (v) => onlyDigits(v).slice(0, 3) },
];

export default function CardForm({ amount, onSuccess }) {
  // Card details stay in local state: never put them in Context or localStorage
  const [card, setCard] = useState(empty);
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const found = validateCard(card);
    setErrors(found);
    if (Object.keys(found).length === 0) onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Credit card details</h2>
      <p className="note">Demo only. Test card: 4111 1111 1111 1111, any future date, any CVV.</p>
      {fields.map(({ key, label, format, ...props }) => (
        <label key={key}>
          {label}
          <input
            {...props}
            value={card[key]}
            aria-invalid={Boolean(errors[key])}
            onChange={(e) => setCard({ ...card, [key]: format(e.target.value) })}
          />
          {errors[key] && <small role="alert">{errors[key]}</small>}
        </label>
      ))}
      <button className="primary" type="submit">Pay {formatPrice(amount)}</button>
    </form>
  );
}

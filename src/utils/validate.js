export const onlyDigits = (value) => value.replace(/\D/g, "");

export const formatCardNumber = (value) =>
  onlyDigits(value).slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

export const formatExpiry = (value) => {
  const d = onlyDigits(value).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

// Luhn check: catches most mistyped card numbers
function passesLuhn(number) {
  let sum = 0;
  [...number].reverse().forEach((char, index) => {
    let digit = Number(char);
    if (index % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  });
  return sum % 10 === 0;
}

export function validateCard({ name, number, expiry, cvv }, now = new Date()) {
  const errors = {};
  const digits = onlyDigits(number);

  if (!name.trim()) errors.name = "Enter the name on the card";
  if (digits.length !== 16 || !passesLuhn(digits))
    errors.number = "Enter a valid 16-digit card number";

  const match = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!match) errors.expiry = "Use MM/YY";
  else {
    // A card stays valid until the end of its expiry month
    const firstInvalidDay = new Date(2000 + Number(match[2]), Number(match[1]), 1);
    if (now >= firstInvalidDay) errors.expiry = "This card has expired";
  }

  if (!/^\d{3}$/.test(cvv)) errors.cvv = "CVV is 3 digits";
  return errors;
}

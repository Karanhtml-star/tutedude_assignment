# Shoe Store: payment with Context API

## Run
    npm install
    npm run dev

## Flow
Shop -> add to cart -> Proceed to Payment -> /payment -> pay (demo) or Return to shopping

## Files
- src/context/CartContext.jsx  cart state (useReducer + Context)
- src/pages/Shop.jsx           products, cart, Proceed to Payment button
- src/pages/Payment.jsx        order summary, card form, success message
- src/components/CardForm.jsx  card inputs
- src/utils/validate.js        card validation

Test card: 4111 1111 1111 1111, any future MM/YY, any 3-digit CVV.
This is a demo. A real shop would use a payment gateway and never handle raw card data itself.

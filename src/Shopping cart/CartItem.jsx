import React from "react";

function CartItem({ item, addToCart, removeFromCart }) {
  return (
    <div
      style={{
        border: "1px solid #aaa",
        padding: "10px",
        marginBottom: "10px",
        width: "300px",
      }}
    >
      <h3>{item.name}</h3>
      <p>Price: Rs {item.price}</p>
      <p>Quantity: {item.quantity}</p>
      <p>Total: Rs {item.price * item.quantity}</p>

      <button onClick={() => addToCart(item)}>+</button>
      <button onClick={() => removeFromCart(item.id)}>-</button>
    </div>
  );
}

export default CartItem;

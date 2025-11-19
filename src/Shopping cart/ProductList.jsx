import React from "react";

const products = [
  { id: 1, name: "Apple", price: 20 },
  { id: 2, name: "Banana", price: 10 },
  { id: 3, name: "Orange", price: 15 },
];

function ProductList({ addToCart }) {
  return (
    <div>
      <h2>Products</h2>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            width: "200px",
          }}
        >
          <h3>{product.name}</h3>
          <p>Rs {product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

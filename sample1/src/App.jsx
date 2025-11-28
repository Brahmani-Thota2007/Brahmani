import React, { useState } from "react";

function App() {
  // Step 1: Predefined product array
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Laptop", price: 50000, category: "Electronics" },
    { name: "Headphones", price: 1500, category: "Electronics" },
    { name: "Backpack", price: 800, category: "Bags" },
    { name: "Purse", price: 600, category: "Bags" },
  ];

  // Step 2: useState to store selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Step 3: Filter products based on category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Product List with Category Filter</h2>

      {/* Category Filter Buttons */}
      <div>
        {["All", "Stationery", "Bags", "Electronics"].map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              margin: "5px",
              padding: "8px 16px",
              backgroundColor: selectedCategory === category ? "#4CAF50" : "#ddd",
              color: selectedCategory === category ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Display Filtered Products */}
      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {filteredProducts.map((product, index) => (
          <li
            key={index}
            style={{
              background: "#f5f5f5",
              margin: "10px auto",
              padding: "10px",
              width: "250px",
              borderRadius: "10px",
            }}
          >
            <strong>{product.name}</strong> <br />
            Price: ₹{product.price} <br />
            Category: {product.category}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
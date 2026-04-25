import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
  const [search, setSearch] = useState("");

  // 🔍 FILTER PRODUCTS
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* 🔍 SEARCH BAR */}
      <input
        type="text"
        placeholder="Search products..."
        className="border p-2 mb-4 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🛍 PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="border p-4 rounded-xl shadow-md hover:shadow-lg transition">
      {/* 📸 PRODUCT IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md"
      />

      {/* 🏷 PRODUCT NAME */}
      <h2 className="text-lg font-semibold mt-3">
        {product.name}
      </h2>

      {/* 💰 PRICE */}
      <p className="text-gray-700 mt-1">
        ₹{product.price}
      </p>

      {/* 🛒 ADD TO CART BUTTON */}
      <button
        onClick={() => addToCart(product)}
        className="bg-green-500 hover:bg-green-600 text-white w-full mt-3 py-2 rounded-md"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
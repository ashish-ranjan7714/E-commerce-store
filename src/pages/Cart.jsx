import React from "react";

function Cart({ cart, removeFromCart, updateQty }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const increaseQty = (item) => {
    updateQty(item.id, item.qty + 1);
  };

  const decreaseQty = (item) => {
    if (item.qty > 1) {
      updateQty(item.id, item.qty - 1);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
            >
              {/* LEFT */}
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>₹{item.price}</p>
              </div>

              {/* CENTER (QTY CONTROLS) */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item)}
                  className="bg-gray-300 px-2 rounded"
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() => increaseQty(item)}
                  className="bg-gray-300 px-2 rounded"
                >
                  +
                </button>
              </div>

              {/* RIGHT */}
              <div className="text-right">
                <p className="font-bold">
                  ₹{item.price * item.qty}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm mt-1"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TOTAL */}
      {cart.length > 0 && (
        <div className="mt-6 bg-white p-4 rounded-lg shadow">
          <h3 className="text-xl font-bold">
            Total: ₹{total}
          </h3>

          <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded w-full">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
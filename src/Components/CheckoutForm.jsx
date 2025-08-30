import React, { useState } from "react";

export default function CheckoutForm({ onCompleteSale, onLogout }) {
  // Example products
  const products = [
    { id: 1, name: "Apple", price: 50 },
    { id: 2, name: "Banana", price: 30 },
    { id: 3, name: "Milk", price: 120 },
  ];

  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Add selected product to cart
  const addToCart = () => {
    if (!selectedProduct) return;
    const product = products.find((p) => p.id === parseInt(selectedProduct));
    setCart([...cart, { ...product, quantity }]);
    setSelectedProduct("");
    setQuantity(1);
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Complete Sale
  const handleCompleteSale = () => {
    if (cart.length === 0) return;
    onCompleteSale(cart, total);
    setCart([]); // reset after sale
  };

  return (
    <div className="p-6">
      {/* Header with Logout */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold" style={{ color: "#000000ff" }}>
          Checkout Form
        </h2>
        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          
        >
          Logout
        </button>
      </div>

      {/* Select product */}
      <div className="flex gap-2 mb-4">
        <select
          className="border p-2"
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
        >
          <option value="">--Select Product--</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} - Ksh {p.price}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="border p-2 w-20"
        />
        <button
          onClick={addToCart}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Cart Table */}
      <table className="w-full border mb-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2">Product</th>
            <th className="border px-2">Price</th>
            <th className="border px-2">Qty</th>
            <th className="border px-2">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, i) => (
            <tr key={i}>
              <td className="border px-2">{item.name}</td>
              <td className="border px-2">Ksh {item.price}</td>
              <td className="border px-2">{item.quantity}</td>
              <td className="border px-2">Ksh {item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total */}
      <h3 className="text-xl font-semibold mb-4">Total: Ksh {total}</h3>

      {/* Complete button */}
      <button
        onClick={handleCompleteSale}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Complete Sale & Generate Receipt
      </button>
    </div>
  );
}

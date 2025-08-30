
 import React from "react";

export default function LandingPage({ onStartCheckout, onLogout }) {
  return (
    <div className="p-6 text-center relative">
      {/* Top Bar with Logout */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Sales Checkout Module</h1>
        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <h1 className="text-3xl font-bold mb-4">
        WELCOME TO SALES CHECKOUT MODULE
      </h1>
      <p className="mb-6" style={{ fontFamily: "Lucida Sans" }}>
        Pay your bills quickly and easily.
      </p>
      <button
        onClick={onStartCheckout}
        className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition"
        style={{ color: "#f0f0f0ff" }}
      >
        START CHECKOUT
      </button>
    </div>
  );
}

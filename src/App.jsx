import React, { useState } from "react";
import LandingPage from "./Components/LandingPage";
import CheckoutForm from "./Components/CheckoutForm";
import Dashboard from "./Components/Dashboard";
import LoginPage from "./Components/LoginPage";

import "./App.css";

export default function App() {
  const [page, setPage] = useState("login"); // start at login
  const [sales, setSales] = useState([]);
  const [user, setUser] = useState(null);

  // After successful login
  const handleLogin = (username) => {
    setUser(username);
    setPage("landing");
  };

  // Add completed sale
  const handleCompleteSale = (cart, total) => {
    setSales([...sales, { items: cart, total }]);
    setPage("dashboard");
  };

  return (
    <div className="max-w-3xl mx-auto">
      {page === "login" && <LoginPage onLogin={handleLogin} />}
      {page === "landing" && (
        <LandingPage onStartCheckout={() => setPage("checkout")} />
      )}
      {page === "checkout" && (
        <CheckoutForm onCompleteSale={handleCompleteSale} />
      )}
      {page === "dashboard" && <Dashboard sales={sales} />}
    </div>
  );
}


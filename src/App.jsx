import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { useState } from "react";
import Register from "./pages/Register";

import Login from "./pages/Login";
import Orders from "./pages/Orders";
import CreateOrder from "./pages/CreateOrder";
import Navbar from "./components/Navbar";
import Restaurants from "./pages/Restaurants";

// Placeholder pages
const Meals = () => <h2>Meals</h2>;
const Coupons = () => <h2>Coupons</h2>;
const Users = () => <h2>Users</h2>;

function App() {
  const { token } = useAuth();
  const [showRegister, setShowRegister] = useState(false);

  // 🔴 Not logged in → only show login and register
  if (!token) {
      return showRegister ? (
        <Register switchToLogin={() => setShowRegister(false)} />
      ) : (
        <Login switchToRegister={() => setShowRegister(true)} />
      );
    }

  // ✅ Logged in → show app
  return (
    <div>
      <h1>Dashboard</h1>

      <Navbar />

      <Routes>
        <Route path="/" element={<Orders />} />
        <Route path="/create-order" element={<CreateOrder />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/meals" element={<Meals />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </div>
  );
}

export default App;
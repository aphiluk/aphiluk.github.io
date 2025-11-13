import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout.jsx";
import Login from "./page/login/Login.jsx";
import Home from "./page/Home.jsx";
import Calculator from "./page/Calculator.jsx";
import Animation from "./page/Animation.jsx";
import ComponentPage from "./page/Components.jsx";
import Todos from "./page/Todos.jsx";
import Products from "./page/Products.jsx";
import Carts from "./page/Carts.jsx";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) setToken(savedToken);
  }, []);

  const handleSetToken = (t) => {
    setToken(t);
    localStorage.setItem("token", t);
  };

  return (
    <Routes>

      <Route path="/login" element={<Login setToken={handleSetToken} />} />
      <Route path="/" element={<AppLayout token={token} setToken={handleSetToken} />}>
        <Route index element={token ? <Home /> : <Navigate to="/login" />} />
        <Route path="calculator" element={token ? <Calculator /> : <Navigate to="/login" />} />
        <Route path="animation" element={token ? <Animation /> : <Navigate to="/login" />} />
        <Route path="component" element={token ? <ComponentPage /> : <Navigate to="/login" />} />
        <Route path="todos" element={token ? <Todos /> : <Navigate to="/login" />} />
        <Route path="products" element={token ? <Products /> : <Navigate to="/login" />} />
        <Route path="carts" element={token ? <Carts /> : <Navigate to="/login" />} />
      </Route>

      
      <Route path="*" element={<Navigate to={token ? "/" : "/login"} />} />
    </Routes>
  );
}

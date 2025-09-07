import React, { useEffect, useContext } from "react";
import { Routes, Route } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import Sidebar from "./components/sidebar2";
import Home from "./components/home2";
import Income from "./components/income";
import Expense from "./components/expense";

function Dashboard() {
  const { clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/"); // redirect if no token
    }
  }, [navigate]);

  const handleLogout = () => {
    clearUser();
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="h-screen w-screen flex bg-gray-100 font-inter overflow-x-hidden overflow-y-hidden">
      <Sidebar onLogout={handleLogout} />
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="income" element={<Income />} />
          <Route path="expense" element={<Expense />} />
        </Routes>
      
    </div>
  );
}

export default Dashboard;

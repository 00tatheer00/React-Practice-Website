import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded-md transition ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <nav className="bg-white shadow-sm flex justify-between items-center p-4">
      <h1 className="text-xl font-semibold text-blue-700">STH</h1>
      <div className="flex space-x-4">
        <Link to="/" className={linkClass("/")}>Home</Link>
        <Link to="/products" className={linkClass("/products")}>Products</Link>
        <Link to="/profile" className={linkClass("/profile")}>Profile</Link>
      </div>
    </nav>
  );
}

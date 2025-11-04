import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center space-y-6 flex justify-center flex-col align-center h-[60vh]">
      <h2 className="text-3xl font-bold text-blue-700">Welcome to STH</h2>
      <p className="text-gray-600">
        A clean, professional React application with routing and shared state management.
      </p>
      <div className="space-x-4">
        <Link to="/products" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          View Products
        </Link>
        <Link to="/profile" className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300">
          Go to Profile
        </Link>
      </div>
    </div>
  );
}

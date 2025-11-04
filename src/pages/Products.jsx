import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Products() {
  const { products, addProduct } = useContext(AppContext);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!name || !price) return;
    addProduct({ id: Date.now(), name, price: Number(price) });
    setName("");
    setPrice("");
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">Products</h2>

      <div className="mb-6 space-y-3">
        {products.map((p) => (
          <div key={p.id} className="bg-white shadow-sm rounded-md p-3 flex justify-between items-center">
            <span>{p.name}</span>
            <span className="font-semibold text-blue-600">${p.price}</span>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 p-4 rounded-md shadow-sm">
        <h3 className="text-lg font-semibold mb-3">Add New Product</h3>
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Name"
            className="border p-2 rounded w-1/2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            className="border p-2 rounded w-1/3"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

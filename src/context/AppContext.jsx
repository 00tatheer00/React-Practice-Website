import React, { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Headphones", price: 200 },
  ]);

  const [user, setUser] = useState({ name: "Tatheer", email: "tatheer@domain.com" });

  const addProduct = (product) => setProducts((prev) => [...prev, product]);
  const updateUser = (updates) => setUser((prev) => ({ ...prev, ...updates }));

  return (
    <AppContext.Provider value={{ products, addProduct, user, updateUser }}>
      {children}
    </AppContext.Provider>
  );
}

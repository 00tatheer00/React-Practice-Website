import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center p-4 mt-8 border-t text-sm text-gray-500">
      © {new Date().getFullYear()} ReactPro — Designed with care and clarity.
    </footer>
  );
}

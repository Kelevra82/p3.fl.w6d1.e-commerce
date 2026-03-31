import React from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <>
      <nav className="w-full bg-white border-b border-stone-200 py-5 px-8">
        <div className="flex justify-between items-center">
          <div className="text-xl font-serif uppercase font-bold text-stone-800">
            Aura
          </div>
          <div className="flex space-x-10 text-sm uppercase font-medium text-stone-600">
            <Link
              to="/"
              className="hover:text-amber-700"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="hover:text-amber-700"
            >
              Products
            </Link>
            <Link
              to="/checkout"
              className="hover:text-amber-700"
            >
              Checkout
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

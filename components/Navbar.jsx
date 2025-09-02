import React from "react";
import { Arsenal } from "next/font/google";

const arsenal = Arsenal({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Navbar = () => {
  return (
    <nav className={`w-full bg-white shadow-sm ${arsenal.className}`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold">
          <span className="text-[#B51819]">Car</span>
          <span className="text-black">Venture</span>
        </div>

        <ul className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          <li className="hover:text-[#B51819] cursor-pointer">Home</li>
          <li className="hover:text-[#B51819] cursor-pointer">Shop</li>
          <li className="hover:text-[#B51819] cursor-pointer">Product</li>
          <li className="relative group cursor-pointer">
            Blog
            <ul className="absolute left-0 top-6 hidden group-hover:block bg-white shadow-lg rounded-lg py-2 w-40">
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Blog Grid
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Blog Details
              </li>
            </ul>
          </li>
          <li className="hover:text-[#B51819] cursor-pointer">Contact us</li>
        </ul>

        <button className="bg-[#B51819] text-white px-5 py-2 rounded hover:bg-red-800 transition">
          Log in
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

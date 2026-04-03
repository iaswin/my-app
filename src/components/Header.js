import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-5 left-0 w-full">
      <div
        className="w-full px-6 py-3 flex items-center justify-between
                   bg-white/30 backdrop-blur rounded-xl shadow"
      >
        
        <h1 className="text-green-600 font-bold font-kalam text-2xl leading-none">
          <span className="block">Coorg</span>
          <span className="block text-gray-700 text-sm font-light">
            Collection
          </span>
        </h1>

       
        <ul className="hidden md:flex space-x-10 font-semibold text-gray-800">
          <li className="cursor-pointer hover:text-white transition">
            Home
          </li>
          <li className="cursor-pointer hover:text-white transition">
            Product
          </li>
          <li className="cursor-pointer hover:text-white transition">
            About
          </li>
        </ul>

        <button className="hidden md:block bg-green-600 text-white px-5 py-2 rounded-full">
          Shop Now
        </button>

       
        <button
          className="md:hidden text-2xl "
          onClick={() => setOpen(!open)}
        >
          <FontAwesomeIcon icon={faUser} />
        </button>
      </div>

      
      {open && (
        <div className="md:hidden mt-2 mx-4 bg-white/10 backdrop-blur px-6 py-4 space-y-4 text-gray-800 font-semibold">
          <p className="cursor-pointer hover:text-white transition">Home</p>
          <p className="cursor-pointer hover:text-white transition">Product</p>
          <p className="cursor-pointer hover:text-white transition">About</p>

          <button className="w-full bg-green-600 text-white px-5 py-2 rounded-full mt-2">
            Shop Now
          </button>
        </div>
      )}
    </nav>
  );
}
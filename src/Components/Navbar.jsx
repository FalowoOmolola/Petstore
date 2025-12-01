import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black text-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <img src={Logo} alt="logo" className="h-[50px]" />

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6 text-lg">
          <Link to="/" className="hover:text-[#cbaa60] transition">Home</Link>
          <Link to="/shop" className="hover:text-[#cbaa60] transition">Shop</Link>
          <Link to="/services" className="hover:text-[#cbaa60] transition">Services</Link>
          <Link to="/contact" className="hover:text-[#cbaa60] transition">Contact</Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="flex flex-col justify-between w-6 h-5 md:hidden"
          onClick={() => setOpen(!open)}
        >
          <span className={`block h-0.5 w-full bg-white transition-all ${open ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block h-0.5 w-full bg-white transition-all ${open ? "opacity-0" : ""}`}></span>
          <span className={`block h-0.5 w-full bg-white transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black px-6 py-4 space-y-4 border-t border-[#cbaa60]">
          <Link onClick={() => setOpen(false)} to="/" className="block hover:text-[#cbaa60]">Home</Link>
          <Link onClick={() => setOpen(false)} to="/shop" className="block hover:text-[#cbaa60]">Shop</Link>
          <Link onClick={() => setOpen(false)} to="/services" className="block hover:text-[#cbaa60]">Services</Link>
          <Link onClick={() => setOpen(false)} to="/contact" className="block hover:text-[#cbaa60]">Contact</Link>
        </div>
      )}

      <hr className="text-[#cbaa60]" />
    </nav>
  );
}

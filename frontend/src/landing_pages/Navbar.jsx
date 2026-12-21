import { useState } from "react";
import DemoBanner from "./DemoBanner.jsx";
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Left Side: Logo */}
        <div className="flex-shrink-0">
          <a href="/">
            <img
              src="/assets/logo.svg"
              alt="Logo"
              className="w-[115px] sm:w-[130px] h-auto object-contain"
            />
          </a>
        </div>

        {/* Right Side: Desktop Navigation Links */}
        <ul className="hidden md:flex items-center space-x-8 lg:space-x-10 list-none m-0 p-0 text-[#424242] font-normal text-sm lg:text-base">
          <li>
            <a href="/signup" className="hover:text-[#387ed1] transition-colors">
              Signup
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-[#387ed1] transition-colors">
              About
            </a>
          </li>
          <li>
            <a
              href="/products"
              className="hover:text-[#387ed1] transition-colors"
            >
              Products
            </a>
          </li>
          <li>
            <a
              href="/pricing"
              className="hover:text-[#387ed1] transition-colors"
            >
              Pricing
            </a>
          </li>
          <li>
            <a
              href="/support"
              className="hover:text-[#387ed1] transition-colors"
            >
              Support
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="md:hidden text-gray-600 hover:text-black p-1 cursor-pointer"
        >
          {isMenuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <ul className="md:hidden flex flex-col list-none m-0 px-4 sm:px-6 pb-4 bg-white border-t border-gray-100 shadow-md text-[#424242] text-sm">
          {[
            { label: "Signup", href: "/signup" },
            { label: "About", href: "/about" },
            { label: "Products", href: "/products" },
            { label: "Pricing", href: "/pricing" },
            { label: "Support", href: "/support" },
          ].map((item) => (
            <li key={item.href} className="border-b border-gray-100 last:border-b-0">
              <a
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 hover:text-[#387ed1] transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <DemoBanner/>
    </nav>
  );
}

export default Navbar;
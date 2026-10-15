function Navbar() {
  return (
    <nav className=" px-43 py-4 sticky top-0 z-10 flex items-center justify-between bg-white border-b border-gray-200">
      {/* Left Side: Logo */}
      <div className="flex-shrink-0">
        <a href="/">
          <img src="/assets/logo.svg" alt="Logo" className="w-[130px] h-auto md:h-[18px] object-contain" />
        </a>
      </div>

      {/* Right Side: Navigation Links & Menu Icon */}
      <div className="flex items-center space-x-8">
        <ul className="hidden md:flex space-x-10 list-none m-0 p-0 text-[#424242] font-normal text-base">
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
          <li>
            {/* Hamburger Icon*/}
            <button className="text-gray-600 hover:text-black">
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
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

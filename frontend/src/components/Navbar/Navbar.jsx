import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "Custom Bouquet", path: "/custom-bouquet" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={
        isHome
          ? `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
              scrolled
                ? "bg-white/95 backdrop-blur-md border-b border-[#C89B4B]/25 shadow-sm"
                : "bg-transparent"
            }`
          : "sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#C89B4B]/25 shadow-sm"
      }
    >
      <nav className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-24">
          <a href="/" className="justify-self-start">
            <img
              src={logo}
              alt="Bloomify Logo"
              className="h-16 sm:h-20 w-auto object-contain"
            />
          </a>

          <div
            className={`hidden lg:flex items-center justify-center ${
              isHome ? "gap-6 xl:gap-7 lg:mr-28" : "gap-8"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="text-[14px] font-semibold tracking-wide text-[#3D162C] hover:text-[#E05A84] transition relative group whitespace-nowrap"
              >
                {link.name}
                <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#C89B4B] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center justify-self-end gap-6">
            <a
              href="/login"
              className="hidden sm:block text-sm font-semibold text-[#3D162C] hover:text-[#E05A84] transition"
            >
              Login
            </a>

            <a
              href="/cart"
              className="relative text-[#3D162C] hover:text-[#E05A84] transition"
              aria-label="Shopping Cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-[#E05A84] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-[#3D162C] p-1"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-[#F9D9E2] py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 text-sm font-semibold text-[#3D162C] hover:bg-[#FFF9F7] hover:text-[#E05A84] rounded-lg"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

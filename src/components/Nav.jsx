import { headerLogo } from "../assets/images";
import { hamburger } from "../assets/icons";
import { useState } from "react";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="p-6 max-container fixed top-0 left-0 right-0 bg-white z-20">
      <nav className="flex justify-between items-center relative">
        <a href="/">
          <img src={headerLogo} alt="Nike Logo" width={130} height={29} />
        </a>
        <ul
          className={`flex justify-end items-center gap-16 ${
            isMenuOpen
              ? "fixed top-20 left-0 w-full bg-white  p-4 gap-4 z-10 flex flex-col"
              : "max-lg:hidden"
          }`}
        >
          <li>
            <a href="#home" onClick={() => setIsMenuOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>
              About Us
            </a>
          </li>
          <li>
            <a href="#products" onClick={() => setIsMenuOpen(false)}>
              Products
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>
              Contact Us
            </a>
          </li>
        </ul>
        <button
          className="hidden max-lg:block cursor-pointer bg-transparent border-none p-0"
          onClick={() => {
            console.log("Hamburger clicked");
            setIsMenuOpen(!isMenuOpen);
          }}
        >
          <img
            src={hamburger}
            alt="Menu"
            width={24}
            height={18}
            onClick={() => {
              console.log("Image clicked");
              setIsMenuOpen(!isMenuOpen);
            }}
          />
        </button>
      </nav>
    </header>
  );
};

export default Nav;

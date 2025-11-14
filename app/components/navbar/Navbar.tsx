import { Logo } from "./Logo";
import { useState } from "react";

// Navbar Component
export const Navbar: React.FC<{ isSticky: boolean }> = ({ isSticky }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav
      className={`w-full transition-all duration-300 ${
        isSticky ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <button className="hidden text-[#FF5037] bg-white items-center gap-2 md:flex px-4 box-shadow font-semibold text-xs md:text-sm py-2 rounded-lg hover:bg-gray-50">
              <span>Add your listing</span>
              <img src="/assets/images/navbar/downArrow.png" alt="" />
            </button>
            <button className="hidden text-[#FF5037] bg-white items-center gap-2 md:flex px-4 box-shadow font-semibold text-xs md:text-sm py-2 rounded-lg hover:bg-gray-50">
              <span>EN</span>
              <img src="/assets/images/navbar/downArrow.png" alt="" />
            </button>
            <button className="hidden text-[#FF5037] bg-white items-center gap-2 md:flex px-4 box-shadow font-semibold text-xs md:text-sm py-2 rounded-lg hover:bg-gray-50">
              <img src="/assets/images/navbar/profile.png" alt="" />
            </button>
          </div>
          <div className="flex md:hidden items-center gap-2">

          <button className=" bg-white items-center gap-2 flex px-4 box-shadow font-semibold text-xs md:text-sm py-2 rounded-lg hover:bg-gray-50">
            <span>Add your listing</span>
            <img src="/assets/images/navbar/downArrow.png" alt="" />
          </button>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-10 h-10 cursor-pointer flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <img src="/assets/images/navbar/menu.svg" alt="" />
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-2">
            <button className="w-full px-4 py-2 text-sm text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Add your listing
            </button>
            <button className="w-full px-4 py-2 text-sm text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              EN
            </button>
            <button className="w-full px-4 py-2 text-sm text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Account
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

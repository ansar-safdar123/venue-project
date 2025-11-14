"use client";
import React, { useState, useEffect } from "react";

import { Logo } from "./components/navbar/Logo";
import { SearchBar } from "./components/navbar/SearchBar";
import { Navbar } from "./components/navbar/Navbar";
import { HeroSlider } from "./components/heroSection/HeroSlider";
import EventSearchBar from "./components/navbar/EventSearchBar";
import "./home.css";
// Main Component
const VenueBookingHero: React.FC = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          setIsSticky(currentScrollY > 300);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)] font-poppins bg-gray-50">
      {/* Sticky Navbar */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
          isSticky ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <Logo />

              <div className="hidden lg:flex justify-center mx-8">
                <EventSearchBar />
              </div>

              <div className="flex items-center gap-4">
                <button className=" text-[#FF5037] items-center gap-2 flex px-4 box-shadow font-semibold text-xs md:text-sm py-2 rounded-lg hover:bg-gray-50">
                  <span>Add your listing</span>
                  <img src="/assets/images/navbar/downArrow.png" alt="" />
                </button>
                <button className="hidden text-[#FF5037] items-center gap-2 md:flex px-4 box-shadow font-semibold text-xs md:text-sm py-2 rounded-lg hover:bg-gray-50">
                  <span>EN</span>
                  <img src="/assets/images/navbar/downArrow.png" alt="" />
                </button>
                <button className=" text-[#FF5037] items-center gap-2 flex px-4 box-shadow font-semibold text-xs md:text-sm py-2 rounded-lg hover:bg-gray-50">
                  <img src="/assets/images/navbar/profile.png" alt="" />
                </button>
              </div>
            </div>
            <div className="pb-3 lg:hidden flex justify-center lg:mx-8">
              <EventSearchBar />
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-[680px] lg:h-[745px]">
        <HeroSlider />

        <div className="absolute inset-0 flex flex-col">
          <Navbar isSticky={false} />

          <div className="flex-1 -mt-16 flex flex-col items-center justify-center font-semibold px-4 md:px-8 pb-20">
            <h1 className="text-white text-[30px] max-w-full md:max-w-xl md:text-5xl lg:text-6xl font-semibold text-center mb-8 lg:max-w-2xl tracking-tight lg:mb-12">
              Celebrate <br className="hidden md:block lg:hidden" /> in venues
              big and small
            </h1>

            <div className="md:block w-full max-w-4xl">
             <SearchBar isSticky={isSticky} />

            </div>
          </div>
        </div>
      </div>

      {/* scrol down to see top bar */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold mb-8">Featured Venues</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="h-48 bg-gray-300"></div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">
                  Venue Name {item}
                </h3>
                <p className="text-gray-600 text-sm">Dubai, UAE</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VenueBookingHero;

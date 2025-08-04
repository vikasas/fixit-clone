import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
 const[backgrd , setbackgrd] = useState('bg-black')

  
 useEffect(() => {
  const handleScroll = () => {
    if(window.scrollY > 10){
      setbackgrd('bg-black')
    } 
    else{
      
      setbackgrd('bg-black')
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []); 

  return (
    <div className="z-20 fixed top-0 left-0 w-full"> 
      <div className={`flex flex-row justify-between items-center px-6 md:px-24 py-1 ${backgrd == "bg-black" ? "bg-black text-white" : "bg-white text-black"} `}>
        {/* Logo Section */}
        <Link  to="/">
        <div className="flex items-center transition-all ease duration-200 gap-x-2">
          <img
            alt="fixit"
            loading="lazy"
            width="25"
            height="25"
            decoding="async"
            src="https://www.fix-it.ai/_next/static/media/fixit_white_bg.3734d2d4.svg"
            style={{ color: "transparent" }}
          />
          <h4 className="text-[2rem] opacity-80 font-thin">fiXit</h4>
        </div>
        </Link>
        {/* Desktop Menu */}
        <div className="hidden md:flex text-sm lg:w-80 max-w-80 justify-end items-center gap-x-5">
          <a className="flex min-w-fit" href="/about">
            <button className="bg-transparent rounded-sm border px-3 py-1.5 flex min-w-fit font-bold  border-transparent">
              About Us
            </button>
          </a>
          <a href="/sol">
            <button className="bg-transparent rounded-sm border px-3 py-1.5 flex min-w-fit font-bold  border-transparent">
              Solutions
            </button>
          </a>
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white border-2 rounded-lg focus:outline-none">
            {/* Hamburger Icon */}
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center bg-black text-white py-4">
          <a className="py-2" href="/about">
            About Us
          </a>
          <a className="py-2" href="/sol">
            Solutions
          </a>
        </div>
      )}
      
    </div>
  );
}

export default Navbar;

"use client";
import React, { useEffect, useState } from "react";
import { VscAccount } from "react-icons/vsc";
import { GrLanguage } from "react-icons/gr";
import { PiStudentBold } from "react-icons/pi";
import { FaRegUser } from "react-icons/fa";
import { FaListUl } from "react-icons/fa";
import { motion } from "framer-motion";
import { userStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

function Header() {
  const navItems = [
    { label: "Procédure et chronologie", href: "/procedures" },
    { label: "Offres de formation", href: "/formation" },
    { label: "Inscription", href: "/Inscription" },
    { label: "Vie Etudiante", href: "/vieetudiante" },
    { label: "Contact", href: "/contact" },
  ];
  const [hideTop, setHideTop] = useState(false);
  const { userData, setField, resetUser } = userStore();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setHideTop(true);
      } else {
        setHideTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClear = () => {
    resetUser(); // reset Zustand state
    localStorage.removeItem("form-storage"); // remove from localStorage
  };

  return (
    <header className=" fixed top-0 left-0 z-50 right-0 w-full  border-b  border-gray-300">
      {/* Logo and top header */}
      <div className="flex flex-col">
        <div
          className={`bg-[#505050]  w-full h-fit flex flex-col-3 justify-center items-center
             transition-all duration-500 overflow-hidden
            ${
              hideTop ? "max-h-0 opacity-0 py-0" : "max-h-16 opacity-100 py-2"
            }`}
        >
          <img
            src="/logo2.png"
            className=" h-10 w-25 md:h-15 md:w-40 m-2  p-2"
          />

          <h1 className="text-white   w-3/4  text-center text-sm  md:text-base lg:text-lg">
            Ministère de l’enseignement supérieur et de la recherche
            scientifique
          </h1>
          <div className=" float-right w-40 hidden sm:block z-55">
            <button className=" m-1  bg-gray-100 p-2 w-fit rounded-xl text-xs hover:bg-[#ef5924] transition-colors duration-300 ease-in-out hover:font-bold hover:border-none">
              FR
            </button>
            <button className=" m-1  bg-gray-100 p-2 w-fit rounded-xl text-xs    hover:bg-[#ef5924] transition-colors duration-300 ease-in-out hover:font-bold ">
              EN
            </button>
            <button className=" m-1  bg-gray-100 p-2 w-fit rounded-xl text-xs  hover:bg-[#ef5924] transition-colors duration-300 ease-in-out hover:font-bold">
              عربى
            </button>
          </div>
          <div className="relative sm:hidden">
            <button className=" mx-2 w-7 bg-[#ef5924] p-2   text-xs  rounded-tr-md rounded-tl-md peer">
              <GrLanguage className="text-white" />
            </button>

            <ul className="absolute w-7 mx-2     shadow-lg hidden peer-focus:block rounded-br-md rounded-bl-md">
              <li className="px-2  hover:bg-white cursor-pointer text-xs">
                FR
              </li>
              <li className="px-2  hover:bg-white cursor-pointer text-xs">
                AR
              </li>
              <li className="px-2  hover:bg-white cursor-pointer text-xs">
                EN
              </li>
            </ul>
          </div>
        </div>

        {/* navbar */}

        <nav className=" block  h-full    md:flex items-center  space-x-4 justify-around  bg-[#f2f5f3] ">
          {/* bg-[#f2f5f3]/95 backdrop-blur supports-[backdrop-filter]:bg-gray-200/60 */}
          <div className="grid grid-cols-1">
            <Link href="/">
              <div className="hidden  md:flex flex-1  items-center justify-center text-[#245e38] text-sm  lg:text-lg mx-1 lg:mx-4 font-bold  text-center">
                <PiStudentBold className="w-10 h-10 font-xs lg:font-lg" />
                <span className=" w-32 py-2">International Students</span>
              </div>
            </Link>
            <p className="pl-18 hidden md:flex  text-sm">Study in Algeria</p>
          </div>
          <div className="animate-fadeIn flex-2/4 mx-2 px-2 h-full   flex flex-col sm:flex-row  sm:w-max justify-center items-center ">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="   w-full sm:flex-1 flex items-center justify-center   h-15 text-sm  lg:text-base lg:m-4 p-1 font-bold text-gray-700  hover:text-[#245e38] 
               relative   cursor-pointer 
   after:content-[''] after:absolute after:left-0 after:-bottom-0 
   after:w-0 after:h-[2px] after:bg-[#245e38]  
   after:transition-all after:duration-500 hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={handleClear}
              className=" w-full sm:flex-1 flex items-center justify-center h-15 xl:hidden   text-base lg:text-lg  p-1 font-bold text-gray-700  hover:text-[#245e38] 
             relative   cursor-pointer 
   after:content-[''] after:absolute after:left-0 after:-bottom-0 
   after:w-0 after:h-[2px] after:bg-[#245e38]  
   after:transition-all after:duration-500 hover:after:w-full"
            >
              <FaRegUser className="mx-2" />
              <span className="text-xs lg:text-sm font-bold">
                {userData.name}
              </span>
            </Link>
          </div>
          <div className=" hidden xl:block flex-1 w-56   flex flex-col h-full ">
            <Link
              href="/login"
              className=" py-4 flex-1   flex items-center text-white justify-center   bg-gradient-to-r from-[#3a6448] to-[#48a875] hover:text-[#ef5924]  "
            >
              <FaRegUser className="mx-2" />
              <span className="text-xs lg:text-sm font-bold  bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent hover:text-[#ef5924]">
                {userData.name}
              </span>
            </Link>
            <Link
              href="/Universities"
              className=" hover:text-[#ef5924] py-3 flex-1 border-t-2 border-t-[#3e6d4f] flex items-center text-white justify-center   bg-gradient-to-r from-[#3a6448] to-[#48a875]"
            >
              <FaListUl className="mx-1" />
              <span className=" hover:text-[#ef5924] text-xs  xl:text-sm mx-1 font-bold  text bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                Annuaire des universités
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;

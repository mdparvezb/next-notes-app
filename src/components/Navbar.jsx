"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RiFileEditLine } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { RxHamburgerMenu } from "react-icons/rx";
const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const username = useSelector((store) => store.appSlicer.user);
  return (
    <>
      {/* Desktop Navbar */}
      <header className="w-full bg-white py-2 px-2 md:px-10 flex justify-between items-center shadow-md fixed top-0 z-99">
        <Link href={"/"}>
          <h2 className="text-xl md:text-2xl text-orange-600 font-bold px-10">
            <div className="flex gap-2 items-center">
              {" "}
              <RiFileEditLine size={22} className="mt-1 text-blue-600" />
              <p>next-notes-app</p>
            </div>
          </h2>
        </Link>
        <ul className="hidden md:flex lg:flex items-center justify-between gap-4 md:gap-14 px-2 md:px-10 font-bold text-gray-700 hover:text-gray-900">
          <li>
            {" "}
            <Link href={"/"}>Home</Link>{" "}
          </li>
          <li>
            {" "}
            <Link href={"/about"}>About</Link>{" "}
          </li>
          {username && (
            <li>
              {" "}
              <Link href={"/profile"}>Profile</Link>{" "}
            </li>
          )}

          <li>
            <button className="px-4 py-1 rounded-md transition bg-blue-800 hover:bg-blue-900 text-white">
              {" "}
              <Link href={`${username ? "" : "/login"}`}>
                {username ? username : "Login"}
              </Link>
            </button>
          </li>
        </ul>
        <RxHamburgerMenu
          size={25}
          className="lg:hidden md:hidden mr-2 text-blue-700"
          onClick={() => setMobileMenu(true)}
        />
      </header>

      {/* Mobile Navbar */}

      <div
        className={`${
          mobileMenu ? "block" : "hidden"
        } w-[90%] h-screen fixed top-0 right-0 bg-blue-600 z-99  md:hidden lg:hidden transition-all`}
      >
        <RxCross2
          size={25}
          className="text-white fixed top-4 ml-2 hover:bg-[rgba(255,255,255,0.6)] rounded-full cursor-pointer"
          onClick={() => setMobileMenu(false)}
        />
        <ul className="flex flex-col justify-center items-center py-20 text-white font-bold">
          <li className="w-full justify-center text-center py-4 border-b">
            <Link href={"/"} onClick={() => setMobileMenu(false)}>
              Home
            </Link>{" "}
          </li>
          <li className="w-full justify-center text-center py-4 border-b">
            {" "}
            <Link href={"/about"} onClick={() => setMobileMenu(false)}>
              About
            </Link>{" "}
          </li>
          {username && (
            <li className="w-full flexjustify-center text-center py-4 border-b">
              <Link href={"/profile"} onClick={() => setMobileMenu(false)}>
                Profile
              </Link>{" "}
            </li>
          )}

          <li className="w-full flex justify-center items-center text-center py-4 border-b">
            <button className=" flex justify-center items-center px-4 py-1 rounded-md transition bg-orange-700 hover:bg-orange-900 text-white">
              {" "}
              <Link
                href={`${username ? "" : "/login"}`}
                onClick={() => setMobileMenu(false)}
              >
                {username ? username : "Login"}
              </Link>
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;

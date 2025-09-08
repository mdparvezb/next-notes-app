"use client";
import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";
import { RiFileEditLine } from "react-icons/ri";

const Navbar = () => {
  const username = useSelector((store) => store.appSlicer.user);
  return (
    <header className="w-full bg-white py-2 px-2 md:px-10 flex justify-between items-center shadow-md fixed top-0 z-99">
      <Link href={"/"}>
        <h2 className="text-xl md:text-2xl text-orange-600 font-bold px-10">
          <div className="flex gap-2 items-center">
            {" "}
            <RiFileEditLine size={22} className="mt-1 text-blue-600" />{" "}
            <p>next-notes-app</p>
          </div>
        </h2>
      </Link>
      <ul className="md:flex items-center justify-between gap-4 md:gap-14 px-2 md:px-10 font-bold text-gray-700 hover:text-gray-900 hidden">
        <li>
          {" "}
          <Link href={"/"}>Home</Link>{" "}
        </li>
        <li>
          {" "}
          <Link href={"/about"}>About</Link>{" "}
        </li>
        {username && <li>
          {" "}
          <Link href={"/profile"}>Profile</Link>{" "}
        </li>}

        <li>
          <button className="px-4 py-1 rounded-md transition bg-blue-800 hover:bg-blue-900 text-white">
            {" "}
            <Link href={`${username ? "" : "/login"}`}>
              {username ? username : "Login"}
            </Link>
          </button>
        </li>
      </ul>
    </header>
  );
};

export default Navbar;

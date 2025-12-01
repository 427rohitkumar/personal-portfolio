"use client";
import React, { useState } from "react";
import { Code, Menu, X } from "@deemlol/next-icons";
import { usePathname } from "next/navigation";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "About-Me", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Blogs", path: "/blogs" },
  ];

  return (
    <>
      <div className="flex justify-between items-center py-4">
        <div className="flex gap-2 items-center">
          <Code size={34} color="#075FE4" />
          <h1 className="font-extrabold text-3xl">Developer</h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-[1rem] lg:text-xs items-center">
          {navItems.map((item) => (
            <li
              key={item.path}
              className={`cursor-pointer transition pb-1
              ${
                pathname === item.path
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "hover:text-blue-600"
              }`}
            >
              {item.name}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Menu size={28} color="white" />
        </button>
      </div>

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-[70%] max-w-[260px] shadow-xl transform
        ${open ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 z-50`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">Developer</h2>
          <button onClick={() => setOpen(false)}>
            <X size={28} color="white" />
          </button>
        </div>

        <ul className="flex flex-col gap-6 p-4 font-medium text-lg">
          {navItems.map((item) => (
            <li
              key={item.path}
              className={`cursor-pointer transition pb-1
              ${
                pathname === item.path
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "hover:text-color-brand"
              }`}
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-bg-primary bg-opacity-40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

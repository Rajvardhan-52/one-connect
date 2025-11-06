// /app/components/layout/Topbar.tsx
'use client';
import React from 'react';
import { FiSearch } from 'react-icons/fi'; // search icon

export default function Topbar() {
  return (
    <header
      className="fixed top-0 left-0 right-0 h-16 border-b bg-white flex items-center justify-between px-6 z-50"
      role="banner"
    >
      {/* ---------- Left Section: Logo ---------- */}
      <img
        src="oneconnect.png"
        alt="OneConnect Logo"
        className="w-40  h-auto "
      />
      {/* ---------- Right Section: Search + Profile ---------- */}
      <div className="flex items-center gap-6">
        {/* Search box */}
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input
            type="text"
            placeholder="Search SIM"
            className="pl-10 pr-4 py-2 w-80  border border-gray-300 rounded-lg  "
          />
        </div>

        {/* Email + Avatar */}
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 bg-[#a3f39f] rounded-full flex items-center justify-center font-medium text-black">
            OC
          </div>
          <div className="flex flex-col leading-tight">
    <span className="text-gray-700 text-sm font-medium">rajvardhan@gmail.com</span>
    <span className="text-gray-500 text-xs">One Connect</span>
  </div>
          
          
        </div>
      </div>
    </header>
  );
}

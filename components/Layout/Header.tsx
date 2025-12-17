"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    // <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
    <header className="fixed top-0 left-0 w-full z-50 bg-[#FBCADD]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 lg:px-0">
        <Link href="/" className="flex items-center">
          <Image
            src="/accets/logo.png"
            width={120}
            height={120}
            alt="Logo"
            className="w-20 sm:w-24 md:w-28 h-auto"
            priority
          />
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-[17px] text-gray-700 font-normal">
          <Link href="/about" className="hover:text-gray-900 transition">
            About
          </Link>
          <Link href="/services" className="hover:text-gray-900 transition">
            Services
          </Link>
          <Link href="/mindcraft" className="hover:text-gray-900 transition">
            MindCraft
          </Link>
          <Link href="/nutrition" className="hover:text-gray-900 transition">
            Nutrition
          </Link>
          <Link href="/blogs" className="hover:text-gray-900 transition">
            Blogs
          </Link>
          <Link href="/podcast" className="hover:text-gray-900 transition">
            Podcast
          </Link>
          <Link href="/contact" className="hover:text-gray-900 transition">
            Contact
          </Link>
        </div>

        <button className="hidden lg:block bg-[#E8F5DB] text-gray-700 px-5 py-2 rounded-full text-[17px] hover:bg-green-300 transition whitespace-nowrap">
          Book Appointment
        </button>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden flex flex-col gap-1 focus:outline-none"
        >
          <span
            className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
              open ? "rotate-45 translate-y-1" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
              open ? "-rotate-45 -translate-y-1" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`
          lg:hidden bg-[#FBCADD] shadow-inner px-6 py-4 space-y-4 text-[17px] 
          text-gray-700 font-normal font-poppins transition-all duration-300 overflow-hidden
          ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <Link onClick={() => setOpen(false)} href="/about" className="block">
          About
        </Link>

        <Link onClick={() => setOpen(false)} href="/services" className="block">
          Services
        </Link>

        <Link
          onClick={() => setOpen(false)}
          href="/mindcraft"
          className="block"
        >
          MindCraft
        </Link>

        <Link
          onClick={() => setOpen(false)}
          href="/nutrition"
          className="block"
        >
          Nutrition
        </Link>

        <Link onClick={() => setOpen(false)} href="/blogs" className="block">
          Blogs
        </Link>
        <Link onClick={() => setOpen(false)} href="/podcast" className="block">
          Podcast
        </Link>

        <Link onClick={() => setOpen(false)} href="/contact" className="block">
          Contact
        </Link>

        <button className="bg-[#E8F5DB] w-full text-gray-700 py-2 rounded-full hover:bg-green-300 transition">
          Book Appointment
        </button>
      </div>
    </header>
  );
}

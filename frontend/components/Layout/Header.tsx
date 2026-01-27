"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Modal } from "../Ui/Modal";
import { Form } from "../Ui/Form";
import { usePathname } from "next/navigation";

export function Header() {
  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "MindCraft", href: "/mindcraft" },
    // { name: "Nutrition", href: "/nutrition" },
    // { name: "Academy", href: "/training-academy" },
    { name: "Blogs", href: "/blogs" },
    { name: "Podcast", href: "/podcast" },
    { name: "Contact", href: "/contact" },
  ];

  const [open, setOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const pathname = usePathname();
  const isHome = pathname === "/";

  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // <header className="fixed top-0 left-0 w-full z-50 bg-[#FBCADD]">
    <header
      //  ${
      //    isMobile || scrolled
      //      ? //  ? "bg-[#FBCADD] drop-shadow-xl/25"
      //        "bg-[#FBCADD]/95 shadow-lg backdrop-blur-md"
      //      : //  : "bg-transparent"
      //        "bg-white/5 backdrop-blur-md"
      //  }
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300
        ${
          isMobile || scrolled
            ? isHome
              ? "bg-[#FBCADD]/95 shadow-lg"
              : "bg-[#FBCADD]/95 shadow-lg backdrop-blur-md"
            : isHome
              ? "bg-transparent"
              : "bg-white/5 backdrop-blur-md"
        }

     `}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 lg:px-0">
        <Link href="/" onClick={closeMenu} className="flex items-center">
          <Image
            src="/accets/logo.png"
            width={100}
            height={100}
            alt="Logo"
            className="w-20 sm:w-24 md:w-28 h-auto"
            priority
          />
        </Link>

        {/* <div className="hidden lg:flex items-center gap-8 text-[17px] text-gray-700 font-normal"> */}
        <div
          className={`hidden lg:flex items-center gap-8 text-[17px] font-normal transition-colors
            ${scrolled ? "text-gray-700" : "text-gray-900"}
            `}
        >
          {navLinks.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="hover:text-gray-900 transition"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <button
          className="hidden lg:block bg-[#E8F5DB] hover:bg-[#d3edc8] text-[17px] text-gray-700 hover:text-gray-900 font-medium px-8 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          onClick={() => setOpenModal(true)}
        >
          Book Consultation
        </button>

        <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
          <Form />
        </Modal>

        <button
          onClick={toggleMenu}
          className="lg:hidden flex flex-col gap-1 focus:outline-none"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-gray-700"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-0.5 bg-gray-700"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-gray-700"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-[#FBCADD] shadow-inner px-6 py-4 space-y-4 text-[17px] text-gray-900 font-normal font-poppins overflow-hidden"
          >
            {navLinks.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={item.href} onClick={closeMenu} className="block">
                  {item.name}
                </Link>
              </motion.div>
            ))}

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              // className="bg-[#E8F5DB] w-full text-gray-700 py-2 rounded-full hover:bg-[#d3edc8] transition"
              className="bg-[#E8F5DB] hover:bg-[#d3edc8] text-[17px] text-gray-900 font-medium px-8 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              onClick={() => setOpenModal(true)}
            >
              Book Consultation
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

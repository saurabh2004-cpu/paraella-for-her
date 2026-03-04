"use client";

import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Modal } from "../Ui/Modal";
import { Form } from "../Ui/Form";
import { usePathname } from "next/navigation";
import { useImages } from "@/public/Assets/assets";
import { MyUserContext } from "@/context/MyUserContext";
import { ChevronDown } from "lucide-react";

export function Header() {
  const context = useContext(MyUserContext);
  if (!context) return null;
  const { serviceWithSubserviceList } = context;

  const services = useMemo(
    () => [...(serviceWithSubserviceList || [])].reverse(),
    [serviceWithSubserviceList],
  );

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "MindCraft", href: "/mindcraft" },
    { name: "Blogs", href: "/blogs" },
    { name: "Podcast", href: "/podcast" },
    { name: "Contact", href: "/contact" },
  ];

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState<string | null>(
    null,
  );

  const [open, setOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const images = useImages();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => {
    setOpen(false);
    setActiveDropdown(null);
    setActiveSubDropdown(null);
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
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300
        ${
          isMobile || scrolled
            ? "bg-[#FBCADD]/95 shadow-lg backdrop-blur-md"
            : isHome
              ? "bg-transparent"
              : "bg-white/5 backdrop-blur-md"
        }
      `}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 lg:px-0">
        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex justify-center items-center gap-x-2 flex-nowrap group"
        >
          <Image
            src={images.logo2}
            width={100}
            height={100}
            alt="Logo"
            className="w-14 sm:w-16 h-auto group-hover:opacity-70 transition"
            priority
          />
          <div className="space-y-1 lg:space-y-0">
            <h3 className="text-xs sm:text-sm lg:text-base text-[#EF5899] group-hover:opacity-70 transition">
              Para Ella - For Her
            </h3>
            <p className="text-xs text-[#B25695] group-hover:opacity-70 transition">
              Center for Cosmetic Reconstructive <br /> Urogynecology and Sexual
              Medicine
            </p>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center gap-8 text-[17px] font-normal">
          {navLinks.map((item) => {
            // SERVICES
            if (item.name === "Services") {
              return (
                <div
                  key="services"
                  className="relative flex items-center gap-1"
                  onMouseEnter={() => setActiveDropdown("services")}
                  onMouseLeave={() => {
                    setActiveDropdown(null);
                    setActiveSubDropdown(null);
                  }}
                >
                  {/* MAIN LINK */}
                  <Link href="/services">Services</Link>

                  {/* ICON */}
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-200 ${
                      activeDropdown === "services" ? "rotate-180" : ""
                    }`}
                  />

                  {/* MAIN DROPDOWN */}
                  {activeDropdown === "services" && (
                    <div className="absolute top-full left-0 bg-white border border-gray-200 rounded-xl shadow-xl min-w-[260px] py-0 z-50">
                      {services?.map((service: any, index: number) => (
                        <div
                          key={service._id}
                          className="relative group"
                          onMouseEnter={() => setActiveSubDropdown(service._id)}
                          onClick={() => {
                            setActiveDropdown(null);
                            setActiveSubDropdown(null);
                          }}
                        >
                          {/* SERVICE ITEM */}
                          <div
                            className={`flex items-center justify-between px-4 py-2 hover:bg-gray-100  border-b border-gray-200  cursor-pointer ${index === 0 ? "rounded-t-xl" : ""}  ${index === service.length - 1 ? "rounded-b-xl border-b-0" : ""}`}
                          >
                            <Link
                              href={`/services/${service.slug}`}
                              className="flex-1"
                            >
                              {service.name}
                            </Link>

                            {service.subservices?.length > 0 && (
                              <span className="text-gray-400">
                                <ChevronDown
                                  size={20}
                                  className={`transition-transform duration-200 ${
                                    activeSubDropdown === service._id
                                      ? "-rotate-90"
                                      : ""
                                  }`}
                                />
                              </span>
                            )}
                          </div>

                          {/* SUBMENU PANEL (RIGHT SIDE) */}
                          {activeSubDropdown === service._id &&
                            service.subservices?.length > 0 && (
                              <div
                                onClick={() => {
                                  setActiveDropdown(null);
                                  setActiveSubDropdown(null);
                                }}
                                // className="absolute top-0 left-full ml-0 bg-white border border-gray-200 rounded-xl shadow-xl min-w-[240px] h-64 overflow-y-auto py-0 scrollbar-hide"
                                className="absolute top-0 left-full ml-0 bg-white border border-gray-200 rounded-xl shadow-xl min-w-[240px] py-0"
                              >
                                {service.subservices.map(
                                  (sub: any, subIndex: number) => (
                                    <Link
                                      key={sub._id}
                                      href={`/services/${service.slug}/${sub.slug}`}
                                      // className={`block px-4 py-2 hover:bg-gray-100 border-b border-gray-200  ${subIndex === 0 ? "rounded-t-xl" : ""}  ${subIndex === service.length - 1 ? "rounded-b-xl border-b-0" : ""}`}
                                      className={`block text-xs px-4 py-2 hover:bg-gray-100 border-b border-gray-200  ${subIndex === 0 ? "rounded-t-xl" : ""}  ${subIndex === service.length - 1 ? "rounded-b-xl border-b-0" : ""}`}
                                    >
                                      {/* {sub.name} */}
                                      {sub.name
                                        .replace(/\s*\(.*?\)\s*/g, "")
                                        .trim()}
                                    </Link>
                                  ),
                                )}
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // NORMAL LINKS
            return (
              <Link key={item.name} href={item.href}>
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* BUTTON */}
        <button
          className="hidden lg:block bg-[#E8F5DB] px-8 py-2 rounded-full whitespace-nowrap"
          onClick={() => setOpenModal(true)}
        >
          Book Consultation
        </button>

        <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
          <Form />
        </Modal>

        {/* MOBILE MENU BUTTON */}
        <button onClick={toggleMenu} className="lg:hidden flex flex-col gap-1">
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : {}}
            className="w-6 h-0.5 bg-gray-700"
          />
          <motion.span
            animate={open ? { opacity: 0 } : {}}
            className="w-6 h-0.5 bg-gray-700"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : {}}
            className="w-6 h-0.5 bg-gray-700"
          />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#FBCADD] px-4 py-4 space-y-3"
          >
            {navLinks.map((item) => {
              if (item.name === "Services") {
                return (
                  <div key="services" className="">
                    {/* MAIN SERVICES */}
                    <div className="flex items-center justify-between px-2 py-2 cursor-pointer">
                      <Link
                        href="/services"
                        onClick={closeMenu}
                        className="block px-0 py-2 text-[16px]"
                      >
                        Services
                      </Link>

                      <ChevronDown
                        size={18}
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === "services" ? null : "services",
                          )
                        }
                        className={`transition-transform duration-200 ${
                          activeDropdown === "services" ? "rotate-180" : ""
                        }`}
                      />
                    </div>

                    {/* SERVICES LIST */}
                    <AnimatePresence>
                      {activeDropdown === "services" && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-hidden bg-white rounded-xl"
                        >
                          {services.map((service: any, index: number) => (
                            <div
                              key={service._id}
                              className={`border-b border-gray-200 ${index === service.length - 1 ? "rounded-b-xl border-b-0" : ""}`}
                            >
                              {/* SERVICE ITEM */}
                              <div className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50">
                                <Link
                                  href={`/services/${service.slug}`}
                                  onClick={closeMenu}
                                >
                                  {service.name}
                                </Link>
                                {service.subservices?.length > 0 && (
                                  <ChevronDown
                                    size={16}
                                    onClick={() =>
                                      setActiveSubDropdown(
                                        activeSubDropdown === service._id
                                          ? null
                                          : service._id,
                                      )
                                    }
                                    className={`transition-transform duration-200 ${
                                      activeSubDropdown === service._id
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  />
                                )}
                              </div>

                              {/* SUB SERVICES */}
                              <AnimatePresence>
                                {activeSubDropdown === service._id &&
                                  service.subservices?.length > 0 && (
                                    <motion.div
                                      initial={{ height: 0 }}
                                      animate={{ height: "auto" }}
                                      exit={{ height: 0 }}
                                      className="overflow-hidden bg-gray-50 max-h-40 overflow-y-auto"
                                    >
                                      {service.subservices.map((sub: any) => (
                                        <Link
                                          key={sub._id}
                                          href={`/services/${service.slug}/${sub.slug}`}
                                          onClick={closeMenu}
                                          className={`block px-6 py-2 text-sm text-gray-700 border-t border-gray-200`}
                                        >
                                          {sub.name}
                                        </Link>
                                      ))}
                                    </motion.div>
                                  )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  className="block px-2 py-2 text-[16px]"
                >
                  {item.name}
                </Link>
              );
            })}

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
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

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Modal } from "../Ui/Modal";
// import { Form } from "../Ui/Form";
// import { usePathname } from "next/navigation";
// import { useImages } from "@/public/Assets/assets";

// export function Header() {
//   const navLinks = [
//     { name: "About", href: "/about" },
//     { name: "Services", href: "/services" },
//     { name: "MindCraft", href: "/mindcraft" },
//     // { name: "Nutrition", href: "/nutrition" },
//     // { name: "Academy", href: "/training-academy" },
//     { name: "Blogs", href: "/blogs" },
//     { name: "Podcast", href: "/podcast" },
//     { name: "Contact", href: "/contact" },
//   ];

//   const [open, setOpen] = useState(false);
//   const [openModal, setOpenModal] = useState(false);

//   const [scrolled, setScrolled] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);

//   const images = useImages();
//   const pathname = usePathname();
//   const isHome = pathname === "/";

//   const toggleMenu = () => {
//     setOpen((prev) => !prev);
//   };

//   const closeMenu = () => {
//     setOpen(false);
//   };

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 768);
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       //  ${
//       //    isMobile || scrolled
//       //      ? //  ? "bg-[#FBCADD] drop-shadow-xl/25"
//       //        "bg-[#FBCADD]/95 shadow-lg backdrop-blur-md"
//       //      : //  : "bg-transparent"
//       //        "bg-white/5 backdrop-blur-md"
//       //  }
//       className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300
//         ${
//           isMobile || scrolled
//             ? isHome
//               ? "bg-[#FBCADD]/95 shadow-lg"
//               : "bg-[#FBCADD]/95 shadow-lg backdrop-blur-md"
//             : isHome
//               ? "bg-transparent"
//               : "bg-white/5 backdrop-blur-md"
//         }

//      `}
//     >
//       <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 lg:px-0">
//         <Link href="/" onClick={closeMenu} className="flex items-center">
//           <Image
//             src={images.logo}
//             width={100}
//             height={100}
//             alt="Logo"
//             className="w-20 sm:w-24 md:w-28 h-auto"
//             priority
//           />
//         </Link>

//         <div
//           className={`hidden lg:flex items-center gap-8 text-[17px] font-normal transition-colors
//             ${scrolled ? "text-gray-700" : "text-gray-900"}
//             `}
//         >
//           {navLinks.map((item, index) => (
//             <Link
//               key={index}
//               href={item.href}
//               className="hover:text-gray-900 transition"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         <button
//           className="hidden lg:block bg-[#E8F5DB] hover:bg-[#d3edc8] text-[17px] text-gray-700 hover:text-gray-900 font-medium px-8 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer"
//           onClick={() => setOpenModal(true)}
//         >
//           Book Consultation
//         </button>

//         <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
//           <Form />
//         </Modal>

//         <button
//           onClick={toggleMenu}
//           className="lg:hidden flex flex-col gap-1 focus:outline-none"
//         >
//           <motion.span
//             animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
//             className="w-6 h-0.5 bg-gray-700"
//           />
//           <motion.span
//             animate={open ? { opacity: 0 } : { opacity: 1 }}
//             className="w-6 h-0.5 bg-gray-700"
//           />
//           <motion.span
//             animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
//             className="w-6 h-0.5 bg-gray-700"
//           />
//         </button>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.3, ease: "easeInOut" }}
//             className="lg:hidden bg-[#FBCADD] shadow-inner px-6 py-4 space-y-4 text-[17px] text-gray-900 font-normal font-poppins overflow-hidden"
//           >
//             {navLinks.map((item, index) => (
//               <motion.div
//                 key={item.name}
//                 initial={{ x: -10, opacity: 0 }}
//                 animate={{ x: 0, opacity: 1 }}
//                 transition={{ delay: index * 0.05 }}
//               >
//                 <Link href={item.href} onClick={closeMenu} className="block">
//                   {item.name}
//                 </Link>
//               </motion.div>
//             ))}

//             <motion.button
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.3 }}
//               className="bg-[#E8F5DB] hover:bg-[#d3edc8] text-[17px] text-gray-900 font-medium px-8 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer"
//               onClick={() => setOpenModal(true)}
//             >
//               Book Consultation
//             </motion.button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

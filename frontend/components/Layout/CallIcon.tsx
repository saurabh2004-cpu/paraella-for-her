"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function CallIcon() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleVisibility = (): void => {
    setIsVisible(window.scrollY > 300);
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  if (!isVisible) return null;
  return (
    <Link
      href="tel:+7030242211"
      className="fixed bottom-20 right-6 bg-[#E8F5DB] hover:bg-[#d3edc8] text-gray-700 p-3 rounded-full shadow-lg cursor-pointer transition-colors duration-300 z-50"
      aria-label="Call"
    >
      <Phone size={24} />
    </Link>
  );
}

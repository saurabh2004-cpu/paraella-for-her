"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useImages } from "@/public/Assets/assets";

export default function WhatsAppIcon() {
  const images = useImages();

  const sendMessage = () => {
    const url = `https://wa.me/${`8983933533`}?text=${encodeURIComponent(
      `Hi Para Ella - For Her, I'm interested in your services. Can you please get back to me with more info? Thanks!`,
    )}`;
    window.open(url, "_blank");
  };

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
    <button
      onClick={sendMessage}
      className="fixed bottom-24 right-4 bg-[#01C501] text-white p-3 rounded-full shadow-lg cursor-pointer hover:text-[#DAD8FF] transition-colors duration-300 z-50"
      aria-label="WhatsApp"
    >
      <Image
        src={images.whatsapp}
        width={30}
        height={30}
        alt="WhatsApp Icon"
        // className="w-8 h-8"
      />
    </button>
  );
}

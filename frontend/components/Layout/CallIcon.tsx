"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useImages } from "@/public/Assets/assets";
import { motion } from "framer-motion";

export default function CallIcon() {
  const images = useImages();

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
    <Link href="tel:+7030242211" aria-label="Call">
      <div className="fixed bottom-40 right-3 p-1 aspect-square z-50">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-full bg-[#01C501]/25"
        />

        <div className="relative p-3 bg-[#01C501] rounded-full shadow-lg cursor-pointer">
          <Image src={images.call} width={30} height={30} alt="Call Icon" />
        </div>
      </div>
    </Link>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function BackBtn() {
  const router = useRouter();
  const pathname = usePathname();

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

  const handleBack = () => {
    const segments = pathname.split("/").filter(Boolean);

    // ["services", "slug", "subSlug"]
    if (segments.length === 3) {
      // SubService page → go to Service page
      router.replace(`/services/${segments[1]}`);
    } else if (segments.length === 2) {
      // Service page → go to Main Services
      router.replace("/services");
    } else {
      // fallback
      router.replace("/");
    }
  };

  return (
    <button
      onClick={handleBack}
      className="fixed bottom-60 right-4 bg-[#01C501] text-white p-3 rounded-full shadow-lg cursor-pointer hover:text-[#DAD8FF] transition-colors duration-300 z-50"
      aria-label="Back"
    >
      <ArrowLeft size={32} />
    </button>
  );
}

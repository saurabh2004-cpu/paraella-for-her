"use client";

import Image from "next/image";
import { LinkBtn } from "../Ui/LinkBtn";
import { useImages } from "@/public/Assets/assets";
import { useEffect, useState } from "react";

export function Hero() {
  const images = useImages();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    // <section className="relative w-full min-h-screen flex items-center justify-center px-6 sm:px-10 lg:px-24 pt-28">
    <>
      <section className="">
        {/* <div className="relative w-full min-h-screen flex items-center justify-center px-6 sm:px-10 lg:px-24 mt-18 sm:mt-24"> */}
        <div
          className={`relative w-full min-h-screen flex items-center justify-center px-6 sm:px-10 lg:px-24 ${isMobile ? "mt-19" : ""}`}
        >
          <div className="absolute inset-0">
            <Image
              src={images.homebg}
              alt="Background"
              fill
              priority
              className="object-cover object-center"
            />
          </div>

          <div className="relative z-15 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="flex flex-col justify-center space-y-4">
              <p className="text-white/90 text-base sm:text-lg font-medium tracking-wide">
                Not just for her, but because of her.
              </p>

              <h1 className="text-white font-semibold leading-tight text-4xl sm:text-5xl md:text-6xl">
                <span className="lg:whitespace-nowrap">
                  Your Urogynaecology &{" "}
                </span>
                <br className="hidden sm:block" />
                <span className="lg:whitespace-nowrap">
                  Sexual Medicine Experts
                </span>
              </h1>

              <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg">
                We are dedicated to addressing the full spectrum of women’s
                health - ranging from general gynecological concerns to
                overlooked intimate issues.
              </p>

              <LinkBtn
                text="Know more"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("our-story")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </div>
          </div>
        </div>
        <div className="relative z-10 -mt-38 h-[300px] w-full mx-auto bg-gradient-to-b from-transparent via-[#FBCADD] to-[#F3C0D233]" />
      </section>
    </>
  );
}

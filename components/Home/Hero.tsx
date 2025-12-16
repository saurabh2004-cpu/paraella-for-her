"use client";

import { Images } from "@/public/accets/assets";
import Image from "next/image";

export function Hero() {
  return (
    // <section className="relative w-full min-h-screen flex items-center justify-center px-6 sm:px-10 lg:px-24 pt-28">
    <section className="relative w-full min-h-screen flex items-center justify-center px-6 sm:px-10 lg:px-24 mt-24">
      <div className="absolute inset-0">
        <Image
          src={Images.homebg.src}
          alt="Background"
          fill
          priority
          className="object-cover object-top"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="flex flex-col justify-center space-y-4">
          <p className="text-white/90 text-base sm:text-lg font-medium tracking-wide">
            We Are Para ella
          </p>

          <h1 className="text-white font-bold leading-tight text-4xl sm:text-5xl md:text-6xl">
            Grace in Every Step,
            <br className="hidden sm:block" />
            Glow in Every Shade.
          </h1>

          <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-md">
            Para ella - Not just for her, but because of her. Where timeless
            grace and modern strength come together in perfect harmony.
          </p>

          <button className="bg-[#E8F5DB] text-gray-800 hover:bg-green-300 transition-all rounded-full px-8 py-3 text-sm md:text-base font-medium w-fit shadow-md">
            Know more
          </button>
        </div>
      </div>
    </section>
  );
}


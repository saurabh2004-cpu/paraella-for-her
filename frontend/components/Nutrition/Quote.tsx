"use client";

import Image from "next/image";
import { useImages } from "@/public/Assets/assets";

export function Quote() {
  const images = useImages();
  return (
    <section className="w-full bg-[#E8F5DB] overflow-hidden">
      <div className="relative max-w-8xl mx-auto min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src={images.decor8}
          alt="Juice"
          width={100}
          height={100}
          className="absolute bottom-0 left-0 w-32 sm:w-40 md:60 lg:w-80 mx-auto"
          priority
        />
        <Image
          src={images.decor9}
          alt="Cherry"
          width={100}
          height={100}
          className="absolute bottom-0 right-0 w-32 sm:w-40 md:60 lg:w-80 mx-auto"
          priority
        />

        <div className="max-w-xl px-4 sm:px-6 space-y-6 text-center">
          <Image
            src={images.decor7}
            alt="Appointment"
            width={100}
            height={100}
            className="w-12 mx-auto"
            priority
          />
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight">
            “The only nutrition program that I found reliable, easy to follow &
            supremely effective.”
          </h2>
          <p className="text-xl text-gray-700 leading-tight">Thomas Bradley</p>
        </div>
      </div>
    </section>
  );
}

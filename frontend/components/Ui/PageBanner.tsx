"use client";

import Image from "next/image";
import { useImages } from "@/public/Assets/assets";
import { StaticImageData } from "next/image";

interface PageBannerProps {
  title: string;
  description?: string;
  image?: string | StaticImageData;
}

export function PageBanner({ title, description, image }: PageBannerProps) {
  const images = useImages();
  return (
    // <section className="relative w-full min-h-[90vh] flex items-end justify-start py-28 px-6 sm:px-10 lg:px-24 mt-18 sm:mt-24">
    <section className="relative w-full min-h-[90vh] flex items-end justify-start py-28 px-6 sm:px-10 lg:px-24">
      <div className="absolute inset-0">
        <Image
          src={image || images.bgplaceholder}
          alt={title}
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      {/* <div className="absolute top-0 left-0 right-0 h-24 bg-black/30 backdrop-blur-md z-20" /> */}
      <div className="hidden lg:block absolute top-0 left-0 right-0 h-24 bg-white/30 backdrop-blur-md z-20" />

      <div className="absolute inset-0 bg-black/25"></div>

      <div className="z-10 max-w-lg text-white space-y-4 md:ml-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold">
          {title}
        </h2>
        <p className="text-sm sm:text-lg opacity-90 leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}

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

  // Split title if it contains ()
  const formatTitle = (text: string) => {
    const match = text.match(/^(.*?)\s*(\(.*\))$/);
    if (!match) return { main: text, sub: null };

    return {
      main: match[1],
      sub: match[2],
    };
  };

  const { main, sub } = formatTitle(title);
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

      <div className="z-10 text-white space-y-4 lg:ml-6">
        <h2 className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold leading-tight">
          {/* {title} */}
          {main}
          {sub && (
            <>
              <br />
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal">
                {/* <span className=""> */}
                {sub}
              </span>
            </>
          )}
        </h2>
        <p className="max-w-lg text-sm sm:text-lg opacity-90 leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}

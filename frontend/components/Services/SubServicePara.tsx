"use client";

import React from "react";
import Image from "next/image";
import { ServiceOverview } from "@/context/MyUserContext";
import { useImages } from "@/public/Assets/assets";

interface SubServiceParaProps {
  heading: string;
  list?: ServiceOverview[];
}

export const SubServicePara = ({ heading, list = [] }: SubServiceParaProps) => {
  const images = useImages();
  return (
    <section
      id="service-section"
      className="w-full py-8 sm:pt-12 md:pt-16 lg:pt-24 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto space-y-6 pb-4">
        <Image
          src={images.servicebgillustration}
          width={400}
          height={600}
          alt="girl"
          className="
            absolute
            top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2

            sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2
            md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2

            lg:top-1/3 lg:left-4 lg:translate-x-0 lg:translate-y-0
            xl:top-6 xl:left-1/2

            w-80 sm:w-80 md:w-120 lg:w-120
            opacity-90 pointer-events-none"
          priority
        />
        <h3 className="text-xl sm:text-2xl md:text-3xl font-medium mb-6 text-[#F558A4]">
          {`${heading}: An Overview`}
        </h3>
        {list.map((item, index) => (
          <p
            key={index}
            className="text-base sm:text-lg text-gray-700 leading-relaxed"
          >
            {item.paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

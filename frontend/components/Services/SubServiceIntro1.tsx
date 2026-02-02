"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { Check } from "lucide-react";
import { ServiceWhyNeeded } from "@/context/MyUserContext";
import { useImages } from "@/public/Assets/assets";

interface SubServiceIntro1Props {
  heading: string;
  needImage?: string | StaticImageData;
  list?: ServiceWhyNeeded[];
}

export const SubServiceIntro1 = ({
  heading,
  needImage,
  list = [],
}: SubServiceIntro1Props) => {
  const images = useImages();
  return (
    <section className="w-full py-4 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-12">
        <div className="space-y-6 pt-8">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900">
            {heading}
          </h3>

          <ul className="space-y-4">
            {list.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check
                  className="text-[#F558A4] mt-1 flex-shrink-0"
                  size={20}
                />
                <p className="text-base text-gray-900 font-normal leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative w-full min-h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]">
          <Image
            src={needImage || images.servicewhyneedillustration}
            fill
            alt="service"
            className="rounded-xl object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
};

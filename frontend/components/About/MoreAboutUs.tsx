"use client";

import React from "react";
import { SubHeader } from "../Ui/SubHeader";
import Image from "next/image";
import { ParaText } from "../Ui/ParaText";
import { ChevronRight } from "lucide-react";
import { useImages } from "@/public/Assets/assets";

export const MoreAboutUs = () => {
  const images = useImages();
  const list = [
    "World-class cosmetic and functional gynecological procedures",
    "Personalized sex and relationship counseling",
    "Workshops on sexual wellness, intimacy, and emotional health",
    "Community health camps and awareness drives",
  ];
  return (
    <section className="relative w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 gap-x-12">
        <div className="space-y-6">
          <SubHeader title="More About Us" align="start" />
          <h3 className="text-gray-900 text-3xl font-medium lg:mt-12">
            Dive Into Our Story
          </h3>
          <div className="max-w-2xl">
            <ParaText
              text="She is also trained in personal and sexual counseling from
            prestigious Indian institutes such as the Institute of Human
            Technology and Heart to Heart Counselling Centre. Her holistic
            approach combines clinical expertise with empathy, making her care
            deeply transformative for women across all life stages."
              align="justify"
            />
          </div>

          <h3 className="text-[#F558A4] text-2xl font-medium">
            What you’ll find at Para Ella…For Her :
          </h3>
          <ul className="space-y-4">
            {list.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-gray-900 text-sm sm:text-base md:text-lg leading-relaxed"
              >
                <ChevronRight size={20} className="sm:mt-1" />
                <p className="">{item}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[400px] sm:min-h-[600px] rounded-2xl overflow-hidden">
          <Image
            //  src="/Images/renuka2.JPG"
            src={images.renuka2}
            alt="Founder"
            fill
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

import React from "react";
import { SubHeader } from "../Ui/SubHeader";
import Image from "next/image";

export const MoreAboutUs = () => {
  const list = [
    "World-class cosmetic and functional gynecological procedures",
    "Personalized sex and relationship counseling",
    "Workshops on sexual wellness, intimacy, and emotional health",
    "Community health camps and awareness drives",
  ];
  return (
    <section className="relative w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 gap-x-12">
        <div className="col-span-1 lg:col-span-2 space-y-6">
          <SubHeader title="More About Us" align="start" />
          <h3 className="text-gray-900 text-3xl font-medium">
            Dive Into Our Story
          </h3>
          <p className="text-xl text-gray-700 leading-relaxed">
            She is also trained in personal and sexual counseling from
            prestigious Indian institutes such as the Institute of Human
            Technology and Heart to Heart Counselling Centre. Her holistic
            approach combines clinical expertise with empathy, making her care
            deeply transformative for women across all life stages.
          </p>
          <h3 className="text-[#F558A4] text-2xl font-medium">
            What you’ll find at Para Ella…For Her :
          </h3>
          <ul className="space-y-4">
            {list.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-gray-900 text-2xl font-medium leading-none">
                  ›
                </span>
                <p className="text-lg text-gray-900 font-medium leading-relaxed">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="">
          <Image
            src="/accets/about2.png"
            width={500}
            height={500}
            alt=""
            className="w-full h-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

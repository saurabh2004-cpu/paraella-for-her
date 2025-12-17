import { Check } from "lucide-react";
import Image from "next/image";
import React from "react";

interface SubServiceIntro1Props {
  heading: string;
  list: string[];
}

export const SubServiceIntro1 = ({ heading, list }: SubServiceIntro1Props) => {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-12">
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900">
            {heading}
          </h3>

          <ul className="space-y-4">
            {list.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check
                  className="text-[#F558A4] mt-1 flex-shrink-0"
                  size={16}
                />
                <p className="text-base sm:text-lg text-gray-900 font-medium leading-relaxed">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative w-full min-h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]">
          <Image
            src="/accets/ser1.png"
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

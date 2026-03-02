import React from "react";
import { SubHeader } from "../Ui/SubHeader";

export const AboutUs = () => {
  return (
    <section id="about-section" className="relative w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="About Us" align="start" />
        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-900 font-medium leading-relaxed">
          We promise compassionate care, personalized treatments, and unwavering
          support, ensuring your journey to safe, healthy, and hopeful life.
        </p>
      </div>
    </section>
  );
};

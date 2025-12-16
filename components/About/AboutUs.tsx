import React from "react";
import { SubHeader } from "../Ui/SubHeader";

export const AboutUs = () => {
  return (
     <section className="relative w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="About Us" align="start" />
        <p className="text-2xl text-gray-700 font-semibold leading-relaxed">We promise compassionate care, personalized treatments, and unwavering support, ensuring your journey to parenthood is safe, healthy, and hopeful.</p>
      </div>
    </section>
  );
};

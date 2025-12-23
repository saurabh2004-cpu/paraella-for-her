import React from "react";
import { SubHeader } from "../Ui/SubHeader";
import Image from "next/image";

export const Mission = () => {
  return (
    <section className="relative w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 gap-x-12">
        <div className="bg-[#B95298] p-6 sm:p-12 space-y-6 text-white text-center font-medium rounded-2xl">
          <h3 className="text-2xl">Our Vision</h3>
          <p className="text-lg">
            At Para Ella - For Her, our vision is to create a world where every
            woman - no matter her age or background - has access to advanced,
            affordable, and empathetic care for her intimate and overall
            well-being.
          </p>
        </div>
        <div className="bg-white p-6 sm:p-12 space-y-6 text-gray-900 text-center font-medium rounded-2xl shadow-xl">
          <h3 className="text-2xl text-[#F558A4]">Our Mission</h3>
          <p className="text-lg">
            At Para Ella - For Her, our mission is to help women regain their
            health, confidence, and quality of life with care that is kind,
            expert, and personal.
          </p>
        </div>
      </div>
    </section>
  );
};

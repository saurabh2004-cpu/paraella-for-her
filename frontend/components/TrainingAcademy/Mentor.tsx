"use client";

import React from "react";
import Image from "next/image";
// import { SubHeader } from "../Ui/SubHeader";
import { useImages } from "@/public/Assets/assets";

export const Mentor = () => {
  const images = useImages();
  return (
    <section className="relative w-full py-8 px-4 sm:px-6 lg:px-16 bg-white overflow-hidden">
      {/* <SubHeader title="Meet the Mentor"/> */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 gap-x-12">
        <div className="">
          <Image
            src={images.doctor3}
            width={500}
            height={500}
            alt=""
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>
        <div className="col-span-1 lg:col-span-2 space-y-6">
          <h3 className="text-[#F558A4] text-3xl font-medium">
            Meet Dr. Renuka Alsi Loya
          </h3>
          <div className="border-1 border-[#F558A4] rounded-lg p-2 py-3">
            <h2 className="text-2xl text-gray-900 font-medium">
              Founder | Gynaecological Surgeon | Intimacy Coach | Sexual Health
              Educator
            </h2>
          </div>
          <p className="text-xl text-gray-700 leading-relaxed">
            Dr. Renuka Alsi Loya is a pioneering specialist in women’s intimate
            health, with advanced training in psychosexual medicine, cosmetic
            gynecology, urogynaecology, and counseling. She holds a Fellowship
            in Psychosexual Medicine (Mysore) and a Master’s in Reconstructive &
            Cosmetic Gynecology, certified by leading global societies.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed">
            Her focus is on restoring confidence, comfort, and quality of life
            by addressing intimate health concerns often overlooked as “normal.”
            With expertise in both surgical and non-surgical solutions, she
            combines clinical excellence with a compassionate, holistic
            approach.
          </p>
          {/* <button className="bg-[#E1F4D7] hover:bg-[#d3edc8] text-green-900 font-medium px-8 py-2 rounded-full transition-colors shadow-sm cursor-pointer">
            Read more
          </button> */}
        </div>
      </div>
    </section>
  );
};

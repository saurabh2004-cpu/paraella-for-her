"use client";

import React from "react";
import Image from "next/image";
import { Form } from "../Ui/Form";
import { useImages } from "@/public/Assets/assets";

export const ServiceFormSection = ({ serviceName }: { serviceName?: string }) => {
  const images = useImages();

  return (
    <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading Section */}
        <div className="flex justify-center mb-16">
          <div className="relative inline-block group">
            <div className="absolute inset-0 flex items-center justify-center -z-10 translate-y-1">
              <Image
                src={images.headingbg}
                alt="Brush Stroke"
                width={280}
                height={80}
                className="w-full h-auto min-w-[220px] object-contain opacity-80"
              />
            </div>
            <h2 className="relative z-10 text-2xl sm:text-3xl font-medium text-gray-900 px-8 py-2 font-playfair">
              Contact us
            </h2>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          {/* Left Side: Form */}
          <div className="w-full">
            <Form isServicePage={true} />
          </div>

          {/* Right Side: Doctor Image & Info */}
          <div className="flex flex-col h-full">
            <div className="rounded-[1.5rem] overflow-hidden shadow-md mb-8">
              <Image
                src={images.renuka1}
                alt="Dr. Renuka Alsi Loya"
                width={800}
                height={600}
                className="w-full h-[320px] sm:h-[400px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div> 
            <div className="space-y-6 px-1 shrink-0">
              <h3 className="text-3xl sm:text-4xl font-semibold text-[#CA0958] font-playfair text-center lg:text-left">
                Dr. Renuka Alsi Loya
              </h3>
              <div className="space-y-4">
                <p className="text-sm sm:text-base text-gray-800 font-medium text-justify">
                  Dr Renuka is the best and Marathwada first Uro-Gynecologist and Sexologist, with expertise from high end Laparoscopic Surgeries to Psycho Sexual Counselling. She heads the only and first Centre of Central Maharashtra catering the intimate and unspoken concerns of females.
                </p>
                <p className="text-sm sm:text-base text-gray-800 font-medium text-justify">
                  May it be any sexual problems for the couples like vaginismus to erectile problems, from gynecological concern from childhood to menopause affecting the quality of life, any genital cosmetic concern like from vaginal tightening to body contouring, from surgery where uterus is preserved to vaginas are reconstructed, her compassionate and empathetic approach with all round skills from surgery to counselling, makes her the best to get treated for{" " + serviceName}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

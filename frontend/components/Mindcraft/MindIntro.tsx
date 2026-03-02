"use client";

import React from "react";
import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { useImages } from "@/public/Assets/assets";

export const MindIntro = () => {
  const images = useImages();

  return (
    <section
      id="mindcraft-section"
      className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="Mindcraft" />

        <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 gap-x-12">
          <div className="border-3 border-[#F558A4] flex justify-center items-center p-3 sm:p-4">
            <div className="relative w-full h-[250px] sm:h-[350px] md:h-[420px] lg:h-full">
              <Image
                src={images.seminar}
                fill
                alt="Workshop"
                priority
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg text-[#F558A4] leading-relaxed">
                The Talk - Age-Appropriate Sex Education Workshops
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Empowering young minds with knowledge, The Talk offers
                age-appropriate sex education workshops designed to address
                curiosity, dispel myths, and promote healthy attitudes. From
                understanding body changes to the importance of consent and safe
                practices, this workshop equips children and teens with the
                tools to navigate their growing years confidently and
                responsibly.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg text-[#F558A4] leading-relaxed">
                Parent Circle - Workshops for Raising Informed Kids
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Parent Circle equips parents with the skills and knowledge to
                have open and informed conversations about sex, relationships,
                and personal safety. Addressing common challenges, these
                workshops focus on fostering trust and communication, enabling
                parents to guide their children through their developmental
                stages confidently and effectively.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg text-[#F558A4] leading-relaxed">
                Her Health, Her Choice - Female Sexual Health Education
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Her Health, Her Choice is a dedicated workshop for women to
                learn about their sexual and reproductive health at every life
                stage. Topics include menstrual health, menopause management,
                sexual dysfunction treatment, and genital aesthetics. With
                expert guidance, women can understand their bodies better and
                make informed health choices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

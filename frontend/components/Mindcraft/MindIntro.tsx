import Image from "next/image";
import React from "react";
import { SubHeader } from "../Ui/SubHeader";
import { Images } from "@/public/accets/assets";

export const MindIntro = () => {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="Mindcraft" />

        <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 gap-x-12">
          <div className="border-3 border-[#F558A4] flex justify-center items-center p-3 sm:p-4">
            <div className="relative w-full h-[250px] sm:h-[350px] md:h-[420px] lg:h-full">
              <Image
                src={Images.mincraftevent}
                fill
                alt="Workshop"
                priority
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              Our Women’s Health Awareness Workshop is not just an event - it’s
              a movement towards creating a safe and supportive space for women
              to speak openly about their health. We believe that every woman
              deserves access to the right information and expert guidance to
              make informed choices about her body and well-being.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Through real-life case studies, engaging discussions, and
              interactive Q&A sessions, our doctors will simplify complex
              medical topics and offer practical advice that can be easily
              applied in everyday life. From understanding early signs of
              hormonal imbalance to adopting a balanced lifestyle, participants
              will learn actionable steps to stay healthy at every stage of
              life.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              In addition to medical insights, the workshop also focuses on
              emotional and mental health — recognizing that true wellness goes
              beyond physical care. Our experts will share ways to manage
              stress, maintain work-life balance, and nurture self-confidence.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              In addition to medical insights, the workshop also focuses on
              emotional and mental health — recognizing that true wellness goes
              beyond physical care. Our experts will share ways to manage
              stress, maintain work-life balance, and nurture self-confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import Image from "next/image";
import { ParaText } from "../Ui/ParaText";
import { LinkBtn } from "../Ui/LinkBtn";
import { useImages } from "@/public/Assets/assets";

export function NutritionIntro() {
  const images = useImages();

  return (
    <section className="w-full pt-16 px-4 sm:px-6 lg:px-0 bg-white overflow-hidden">
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-y-8">
        <div className="space-y-8 lg:pr-16 lg:pl-28">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-800 leading-relaxed">
            It's time to kick start a new lifestyle. Start eating, feeling &
            living better today. Build good habits with us in no time.
          </h3>

          <ParaText
            text="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna velum
            aliquyam erat, sed diam voluptua. At vero eos et mea accusam et
            justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea
            takimata sanctus est lorem ipsum."
          />

          <LinkBtn
            text="Learn more"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("change-in-life")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>

        <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px]">
          <Image
            src={images.nutritionintro}
            alt="Nutrition Illustration"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

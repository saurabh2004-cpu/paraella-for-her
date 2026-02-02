"use client";

import Image from "next/image";
import { CalendarDays, ChartNoAxesCombined, Phone, Smile } from "lucide-react";
import { useImages } from "@/public/Assets/assets";

export function Cta() {
  const images = useImages();

  const ctaSteps = [
    {
      title: "Contact Us",
      description:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      icon: <Phone size={24} className="text-[#5C9331] mx-auto" />,
    },
    {
      title: "Appointment",
      description:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      icon: <CalendarDays size={24} className="text-[#5C9331] mx-auto" />,
    },
    {
      title: "Analysis",
      description:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      icon: (
        <ChartNoAxesCombined size={24} className="text-[#5C9331] mx-auto" />
      ),
    },
    {
      title: "Happy Life",
      description:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      icon: <Smile size={24} className="text-[#5C9331] mx-auto" />,
    },
  ];
  return (
    <section className="w-full px-4 sm:px-6 lg:px-0 overflow-hidden">
      <div className="relative mx-auto max-w-8xl min-h-[600px] py-8 flex items-center justify-center text-center overflow-hidden">
        <Image
          src={images.cta1}
          alt="Appointment"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 px-6 sm:px-12 max-w-7xl text-white space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight">
            Solution In 4 Easy <br />
            Steps Successful Life
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ctaSteps.map((item, index) => (
              <div
                key={index}
                className="border rounded-xl p-4 space-y-4 text-center bg-white"
              >
                {item.icon}
                <h3 className="text-lg sm:text-xl md:text-2xl text-gray-500">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 ">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

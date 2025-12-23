"use client";

import { Images } from "@/public/accets/assets";
import Image from "next/image";

export function Quote() {
  //   const ctaSteps = [
  //     {
  //       title: "Contact Us",
  //       description:
  //         "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
  //       icon: <Phone size={24} className="text-[#5C9331] mx-auto" />,
  //     },
  //     {
  //       title: "Appointment",
  //       description:
  //         "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
  //       icon: <CalendarDays size={24} className="text-[#5C9331] mx-auto" />,
  //     },
  //     {
  //       title: "Analysis",
  //       description:
  //         "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
  //       icon: (
  //         <ChartNoAxesCombined size={24} className="text-[#5C9331] mx-auto" />
  //       ),
  //     },
  //     {
  //       title: "Happy Life",
  //       description:
  //         "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
  //       icon: <Smile size={24} className="text-[#5C9331] mx-auto" />,
  //     },
  //   ];
  return (
    <section className="w-full bg-[#E8F5DB] overflow-hidden">
      <div className="relative max-w-8xl mx-auto min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src={Images.decor8}
          alt="Juice"
          width={100}
          height={100}
          className="absolute bottom-0 left-0 w-32 sm:w-40 md:60 lg:w-80 mx-auto"
          priority
        />
        <Image
          src={Images.decor9}
          alt="Cherry"
          width={100}
          height={100}
          className="absolute bottom-0 right-0 w-32 sm:w-40 md:60 lg:w-80 mx-auto"
          priority
        />

        <div className="max-w-xl px-4 sm:px-6 space-y-6 text-center">
          <Image
            src={Images.decor7}
            alt="Appointment"
            width={100}
            height={100}
            className="w-12 mx-auto"
            priority
          />
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight">
            “The only nutrition program that I found reliable, easy to follow &
            supremely effective.”
          </h2>
          <p className="text-xl text-gray-700 leading-tight">Thomas Bradley</p>
        </div>
      </div>
    </section>
  );
}

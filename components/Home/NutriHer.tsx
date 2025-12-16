"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";

export default function NutriHer() {
  const specialties = [
    { img: "/accets/nutri1.png", text: "Hormone-friendly diet" },
    { img: "/accets/nutri2.png", text: "Postnatal health" },
    { img: "/accets/nutri3.png", text: "Fertility nutrition" },
    {
      img: "/accets/nutri4.png",
      text: "Weight & lifestyle balance",
    },
  ];
  return (
    <section className="w-full py-8 px-0 bg-white overflow-hidden">
      <div className="relative max-w-8xl mx-auto space-y-8">
        <div className="absolute top-34 sm:top-34 lg:top-8 left-4 sm:left-12 md:left-8 lg:left-40 xl:left-96 opacity-90 pointer-events-none">
          <Image
            src="/accets/stamp.png"
            alt="Stamp"
            width={180}
            height={180}
            className="w-24 sm:w-32 md:w-40 lg:w-48 h-auto"
            priority
          />
        </div>

        <SubHeader title="NutriHer" />
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-0">
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/accets/nutriher.png"
              alt="Nutrition Specialist"
              width={600}
              height={600}
              className="w-full sm:max-w-md md:max-w-full lg:max-w-none h-auto"
              priority
            />
          </div>

          <div className="col-span-1 lg:col-span-2 bg-[#E8F5DB] rounded-lg p-8 sm:p-10 lg:p-12 space-y-1">
            <div className="mb-6">
              <span className="bg-[#5C9331] text-white px-3 py-1 text-sm sm:text-md font-semibold rounded">
                Meet Our Nutrition Partner!
              </span>
            </div>

            <h2 className="text-md sm:text-lg md:text-xl font-semibold text-gray-900">
              Dr. Anjoli Sharma, MSc. Nutrition & Dietetics
            </h2>

            <p className="text-gray-700 leading-relaxed mb-8 text-sm sm:text-base md:text-lg">
              With a passion for women's wellness, Dr. Sharma specializes in
              nutrition plans that support hormonal balance, fertility,
              pregnancy, and postnatal care. By collaborating with our clinic,
              she helps patients adopt healthier eating habits and lifestyle
              choices that complement gynecological care - ensuring complete,
              holistic wellbeing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {specialties.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white bg-opacity-60 p-4 rounded-lg"
                >
                  <Image
                    src={item.img}
                    alt={item.text}
                    width={100}
                    height={100}
                    className="w-10 sm:w-12 h-auto"
                    priority
                  />
                  <span className="text-sm sm:text-md font-medium text-gray-800">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <button
              className="w-fit bg-[#5C9331] hover:bg-green-800 text-white font-semibold py-3 px-6 sm:px-10 md:px-12 rounded-full transition-colors duration-200"
              onClick={() => alert("Contact us clicked!")}
            >
              Contact us
            </button>

            <div className="flex justify-end mt-6 sm:mt-10">
              <Image
                src="/accets/nutri-base.png"
                alt="Vegetable Illustration"
                width={300}
                height={300}
                className="w-40 sm:w-56 md:w-72 h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

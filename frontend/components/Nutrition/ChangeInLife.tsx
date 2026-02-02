"use client";

import Image from "next/image";
import { useImages } from "@/public/Assets/assets";

export function ChangeInLife() {
  const images = useImages();

  return (
    <section
      id="change-in-life"
      className="w-full pt-16 px-4 sm:px-6 lg:px-16 bg-[#E8F5DB80] overflow-hidden"
    >
      {/* <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-y-8"> */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-y-8">
        <div className="relative w-full h-[300px] sm:h-[600px] lg:h-[500px]">
          <Image
            src={images.nutritionintro2}
            alt="Change Illustration"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="relative space-y-4 px-2 sm:px-4 md:px-6 lg:px-4">
          <div className="absolute top-[-64] right-0 w-40 sm:w-56 md:w-72 pointer-events-none">
            <Image
              src={images.decor4}
              width={300}
              height={300}
              alt="Decor Left"
              priority
            />
          </div>
          <div className="absolute bottom-[-24] left-[-60] w-40 sm:w-56 md:w-72 pointer-events-none">
            <Image
              src={images.decor5}
              width={300}
              height={300}
              alt="Decor Left"
              priority
            />
          </div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-800 leading-relaxed text-left">
            Change your life in the next <br />
            <span className="text-[#5C9331]">90 days of Practice</span>
          </h3>

          <p className="text-base sm:text-lg md:text-xl text-gray-700 text-justify leading-relaxed">
            Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur
            ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas
            tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit
            amet adipiscing sem neque sed ipsum.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mt-10 pb-4 lg:p-0">
            <div className="flex gap-4">
              <div className="flex items-center justify-center bg-[#5C9331] rounded-full w-12 h-12 shrink-0">
                <Image
                  src={images.decor3}
                  alt="icon"
                  width={20}
                  height={20}
                  className="w-6"
                />
              </div>
              <div className="max-w-sm space-y-3 px-4">
                <p className="text-lg sm:text-2xl text-gray-700 font-medium">
                  Personalized <br /> Nutrition Plan
                </p>
                <span className="block w-20 h-[2px] bg-[#5C9331]"></span>
                <p className="text-justify text-sm sm:text-base text-gray-500">
                  Etiam sit amet orci eget eros faucibus tincidunt. Sed
                  fringilla mauris sit amet nibh.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center justify-center bg-[#5C9331] rounded-full w-12 h-12 shrink-0">
                <Image
                  src={images.decor3}
                  alt="icon"
                  width={20}
                  height={20}
                  className="w-6"
                />
              </div>
              <div className="max-w-sm space-y-3 px-4">
                <p className="text-lg sm:text-2xl text-gray-700 font-medium">
                  Personalized <br /> Nutrition Plan
                </p>
                <span className="block w-20 h-[2px] bg-[#5C9331]"></span>
                <p className="text-justify text-sm sm:text-base text-gray-500">
                  Etiam sit amet orci eget eros faucibus tincidunt. Sed
                  fringilla mauris sit amet nibh.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

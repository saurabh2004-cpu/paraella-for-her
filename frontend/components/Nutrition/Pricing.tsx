"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { useImages } from "@/public/Assets/assets";

export function Pricing() {
  const images = useImages();

  return (
    <section
      id="pricing"
      className="w-full pb-12 px-4 sm:px-6 lg:px-16 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-y-12 py-8">
        <div className="space-y-6">
          <SubHeader title="Simple Pricing" align="start" />
          <div className="flex justify-start items-start gap-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-800 leading-relaxed">
              Choose Your <br />{" "}
              <span className="text-[#5C9331]">Perfect Plan</span>
            </h2>
            <div className="relative w-24 h-24">
              <Image
                src={images.decor6}
                fill
                alt="Pricing Icon"
                className="object-cover"
              />
            </div>
          </div>

          <div className="inline-flex border border-gray-200 rounded-full bg-white">
            <button className="px-10 py-2 rounded-full bg-[#5C9331] text-white text-sm font-medium">
              Yearly
            </button>
            <button className="px-10 py-2 rounded-full  text-gray-700 text-sm font-medium">
              Monthly
            </button>
          </div>
          <p className="max-w-xl text-left text-sm sm:text-base text-gray-400 leading-relaxed">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna velum
            aliquyam erat, sed diam voluptua. At vero eos et mea accusam et
            justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea
            takimata sanctus est lorem ipsum.
          </p>
        </div>

        <div className="relative flex-wrap sm:flex-nowrap flex justify-start items-center gap-y-12">
          <div className="z-10 bg-white text-center rounded-3xl shadow-lg p-8 w-full sm:w-[50%] space-y-6">
            <h4 className="text-lg font-medium text-gray-700">Starter</h4>
            <p className="text-3xl font-semibold">$12</p>

            <ul className="space-y-6 text-base text-gray-600">
              {[...Array(5)].map((_, i) => (
                <li
                  key={i}
                  className="w-fit flex items-center justify-center mx-auto text-center gap-4"
                >
                  <span className="text-[#5C9331]">✓</span>
                  20 Workouts
                </li>
              ))}
            </ul>

            <button className="py-2 px-8 w-fit rounded-full bg-[#5C9331] text-white text-sm font-medium">
              Get started
            </button>
          </div>

          <div className="relative sm:absolute sm:top-12 sm:right-16 z-10 bg-[#5C9331] text-white text-center rounded-3xl shadow-lg p-8 w-full sm:w-[50%] space-y-6">
            <h4 className="text-lg font-medium">Starter</h4>
            <p className="text-3xl font-semibold">$12</p>

            <ul className="space-y-6 text-base text-white">
              {[...Array(5)].map((_, i) => (
                <li
                  key={i}
                  className="w-fit flex items-center justify-center mx-auto text-center gap-4"
                >
                  <span className="text-white">✓</span>
                  20 Workouts
                </li>
              ))}
            </ul>

            <button className="py-2 px-8 w-fit rounded-full bg-[#CA0958] text-white text-sm font-medium">
              Get started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

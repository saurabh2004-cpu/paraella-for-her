"use client";

import { CalendarDays, ChartNoAxesCombined, Phone, Smile } from "lucide-react";
import Image from "next/image";

export function Cta() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-0 bg-[#FFF2F6]">
      <div className="relative max-w-8xl mx-auto overflow-hidden">
        <Image
          src="/accets/ser5.png"
          alt="Appointment"
          width={1400}
          height={700}
          className="w-full h-[420px] sm:h-[460px] lg:h-[500px] object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex items-center justify-center text-center border">
          <div className="px-6 sm:px-12 max-w-7xl text-white space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight">
              Solution In 4 Easy <br />
              Steps Successful Life
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="border rounded-xl p-4 space-y-4 text-center bg-white">
                <Phone size={24} className="text-[#5C9331] mx-auto" />
                <h3 className="text-lg sm:text-xl md:text-2xl text-gray-500">
                  Contact Us
                </h3>
                <p className="text-sm text-gray-400 ">
                  Etiam sit amet orci eget eros faucibus tincidunt. Sed
                  fringilla mauris sit amet nibh.
                </p>
              </div>
              <div className="border rounded-xl p-4 space-y-4 text-center bg-white">
                <CalendarDays size={24} className="text-[#5C9331] mx-auto" />
                <h3 className="text-lg sm:text-xl md:text-2xl text-gray-500">
                  Appointment
                </h3>
                <p className="text-sm text-gray-400 ">
                  Etiam sit amet orci eget eros faucibus tincidunt. Sed
                  fringilla mauris sit amet nibh.
                </p>
              </div>
              <div className="border rounded-xl p-4 space-y-4 text-center bg-white">
                <ChartNoAxesCombined
                  size={24}
                  className="text-[#5C9331] mx-auto"
                />
                <h3 className="text-lg sm:text-xl md:text-2xl text-gray-500">
                  Analysis
                </h3>
                <p className="text-sm text-gray-400 ">
                  Etiam sit amet orci eget eros faucibus tincidunt. Sed
                  fringilla mauris sit amet nibh.
                </p>
              </div>
              <div className="border rounded-xl p-4 space-y-4 text-center bg-white">
                <Smile size={24} className="text-[#5C9331] mx-auto" />
                <h3 className="text-lg sm:text-xl md:text-2xl text-gray-500">
                  Happy Life
                </h3>
                <p className="text-sm text-gray-400 ">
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

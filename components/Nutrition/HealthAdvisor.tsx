"use client";

import Image from "next/image";

export default function HealthAdvisor() {
  return (
    <section className="w-full pb-12 lg:pb-16 lg:px-0 overflow-hidden">
      <div className="relative max-w-8xl px-4 py-4 sm:px-6 sm:py-6 lg:p-0 mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-y-8 bg-[#E8F5DB80]">
        <Image
          src="/accets/diet6.png"
          width={300}
          height={300}
          alt="Decor Left"
          className="absolute -bottom-20 sm:-bottom-32 lg:-bottom-48 right-0 z-10 w-40 sm:w-56 md:w-72 lg:w-120 pointer-events-none"
          priority
        />

        {/* <div className="relative w-full h-[300px] sm:h-[600px] lg:h-[500px]"> */}
        <div className="relative h-[300px] sm:min-h-[300px] sm:h-auto w-full">
          <Image
            src="/accets/diet5.png"
            alt="Nutrition Illustration"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="relative space-y-12 lg:p-16 lg:pb-32">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-900 text-left leading-relaxed">
            Why people need a <br />
            Health Advisor?
          </h3>
          <p className="max-w-xl text-base sm:text-lg md:text-xl text-gray-700 text-left leading-relaxed">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna velum
            aliquyam erat, sed diam voluptua. At vero eos et mea accusam et
            justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea
            takimata sanctus est lorem ipsum.
          </p>
          <div className="w-fit flex justify-center items-center gap-4">
            <button
              className="w-fit bg-[#5C9331] hover:bg-[#4b7d27] text-white font-semibold py-3 px-6 sm:px-10 md:px-12 rounded-full transition-colors duration-200 cursor-pointer"
              onClick={() => alert("Contact us clicked!")}
            >
              Read more
            </button>
            <button
              className="w-fit bg-[#CA0958] hover:bg-[#a40746] text-white font-semibold py-3 px-6 sm:px-10 md:px-12 rounded-full transition-colors duration-200 cursor-pointer"
              onClick={() => alert("Contact us clicked!")}
            >
              Join now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

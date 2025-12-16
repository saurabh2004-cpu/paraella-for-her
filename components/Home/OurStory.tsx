"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";

export function OurStory() {
  return (
    <section className="relative w-full py-8 px-0 space-y-16 bg-gradient-to-b from-[#F8C8D8] to-white overflow-hidden">
      <div className="max-w-8xl mx-auto">
        <div className="absolute top-0 left-0 w-40 sm:w-56 md:w-72 opacity-70 pointer-events-none">
          <Image
            src="/accets/ourstory11c.png"
            width={300}
            height={300}
            alt="Decor Left"
            className="absolute top-0 left-0 w-40 sm:w-56 md:w-60 opacity-70 pointer-events-none"
            priority
          />
        </div>

        <div className="absolute top-72 sm:top-40 right-0 w-40 sm:w-56 md:w-72 opacity-70 pointer-events-none">
          <Image
            src="/accets/ourstory11c.png"
            width={300}
            height={300}
            alt="Decor Right"
            className="absolute top-8 right-0 w-40 sm:w-56 md:w-60 opacity-70 pointer-events-none rotate-270"
            priority
          />
        </div>

        <div className="z-10 flex items-center justify-center px-4">
          <div className="max-w-4xl space-y-6 text-center">
            <SubHeader title="Our Story" />

            <p className="text-gray-700 text-sm sm:text-base md:text-lg font-light leading-relaxed">
              Para ella was born from the idea that every woman deserves
              something truly special. We believe in timeless elegance,
              self-expression, and celebrating individuality. Our creations are
              more than just products - they are a tribute to the strength,
              beauty, and grace of every woman.
            </p>

            <p className="text-gray-700 text-sm sm:text-base md:text-lg font-light leading-relaxed">
              We are dedicated to addressing the full spectrum of women’s health
              - ranging from general gynecological concerns like menstrual
              disorders, PCOs, fibroids, infections, endometriosis, menopause,
              congenital conditions, to overlooked intimate issues such as
              urogynecological conditions (incontinence, prolapse), sexual
              dysfunctions, post-childbirth changes, hormonal imbalances,
              menopausal challenges, and aesthetic gynecology.
            </p>

            <button className="bg-[#E1F4D7] hover:bg-[#d3edc8] text-green-900 font-medium px-8 py-2 rounded-full transition-colors shadow-sm cursor-pointer">
              Read more
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <Image
          src="/accets/ourstory-vid.png"
          alt="Story Video"
          width={1200}
          height={1200}
          className="w-full h-auto"
          priority
        />
      </div>
    </section>
  );
}

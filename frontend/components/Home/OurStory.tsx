"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { LinkBtn } from "../Ui/LinkBtn";
import { useImages } from "@/public/Assets/assets";

export function OurStory() {
  const images = useImages();
  return (
    <section
      id="our-story"
      className="w-full py-8 px-0 space-y-16 bg-[#F3C0D233] overflow-hidden"
    >
      <div className="relative max-w-8xl mx-auto">
        <Image
          src={images.decor1}
          width={300}
          height={300}
          alt="Decor Left"
          className="absolute -top-8 -left-8 sm:-left-16 lg:-left-20 w-36 sm:w-56 md:w-60 lg:w-80 opacity-60 rotate-45 pointer-events-none"
          priority
        />

        <Image
          src={images.decor1}
          width={300}
          height={300}
          alt="Decor Right"
          className="absolute -bottom-8 sm:-bottom-12 lg:-bottom-16 -right-12 sm:-right-16 lg:-right-20 w-40 sm:w-56 md:w-60 lg:w-80 opacity-60 pointer-events-none rotate-315"
          priority
        />

        <div className="z-10 flex justify-center items-center px-4">
          <div className="max-w-4xl text-center space-y-8">
            <SubHeader title="Our Story" />
            <p className="text-gray-800 text-sm sm:text-base md:text-lg font-normal leading-relaxed">
              Para Ella–For Her, is a contemporary first-of-its-kind
              Urogynaecology, Sexual Medicine, Reconstructive, and Cosmetic
              Gynecological health Center in India that aims to restore your
              confidence, boldness, well-being and provides you with comfort and
              satisfaction that comes from being the best version of yourself.
              Our primary goal is to improve the quality of life for women by
              addressing intimate health concerns that are often overlooked or
              stigmatized.
            </p>
            <p className="text-gray-800 text-sm sm:text-base md:text-lg font-normal leading-relaxed">
              At Para Ella, we believe in holistic care, which is why we
              comprehensively specialized in Reconstructive,Cosmetic, Uro-
              Gynecology and Sexual Medicine, helping women overcome sexual
              concerns (pain, vaginismus, sexless marriage), severe
              gynecological concerns and emotional distress related to intimacy
              and quality of life. We create a safe and compassionate
              environment where women feel comfortable discussing their concerns
              and receiving personalized care plans tailored to their specific
              needs. Our team is committed to breaking the barriers of taboo and
              promoting open conversations about female health.
            </p>
            <LinkBtn text="Read more" href="/about" />
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-4 md:mx-6 lg:mx-auto min-h-[300px] lg:min-h-[500px] rounded-2xl md:rounded-4xl overflow-hidden">
        {/* <Image
          src={images.story}
          alt="Story Video"
          fill
          className="object-cover rounded-2xl md:rounded-4xl"
          priority
        /> */}
        <video
          // src="/Videos/story.mp4"
          src={images.story}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { LinkBtn } from "../Ui/LinkBtn";
import { Images } from "@/public/accets/assets";

export function OurStory() {
  return (
    <section
      id="our-story"
      className="w-full py-8 px-0 space-y-16 bg-[#F3C0D233] overflow-hidden"
    >
      <div className="relative max-w-8xl mx-auto">
        <Image
          // src="/accets/ourstory1.png"
          src={Images.decor1}
          width={300}
          height={300}
          alt="Decor Left"
          className="absolute -top-8 -left-8 sm:-left-16 lg:-left-20 w-36 sm:w-56 md:w-60 lg:w-80 opacity-60 rotate-45 pointer-events-none"
          priority
        />

        <Image
          src={Images.decor1}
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
              {/* Para ella was born from the idea that every woman deserves
              something truly special. We believe in timeless elegance,
              self-expression, and celebrating individuality. Our creations are
              more than just products - they are a tribute to the strength,
              beauty, and grace of every woman. */}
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
              {/* We are dedicated to addressing the full spectrum of women’s health
              - ranging from general gynecological concerns like menstrual
              disorders, PCOs, fibroids, infections, endometriosis, menopause,
              congenital conditions, to overlooked intimate issues such as
              urogynecological conditions (incontinence, prolapse), sexual
              dysfunctions, post-childbirth changes, hormonal imbalances,
              menopausal challenges, and aesthetic gynecology. */}
              At Para Ella, we believe in holistic care, which is why we
              specialize in sexual medicine, helping women overcome sexual
              dysfunction, pain, vaginismus, sexless marriage, and emotional
              distress related to intimacy. We create a safe and compassionate
              environment where women feel comfortable discussing their concerns
              and receiving personalized care plans tailored to their specific
              needs. Our team is committed to breaking the barriers of taboo and
              promoting open conversations about female health.
            </p>
            <LinkBtn text="Read more" href="/about" />
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-4 md:mx-6 lg:mx-auto min-h-[300px] lg:min-h-[500px] overflow-hidden">
        <Image
          src={Images.story}
          alt="Story Video"
          fill
          className="object-cover rounded-2xl md:rounded-4xl"
          priority
        />
      </div>
    </section>
  );
}

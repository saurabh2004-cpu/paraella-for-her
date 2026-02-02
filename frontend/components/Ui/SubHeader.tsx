"use client";

import Image, { StaticImageData } from "next/image";
import { useImages } from "@/public/Assets/assets";

interface SubHeaderProps {
  title: string;
  bgImage?: string | StaticImageData;
  align?: "center" | "start";
}

export function SubHeader({
  title,
  bgImage,
  align = "center",
}: SubHeaderProps) {
  const images = useImages();
  return (
    <section className="w-full">
      <div
        className={`max-w-full flex items-center mx-auto px-4 sm:px-6 py-4 md:px-0
         ${align === "center" ? "justify-center" : "justify-start"}
        `}
      >
        <div className="max-w-fit">
          <div
            className={`relative flex justify-center items-center 
              `}
          >
            <div
              className={`absolute inset-0 flex justify-center items-center pointer-events-none z-0
                `}
            >
              <Image
                src={bgImage || images.headingbg}
                width={200}
                height={200}
                alt="Background Shape"
                className="
                w-24 sm:w-28 md:w-32 lg:w-40 
                h-auto
              "
                priority
              />
            </div>

            <h3
              className="
              text-lg sm:text-2xl md:text-3xl 
              text-gray-900 font-normal z-10 
              text-center
            "
            >
              {title}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

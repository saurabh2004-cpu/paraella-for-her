"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Images } from "@/public/accets/assets";

export function BlogPost() {
  const list = [
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "Read more",
      btnUrl: "/blogs",
    },
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "Read more",
      btnUrl: "/blogs",
    },
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "Read more",
      btnUrl: "/blogs",
    },
  ];

  return (
    <section className="relative w-full py-8 px-0 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-40 sm:w-56 md:w-72 pointer-events-none">
        <Image
          src={Images.decor2}
          width={300}
          height={300}
          alt="Decor Left"
          className="w-full"
          priority
        />
      </div>

      <div className="absolute bottom-0 right-0 w-40 sm:w-56 md:w-72 pointer-events-none">
        <Image
          src="/accets/blogpost11.png"
          width={300}
          height={300}
          alt="Decor Right"
          className="w-full rotate-180"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto text-center px-4 lg:px-0 space-y-16 relative z-10">
        <div className="space-y-4">
          <SubHeader title="Blog Post" />
          <h3 className="text-gray-900 text-md sm:text-lg md:text-xl lg:text-2xl font-medium">
            Para ella News & Tips
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-x-16">
          {list.map((item, index) => (
            <div key={index} className="text-left space-y-2">
              <div className="">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={300}
                  height={300}
                  className="w-full h-auto rounded-lg"
                  priority
                />
              </div>
              <h3 className="text-gray-900 text-sm sm:text-base md:text-lg lg:text-xl font-medium">
                {item.title}
              </h3>
              <Link
                className="flex justify-start items-center gap-2 text-[#F558A4] text-base sm:text-lg font-medium"
                href={item.btnUrl}
              >
                <span className="">{item.btnText}</span>
                <ArrowUpRight size={20} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

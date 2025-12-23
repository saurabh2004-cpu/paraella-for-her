"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Images } from "@/public/accets/assets";

export function Blog() {
  const list = [
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "read more",
      btnUrl: "#",
    },
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "read more",
      btnUrl: "#",
    },
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "read more",
      btnUrl: "#",
    },
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "read more",
      btnUrl: "#",
    },
    {
      image: Images.doctor2,
      title: "Understanding IVF A Step-by-Step Guide for Beginners",
      btnText: "read more",
      btnUrl: "#",
    },
  ];

  return (
    <section className="w-full py-8 px-0 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto text-center px-4 lg:px-0 space-y-6 relative z-10">
        <SubHeader title="Our Blogs" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-x-16">
          {list.map((item, index) => (
            <div key={index} className="text-left space-y-2">
              <div className="">
                <Image
                  src={item.image}
                  width={300}
                  height={300}
                  alt={item.title}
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

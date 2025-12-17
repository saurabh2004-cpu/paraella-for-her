import Image from "next/image";
import React from "react";
import { SubHeader } from "../Ui/SubHeader";
import Link from "next/link";

interface NonSurgicalItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface NonSurgicalProps {
  heading: string;
  list: NonSurgicalItem[];
}

export const NonSurgical = ({ heading, list }: NonSurgicalProps) => {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 space-y-16 bg-[#FDEFF3] overflow-hidden">
      <SubHeader title={heading} />
      {list.map((item, index) => (
        <div
          key={index}
          className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-12"
        >
          <div
            className={`space-y-6 ${index % 2 !== 0 ? "lg:order-last" : ""}`}
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-[#CA0958]">
              {item.title}
            </h3>
            <p className="text-base text-gray-700 leading-relaxed">
              {item.description}
            </p>
            <Link
              href={`/contact`}
              className="bg-[#E8F5DB] hover:bg-[#cfeac6] px-8 py-2 rounded-full text-green-900 text-md font-medium transition-all cursor-pointer"
            >
              Contact us
            </Link>
          </div>

          <div className="relative w-full min-h-[200px] md:min-h-[280px] lg:min-h-[320px]">
            <Image
              src={item.image}
              fill
              alt="service"
              className="rounded-xl object-cover"
              priority
            />
          </div>
        </div>
      ))}
    </section>
  );
};

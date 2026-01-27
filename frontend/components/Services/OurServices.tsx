"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import Link from "next/link";
import { LinkBtn } from "../Ui/LinkBtn";
import { useContext, useEffect } from "react";
import { MyUserContext } from "@/context/MyUserContext";

const truncateText = (text: string, wordLimit: number = 70): string => {
  if (!text) return "";

  const words = text.split(" ");
  if (words.length <= wordLimit) return text;

  return words.slice(0, wordLimit).join(" ") + " ...";
};

export default function OurService() {
  const context = useContext(MyUserContext);
  if (!context) return null;
  const { serviceList } = context;

  return (
    <section className="w-full py-8 pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-16">
        <SubHeader title="Our Services" />

        <div className="space-y-12">
          {serviceList.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 rounded-2xl shadow-xl bg-white "
            >
              <div>
                {item.image?.url && (
                  <Image
                    src={item.image.url}
                    width={500}
                    height={500}
                    alt={item.name}
                    className="w-full h-auto rounded-2xl object-cover"
                  />
                )}
              </div>

              <div className="col-span-1 lg:col-span-2 space-y-6">
                <h2 className="text-2xl sm:text-3xl font-medium text-gray-900">
                  {item.name}
                </h2>

                <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
                  {/* {item.description} */}
                  {truncateText(item.description)}
                </p>

                {/* <LinkBtn text="Read more" href={`/services/${item._id}`} /> */}
                <LinkBtn text="Read more" href={`/services/${item.slug}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { Images } from "@/public/accets/assets";

const podcasts = [
  {
    id: 1,
    image: Images.podcast1,
    title: "The Women's Health Voice",
  },
  {
    id: 2,
    image: Images.podcast1,
    title: "The Women's Health Voice",
  },
  {
    id: 3,
    image: Images.podcast1,
    title: "The Women's Health Voice",
  },
  {
    id: 4,
    image: Images.podcast1,
    title: "The Women's Health Voice",
  },
  {
    id: 5,
    image: Images.podcast1,
    title: "The Women's Health Voice",
  },
  {
    id: 6,
    image: Images.podcast1,
    title: "The Women's Health Voice",
  },
];

export function Podcasts() {
  return (
    <section className="w-full py-8 bg-[#FDEFF3]">
      <div className="py-8 px-4 sm:px-6 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900">
              Listen to Our Podcasts
            </h3>
{/* 
            <button className="bg-[#E8F5DB] hover:bg-[#cfeac6] px-8 py-2 rounded-full text-gray-900 text-md font-medium transition-all whitespace-nowrap cursor-pointer">
              Show more
            </button> */}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {podcasts.map((podcast) => (
              <div
                key={podcast.id}
                className="relative rounded-xl overflow-hidden group"
              >
                <div className="relative w-full h-[200px]">
                  <Image
                    src={podcast.image}
                    alt={podcast.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-black/30" />

                {/* <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                  {podcast.title}
                </div> */}

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition">
                    <Play size={20} className="text-white ml-0.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

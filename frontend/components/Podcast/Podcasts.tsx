"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { Images } from "@/public/accets/assets";
import { useContext, useEffect } from "react";
import { MyUserContext } from "@/context/MyUserContext";

// const podcasts = [
//   {
//     id: 1,
//     image: Images.podcast1,
//     title: "The Women's Health Voice",
//   },
//   {
//     id: 2,
//     image: Images.podcast1,
//     title: "The Women's Health Voice",
//   },
//   {
//     id: 3,
//     image: Images.podcast1,
//     title: "The Women's Health Voice",
//   },
//   {
//     id: 4,
//     image: Images.podcast1,
//     title: "The Women's Health Voice",
//   },
//   {
//     id: 5,
//     image: Images.podcast1,
//     title: "The Women's Health Voice",
//   },
//   {
//     id: 6,
//     image: Images.podcast1,
//     title: "The Women's Health Voice",
//   },
// ];

export function Podcasts() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { fetchPodcastList, podcastList } = context;

  useEffect(() => {
    fetchPodcastList();
  }, []);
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
            {podcastList.map((podcast, index) => (
              <div
                key={index}
                className="relative rounded-xl overflow-hidden group"
              >
                <div className="relative w-full h-[200px]">
                  {/* <Image
                    src={podcast.image?}
                    alt={podcast.title}
                    fill
                    className="object-cover"
                  /> */}
                    <iframe
                    className="z-10"
                    src={podcast.source} 
                    title={podcast.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />
                </div>
                {/* <div className="absolute inset-0 bg-black/30" /> */}

                {/* <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                  {podcast.title}
                </div> */}

                {/* <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition">
                    <Play size={20} className="text-white ml-0.5" />
                  </div>
                </div> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

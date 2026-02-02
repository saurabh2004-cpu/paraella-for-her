"use client";

import Image from "next/image";
// import { Play } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";
import { useImages } from "@/public/Assets/assets";

export function Hero() {
  const images = useImages();
  const sidePodcasts = [
    {
      id: 1,
      image: images.podcast1,
    },
    {
      id: 2,
      image: images.podcast2,
    },
  ];
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-16 bg-white mt-24">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-6xl mx-auto space-y-4">
          <SubHeader title="Podcasts" />

          <p className="text-lg text-gray-600 leading-relaxed">
            Welcome to a space where compassion meets medical wisdom. The
            Women’s Health Voice brings together expert gynecologists and
            healthcare professionals to discuss the topics that matter most to
            women. From menstrual health to motherhood, wellness to emotional
            care - every conversation aims to educate, comfort, and inspire.
            Through real stories and honest discussions, we bridge the gap
            between doctors and patients, helping women understand their bodies
            with confidence and care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 items-center gap-10">
          <div className="space-y-10 lg:space-y-40">
            {sidePodcasts.map((item) => (
              <div
                key={item.id}
                className="relative w-full min-h-[200px] md:min-h-[300px] lg:min-h-[200px] rounded-2xl overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt="Podcast"
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="col-span-1 lg:col-span-2 flex justify-cente">
            <div className="relative w-full h-[420px] rounded-2xl overflow-hidden">
              <Image
                src={images.story}
                alt="Main Podcast"
                fill
                className="object-cover"
              />

              {/* <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition">
                  <Play className="text-white ml-1" size={28} />
                </div>
              </div> */}
            </div>
          </div>

          <div className="space-y-10 lg:space-y-40">
            {sidePodcasts.map((item) => (
              <div
                key={item.id}
                className="relative w-full min-h-[200px] md:min-h-[300px] lg:min-h-[200px] rounded-2xl overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt="Podcast"
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

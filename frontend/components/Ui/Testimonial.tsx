"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";

import { SubHeader } from "../Ui/SubHeader";
import { useContext, useRef, useState } from "react";
import { MyUserContext } from "@/context/MyUserContext";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import type { Swiper as SwiperType } from "swiper";
import { useImages } from "@/public/Assets/assets";

export function Testimonial() {
  const images = useImages();
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { testimonialList } = context;

  const swiperRef = useRef<SwiperType | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const TEXT_LIMIT = 120;

  const truncate = (text: string, limit = TEXT_LIMIT) =>
    text.length > limit ? text.slice(0, limit) + "..." : text;

  const isLong = (text: string) => text.length > TEXT_LIMIT;

  const toggleExpand = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
      swiperRef.current?.autoplay.start();
    } else {
      setExpandedIndex(index);
      swiperRef.current?.autoplay.stop();
    }
  };

  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto space-y-8 overflow-hidden">
        {/* Header */}
        <div className="space-y-2">
          <SubHeader title="Testimonials" />
          <div className="flex items-center justify-center">
            <h3 className="text-gray-900 text-md sm:text-lg md:text-xl lg:text-2xl font-medium">
              Hear from Families Who Trust Para Ella - For Her
            </h3>
            <Image
              src={images.leaf}
              width={40}
              height={40}
              alt="leaf"
              className="w-16 -ml-4 -mb-6"
            />
          </div>
        </div>

        {/* Slider */}
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true, el: ".custom-swiper-pagination" }}
          spaceBetween={30}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          className="max-w-5xl"
        >
          {testimonialList.map((item, index) => {
            const expanded = expandedIndex === index;

            return (
              <SwiperSlide key={index}>
                <div className="bg-white mb-4 p-8 rounded-2xl shadow-lg h-full flex flex-col justify-between relative cursor-grab">
                  <Image
                    src={images.doublequote}
                    width={100}
                    height={100}
                    alt="quote-start"
                    className="mb-2"
                  />

                  <motion.div
                    layout
                    initial={false}
                    animate={{
                      maxHeight: expanded ? 300 : 120,
                    }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-lg font-medium text-gray-900 mb-2 leading-relaxed">
                      {expanded || !isLong(item.content)
                        ? item.content
                        : truncate(item.content)}
                    </p>
                  </motion.div>

                  {/* {isLong(item.content) && ( */}
                  <button
                    onClick={() => toggleExpand(index)}
                    className={`${isLong(item.content) ? "visible" : "invisible"} flex items-center gap-1 text-sm text-[#F558A4] font-medium mt-1 self-start cursor-pointer`}
                  >
                    {expanded ? (
                      <>
                        Show less <ChevronUp size={16} />
                      </>
                    ) : (
                      <>
                        Read more <ChevronDown size={16} />
                      </>
                    )}
                  </button>
                  {/* )} */}

                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.image?.url || images.profileplaceholder}
                        width={45}
                        height={45}
                        alt={item.name}
                        className="rounded-full"
                      />
                      <div>
                        <p className="text-[#F558A4] text-base font-medium">
                          {item.name}
                        </p>
                        <p className="text-sm font-normal text-gray-900">
                          {item.location}
                        </p>
                      </div>
                    </div>

                    <Image
                      src={images.doublequote}
                      width={100}
                      height={100}
                      alt="quote-end"
                      className="rotate-180"
                    />
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Pagination */}
        <div className="custom-swiper-pagination flex justify-center cursor-pointer" />

        {/* Custom pagination style */}
        <style jsx global>{`
          .custom-swiper-pagination .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: #f558a473;
            opacity: 0.4;
            margin: 0 6px;
            border-radius: 50%;
            transition: all 0.3s ease;
          }

          .custom-swiper-pagination .swiper-pagination-bullet-active {
            width: 12px;
            height: 12px;
            opacity: 1;
            background: #f558a4;
          }
        `}</style>
      </div>
    </section>
  );
}

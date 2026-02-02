"use client";

import Image from "next/image";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css";
import { SubHeader } from "../Ui/SubHeader";
import { useImages } from "@/public/Assets/assets";

export function WayToFit() {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const images = useImages();

  const testimonials = [
    {
      id: 1,
      title: "Natural Foods",
      message:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      img: images.way1,
    },
    {
      id: 2,
      title: "Natural Foods",
      message:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      img: images.way2,
    },
    {
      id: 3,
      title: "Natural Foods",
      message:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      img: images.way3,
    },
    {
      id: 4,
      title: "Natural Foods",
      message:
        "Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla mauris sit amet nibh.",
      img: images.way1,
    },
  ];

  return (
    <section className="w-full py-8 pb-16 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto space-y-8 overflow-hidden px-8">
        <SubHeader title="Ways to get Fit" />

        <div className="space-y-4 relative">
          {/* <button className="absolute top-1/2 -left-6 z-10 bg-[#E8F5DB] hover:bg-[#cfeac6] swiper-button-prev-custom w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"> */}
          <button
            ref={prevRef}
            className="absolute top-1/2 -left-6 -translate-y-1/2 z-10 bg-[#E8F5DB] hover:bg-[#cfeac6] w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
          >
            ❮
          </button>
          {/* <button className="absolute top-1/2 -right-6 z-10 bg-[#E8F5DB] hover:bg-[#cfeac6] swiper-button-prev-custom w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"> */}
          <button
            ref={nextRef}
            className="absolute top-1/2 -right-6 -translate-y-1/2 z-10 bg-[#E8F5DB] hover:bg-[#cfeac6] w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
          >
            ❯
          </button>
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            loop
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onBeforeInit={(swiper) => {
              // @ts-ignore
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-ignore
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            onSwiper={(swiper) => {
              // @ts-ignore
              swiper.navigation.init();
              // @ts-ignore
              swiper.navigation.update();
            }}
            navigation
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className=""
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-white p-4 space-y-8 rounded-2xl h-full flex flex-col justify-between cursor-grab border border-gray-400">
                  <Image
                    src={item.img}
                    width={60}
                    height={60}
                    alt={item.title}
                    className="mx-auto border"
                  />
                  <h3 className="text-xl text-center font-medium text-gray-700">
                    {item.title}
                  </h3>
                  <p className="text-base text-center font-medium text-gray-500">
                    {item.message}
                  </p>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById("health-advisor")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-fit mx-auto bg-[#E8F5DB] hover:bg-[#cfeac6] px-8 py-2 rounded-full text-gray-900 text-md font-medium transition-all"
                  >
                    More Details
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

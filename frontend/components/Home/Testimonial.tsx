"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import "swiper/css";
import { SubHeader } from "../Ui/SubHeader";
import { Images } from "@/public/accets/assets";

export function Testimonial() {
  const testimonials = [
    {
      id: 1,
      message:
        "Dr. Gyenco listened carefully, explained my options clearly, and made me feel comfortable. I’m so glad I chose her.",
      name: "Leena-",
      country: "USA 1",
      img: Images.client1,
    },
    {
      id: 2,
      message:
        "Dr. Gyenco listened carefully, explained my options clearly, and made me feel comfortable. I’m so glad I chose her.",
      name: "Leena-",
      country: "USA 2",
      img: Images.client1,
    },
    {
      id: 3,
      message:
        "Dr. Gyenco is incredibly supportive and kind. The experience was amazing!",
      name: "Aisha-",
      country: "Dubai 3",
      img: Images.client1,
    },
  ];

  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto space-y-8 overflow-hidden">
        <div className="space-y-2">
          <SubHeader title="Testimonials" />
          <div className="flex items-center justify-center">
            <h3 className="text-gray-900 text-md sm:text-lg md:text-xl lg:text-2xl font-medium">
              Hear from Families Who Trust Para ella
            </h3>
            <Image
              src={Images.leaf}
              width={40}
              height={40}
              alt="leaf"
              className="w-16 -ml-4 -mb-6"
            />
          </div>
        </div>

        <div className="space-y-4">
          <Swiper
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
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-white mb-4 p-8 rounded-2xl shadow-lg h-full flex flex-col justify-between relative cursor-grab">
                  <Image
                    src={Images.doublequote}
                    width={100}
                    height={100}
                    alt="quote-start"
                    className="mb-12"
                  />

                  <p className="text-lg font-medium text-gray-900 mb-12">
                    {item.message}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.img}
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
                          {item.country}
                        </p>
                      </div>
                    </div>

                    <Image
                      src={Images.doublequote}
                      width={100}
                      height={100}
                      alt="quote-end"
                      className="rotate-180"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="custom-swiper-pagination flex justify-center cursor-pointer"></div>
        </div>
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

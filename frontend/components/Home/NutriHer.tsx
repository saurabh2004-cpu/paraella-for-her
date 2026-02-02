"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { Modal } from "../Ui/Modal";
import { useState } from "react";
import { Form } from "../Ui/Form";
import { ParaText } from "../Ui/ParaText";
import { useImages } from "@/public/Assets/assets";

export default function NutriHer() {
  const images = useImages();

  const [open, setOpen] = useState(false);
  const specialties = [
    { img: images.nutrition1, text: "Hormone-friendly diet" },
    { img: images.nutrition2, text: "Postnatal health" },
    { img: images.nutrition3, text: "Fertility nutrition" },
    {
      img: images.nutrition4,
      text: "Weight & lifestyle balance",
    },
  ];
  return (
    <section className="w-full pt-8 bg-white overflow-hidden">
      <div className="max-w-8xl mx-auto space-y-8">
        <SubHeader title="NutriHer" />
        {/* <div className="grid grid-cols-1 lg:grid-cols-3 border"> */}
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr]">
          <div className="relative flex justify-center lg:justify-start">
            <Image
              src={images.stamp}
              alt="Stamp"
              width={180}
              height={180}
              className="absolute top-4 lg:-top-16 left-4 lg:left-auto lg:-right-16 w-24 sm:w-32 md:w-36 lg:w-40 z-10"
              priority
            />

            <Image
              src={images.doctor1}
              alt="Nutrition Specialist"
              width={600}
              height={600}
              className="w-full sm:max-w-md md:max-w-full lg:max-w-none h-auto"
              priority
            />
          </div>

          <div className="relative bg-[#E8F5DB] rounded-lg p-8 sm:p-10 lg:p-12 space-y-8">
            <div className="w-fit bg-[#5C9331] px-4 py-0.5">
              <span className="text-white text-sm sm:text-base font-medium leading-relaxed">
                Meet Our Nutrition Partner!
              </span>
            </div>

            <h2 className="text-md sm:text-lg md:text-xl font-medium text-gray-900">
              Dr. Anjoli Sharma, MSc. Nutrition & Dietetics
            </h2>

            <div className="max-w-2xl">
              <ParaText
                text="With a passion for women's wellness, Dr. Sharma specializes in
              nutrition plans that support hormonal balance, fertility,
              pregnancy, and postnatal care. By collaborating with our clinic,
              she helps patients adopt healthier eating habits and lifestyle
              choices that complement gynecological care - ensuring complete,
              holistic wellbeing."
                align="justify"
              />
            </div>

            <div className="max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-8">
              {specialties.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-start items-center gap-4 bg-white bg-opacity-60 p-4 rounded-full"
                >
                  <Image
                    src={item.img}
                    alt={item.text}
                    width={100}
                    height={100}
                    className="w-10 sm:w-10 h-auto"
                    priority
                  />
                  <span className="text-base sm:text-lg font-medium text-gray-900">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <button
              className="w-fit bg-[#5C9331] hover:bg-green-900 text-white text-base sm:text-lg font-medium py-2 px-6 sm:px-12 md:px-16 rounded-full transition-colors cursor-pointer mt-4"
              // onClick={() => alert("Contact us clicked!")}
              onClick={() => setOpen(true)}
            >
              Contact us
            </button>

            <Modal isOpen={open} onClose={() => setOpen(false)}>
              <Form />
            </Modal>

            <Image
              src={images.vegetables}
              alt="Vegetable Illustration"
              width={300}
              height={300}
              className="absolute bottom-0 right-0 w-52 sm:w-60 md:w-72 lg:w-120 h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

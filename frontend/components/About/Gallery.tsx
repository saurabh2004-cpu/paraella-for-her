"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "../Ui/Modal";
import { Form } from "../Ui/Form";
import { useImages } from "@/public/Assets/assets";
import { StaticImageData } from "next/image";

export function Gallery() {
  const images = useImages();
  const [openModal, setOpenModal] = useState(false);
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Image Grid */}
        <div className="grid grid-cols-1 gap-6">
          <ImageBlock src={images.gallery1} />
          <ImageBlock src={images.gallery2} />
        </div>

        <div className="grid grid-cols-1 gap-6">
          <ImageBlock src={images.gallery3} />
          <ImageBlock src={images.gallery4} />
        </div>

        {/* Right CTA Card */}
        <div className="flex flex-col justify-between px-6 pt-6 sm:px-8 sm:pt-8 rounded-2xl bg-[#F8D9E3] text-white">
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
              Claim Your Free Consultation Today
            </h3>

            <Link
              href="#"
              onClick={() => setOpenModal(true)}
              className="w-fit bg-pink-700 hover:bg-pink-800 text-base sm:text-lg font-medium px-4 sm:px-10 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>

          <div className="flex justify-center">
            <Image
              // src="/Images/renuka3.png"
              src={images.renuka3}
              alt="Doctor"
              width={260}
              height={300}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <Form />
      </Modal>
    </section>
  );
}

function ImageBlock({ src }: { src: string | StaticImageData }) {
  return (
    <div className="relative w-full h-[220px] sm:h-[240px] rounded-2xl overflow-hidden">
      <Image src={src} alt="image" fill className="object-cover" />
    </div>
  );
}

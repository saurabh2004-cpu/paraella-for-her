"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "../Ui/Modal";
import { Form } from "../Ui/Form";
import { Images } from "@/public/accets/assets";

export function Cta() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6]">
      <div className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden">
        <Image
          src={Images.cta1}
          alt="Appointment"
          width={1400}
          height={700}
          className="w-full h-[420px] sm:h-[460px] lg:h-[500px] object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="px-6 sm:px-12 max-w-3xl text-white space-y-6">
            <span className="inline-block text-2xl font-semibold opacity-90">
              Get Appointment
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-semibold leading-tight">
              Schedule Your Visit Today
            </h2>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis
              ligula, sed ultricies lectus elit et eros. Curabitur malesuada
              arcu vitae vehicula malesuada.
            </p>

            <Link
              href="#"
              className="inline-flex items-center justify-center bg-[#E8F5DB] hover:bg-[#d3edc8] text-lg text-gray-900 font-medium px-10 py-2 rounded-full transition-colors cursor-pointer"
              onClick={() => setOpenModal(true)}
            >
              Get started
            </Link>

            <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
              <Form />
            </Modal>

            <div className="flex justify-center -space-x-6">
              {[
                Images.client1,
                Images.client1,
                Images.client1,
                Images.client1,
              ].map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt="User"
                  width={100}
                  height={100}
                  className="w-16 rounded-full border-4 border-white"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

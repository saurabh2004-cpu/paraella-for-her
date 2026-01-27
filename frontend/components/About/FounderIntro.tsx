"use client";
import Image from "next/image";
import React, { useState } from "react";
import { ParaText } from "../Ui/ParaText";
import { LinkBtn } from "../Ui/LinkBtn";
import { Images } from "@/public/accets/assets";
import { Modal } from "../Ui/Modal";
import { Form } from "../Ui/Form";

export const FounderIntro = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <section className="relative w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 gap-x-12">
        <div className="">
          <Image
            src={Images.doctor3}
            width={500}
            height={500}
            alt="Founder"
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

        <div className="space-y-8">
          <h3 className="text-[#F558A4] text-3xl font-medium leading-relaxed">
            Meet Dr. Renuka Alsi Loya
          </h3>
          <div className="border border-[#F558A4] rounded-lg p-3 sm:p-4">
            <h2 className="text-lg sm:text-xl md:text-2xl text-gray-900 font-medium leading-relaxed">
              Founder | Gynaecological Surgeon | Intimacy Coach | Sexual Health
              Educator
            </h2>
          </div>

          <ParaText
            text="Dr. Renuka Alsi Loya is a pioneering specialist in women’s intimate health, with advanced training in psychosexual medicine, cosmetic gynecology, urogynaecology, and counseling. She holds a Fellowship in Psychosexual Medicine (Mysore) and a Master’s in Reconstructive & Cosmetic Gynecology, Diploma Uro-Gynecology, certified by European and American Society."
            align="justify"
          />
          <ParaText
            text="Her focus is on restoring confidence, comfort, and quality of life
            by addressing intimate health concerns often overlooked as “normal.”
            With expertise in both surgical and non-surgical solutions, she
            combines clinical excellence with a compassionate, holistic
            approach."
            align="justify"
          />
          {/* <LinkBtn
            text="Read more"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("stats")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          /> */}
          <LinkBtn
            text="Contact Us"
            href="#"
            onClick={() => setOpenModal(true)}
          />
        </div>
      </div>
      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <Form />
      </Modal>
    </section>
  );
};

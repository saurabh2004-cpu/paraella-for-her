"use client";

import Image from "next/image";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";
import { Form } from "../Ui/Form";
import { Images } from "@/public/accets/assets";

export default function Contact() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6]">
      {/* <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 pt-8"> */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 lg:gap-12 pt-8">
        <div className="realtive flex justify-center items-start">
          <Image
            src={Images.doctor3}
            alt="Doctor"
            width={400}
            height={600}
            className="w-full h-auto max-h-[600px] rounded-xl"
            priority
          />
        </div>

        <div className="space-y-6">
          <SubHeader title="Contact Us" align="start" />

          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900 leading-snug">
            {/* Start Your Journey with Para ella Today */}
            Start Your Journey With Para Ella - For Her Today!
          </h2>

          <p className="text-gray-600 max-w-lg leading-relaxed">
            {/* Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis
            ligula, sed ultricies lectus elit et eros. */}
            We’re here to listen, guide, and support you. Reach out to us with
            your questions or appointments.
          </p>

          <div className="flex items-center gap-4">
            <p className="text-xl font-medium text-gray-900">Follow Us</p>

            <a
              href="https://www.facebook.com/cosmeticgynecologyandreconstructiveurogynecology/?locale=lv_LV"
              target="_blank"
              className="p-2 border border-[#F558A4] rounded-full hover:bg-[#fde0eb] transition"
            >
              <Facebook size={20} className="text-[#F558A4]" />
            </a>

            <a
              href="https://www.instagram.com/para_ella_for_her?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              className="p-2 border border-[#F558A4] rounded-full hover:bg-[#fde0eb] transition"
            >
              <Instagram size={20} className="text-[#F558A4]" />
            </a>
            <a
              href="https://www.youtube.com/@para-ella-for-her"
              target="_blank"
              className="p-2 border border-[#F558A4] rounded-full hover:bg-[#fde0eb] transition"
            >
              <Youtube size={20} className="text-[#F558A4]" />
            </a>
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl lg:-ml-52 mt-0 lg:mt-12">
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
}

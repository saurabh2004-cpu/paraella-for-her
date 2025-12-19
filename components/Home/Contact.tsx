"use client";

import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";

export default function Contact() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 pt-8">
        <div className="flex justify-center lg:justify-start">
          <Image
            src="/accets/contact1.png"
            alt="Doctor"
            width={400}
            height={600}
            className="w-full h-auto max-h-[600px] rounded-xl object-cover"
            priority
          />
        </div>

        <div className="space-y-6">
          <SubHeader title="Contact Us" align="start" />

          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-800 leading-snug">
            Start Your Journey with Para ella Today
          </h2>

          <p className="text-gray-600 max-w-lg">
            Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis
            ligula, sed ultricies lectus elit et eros.
          </p>

          <div className="flex items-center gap-4">
            <p className="text-xl font-medium text-gray-700">Follow Us</p>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              className="p-2 border border-[#F558A4] rounded-full hover:bg-[#fde0eb] transition"
            >
              <Facebook size={20} className="text-[#F558A4]" />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              className="p-2 border border-[#F558A4] rounded-full hover:bg-[#fde0eb] transition"
            >
              <Instagram size={20} className="text-[#F558A4]" />
            </a>
          </div>

          {/* Contact Form */}
          <form className="bg-[#FFC7DA] p-6 sm:p-8 rounded-2xl space-y-6 max-w-3xl sm:-ml-10 lg:-ml-60">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="firstName" className="text-sm text-gray-700">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="text-sm text-gray-700">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className="text-sm text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="text-sm text-gray-700">
                  Phone
                </label>
                <input
                  type="text"
                  id="phone"
                  className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="text-sm text-gray-700">
                Your message
              </label>
              <textarea
                id="message"
                className="w-full mt-1 bg-white rounded-2xl px-4 py-3 h-28 outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D92E81] text-white py-2 rounded-full text-lg font-medium hover:opacity-90 transition cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

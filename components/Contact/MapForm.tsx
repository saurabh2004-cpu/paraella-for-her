"use client";

import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";

export function MapForm() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl overflow-hidden bg-white">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.2969692891525!2d75.3335517746845!3d19.86967832657851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb99006e1bfe91%3A0xa8bd59569b36034d!2sPARA%20ELLA%20FOR%20HER%20CLINIC!5e0!3m2!1sen!2sin!4v1765870189351!5m2!1sen!2sin"
            className="w-full h-[360px] sm:h-[420px] lg:h-[500px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>

        <form className="bg-[#FFC7DA] p-6 sm:p-8 rounded-2xl space-y-6">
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
    </section>
  );
}

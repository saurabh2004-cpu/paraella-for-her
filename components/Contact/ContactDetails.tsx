"use client";

import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";

export function ContactDetails() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3]">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="Contact Us" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between py-4 border-b border-gray-300">
              <p className="text-gray-800 text-xl font-medium">
                Schedule hours
              </p>
              <Clock size={20} />
            </div>

            <div className="text-sm text-gray-600 space-y-1">
              <p className="flex justify-between">
                <span>Monday - Thursday</span>
                <span>08:00 - 18:00</span>
              </p>
              <p className="flex justify-between">
                <span>Monday - Thursday</span>
                <span>08:00 - 18:00</span>
              </p>
              <p className="flex justify-between">
                <span>Monday - Thursday</span>
                <span>08:00 - 18:00</span>
              </p>
            </div>
          </div>

          <div className="bg-[#F558A4] rounded-xl p-6 space-y-4 text-white">
            <div className="flex items-center justify-between py-4 border-b border-gray-300">
              <p className="text-xl font-medium">Our Locations</p>
              <MapPin size={20} />
            </div>

            <p className="text-sm opacity-90">
              Providing expert IVF care locally technology
            </p>

            <p className="text-sm leading-relaxed">
              123 Ipsum Road Loremton Dolorshire LO1 2RM United Kingdom
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between py-4 border-b border-gray-300">
              <p className="text-gray-800 text-xl font-medium">Contact us</p>
              <Phone size={20} />
            </div>

            <p className="text-sm text-gray-600">
              Reach out for personalized IVF support.
            </p>

            <div className="text-sm text-gray-700 space-y-1">
              <p>+91 123456788</p>
              <p>info@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

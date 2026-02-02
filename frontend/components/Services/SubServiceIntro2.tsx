"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Mail, Phone } from "lucide-react";
import { ServiceWhyDone } from "@/context/MyUserContext";
import { useImages } from "@/public/Assets/assets";

interface SubServiceIntro2Props {
  heading: string;
  list?: ServiceWhyDone[];
}

export const SubServiceIntro2 = ({
  heading,
  list = [],
}: SubServiceIntro2Props) => {
  const images = useImages();
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6 pt-8">
          <h3 className="text-2xl md:text-3xl font-medium text-gray-900">
            {heading}
          </h3>

          <ul className="space-y-4">
            {list.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check
                  className="text-[#F558A4] mt-1 flex-shrink-0"
                  size={20}
                />
                <p className="text-base text-gray-900 font-normal leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[260px] rounded-xl overflow-hidden">
          <Image
            src={images.servicewhyneedillustration}
            alt="Contact Paraella Clinic"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center">
            <div className="px-6 sm:px-12 text-white space-y-5">
              <h3 className="text-2xl font-semibold">Contact Us</h3>

              <p className="text-sm sm:text-base opacity-90">
                Have questions or need an appointment? We’re here to help.
              </p>

              <div className="space-y-3">
                <span className="w-fit flex items-center justify-center gap-3 text-white/90">
                  <Phone size={22} />
                  <div className="flex">
                    <Link href="tel:+917030242211">+91 7030242211</Link>/
                    <Link href="tel:+918983933533">8983933533</Link>
                  </div>
                </span>
                <Link
                  href="mailto:care@paraellaforher.com"
                  className="w-fit flex items-center justify-center gap-3 text-white/90"
                >
                  <Mail size={22} />
                  <span>care@paraellaforher.com</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

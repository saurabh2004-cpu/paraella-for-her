"use client";

import Image from "next/image";
import Link from "next/link";
import { useImages } from "@/public/Assets/assets";
import { SubHeader } from "../Ui/SubHeader";
import { ParaText } from "../Ui/ParaText";

export default function Footer() {
  const images = useImages();
  return (
    <footer className="w-full py-10 px-6 sm:px-8 md:px-12 lg:px-24 relative flex flex-col justify-center items-center gap-y-8">
      <div className="absolute inset-0">
        <Image
          src={images.footerbg}
          alt="Background"
          fill
          priority
          className="object-cover object-bottom"
        />
      </div>

      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-0 z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-10 md:gap-8">
          <div className="col-span-1 sm:col-span-2 text-left space-y-4">
            <div className="flex justify-center sm:justify-start items-center">
              <Link
                href="/"
                className="flex justify-center items-center gap-x-2 flex-nowrap group"
              >
                <Image
                  src={images.logo2}
                  width={100}
                  height={100}
                  alt="Logo"
                  className="w-14 sm:w-16 h-auto group-hover:opacity-70 transition"
                  priority
                />
                <div className="space-y-1 lg:space-y-0">
                  <h3 className="text-xs sm:text-sm lg:text-base text-[#EF5899] group-hover:opacity-70 transition">
                    Para Ella - For Her
                  </h3>
                  <p className="text-xs text-[#B25695] group-hover:opacity-70 transition">
                    Center for Cosmetic Reconstructive <br /> Urogynecology and
                    Sexual Medicine
                  </p>
                </div>
              </Link>
            </div>

            <div className="flex justify-center sm:justify-start items-center gap-3">
              <Link
                href="https://www.facebook.com/cosmeticgynecologyandreconstructiveurogynecology/?locale=lv_LV"
                target="_blank"
                className="flex justify-center items-center hover:opacity-70 transition"
              >
                <Image
                  src={images.facebook}
                  width={120}
                  height={120}
                  alt="Facebook"
                  className="w-8 h-auto"
                  priority
                />
              </Link>
              <Link
                href="https://www.instagram.com/para_ella_for_her?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                className="flex justify-center items-center hover:opacity-70 transition"
              >
                <Image
                  src={images.instagram}
                  width={120}
                  height={120}
                  alt="Intsagram"
                  className="w-8 h-auto"
                  priority
                />
              </Link>
              <Link
                href="https://www.youtube.com/@para-ella-for-her"
                target="_blank"
                className="flex justify-center items-center hover:opacity-70 transition"
              >
                <Image
                  src={images.youtube}
                  width={120}
                  height={120}
                  alt="YouTube"
                  className="w-8 h-auto"
                  priority
                />
              </Link>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">
              Important Links
            </h3>
            <nav className="flex flex-col gap-3">
              <a href="/" className="text-pink-600 hover:text-pink-700">
                Home
              </a>
              <a href="/about" className="text-pink-600 hover:text-pink-700">
                About
              </a>
              <a href="/services" className="text-pink-600 hover:text-pink-700">
                Services
              </a>
              {/* <a
                href="/nutrition"
                className="text-pink-600 hover:text-pink-700"
              >
                Nutrition
              </a> */}
              <a href="/contact" className="text-pink-600 hover:text-pink-700">
                Contact
              </a>
            </nav>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Browse Links</h3>
            <nav className="flex flex-col gap-3">
              <a
                href="/mindcraft"
                className="text-pink-600 hover:text-pink-700"
              >
                Mindcraft
              </a>
              {/* <a
                href="/training-academy"
                className="text-pink-600 hover:text-pink-700"
              >
                Academy
              </a> */}
              <a href="/blogs" className="text-pink-600 hover:text-pink-700">
                Blog
              </a>
              <a href="/podcast" className="text-pink-600 hover:text-pink-700">
                Podcast
              </a>
              <a href="/contact" className="text-pink-600 hover:text-pink-700">
                Appointment
              </a>
            </nav>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Other Links</h3>
            <nav className="flex flex-col gap-3">
              <a
                href="/terms-and-conditions"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Terms & Conditions
              </a>
              <a
                href="/privacy-policy"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Privacy policy
              </a>
              {/* <a
                href="#"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Feedback
              </a> */}
              {/* <a
                href="#"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Help Center
              </a> */}
            </nav>
          </div>

          {/* <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Social Media</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.facebook.com/cosmeticgynecologyandreconstructiveurogynecology/?locale=lv_LV"
                target="_blank"
                className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/para_ella_for_her?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@para-ella-for-her"
                target="_blank"
                className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div> */}

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3 text-gray-700">
              {/* <div className="flex gap-3 whitespace-nowrap">
                <span>
                  <a
                    href="tel:+917030242211"
                    className="hover:text-[#CA0958] transition-colors"
                  >
                    +91-7030242211
                  </a>
                  /
                  <a
                    href="tel:+918983933533"
                    className="hover:text-[#CA0958] transition-colors"
                  >
                    8983933533
                  </a>
                </span>
              </div> */}

              <a
                href="tel:+917030242211"
                className="hover:text-[#CA0958] transition-colors"
              >
                +91-7030242211
              </a>

              <a
                href="tel:+918983933533"
                className="hover:text-[#CA0958] transition-colors"
              >
                +91-8983933533
              </a>

              <a
                href="mailto:care@paraellaforher.com"
                className="hover:text-[#CA0958] transition-colors"
              >
                care@paraellaforher.com
              </a>
              <a
                href="https://maps.app.goo.gl/xCqbaRC33zwP6ZxeA"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#CA0958] transition-colors"
              >
                2nd Floor, Siddhi Arcade, Kalda Corner, Chh. Sambhajinagar,
                Maharashtra 431005
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto text-center py-4 px-4 sm:px-6 lg:px-0 z-10 space-y-4">
        <SubHeader title="DISCLAIMER" align="center" />

        <div className="space-y-0">
          <ParaText
            text="This website is for providing general information only and should
            not be considered as medical advice or soliciting patients."
            align="center"
          />
          <ParaText
            text="An in-person consultation with the Doctor is adviced before
            practicing any remedies / recommendations mentioned on this website"
            align="center"
          />
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto flex flex-col justify-center items-center text-center py-0 px-4 sm:px-6 lg:px-0 mb-124 sm:mb-76 lg:mb-52 z-10">
        <div className="text-gray-700 text-sm leading-relaxed">
          Copyright © 2026 Para Ella - For Her. All rights reserved.
        </div>

        <Link
          href="https://buzzlinkstudios.com"
          target="_blank"
          className="text-gray-700 text-sm leading-relaxed hover:text-[#CA0958] transition-colors"
        >
          Designed & Developed by Buzzlink Studios
        </Link>
      </div>
    </footer>
  );
}

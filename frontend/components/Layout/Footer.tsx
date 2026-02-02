"use client";

import Image from "next/image";
import Link from "next/link";
import { useImages } from "@/public/Assets/assets";

export default function Footer() {
  const images = useImages();
  return (
    <footer className="w-full py-10 px-6 sm:px-8 md:px-12 lg:px-24 relative flex justify-center items-center">
      <div className="absolute inset-0">
        <Image
          src={images.footerbg}
          alt="Background"
          fill
          priority
          className="object-cover object-bottom"
        />
      </div>

      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-0 mb-32 z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-10 md:gap-8">
          <div className="flex sm:block justify-center sm:justify-start">
            <Link href="/" className="flex items-center">
              <Image
                src={images.logo}
                width={120}
                height={120}
                alt="Logo"
                className="w-28 sm:w-34 h-auto"
                priority
              />
            </Link>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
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

          <div className="text-center sm:text-left">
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
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3 text-gray-700">
              <div className="flex gap-3 whitespace-nowrap">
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
              </div>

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
    </footer>
  );
}

import { Images } from "@/public/accets/assets";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-10 px-6 sm:px-8 md:px-12 lg:px-24 relative flex justify-center items-center">
      <div className="absolute inset-0">
        <Image
          src={Images.footerbg.src}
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
                src="/accets/logo.png"
                width={120}
                height={120}
                alt="Logo"
                className="w-28 sm:w-34 h-auto"
                priority
              />
            </Link>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Our Clinic</h3>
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
              <a
                href="/nutrition"
                className="text-pink-600 hover:text-pink-700"
              >
                Nutrition
              </a>
              <a href="/contact" className="text-pink-600 hover:text-pink-700">
                Contact
              </a>
            </nav>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Our Clinic</h3>
            <nav className="flex flex-col gap-3">
              <a
                href="/mindcraft"
                className="text-pink-600 hover:text-pink-700"
              >
                Mindcraft
              </a>
              <a
                href="/training-academy"
                className="text-pink-600 hover:text-pink-700"
              >
                Academy
              </a>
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
            <h3 className="font-semibold text-gray-900 mb-4">Other Link</h3>
            <nav className="flex flex-col gap-3">
              <a
                href="#"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Terms of Use
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Feedback
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Cookie policy
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Help Center
              </a>
            </nav>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Social Media</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://x.com"
                target="_blank"
                className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 hover:text-[#CA0958] transition-colors"
              >
                Twitter
              </a>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-700">
              <a
                href="tel:+918983933579"
                className="hover:text-[#CA0958] transition-colors"
              >
                +91-8983933579
              </a>
              <a
                href="mailto:info@paraella.com"
                className="hover:text-[#CA0958] transition-colors"
              >
                info@paraella.com
              </a>
              <a
                href="https://maps.app.goo.gl/xCqbaRC33zwP6ZxeA"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#CA0958] transition-colors"
              >
                2nd Floor, Siddhi Arcade, Darga Rd, Kalda Corner, Shreya Nagar
                Old, New Usmanpura, Chhatrapati Sambhaji Nagar, Maharashtra
                431005
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

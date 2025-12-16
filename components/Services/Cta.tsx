"use client";

import Image from "next/image";
import Link from "next/link";

export function Cta() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6]">
      <div className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden">
        <Image
          src="/accets/ser5.png"
          alt="Appointment"
          width={1400}
          height={700}
          className="w-full h-[420px] sm:h-[460px] lg:h-[500px] object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex items-center justify-center text-center border">
          <div className="px-6 sm:px-12 max-w-2xl text-white space-y-6">
            <span className="inline-block text-sm font-medium opacity-90">
              Get Appointment
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight">
              Schedule Your Visit Today
            </h2>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis
              ligula, sed ultricies lectus elit et eros. Curabitur malesuada
              arcu vitae vehicula malesuada.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#E6F4D7] text-gray-900 px-6 py-3 rounded-full text-sm font-medium hover:bg-[#d7ecc1] transition"
            >
              Get started
            </Link>

            <div className="flex justify-center -space-x-3">
              {[
                "/accets/testi3.png",
                "/accets/testi3.png",
                "/accets/testi3.png",
                "/accets/testi3.png",
              ].map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt="User"
                  width={44}
                  height={44}
                  className="rounded-full border-2 border-white"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

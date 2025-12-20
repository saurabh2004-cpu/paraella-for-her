"use client";

import { Form } from "../Ui/Form";

export function MapForm() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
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

        <Form />
      </div>
    </section>
  );
}

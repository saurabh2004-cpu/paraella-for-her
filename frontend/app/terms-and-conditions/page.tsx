"use client";

import { Section } from "@/components/Ui/Section";

export default function TermsAndConditions() {
  return (
    <section className="w-full py-8 pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto mt-16 space-y-16">
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Terms & Conditions
          </h1>
          <p className="text-gray-500 text-sm">
            Last updated: <span className="font-medium">28 Jan 2026</span>
          </p>
        </header>

        <Section title="About Para Ella">
          <p>
            Para Ella – For Her is a medical clinic platform providing services
            related to sexual medicine, urogynecology, reconstructive
            gynecology, cosmetic gynecology, and related surgical and
            non-surgical treatments. All services are delivered by qualified
            medical professionals and are subject to clinical evaluation.
          </p>
        </Section>

        <Section title="Medical Disclaimer">
          <ul className="list-disc pl-5 space-y-2">
            <li>Website content is for informational purposes only.</li>
            <li>It does not replace professional medical advice.</li>
            <li>Treatment suitability varies by individual.</li>
            <li>Results may vary depending on medical factors.</li>
          </ul>
        </Section>

        <Section title="Eligibility">
          <p>
            You must be at least 18 years old to access medical services. By
            using this website, you confirm that all information provided is
            accurate and complete.
          </p>
        </Section>

        <Section title="Appointments & Consultations">
          <p>
            Booking an appointment does not guarantee treatment. Final decisions
            are made by the medical team after evaluation. Para Ella reserves
            the right to decline treatment for medical or ethical reasons.
          </p>
        </Section>

        <Section title="Payments & Refunds">
          <p>
            Consultation and treatment fees will be communicated in advance.
            Payments are generally non-refundable unless stated otherwise at the
            time of booking.
          </p>
        </Section>

        <Section title="Limitation of Liability">
          <p>
            Para Ella shall not be liable for indirect damages, misuse of
            website information, or outcomes resulting from incomplete patient
            disclosure.
          </p>
        </Section>

        <Section title="Governing Law">
          <p>
            These terms are governed by the laws of India unless stated
            otherwise.
          </p>
        </Section>

        <Section title="Contact Information">
          <p>
            {" "}
            Email:{" "}
            <a
              href="mailto:care@paraellaforher.com"
              className="hover:text-[#CA0958] transition-colors"
            >
              care@paraellaforher.com
            </a>
          </p>
          <p>
            {" "}
            Address:{" "}
            <a
              href="https://maps.app.goo.gl/xCqbaRC33zwP6ZxeA"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#CA0958] transition-colors"
            >
              2nd Floor, Siddhi Arcade, Kalda Corner, Chh. Sambhajinagar,
              Maharashtra 431005
            </a>
          </p>
        </Section>
      </div>
    </section>
  );
}

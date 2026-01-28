"use client";

import { Section } from "@/components/Ui/Section";

export default function PrivacyPolicy() {
  return (
    <section className="w-full py-8 pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto mt-16 space-y-16">
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Privacy Policy
          </h1>
          <p className="text-gray-500 text-sm">
            Last updated: <span className="font-medium">28 Jan 2026</span>
          </p>
        </header>

        <Section title="Information We Collect">
          <ul className="list-disc pl-5 space-y-2">
            <li>Personal details such as name and contact information</li>
            <li>Medical information shared during consultations</li>
            <li>Appointment and treatment history</li>
            <li>Website usage data including cookies</li>
          </ul>
        </Section>

        <Section title="How We Use Your Information">
          <p>
            Your data is used to provide medical care, schedule appointments,
            improve services, communicate updates, and meet legal requirements.
          </p>
        </Section>

        <Section title="Medical Confidentiality">
          <p>
            Medical information is accessible only to authorized healthcare
            professionals and handled under strict confidentiality and ethical
            standards.
          </p>
        </Section>

        <Section title="Data Security">
          <p>
            We use appropriate technical and administrative measures to protect
            your data from unauthorized access, loss, or disclosure.
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            Cookies help enhance user experience and analyze website
            performance. You may disable cookies in your browser settings.
          </p>
        </Section>

        <Section title="Your Rights">
          <p>
            You may request access, correction, or deletion of your personal
            data, subject to applicable medical and legal obligations.
          </p>
        </Section>

        <Section title="Children’s Privacy">
          <p>
            Our services are not intended for individuals under 18 years of age.
          </p>
        </Section>

        <Section title="Contact Information">
          <p>
            Email:{" "}
            <a
              href="mailto:care@paraellaforher.com"
              className="hover:text-[#CA0958] transition-colors"
            >
              care@paraellaforher.com
            </a>
          </p>
          <p>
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

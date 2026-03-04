"use client";

import { Section } from "@/components/Ui/Section";
import Link from "next/link";

export default function TermsAndConditions() {
  return (
    <section className="w-full py-8 pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto mt-16 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Terms & Conditions
          </h1>
          <div className="">
            <p className="text-gray-900 text-xl font-semibold">
              Para Ella - For Her
            </p>
            <p className="text-gray-700 text-sm font-medium">
              Website:{" "}
              <Link href="/" className="hover:text-[#CA0958] transition-colors">
                www.paraellaforher.com
              </Link>
            </p>
            <p className="text-gray-700 text-sm font-medium">
              Last Updated: <span className="">28th February 2026</span>
            </p>
          </div>
        </header>

        <Section title="1. Introduction">
          <p>
            Welcome to Para Ella – For Her, owned and operated by Dr. Renuka
            Alsi Loya.
          </p>
          <p>
            By accessing or using www.paraellaforher.com (“Website”), you agree
            to comply with and be bound by the following Terms & Conditions. If
            you do not agree, please do not use this Website.
          </p>
          <p>
            These terms govern your access to and use of our Website and
            services.
          </p>
        </Section>

        <Section title="2. Medical Disclaimer">
          <p>
            The content provided on this Website is for educational and
            informational purposes only.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>It does not constitute medical advice.</li>
            <li>
              It does not replace in-person consultation, diagnosis, or
              treatment.
            </li>
            <li>
              Treatment decisions should only be made after a direct
              consultation with Dr. Renuka Alsi Loya or a qualified healthcare
              professional.
            </li>
          </ul>
          <p>
            Para Ella – For Her shall not be held responsible for any decisions
            made based solely on website content.
          </p>
        </Section>

        <Section title="3. Appointment & Consultation">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Appointment requests submitted through the Website are subject to
              confirmation.
            </li>
            <li>
              Submitting a form does not guarantee a confirmed appointment.
            </li>
            <li>
              Emergency medical conditions should not be addressed via the
              Website. Please contact the clinic directly or seek immediate
              medical care.
            </li>
          </ul>
        </Section>

        <Section title="4. Use of Website">
          <h4 className="text-lg text-gray-900 font-medium">
            You agree not to:
          </h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Use the Website for unlawful purposes</li>
            <li>Attempt to gain unauthorized access to Website systems</li>
            <li>Disrupt Website functionality</li>
            <li>Upload malicious software or harmful content</li>
          </ul>
          <p>We reserve the right to restrict access if misuse is detected.</p>
        </Section>

        <Section title="5. Intellectual Property">
          <h4 className="text-lg text-gray-900 font-medium">
            You agree not to:
          </h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Text</li>
            <li>Graphics</li>
            <li>Logos</li>
            <li>Images</li>
            <li>Videos</li>
            <li>Branding elements</li>
          </ul>
          <p>
            are the intellectual property of Para Ella – For Her by Dr. Renuka
            Loya, unless otherwise stated.
          </p>
          <p>
            No content may be copied, reproduced, distributed, or modified
            without prior written permission.
          </p>
          <h4 className="text-lg text-gray-900 font-medium">
            All rights reserved – Para Ella – For Her by Dr. Renuka Loya.
          </h4>
        </Section>

        <Section title="6. Privacy">
          <p>
            Your use of this Website is also governed by our Privacy Policy. We
            are committed to protecting personal and health-related information
            shared through the Website.
          </p>
        </Section>

        <Section title="7. Limitation of Liability">
          <h4 className="text-lg text-gray-900 font-medium">
            While we strive to ensure accurate and updated information:
          </h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              We do not guarantee the completeness or accuracy of content.
            </li>
            <li>
              We are not liable for any direct, indirect, incidental, or
              consequential damages arising from Website use.
            </li>
          </ul>
          <p>Use of this Website is at your own risk.</p>
        </Section>

        <Section title="8. Third-Party Links">
          <p>
            This Website may contain links to third-party platforms. We are not
            responsible for the content, policies, or practices of external
            websites.
          </p>
        </Section>

        <Section title="9. Changes to Terms">
          <p>
            We reserve the right to modify these Terms & Conditions at any time.
            Updates will be reflected with a revised “Last Updated” date.
          </p>
          <p>
            Continued use of the Website constitutes acceptance of the updated
            terms.
          </p>
        </Section>

        <Section title="10. Governing Law">
          <p>
            These Terms & Conditions are governed by the laws of India. Any
            disputes arising from Website use shall fall under the jurisdiction
            of courts in Chh. Sambhajinagar (Aurangabad), Maharashtra.
          </p>
        </Section>

        <Section title="11. Contact Information">
          <h4 className="text-lg text-gray-900 font-medium">
            For any questions regarding these Terms & Conditions, please
            contact:
          </h4>
          <div className="text-gray-900 space-y-0">
            <p className="text-xl font-semibold">Para Ella - For Her</p>
            <p>By Dr. Renuka Alsi Loya</p>
          </div>

          <p className="text-gray-700 text-sm font-medium">
            Website:{" "}
            <Link href="/" className="hover:text-[#CA0958] transition-colors">
              www.paraellaforher.com
            </Link>
          </p>

          <p className="text-gray-700 text-sm font-medium">
            Email:{" "}
            <Link
              href="mailto:care@paraellaforher.com"
              className="hover:text-[#CA0958] transition-colors"
            >
              care@paraellaforher.com
            </Link>
          </p>

          <div className="flex justify-start items-center gap-1">
            <p className="text-gray-700 text-sm font-medium">Phone: </p>
            <span className="flex justify-start items-center gap-1 text-gray-700 text-sm font-medium">
              <Link
                href="tel:+917030242211"
                className="hover:text-[#CA0958] transition-colors"
              >
                +91 70302 42211
              </Link>
              /
              <Link
                href="tel:+918983933533"
                className="hover:text-[#CA0958] transition-colors"
              >
                +91 89839 33533
              </Link>
            </span>
          </div>

          <p className="text-gray-700 text-sm font-medium">
            Location:{" "}
            <Link
              href="https://maps.app.goo.gl/xCqbaRC33zwP6ZxeA"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#CA0958] transition-colors"
            >
              2nd Floor, Siddhi Arcade, Kalda Corner, Chh. Sambhajinagar,
              Maharashtra 431005
            </Link>
          </p>
        </Section>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { Section } from "@/components/Ui/Section";
import Link from "next/link";

export default function page() {
  return (
    <section className="w-full py-8 pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto mt-16 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Medical Practice Disclaimer
          </h1>

          <div>
            <p className="text-gray-900 text-xl font-semibold">
              Para Ella – For Her
            </p>

            <p className="text-gray-700 text-sm font-medium">
              Website:{" "}
              <Link href="/" className="hover:text-[#CA0958]">
                www.paraellaforher.com
              </Link>
            </p>

            <p className="text-gray-700 text-sm font-medium">
              Last Updated: 28th February 2026
            </p>
          </div>
        </header>

        <Section title="1. General Information">
          <p>
            The content provided on{" "}
            <Link
              href="/"
              className="font-medium text-gray-900 hover:text-[#CA0958] transition-colors"
            >
              www.paraellaforher.com
            </Link>{" "}
            is intended strictly for educational and informational purposes
            only.
          </p>

          <p>
            While every effort is made to ensure accuracy, the information
            published on this Website does not constitute medical advice,
            diagnosis, or treatment.
          </p>

          <p>
            Para Ella – For Her, led by Dr. Renuka Alsi Loya, encourages all
            individuals to seek personalized medical consultation before making
            any healthcare decisions.
          </p>
        </Section>

        <Section title="2. No Doctor–Patient Relationship">
          <p>
            Accessing or using this Website, including submitting forms or
            sending inquiries, does not establish a doctor–patient relationship.
          </p>

          <h4 className="text-lg text-gray-900 font-medium">
            A formal doctor–patient relationship is established only after:
          </h4>

          <ul className="list-disc pl-5 space-y-2">
            <li>An in-person or confirmed consultation</li>
            <li>Review of medical history</li>
            <li>Clinical examination</li>
            <li>Mutual agreement to proceed with treatment</li>
          </ul>
        </Section>

        <Section title="3. Not a Substitute for Medical Consultation">
          <h4 className="text-lg text-gray-900 font-medium">
            The Website may include information about:
          </h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Cosmetic gynecology procedures</li>
            <li>Vaginal rejuvenation and labiaplasty</li>
            <li>Sexual medicine treatments</li>
            <li>Pelvic health and urogynecology</li>
            <li>Counseling services</li>
            <li>Hormonal therapy</li>
            <li>Wellness programs</li>
          </ul>
          <p>
            This information is general in nature and may not apply to your
            individual condition.
          </p>
          <p>
            Every patient is unique. Treatment decisions should only be made
            after professional medical evaluation by Dr. Renuka Alsi Loya or a
            qualified healthcare provider.
          </p>
        </Section>

        <Section title="4. No Guarantees of Results">
          <p>
            All medical and cosmetic procedures carry inherent risks and
            variability in outcomes.
          </p>

          <h4 className="text-lg text-gray-900 font-medium">
            Results from treatments such as:
          </h4>

          <ul className="list-disc pl-5 space-y-2">
            <li>Vaginal tightening</li>
            <li>Labiaplasty</li>
            <li>Mommy makeover</li>
            <li>PRP therapy</li>
            <li>Pelvic rehabilitation</li>
            <li>Sexual dysfunction treatments</li>
          </ul>

          <p>
            may vary from person to person. We do not guarantee specific
            results, timelines, or outcomes.
          </p>
        </Section>

        <Section title="5. Emergency Disclaimer">
          <p>This Website is not intended for emergency medical situations.</p>

          <h4 className="text-lg text-gray-900 font-medium">
            If you are experiencing a medical emergency, please:
          </h4>

          <ul className="list-disc pl-5 space-y-2">
            <li>Call emergency services immediately</li>
            <li>Visit the nearest hospital</li>
            <li>Contact the clinic directly via phone</li>
          </ul>

          <p>
            Do not rely on website content or online forms in urgent situations.
          </p>
        </Section>

        <Section title="6. External Links">
          <p>
            The Website may contain links to third-party resources for
            educational purposes.
          </p>

          <p>
            Para Ella – For Her is not responsible for the content, accuracy, or
            policies of external websites.
          </p>
        </Section>

        <Section title="7. Limitation of Liability">
          <h4 className="text-lg text-gray-900 font-medium">
            By using this Website, you agree that:
          </h4>

          <ul className="list-disc pl-5 space-y-2">
            <li>Para Ella – For Her</li>
            <li>Dr. Renuka Alsi Loya</li>
            <li>Associated staff or representatives</li>
          </ul>

          <p>
            shall not be held liable for any decisions made based solely on
            information obtained from this Website.
          </p>

          <p>Use of this Website is at your own discretion and risk.</p>
        </Section>

        <Section title="8. Consent to Use Website">
          <p>
            By accessing{" "}
            <Link
              href="/"
              className="font-medium text-gray-900 hover:text-[#CA0958] transition-colors"
            >
              www.paraellaforher.com
            </Link>
            , you acknowledge that you have read, understood, and agreed to this
            Medical Disclaimer.
          </p>

          <p>If you do not agree, please discontinue use of the Website.</p>

          <p className="font-medium">
            All rights reserved – Para Ella – For Her by Dr. Renuka Loya.
          </p>
        </Section>
      </div>
    </section>
  );
}

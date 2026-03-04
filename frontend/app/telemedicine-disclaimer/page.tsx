"use client";

import React from "react";
import { Section } from "@/components/Ui/Section";
import Link from "next/link";

export default function Page() {
  return (
    <section className="w-full py-8 pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto mt-16 space-y-10">
        {/* Header */}
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Telemedicine / Teleconsultation Disclaimer
          </h1>

          <div>
            <p className="text-gray-900 text-xl font-semibold">
              Para Ella – For Her
            </p>

            <p className="text-gray-700 text-sm font-medium">
              By Dr. Renuka Alsi Loya
            </p>

            <p className="text-gray-700 text-sm font-medium">
              Website:{" "}
              <Link href="/" className="hover:text-[#CA0958] transition-colors">
                www.paraellaforher.com
              </Link>
            </p>

            <p className="text-gray-700 text-sm font-medium">
              Last Updated: 28th February 2026
            </p>
          </div>
        </header>

        {/* 1 */}
        <Section title="1. Nature of Teleconsultation">
          <p>
            Teleconsultation services offered by Para Ella – For Her allow
            patients to consult with Dr. Renuka Alsi Loya through digital
            platforms (video, audio, or messaging) for medical guidance related
            to:
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Gynecological concerns</li>
            <li>Sexual health and wellness</li>
            <li>Pelvic health issues</li>
            <li>Hormonal imbalances</li>
            <li>Counseling and follow-ups</li>
          </ul>

          <p>
            Telemedicine is intended to improve access to care but may not be
            suitable for all medical conditions.
          </p>
        </Section>

        {/* 2 */}
        <Section title="2. Not a Replacement for Physical Examination">
          <p>Teleconsultation has inherent limitations, including:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Absence of physical examination</li>
            <li>Limited ability to conduct in-person diagnostic tests</li>
            <li>Dependence on information provided by the patient</li>
          </ul>

          <p>
            Certain conditions, especially those requiring clinical examination,
            imaging, or procedures (such as cosmetic gynecology or surgical
            evaluation), may require an in-clinic visit.
          </p>

          <p>
            Dr. Renuka Alsi Loya reserves the right to recommend an in-person
            consultation when medically necessary.
          </p>
        </Section>

        {/* 3 */}
        <Section title="3. No Emergency Services">
          <p>
            Teleconsultation services are not intended for medical emergencies.
          </p>

          <p>If you experience:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Severe pain</li>
            <li>Heavy bleeding</li>
            <li>Acute complications</li>
            <li>Any life-threatening condition</li>
          </ul>

          <p>
            Please immediately visit the nearest hospital or emergency facility.
          </p>
        </Section>

        {/* 4 */}
        <Section title="4. Patient Responsibility">
          <p>By opting for teleconsultation, you acknowledge that:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>You have provided accurate and complete medical information</li>
            <li>You understand the limitations of remote medical advice</li>
            <li>You agree to follow medical guidance responsibly</li>
            <li>You will seek in-person care when advised</li>
          </ul>
        </Section>

        {/* 5 */}
        <Section title="5. Confidentiality & Data Protection">
          <p>
            All teleconsultations are conducted with strict confidentiality in
            accordance with our Privacy Policy and Patient Confidentiality
            Agreement.
          </p>

          <p>However, patients are advised to:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Use a private and secure location during consultation</li>
            <li>Avoid public networks where possible</li>
            <li>Protect personal login credentials</li>
          </ul>

          <p>
            While reasonable digital safeguards are implemented, no online
            communication can be guaranteed completely secure.
          </p>
        </Section>

        {/* 6 */}
        <Section title="6. Prescription & Medical Advice">
          <p>
            Prescriptions issued during teleconsultation are provided in
            accordance with applicable medical guidelines in India.
          </p>

          <p>
            Certain medications or treatments may require in-person evaluation
            before prescription.
          </p>
        </Section>

        {/* 7 */}
        <Section title="7. Consent to Teleconsultation">
          <p>
            By scheduling or attending a teleconsultation with Para Ella – For
            Her, you:
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Provide informed consent for remote consultation</li>
            <li>Acknowledge understanding of its limitations</li>
            <li>Agree to the terms stated in this Disclaimer</li>
          </ul>

          <p className="mt-4">
            Telemedicine at Para Ella – For Her is designed to offer accessible,
            compassionate, and confidential guidance — while ensuring that
            patient safety and medical ethics remain the highest priority.
          </p>
        </Section>

        {/* Footer */}
        <div className="pt-6 border-t border-gray-300">
          <p className="text-sm text-gray-700">
            All rights reserved – Para Ella – For Her by Dr. Renuka Loya.
          </p>
        </div>
      </div>
    </section>
  );
}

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
            Patient Confidentiality Agreement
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
        <Section title="1. Our Commitment to Confidentiality">
          <p>
            At Para Ella – For Her, we understand that women’s health, intimate
            wellness, cosmetic gynecology, sexual medicine, and counseling
            concerns are deeply personal and sensitive.
          </p>

          <p>
            We are fully committed to maintaining the highest standards of
            privacy, discretion, and confidentiality for every patient who
            consults with Dr. Renuka Alsi Loya.
          </p>

          <p>Your comfort, dignity, and trust are our priority.</p>
        </Section>

        {/* 2 */}
        <Section title="2. Confidential Information">
          <p>Confidential information includes, but is not limited to:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Personal identification details</li>
            <li>Contact information</li>
            <li>Medical history and examination findings</li>
            <li>Diagnostic reports and test results</li>
            <li>Treatment plans and surgical details</li>
            <li>Counseling discussions and therapy records</li>
            <li>Photographs or procedural documentation (if applicable)</li>
          </ul>

          <p>All such information is treated as strictly confidential.</p>
        </Section>

        {/* 3 */}
        <Section title="3. Protection of Medical Records">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              All medical records are securely stored (physical and/or digital
              formats).
            </li>
            <li>
              Access is restricted only to authorized medical personnel directly
              involved in your care.
            </li>
            <li>
              Electronic data is protected through appropriate security
              safeguards.
            </li>
          </ul>

          <p>
            We do not disclose patient information to third parties without
            explicit consent, except where required by law.
          </p>
        </Section>

        {/* 4 */}
        <Section title="4. Communication Privacy">
          <p>We ensure confidentiality in:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>In-person consultations</li>
            <li>Teleconsultations (if applicable)</li>
            <li>Phone communications</li>
            <li>WhatsApp or email correspondence</li>
            <li>Appointment scheduling</li>
          </ul>

          <p>All communication channels are handled with discretion.</p>
        </Section>

        {/* 5 */}
        <Section title="5. Use of Photographs & Clinical Documentation">
          <p>In cases involving cosmetic or reconstructive procedures:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Clinical photographs may be taken for medical documentation</li>
            <li>Such images are stored securely</li>
            <li>
              Images will never be used for marketing, social media, educational
              presentations, or publications without separate written consent
              from the patient
            </li>
          </ul>

          <p>
            Patients have the right to refuse photography without affecting
            their care.
          </p>
        </Section>

        {/* 6 */}
        <Section title="6. Disclosure of Information">
          <p>
            Patient information may only be disclosed under the following
            circumstances:
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>With the patient’s written consent</li>
            <li>
              When legally required by court order or statutory obligation
            </li>
            <li>
              In medical emergencies where disclosure is necessary for patient
              safety
            </li>
          </ul>
        </Section>

        {/* 7 */}
        <Section title="7. Staff Responsibility">
          <p>All staff members at Para Ella – For Her are trained to:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Respect patient privacy at all times</li>
            <li>Maintain strict confidentiality standards</li>
            <li>Handle records and conversations with discretion</li>
          </ul>

          <p>Any breach of confidentiality is treated seriously.</p>
        </Section>

        {/* 8 */}
        <Section title="8. Patient Acknowledgment">
          <p>
            By seeking consultation or treatment at Para Ella – For Her, you
            acknowledge that:
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>You understand our confidentiality practices</li>
            <li>
              You consent to the collection and secure storage of your medical
              information for treatment purposes
            </li>
            <li>
              You may request access to your records, subject to applicable laws
            </li>
          </ul>

          <p className="mt-4">
            At Para Ella – For Her, we believe that open conversations about
            women’s intimate health are only possible in a space built on trust.
          </p>

          <p className="font-medium">
            Your privacy is not just protected — it is respected.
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

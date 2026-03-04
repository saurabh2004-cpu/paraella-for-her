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
            Data Protection Addendum (GDPR Policy)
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
        <Section title="1. Purpose">
          <p>
            This Data Protection Addendum (“DPA”) supplements the Privacy Policy
            of Para Ella – For Her and outlines how personal data is collected,
            processed, stored, and protected in alignment with internationally
            recognized data protection principles, including GDPR standards.
          </p>

          <p>
            We are committed to ensuring lawful, fair, and transparent
            processing of personal and health-related information.
          </p>
        </Section>

        {/* 2 */}
        <Section title="2. Definitions">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Personal Data</strong> means any information relating to
              an identifiable individual.
            </li>
            <li>
              <strong>Sensitive Personal Data</strong> includes health records,
              medical history, diagnostic reports, and treatment details.
            </li>
            <li>
              <strong>Processing</strong> means collection, recording, storage,
              use, disclosure, or deletion of data.
            </li>
            <li>
              <strong>Data Subject</strong> refers to the patient or website
              user.
            </li>
          </ul>
        </Section>

        {/* 3 */}
        <Section title="3. Categories of Data Collected">
          <p className="font-medium">a) Personal Identification Data</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Name</li>
            <li>Contact number</li>
            <li>Email address</li>
            <li>Appointment details</li>
          </ul>

          <p className="font-medium mt-4">b) Health & Medical Data</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Medical history</li>
            <li>Examination findings</li>
            <li>Treatment plans</li>
            <li>Counseling records</li>
            <li>Clinical images (with consent)</li>
          </ul>

          <p className="font-medium mt-4">c) Technical Data</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>IP address</li>
            <li>Browser/device type</li>
            <li>Usage analytics</li>
          </ul>
        </Section>

        {/* 4 */}
        <Section title="4. Lawful Basis for Processing">
          <ul className="list-disc pl-5 space-y-2">
            <li>Patient Consent</li>
            <li>Provision of Medical Care</li>
            <li>Legal Compliance</li>
            <li>Legitimate Interest in Improving Services</li>
          </ul>

          <p>
            Sensitive medical data is processed strictly for healthcare purposes
            and only by authorized professionals.
          </p>
        </Section>

        {/* 5 */}
        <Section title="5. Data Minimization & Purpose Limitation">
          <p>We collect only the data necessary for:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Appointment scheduling</li>
            <li>Medical consultation and treatment</li>
            <li>Follow-up care</li>
            <li>Compliance with legal requirements</li>
          </ul>

          <p>Data is not used for unrelated commercial purposes.</p>
        </Section>

        {/* 6 */}
        <Section title="6. Data Security Measures">
          <p>We implement appropriate safeguards including:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Restricted access to medical records</li>
            <li>Secure storage systems (digital and/or physical)</li>
            <li>Role-based access control</li>
            <li>Staff confidentiality training</li>
          </ul>

          <p>
            While we take reasonable security measures, no electronic
            transmission can be guaranteed fully secure.
          </p>
        </Section>

        {/* 7 */}
        <Section title="7. Data Retention">
          <p>
            Medical records are retained in accordance with applicable
            healthcare regulations in India.
          </p>

          <p>Personal data will not be retained longer than necessary for:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Treatment purposes</li>
            <li>Legal obligations</li>
            <li>Record-keeping compliance</li>
          </ul>
        </Section>

        {/* 8 */}
        <Section title="8. Data Subject Rights">
          <p>Where applicable, patients may request:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Access to their personal data</li>
            <li>Correction of inaccurate information</li>
            <li>Restriction of processing</li>
            <li>
              Withdrawal of consent (subject to medical record retention laws)
            </li>
            <li>Deletion of non-essential personal data</li>
          </ul>

          <p>
            Requests may be made through official clinic communication channels.
          </p>
        </Section>

        {/* 9 */}
        <Section title="9. Third-Party Data Sharing">
          <p>Personal data may be shared only with:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Authorized medical staff involved in care</li>
            <li>Diagnostic laboratories (where required)</li>
            <li>Legal authorities (if mandated by law)</li>
          </ul>

          <p>We do not sell or trade personal data.</p>
        </Section>

        {/* 10 */}
        <Section title="10. Cross-Border Data Transfers">
          <p>
            If any digital platforms or cloud services used for appointment
            scheduling or teleconsultation involve cross-border data storage,
            appropriate safeguards are implemented to maintain data protection
            standards.
          </p>
        </Section>

        {/* 11 */}
        <Section title="11. Breach Notification">
          <p>
            In the unlikely event of a data breach affecting personal
            information, appropriate remedial measures will be taken in
            accordance with applicable legal requirements.
          </p>
        </Section>

        {/* 12 */}
        <Section title="12. Updates to This Addendum">
          <p>
            This Data Protection Addendum may be updated periodically. The
            revised version will reflect the updated effective date.
          </p>
        </Section>

        {/* 13 */}
        <Section title="13. Contact for Data Protection Queries">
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

          <p className="mt-4">
            Your trust is fundamental to the care we provide.
          </p>

          <p className="font-medium">
            We are committed to protecting your privacy with integrity and
            responsibility.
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

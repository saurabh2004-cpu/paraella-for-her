"use client";

import { Section } from "@/components/Ui/Section";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <section className="w-full py-8 pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto mt-16 space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">
            Privacy Policy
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
            Para Ella – For Her (“we,” “our,” or “us”), led by Dr. Renuka Alsi
            Loya, is committed to protecting your privacy and maintaining the
            confidentiality of your personal and health-related information.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, store, and protect
            your information when you visit www.paraellaforher.com, book an
            appointment, or interact with our clinic.
          </p>
          <p>
            By using this website, you agree to the terms outlined in this
            policy.
          </p>
        </Section>

        <Section title="2. Information We Collect">
          <h4 className="text-lg text-gray-900 font-medium">
            We may collect the following types of information:
          </h4>
          <div className="space-y-1">
            <p className="text-lg text-gray-900 font-medium">
              a) Personal Information
            </p>
            <ul className="list-disc pl-5 space-y-0">
              <li>Name</li>
              <li>Phone number</li>
              <li>Email address</li>
              <li>Appointment details</li>
              <li>
                Any information voluntarily shared through contact forms or
                inquiries
              </li>
            </ul>
          </div>

          <div className="space-y-1">
            <p className="text-lg text-gray-900 font-medium">
              b) Health-Related Information
            </p>
            <ul className="list-disc pl-5 space-y-0">
              <li>Medical concerns shared during appointment booking</li>
              <li>Information submitted through consultation forms</li>
            </ul>
          </div>

          <div className="space-y-1">
            <p className="text-lg text-gray-900 font-medium">
              c) Technical Information
            </p>
            <ul className="list-disc pl-5 space-y-0">
              <li>IP address</li>
              <li>Browser type</li>
              <li>Device information</li>
              <li>
                Pages visited and browsing behavior (via cookies and analytics
                tools)
              </li>
            </ul>
          </div>
        </Section>

        <Section title="3. How We Use Your Information">
          <h4 className="text-lg text-gray-900 font-medium">
            Your information is used strictly for:
          </h4>
          <ul className="list-disc pl-5 space-y-0">
            <li>Scheduling and managing appointments</li>
            <li>Responding to inquiries</li>
            <li>Providing medical consultation and treatment</li>
            <li>Improving website performance and user experience</li>
            <li>Sending important clinic updates (if consent is given)</li>
          </ul>
          <h4 className="text-lg text-gray-900 font-medium">
            We do not sell, rent, or trade your personal information to third
            parties.
          </h4>
        </Section>

        <Section title="4. Confidentiality of Medical Information">
          <p>
            As a women-only intimate healthcare center, confidentiality is our
            highest priority.
          </p>
          <p>
            All medical and personal information shared with Para Ella – For Her
            is handled with strict discretion in accordance with applicable
            healthcare privacy standards.
          </p>
          <h4 className="text-lg text-gray-900 font-medium">
            Your information will only be shared:
          </h4>
          <ul className="list-disc pl-5 space-y-0">
            <li>With authorized medical professionals involved in your care</li>
            <li>When required by law</li>
            <li>With your explicit written consent</li>
          </ul>
        </Section>

        <Section title="5. Data Protection & Security">
          <h4 className="text-lg text-gray-900 font-medium">
            We implement appropriate administrative, technical, and physical
            safeguards to protect your data against:
          </h4>
          <ul className="list-disc pl-5 space-y-0">
            <li>Unauthorized access</li>
            <li>Disclosure</li>
            <li>Alteration</li>
            <li>Misuse</li>
          </ul>
          <p>
            While we take reasonable precautions, no digital transmission can be
            guaranteed 100% secure.
          </p>
        </Section>

        <Section title="6. Cookies & Analytics">
          <h4 className="text-lg text-gray-900 font-medium">
            Our website may use cookies and third-party analytics tools to:
          </h4>
          <ul className="list-disc pl-5 space-y-0">
            <li>Understand user behavior</li>
            <li>Improve website performance</li>
            <li>Enhance user experience</li>
          </ul>
          <p>You may disable cookies through your browser settings.</p>
        </Section>

        <Section title="7. Third-Party Links">
          <p>
            Our website may contain links to third-party websites (such as
            social media platforms). We are not responsible for the privacy
            practices of external websites.
          </p>
        </Section>

        <Section title="8. Your Rights">
          <h4 className="text-lg text-gray-900 font-medium">
            You have the right to:
          </h4>
          <ul className="list-disc pl-5 space-y-0">
            <li>Request access to your personal information</li>
            <li>Request correction of inaccurate information</li>
            <li>Withdraw consent (where applicable)</li>
            <li>
              Request deletion of your personal data (subject to medical record
              retention laws)
            </li>
          </ul>
          <p>Requests can be made by contacting us directly.</p>
        </Section>

        <Section title="9. Updates to This Policy">
          <p>
            We may update this Privacy Policy periodically. Changes will be
            reflected with a revised “Last Updated” date.
          </p>
          <p>We encourage you to review this page regularly.</p>
        </Section>

        <Section title="10. Contact Us">
          <h4 className="text-lg text-gray-900 font-medium">
            If you have any questions regarding this Privacy Policy or your
            personal data, please contact:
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

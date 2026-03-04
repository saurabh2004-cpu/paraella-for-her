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
            Cookies Policy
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
        <Section title="1. Introduction">
          <p>
            This Cookies Policy explains how Para Ella – For Her uses cookies
            and similar technologies when you visit{" "}
            <Link
              href="/"
              className="font-medium text-gray-900 hover:text-[#CA0958]"
            >
              www.paraellaforher.com
            </Link>
            .
          </p>

          <p>
            By continuing to browse or use our Website, you consent to the use
            of cookies in accordance with this policy.
          </p>
        </Section>

        {/* 2 */}
        <Section title="2. What Are Cookies?">
          <p>
            Cookies are small text files stored on your device (computer,
            mobile, or tablet) when you visit a website. They help websites
            function efficiently and improve user experience.
          </p>

          <p>
            Cookies do not typically contain personally identifiable information
            but may be linked to personal data that you voluntarily provide.
          </p>
        </Section>

        {/* 3 */}
        <Section title="3. Types of Cookies We Use">
          <p className="font-medium">a) Essential Cookies</p>
          <p>
            These cookies are necessary for the Website to function properly.
            They enable:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Page navigation</li>
            <li>Secure access to forms</li>
            <li>Appointment booking functionality</li>
          </ul>
          <p>Without these cookies, certain services may not be available.</p>

          <p className="font-medium mt-4">b) Performance & Analytics Cookies</p>
          <p>These cookies help us understand:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>How visitors use the Website</li>
            <li>Which pages are most visited</li>
            <li>How users navigate the site</li>
          </ul>
          <p>
            This information is collected anonymously and helps us improve
            website performance and content quality.
          </p>

          <p className="font-medium mt-4">c) Functional Cookies</p>
          <p>
            These cookies allow the Website to remember your preferences, such
            as:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Language selection</li>
            <li>Form auto-fill information</li>
            <li>User interface preferences</li>
          </ul>

          <p className="font-medium mt-4">d) Third-Party Cookies</p>
          <p>We may use trusted third-party services such as:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Analytics providers</li>
            <li>Embedded video platforms</li>
            <li>Social media integrations</li>
          </ul>
          <p>
            These third parties may set their own cookies according to their
            privacy policies.
          </p>
        </Section>

        {/* 4 */}
        <Section title="4. How We Use Cookies">
          <p>Cookies are used to:</p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Enhance user experience</li>
            <li>Improve website performance</li>
            <li>Ensure secure browsing</li>
            <li>Analyze traffic patterns</li>
            <li>Optimize content for women’s health education and services</li>
          </ul>

          <p>We do not use cookies to sell personal data.</p>
        </Section>

        {/* 5 */}
        <Section title="5. Managing Cookies">
          <p>
            You can manage or disable cookies through your browser settings.
          </p>

          <p>Most browsers allow you to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Block cookies</li>
            <li>Delete existing cookies</li>
            <li>Receive alerts before cookies are stored</li>
          </ul>

          <p>
            Please note that disabling certain cookies may affect website
            functionality.
          </p>
        </Section>

        {/* 6 */}
        <Section title="6. Data Protection">
          <p>
            Any personal data collected via cookies is handled in accordance
            with our:
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Privacy Policy</li>
            <li>Data Protection Addendum</li>
          </ul>

          <p>
            We implement reasonable safeguards to protect data collected through
            digital tools.
          </p>
        </Section>

        {/* 7 */}
        <Section title="7. Updates to This Policy">
          <p>
            We may update this Cookies Policy periodically. Any changes will be
            reflected with an updated “Last Updated” date.
          </p>
        </Section>

        {/* 8 */}
        <Section title="8. Contact Us">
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

          <p className="mt-4">Your privacy and digital safety matter to us.</p>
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

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GDPR & Data Protection Addendum | Para Ella",
  description:
    "Review Para Ella’s GDPR compliance and data protection practices, including how personal data is collected, processed, and securely handled.",
};

export default function GdprAddendumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

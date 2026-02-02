import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Para Ella - Get in Touch",
  description:
    "Contact Para Ella for appointments, consultations, or questions about women’s health care services.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

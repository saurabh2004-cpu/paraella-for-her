import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Confidentiality Agreement | Para Ella",
  description:
    "Understand how Para Ella protects patient privacy, medical records, and sensitive health information through strict confidentiality practices.",
};

export default function PatientConfidentialityAgreementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

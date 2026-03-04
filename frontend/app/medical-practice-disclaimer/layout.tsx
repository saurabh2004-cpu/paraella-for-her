import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medical Practice Disclaimer | Para Ella",
  description:
    "Read Para Ella’s medical practice disclaimer outlining limitations of medical information, treatment guidance, and professional healthcare advice.",
};

export default function MedicalPracticeDisclaimerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

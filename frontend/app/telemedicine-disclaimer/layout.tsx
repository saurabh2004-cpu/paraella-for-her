import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Telemedicine Disclaimer | Para Ella",
  description:
    "Learn about Para Ella’s teleconsultation services, including limitations, patient responsibilities, and guidelines for remote medical care.",
};

export default function TelemedicineDisclaimerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

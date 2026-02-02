import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Para Ella",
  description:
    "Read the terms and conditions governing the use of the Para Ella website and services.",
};

export default function TermAndConditionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

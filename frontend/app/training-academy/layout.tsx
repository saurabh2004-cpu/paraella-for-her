import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Academy | Para Ella - Professional Programs",
  description:
    "Join Para Ella Training Academy for expert-led programs, workshops, and certifications in women’s health, wellness, and medical excellence.",
};

export default function TrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

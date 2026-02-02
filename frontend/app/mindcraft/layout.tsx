import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MindCraft | Para Ella - Mind & Wellness",
  description:
    "MindCraft at Para Ella offers insights and resources for mental wellbeing, empowerment, and holistic health guidance for women.",
};

export default function MindcraftLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

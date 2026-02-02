import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Para Ella - For Her",
  description:
    "Learn about Para Ella’s mission and expert gynecological care for women focused on holistic wellbeing and compassionate treatment.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

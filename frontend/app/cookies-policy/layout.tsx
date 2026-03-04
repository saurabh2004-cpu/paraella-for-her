import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookies Policy | Para Ella",
  description:
    "Discover how Para Ella uses cookies and similar technologies to enhance user experience, improve website performance, and ensure secure browsing.",
};

export default function CookiesPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

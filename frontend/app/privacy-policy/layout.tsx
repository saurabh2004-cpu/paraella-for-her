import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Para Ella",
  description:
    "View Para Ella’s privacy policy outlining how user data is collected and protected.",
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

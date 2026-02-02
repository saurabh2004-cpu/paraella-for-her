import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Para Ella - Women’s Health Treatments",
  description:
    "Explore tailored services in urogynaecology, reconstructive and cosmetic gynaecological care designed to support women’s intimate health.",
};

export default function ServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

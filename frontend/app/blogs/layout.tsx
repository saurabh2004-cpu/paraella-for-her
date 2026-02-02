import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Para Ella - Health Tips & Women’s Wellness",
  description:
    "Read expert articles, tips, and updates on women’s health, intimate care, wellness, and lifestyle from the Para Ella blog.",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

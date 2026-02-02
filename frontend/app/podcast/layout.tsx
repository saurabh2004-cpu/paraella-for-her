import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Podcast | Para Ella - Women’s Health Discussions",
  description:
    "Listen to insightful conversations and expert talks on women’s health, wellbeing, and empowerment in the Para Ella podcast.",
};

export default function PodcastLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nutrition | Para Ella - Women’s Health & Diet Care",
  description:
    "Personalized nutrition guidance and diet planning focused on women’s health, hormonal balance, and overall wellbeing at Para Ella.",
};

export default function NutritionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

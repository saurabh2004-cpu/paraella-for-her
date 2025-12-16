import { AboutUs } from "@/components/About/AboutUs";
import { FounderIntro } from "@/components/About/FounderIntro";
import { Gallery } from "@/components/About/Gallery";
import { Mission } from "@/components/About/Mission";
import { MoreAboutUs } from "@/components/About/MoreAboutUs";
import { Stats } from "@/components/About/Stats";
import { Faqs } from "@/components/Home/Faqs";
import { PageBanner } from "@/components/Ui/PageBanner";

export default function About() {
  return (
    <>
      <PageBanner
        title="About us"
        description="Modern solutions for women’s health and well-being. Delivered with care, respect, and understanding."
        image="/accets/aboutbg.png"
      />
      <AboutUs />
      <FounderIntro />
      <Stats />
      <Gallery />
      <MoreAboutUs />
      <Mission />
      <Faqs />
    </>
  );
}

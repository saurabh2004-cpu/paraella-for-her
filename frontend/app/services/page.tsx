"use client";

import { useEffect } from "react";
import { Faqs } from "@/components/Ui/Faqs";
import { Cta } from "@/components/Services/Cta";
import { HowItWorks } from "@/components/Services/HowItWorks";
import OurService from "@/components/Services/OurServices";
import { ServiceBanner } from "@/components/Ui/ServiceBanner";
import { useImages } from "@/public/Assets/assets";
import { FounderIntro } from "@/components/About/FounderIntro";
// import { ServiceFormSection } from "@/components/Services/ServiceFormSection";


export default function Services() {
  const images = useImages();

  useEffect(() => {
    const el = document.getElementById("services-section");
    if (el) {
      window.scrollTo({ top: 0, behavior: "auto" });
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, []);

  return (
    <>
      <ServiceBanner
        title="Our Services new"
        description="Trusted expertise, modern treatments, and compassionate care. Because every woman deserves the best support."
        image={images.servicebg}
      />
      <OurService />
      <HowItWorks />
      <Cta />
      <FounderIntro />
      {/* <ServiceFormSection /> */}
      <Faqs />
    </>
  );
}

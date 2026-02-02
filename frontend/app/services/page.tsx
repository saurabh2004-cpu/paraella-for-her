"use client";

import { Faqs } from "@/components/Ui/Faqs";
import { Cta } from "@/components/Services/Cta";
import { HowItWorks } from "@/components/Services/HowItWorks";
import OurService from "@/components/Services/OurServices";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useImages } from "@/public/Assets/assets";

export default function Services() {
  const images = useImages();
  return (
    <>
      <PageBanner
        title="Our Services"
        description="Trusted expertise, modern treatments, and compassionate care. Because every woman deserves the best support."
        image={images.servicebg}
      />
      <OurService />
      <HowItWorks />
      <Cta />
      <Faqs />
    </>
  );
}

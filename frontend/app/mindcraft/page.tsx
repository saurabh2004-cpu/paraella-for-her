"use client";

import { Faqs } from "@/components/Ui/Faqs";
import { Join } from "@/components/Mindcraft/Join";
import { MindIntro } from "@/components/Mindcraft/MindIntro";
import { MindPara } from "@/components/Mindcraft/MindtPara";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useImages } from "@/public/Assets/assets";
import { useEffect } from "react";
import { ServiceFormSection } from "@/components/Services/ServiceFormSection";

export default function MindCraft() {
  const images = useImages();

  useEffect(() => {
    const el = document.getElementById("mindcraft-section");
    if (el) {
      window.scrollTo({ top: 0, behavior: "auto" });
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, []);

  return (
    <>
      <PageBanner
        title="MindCraft"
        description="We’re here to listen, guide, and support you. Reach out to us with your questions or appointments."
        image={images.mindcraftbg}
      />
      <MindIntro />
      <MindPara />
      <Join />
      <ServiceFormSection />
      <Faqs />
    </>
  );
}

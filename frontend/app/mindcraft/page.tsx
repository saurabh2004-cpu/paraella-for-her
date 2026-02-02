"use client";

import { Faqs } from "@/components/Ui/Faqs";
import { Join } from "@/components/Mindcraft/Join";
import { MindIntro } from "@/components/Mindcraft/MindIntro";
import { MindPara } from "@/components/Mindcraft/MindtPara";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useImages } from "@/public/Assets/assets";

export default function MindCraft() {
  const images = useImages();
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
      <Faqs />
    </>
  );
}

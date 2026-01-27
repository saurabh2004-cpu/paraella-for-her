import { Faqs } from "@/components/Ui/Faqs";
import { Join } from "@/components/Mindcraft/Join";
import { MindIntro } from "@/components/Mindcraft/MindIntro";
import { MindPara } from "@/components/Mindcraft/MindtPara";
import { PageBanner } from "@/components/Ui/PageBanner";

export default function MindCraft() {
  return (
    <>
      <PageBanner
        title="MindCraft"
        description="We’re here to listen, guide, and support you. Reach out to us with your questions or appointments."
        image="/accets/mindcraftbg.jpeg"
      />
      <MindIntro />
      <MindPara />
      <Join />
      <Faqs />
    </>
  );
}

import Contact from "@/components/Home/Contact";
import { Faqs } from "@/components/Home/Faqs";
import { ChangeInLife } from "@/components/Nutrition/ChangeInLife";
import { Cta } from "@/components/Nutrition/Cta";
import HealthAdvisor from "@/components/Nutrition/HealthAdvisor";
import { NutritionIntro } from "@/components/Nutrition/NutritionIntro";
import { Pricing } from "@/components/Nutrition/Pricing";
import { Quote } from "@/components/Nutrition/Quote";
import { Recipes } from "@/components/Nutrition/Recipes";
import { WayToFit } from "@/components/Nutrition/WayToFit";
import { PageBanner } from "@/components/Ui/PageBanner";

export default function Nutrition() {
  return (
    <>
      <PageBanner
        title="Eat right, be bright!"
        description="Conscious Living & Food"
        image="/accets/aboutbg.png"
      />
      <NutritionIntro />
      <ChangeInLife />
      <WayToFit />
      <HealthAdvisor />
      <Pricing />
      <Cta />
      <Quote />
      <Recipes />
      <Contact />
      <Faqs />
    </>
  );
}

"use client";

import { Faqs } from "@/components/Ui/Faqs";
import { About } from "@/components/TrainingAcademy/About";
import { Mentor } from "@/components/TrainingAcademy/Mentor";
import { Register } from "@/components/TrainingAcademy/Register";
import { UpComing } from "@/components/TrainingAcademy/UpComing";
import { PageBanner } from "@/components/Ui/PageBanner";
import { Testimonial } from "@/components/Ui/Testimonial";

// import { useImages } from "@/public/Assets/assets";

export default function TrainingAcademy() {
  // const images = useImages();
  return (
    <>
      <PageBanner
        title="Empowering Doctors Through Continuous Learning"
        description="“Join our exclusive training programs designed for gynecologists and healthcare professionals to enhance clinical skills and patient care.”"
      />
      <About />
      <UpComing />
      <Testimonial />
      <Mentor />
      <Register />
      <Faqs />
    </>
  );
}

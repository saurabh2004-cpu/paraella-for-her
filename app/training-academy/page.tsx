import { Faqs } from "@/components/Home/Faqs";
import { Testimonial } from "@/components/Home/Testimonial";
import { About } from "@/components/TrainingAcademy/About";
import { Mentor } from "@/components/TrainingAcademy/Mentor";
import { Register } from "@/components/TrainingAcademy/Register";
import { UpComing } from "@/components/TrainingAcademy/UpComing";
import { PageBanner } from "@/components/Ui/PageBanner";

export default function TrainingAcademy() {
  return (
    <>
      <PageBanner
        title="Empowering Doctors Through Continuous Learning"
        description="“Join our exclusive training programs designed for gynecologists and healthcare professionals to enhance clinical skills and patient care.”"
        image="/accets/aboutbg.png"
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

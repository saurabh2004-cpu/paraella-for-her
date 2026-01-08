import { Faqs } from "@/components/Ui/Faqs";
import { Hero } from "@/components/Podcast/Hero";
import { Podcasts } from "@/components/Podcast/Podcasts";
import { Testimonial } from "@/components/Ui/Testimonial";

export default function Podcast() {
  return (
    <>
      <Hero />
      <Podcasts />
      <Testimonial />
      <Faqs />
    </>
  );
}

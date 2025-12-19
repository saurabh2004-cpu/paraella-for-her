import { Faqs } from "@/components/Home/Faqs";
import { Testimonial } from "@/components/Home/Testimonial";
import { Hero } from "@/components/Podcast/Hero";
import { Podcasts } from "@/components/Podcast/Podcasts";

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

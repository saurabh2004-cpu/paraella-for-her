import { BlogPost } from "@/components/Home/BlogPost";
import Contact from "@/components/Home/Contact";
import { Faqs } from "@/components/Home/Faqs";
import { Hero } from "@/components/Home/Hero";
import NutriHer from "@/components/Home/NutriHer";
import OurService from "@/components/Home/OurServices";
import { OurStory } from "@/components/Home/OurStory";
import { Testimonial } from "@/components/Home/Testimonial";

export default function Home() {
  return (
    <>
      <Hero />
      <OurStory />
      <OurService />
      <NutriHer />
      <BlogPost />
      <Contact />
      <Testimonial />
      <Faqs />
    </>
  );
}

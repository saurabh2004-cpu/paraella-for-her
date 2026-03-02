"use client";

import { Blog } from "@/components/Blogs/Blog";
import { Faqs } from "@/components/Ui/Faqs";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useImages } from "@/public/Assets/assets";
import { useEffect } from "react";

export default function Blogs() {
  const images = useImages();

  useEffect(() => {
    const el = document.getElementById("blog-section");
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
        title="Our Blog"
        description="From everyday care to advanced treatments, discover articles that answer your questions."
        image={images.blogbg}
      />
      <Blog />
      <Faqs />
    </>
  );
}

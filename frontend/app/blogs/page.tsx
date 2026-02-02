"use client";

import { Blog } from "@/components/Blogs/Blog";
import { Faqs } from "@/components/Ui/Faqs";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useImages } from "@/public/Assets/assets";

export default function Blogs() {
  const images = useImages();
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

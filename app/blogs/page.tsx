import { Blog } from "@/components/Blogs/Blog";
import { Faqs } from "@/components/Home/Faqs";
import { PageBanner } from "@/components/Ui/PageBanner";

export default function Blogs() {
  return (
    <>
      <PageBanner
        title="Our Blog"
        description="From everyday care to advanced treatments, discover articles that answer your questions."
        image="/accets/blogsbg.png"
      />
      <Blog />
      <Faqs />
    </>
  );
}

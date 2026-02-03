"use client";

import { useContext, useEffect } from "react";
import { useParams } from "next/navigation";
import { MyUserContext } from "@/context/MyUserContext";
import ArticleCard from "@/components/Blogs/ArticleCard";
import ArticleContent from "@/components/Blogs/ArticleContent";

export default function BlogDetailPage() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { fetchBlogDetails, blogDetails, blogList } = context;
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    // console.log(slug);
    if (slug) {
      fetchBlogDetails(slug);
    }
  }, [slug]);

  // if (loading) {
  //   return <p className="text-center py-10">Loading...</p>;
  // }

  if (!blogDetails) {
    return <p className="text-center py-10">Blog not found</p>;
  }

  const recommendedBlogs = blogList
    .filter(
      (blog) =>
        blog.category === blogDetails.category && blog._id !== blogDetails._id
    )
    .slice(0, 3);

  return (
    <>
      <ArticleCard
        title={blogDetails.name}
        image={blogDetails.bgImage?.url}
        author={blogDetails.author}
        date={blogDetails.createdAt}
      />
      <ArticleContent
        title={blogDetails.name}
        content={blogDetails.content}
        recommendedBlogs={recommendedBlogs}
      />
    </>
  );
}

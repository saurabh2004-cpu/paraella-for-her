"use client";

import { MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Blog } from "@/context/MyUserContext";
import { useImages } from "@/public/Assets/assets";

type BlogParagraph = {
  _id: string;
  paragraph: string;
};

type ArticleContentProps = {
  title: string;
  content: BlogParagraph[];
  recommendedBlogs?: Blog[];
};

const ArticleContent = ({
  title,
  content,
  recommendedBlogs = [],
}: ArticleContentProps) => {
  const images = useImages();
  return (
    <section className="w-full py-8 px-0 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-0 space-y-16 relative z-10">
        {/* Content */}
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-normal text-gray-900">
            {title}
          </h3>

          {content.map((item, index) => (
            <p
              key={index}
              className="text-gray-700 text-sm sm:text-base md:text-lg text-justify leading-relaxed max-w-4xl"
            >
              {item.paragraph}
            </p>
          ))}
        </div>

        {/* Recommended Blogs */}
        <div className="space-y-8">
          <h3 className="text-xl font-normal text-gray-900">
            Recommended Blogs
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {recommendedBlogs.map((blog) => (
              <Link href={`/blogs/${blog._id}`}>
                <div
                  key={blog._id}
                  className="relative w-full h-[220px] sm:h-[240px] overflow-hidden cursor-pointer group"
                >
                  <Image
                    src={blog.image?.url || images.doctor2}
                    alt={blog.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div className="border-b border-gray-600 pt-12 pb-4 flex items-center">
          <div className="flex items-center gap-4 text-lg sm:text-xl font-normal text-gray-900">
            <span>Add comment</span>
            <MessageSquare size={16} />
            <span className="text-xs text-gray-600">0 Comments</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticleContent;

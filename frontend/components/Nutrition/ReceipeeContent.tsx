"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { useImages } from "@/public/Assets/assets";

type ReceipeeSection = {
  title: string;
  items: string[];
};

type RecommendedReceipee = {
  _id: string;
  image?: {
    url: string | StaticImageData;
  };
  name: string;
};

type ReceipeeContentProps = {
  content: ReceipeeSection[];
  recommendedRecipes: RecommendedReceipee[];
};

const ReceipeeContent = ({
  content,
  recommendedRecipes,
}: ReceipeeContentProps) => {
  const images = useImages();
  return (
    <section className="w-full py-8 px-0 sm:px-6 lg:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-0 space-y-16 relative z-10">
        {/* Content */}
        {content.map((section, index) => (
          <div key={index} className="space-y-6">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-normal text-gray-900">
              {section.title}
            </h3>

            <ul className="space-y-3 max-w-4xl list-disc pl-6">
              {section.items.map((item, i) => (
                <li
                  key={i}
                  className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Recommended Receipes */}
        <div className="space-y-8">
          <h3 className="text-xl font-normal text-gray-900">
            Recommended Receipes
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {recommendedRecipes.map((receipe) => (
              <Link href={`/nutrition/${receipe._id}`}>
                <div
                  key={receipe._id}
                  className="relative w-full h-[220px] sm:h-[240px] overflow-hidden cursor-pointer group"
                >
                  <Image
                    src={receipe.image?.url || images.recipeeplaceholder}
                    alt={receipe.name || "Recommended receipes"}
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

export default ReceipeeContent;

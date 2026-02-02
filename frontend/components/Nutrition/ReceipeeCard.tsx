"use client";

import Image, { StaticImageData } from "next/image";
import { Clock, MessageSquare, Share2, User2Icon } from "lucide-react";
import { useImages } from "@/public/Assets/assets";

type ReceipeeCardProps = {
  title: string;
  image?: string | StaticImageData;
  author: string;
  date: string;
};

const ReceipeeCard = ({ title, image, author, date }: ReceipeeCardProps) => {
  const images = useImages();
  return (
    <section className="relative w-full py-8 px-0 sm:px-6 lg:px-16 mt-18 sm:mt-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center px-4 lg:px-0 lg:pr-36 space-y-8 relative z-10">
        {/* Title */}
        <div className="text-left">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-normal text-gray-900 leading-relaxed max-w-3xl">
            {title}
          </h2>
        </div>

        <div>
          {/* Image */}
          <div className="relative w-full h-[260px] md:h-[340px] lg:h-[540px]">
            <Image
              src={image || images.bgplaceholder}
              alt={title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Meta */}
          <div className="flex flex-row items-start sm:items-center justify-between gap-6 pt-4">
            <div className="flex flex-nowrap items-center gap-8 text-gray-800 text-sm sm:text-lg font-medium">
              <span className="flex items-center gap-3 whitespace-nowrap">
                <User2Icon size={20} />
                {author}
              </span>

              <span className="flex items-center gap-3 whitespace-nowrap">
                <Clock size={20} />
                {new Date(date).toLocaleString()}
              </span>
            </div>

            <div className="flex items-center gap-6">
              <button
                aria-label="Share article"
                className="rounded-full hover:bg-gray-200 transition"
              >
                <Share2 size={16} />
              </button>
              <button
                aria-label="Comment"
                className="rounded-full hover:bg-gray-200 transition"
              >
                <MessageSquare size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReceipeeCard;

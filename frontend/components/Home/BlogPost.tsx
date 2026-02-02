"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useContext } from "react";
import { MyUserContext } from "@/context/MyUserContext";
import { useImages } from "@/public/Assets/assets";

export function BlogPost() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { blogList } = context;

  const images = useImages();

  const mainList = blogList.filter((blog) => blog.isMain === true).slice(0, 3);

  return (
    <section className="relative w-full py-8 px-0 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-40 sm:w-56 md:w-72 pointer-events-none">
        <Image
          src={images.decor2}
          width={300}
          height={300}
          alt="Decor Left"
          className="w-full"
          priority
        />
      </div>

      <div className="absolute bottom-0 right-0 w-40 sm:w-56 md:w-72 pointer-events-none">
        <Image
          src={images.decor2}
          width={300}
          height={300}
          alt="Decor Right"
          className="w-full rotate-180"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto text-center px-4 lg:px-0 space-y-16 relative z-10">
        <div className="space-y-4">
          <SubHeader title="Blog Post" />
          <h3 className="text-gray-900 text-md sm:text-lg md:text-xl lg:text-2xl font-medium">
            Para ella News & Tips
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-x-16">
          {mainList.map((item, index) => (
            <div key={index} className="text-left space-y-2">
              <div className="">
                <Image
                  src={item?.image?.url || images.doctor2}
                  alt={item?.name || "Blog image"}
                  width={300}
                  height={300}
                  className="w-full h-auto rounded-lg object-cover"
                  priority
                />
              </div>
              <h3 className="text-gray-900 text-sm sm:text-base md:text-lg lg:text-xl font-medium">
                {item.name}
              </h3>
              <Link
                className="flex justify-start items-center gap-2 text-[#F558A4] text-base sm:text-lg font-medium"
                href={`/blogs/${item.slug}`}
              >
                <span className="">Read more</span>
                <ArrowUpRight size={20} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

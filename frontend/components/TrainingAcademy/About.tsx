"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { useImages } from "@/public/Assets/assets";

export function About() {
  const images = useImages();
  const aboutlist = [
    {
      id: "01",
      image: "",
      heading: "👩‍⚕️ Expert Faculty",
    },
    {
      id: "02",
      image: "",
      heading: "📚 Certified Courses",
    },
    {
      id: "03",
      image: "",
      heading: "💬 Interactive Learning",
    },
    {
      id: "04",
      image: "",
      heading: "💬 Interactive Learning",
    },
    {
      id: "05",
      image: "",
      heading: "💬 Interactive Learning",
    },
  ];
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="About the Academy" />
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-y-8">
          <div className="relative w-full min-h-[300px] sm:min-h-[600px] lg:min-h-[500px]">
            <Image
              src={images.training}
              alt="Training Illustration"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-8 px-0 sm:px-4 md:px-6 lg:px-8">
            <p className="text-base sm:text-lg md:text-xl text-gray-900 text-justify leading-relaxed">
              The Women’s Health Academy is an initiative by leading
              gynecologists dedicated to advancing medical education in women’s
              health. Our training programs combine evidence-based knowledge
              with real-world clinical insights to help practitioners provide
              the best possible care.
            </p>
            <div className="space-y-8">
              {aboutlist.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-start items-center gap-6"
                >
                  {/* <div className="flex items-center justify-center bg-[#5C9331] rounded-full w-12 h-12 shrink-0">
                <Image
                  src={item.image}
                  alt="icon"
                  width={20}
                  height={20}
                  className="w-6"
                />
              </div> */}
                  <p className="text-base sm:text-lg text-gray-900 font-medium leading-relaxed">
                    {item.heading}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { LinkBtn } from "../Ui/LinkBtn";
import { motion, useInView } from "framer-motion";
import { useContext, useRef, useState, useEffect } from "react";
import { MyUserContext } from "@/context/MyUserContext";
import Link from "next/link";

type ServiceCardProps = {
  item: any;
};

const truncate = (text: string, limit = 18) =>
  text.length > limit ? text.slice(0, limit) + "..." : text;

function ServiceCard({ item }: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });

  // Detect mobile client-side
  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 768);
    }
  }, []);

  // Separate surgical & non-surgical
  const surgical = item.subservices
    ?.filter((s: any) => s.isSurgical)
    .slice(0, 6);
  const nonSurgical = item.subservices
    ?.filter((s: any) => !s.isSurgical)
    .slice(0, 6);

  const visibleSubservices = [...surgical, ...nonSurgical];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
      transition={{ duration: 0.6 }}
      className={`relative ${!isMobile ? "md:sticky md:top-24" : ""} mb-16 md:mb-24 bg-white rounded-2xl shadow-xl p-4 sm:p-5 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8`}
    >
      {item.image?.url && (
        <Image
          src={item.image.url}
          width={500}
          height={500}
          alt={item.name}
          className="w-full h-[220px] sm:h-[260px] md:h-full rounded-xl md:rounded-2xl object-cover"
        />
      )}

      <div className="lg:col-span-2 space-y-5 sm:space-y-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900">
          {item.name}
        </h2>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          {visibleSubservices.map(({ slug, name }: any) => (
            <Link
              key={slug}
              href={`/services/${item.slug}/${slug}`}
              className="relative group px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 bg-[#FFF2F6] hover:bg-[#FBCADD] text-gray-800 rounded-full text-xs sm:text-sm md:text-base shadow-sm transition"
            >
              {truncate(name)}
              <span className="hidden md:group-hover:block absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap bg-[#FBCADD] text-gray-800 text-xs px-3 py-1 rounded-lg shadow-lg z-50">
                {name}
              </span>
            </Link>
          ))}
        </div>

        <LinkBtn text="Read more" href={`/services/${item.slug}`} />
      </div>
    </motion.div>
  );
}

export default function OurService() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { serviceWithSubserviceList } = context;

  const SERVICE_SEQUENCE = [
    "Sexual Medicine",
    "Urogynecology",
    "Reconstructive & Cosmetic Gynecology",
  ];

  const MainServiceList =
    SERVICE_SEQUENCE.length > 0
      ? SERVICE_SEQUENCE.map((name) =>
          serviceWithSubserviceList.find((s) => s.name === name),
        ).filter(Boolean)
      : serviceWithSubserviceList.slice(0, 3);

  return (
    <section className="relative w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-16 bg-[#F3C0D233]">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        <SubHeader title="Our Services" />

        <div className="relative space-y-12 sm:space-y-16">
          {MainServiceList.map((item: any) => (
            <ServiceCard key={item._id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

// "use client";

// import Image from "next/image";
// import { SubHeader } from "../Ui/SubHeader";
// import { LinkBtn } from "../Ui/LinkBtn";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useContext, useRef } from "react";
// import { MyUserContext } from "@/context/MyUserContext";
// import Link from "next/link";

// type ServiceCardProps = {
//   item: any;
//   index: number;
//   total: number;
//   scrollYProgress: any;
// };

// const truncate = (text: string, limit = 18) =>
//   text.length > limit ? text.slice(0, limit) + "..." : text;

// function ServiceCard({
//   item,
//   index,
//   total,
//   scrollYProgress,
// }: ServiceCardProps) {
//   const start = index / total;
//   const end = (index + 1) / total;

//   const opacity = useTransform(scrollYProgress, [start, end], [1, 0.25]);
//   const scale = useTransform(scrollYProgress, [start, end], [1, 0.94]);
//   const y = useTransform(scrollYProgress, [start, end], [0, -100]);

//   const surgical = item.subservices
//     ?.filter((s: any) => s.isSurgical)
//     .slice(0, 6);

//   const nonSurgical = item.subservices
//     ?.filter((s: any) => !s.isSurgical)
//     .slice(0, 6);

//   const visibleSubservices = [...surgical, ...nonSurgical];

//   return (
//     <motion.div
//       style={{ opacity, scale, y }}
//       className="relative md:sticky md:top-24 mb-16 md:mb-24
//                  bg-white rounded-2xl shadow-xl
//                  p-4 sm:p-5 md:p-6
//                  grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8"
//     >
//       {item.image?.url && (
//         <Image
//           src={item.image.url}
//           width={500}
//           height={500}
//           alt={item.name}
//           className="w-full h-[220px] sm:h-[260px] md:h-full
//                      rounded-xl md:rounded-2xl object-cover"
//         />
//       )}

//       <div className="lg:col-span-2 space-y-5 sm:space-y-6">
//         <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900">
//           {item.name}
//         </h2>

//         <div className="flex flex-wrap gap-2 sm:gap-3">
//           {visibleSubservices.map(({ slug, name }: any) => (
//             <Link
//               key={slug}
//               href={`/services/${item.slug}/${slug}`}
//               className="relative group
//                          px-3 sm:px-4 md:px-5
//                          py-1.5 sm:py-2
//                          bg-[#FFF2F6] hover:bg-[#FBCADD]
//                          text-gray-800 rounded-full
//                          text-xs sm:text-sm md:text-base
//                          shadow-sm transition"
//             >
//               {truncate(name)}

//               {/* Tooltip – Desktop only */}
//               <span
//                 className="hidden md:group-hover:block
//                            absolute left-1/2 -translate-x-1/2 top-full mt-2
//                            whitespace-nowrap
//                            bg-[#FBCADD] text-gray-800
//                            text-xs px-3 py-1 rounded-lg
//                            shadow-lg z-50"
//               >
//                 {name}
//               </span>
//             </Link>
//           ))}
//         </div>

//         {/* <LinkBtn text="Read more" href={`/services/${item._id}`} /> */}
//         <LinkBtn text="Read more" href={`/services/${item.slug}`} />
//       </div>
//     </motion.div>
//   );
// }

// export default function OurService() {
//   const context = useContext(MyUserContext);
//   if (!context) return null;

//   const { serviceWithSubserviceList } = context;
//   const containerRef = useRef<HTMLDivElement>(null);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"],
//   });

//   const SERVICE_SEQUENCE = [
//     "Sexual Medicine",
//     "Urogynecology",
//     "Reconstructive & Cosmetic Gynecology",
//   ];

//   const MainServiceList =
//     SERVICE_SEQUENCE.length > 0
//       ? SERVICE_SEQUENCE.map((name) =>
//           serviceWithSubserviceList.find((s) => s.name === name),
//         ).filter(Boolean)
//       : serviceWithSubserviceList.slice(0, 3);

//   return (
//     <section
//       ref={containerRef}
//       className="relative w-full
//                  py-12 sm:py-16
//                  px-4 sm:px-6 lg:px-16
//                  bg-[#F3C0D233]"
//     >
//       <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
//         <SubHeader title="Our Services" />

//         <div
//           className="relative"
//           style={{
//             height:
//               typeof window !== "undefined" && window.innerWidth < 768
//                 ? "auto"
//                 : `${MainServiceList.length * 100}vh`,
//           }}
//         >
//           {MainServiceList.map((item: any, index: number) => (
//             <ServiceCard
//               key={item._id}
//               item={item}
//               index={index}
//               total={MainServiceList.length}
//               scrollYProgress={scrollYProgress}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

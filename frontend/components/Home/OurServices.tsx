"use client";

import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { LinkBtn } from "../Ui/LinkBtn";
import { motion, useScroll, useTransform } from "framer-motion";
import { useContext, useRef } from "react";
import { MyUserContext } from "@/context/MyUserContext";
import Link from "next/link";

type ServiceCardProps = {
  item: any;
  index: number;
  total: number;
  scrollYProgress: any;
};

function ServiceCard({
  item,
  index,
  total,
  scrollYProgress,
}: ServiceCardProps) {
  const start = index / total;
  const end = (index + 1) / total;

  const opacity = useTransform(scrollYProgress, [start, end], [1, 0]);
  const scale = useTransform(scrollYProgress, [start, end], [1, 0.94]);
  const y = useTransform(scrollYProgress, [start, end], [0, -100]);

  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="sticky top-24 mb-24 bg-white rounded-2xl shadow-xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-8"
    >
      {item.image?.url && (
        <Image
          src={item.image.url}
          width={500}
          height={500}
          alt={item.name}
          className="w-full h-auto rounded-2xl object-cover"
        />
      )}

      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-medium text-gray-900">
          {item.name}
        </h2>

        <div className="flex flex-wrap gap-3">
          {item.subservices.map(({ _id, name }: any) => (
            <Link
              href={`/services/${_id}`}
              key={_id}
              className="px-5 py-2 bg-[#FFF2F6] hover:bg-[#FBCADD] text-gray-800 rounded-full text-sm sm:text-base md:text-lg shadow-sm transition"
            >
              {name}
            </Link>
          ))}
        </div>

        <LinkBtn text="Read more" href={`/services/${item._id}`} />
      </div>
    </motion.div>
  );
}

export default function OurService() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { serviceWithSubserviceList } = context;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={containerRef}
      className="relative w-full py-16 px-4 sm:px-6 lg:px-16 bg-[#F3C0D233]"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        <SubHeader title="Our Services" />

        <div className="relative h-[300vh]">
          {serviceWithSubserviceList.map((item, index) => (
            <ServiceCard
              key={index}
              item={item}
              index={index}
              total={serviceWithSubserviceList.length}
              scrollYProgress={scrollYProgress}
            />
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
// import { Images } from "@/public/accets/assets";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useContext, useRef } from "react";
// import { MyUserContext } from "@/context/MyUserContext";

// export default function OurService() {
//   const context = useContext(MyUserContext);
//   if (!context) return null;
//   const { serviceList } = context;

//   const containerRef = useRef<HTMLDivElement>(null);

//   // const servicesData = [
//   //   {
//   //     title: "Urogynecology",
//   //     image: Images.service1,
//   //     href: "/services/urogynecology",
//   //     tags: [
//   //       "Comprehensive Pelvic Exam",
//   //       "Pelvic Organ Prolapse",
//   //       "Fistula Repair",
//   //       "Urinary Incontinence Treatment",
//   //       "Fecal Incontinence",
//   //       "Pelvic Floor Dysfunction",
//   //       "Minimally Invasive Pelvic",
//   //       "Urodynamic Testing",
//   //       "Postpartum Pelvic Floor",
//   //     ],
//   //   },
//   //   {
//   //     title: "Sexual Medicine",
//   //     image: Images.service2,
//   //     href: "/services/sexual-medicine",
//   //     tags: [
//   //       "Hormone Therapy",
//   //       "Female Sexual Dysfunction Evaluation",
//   //       "Vaginal Rejuvenation",
//   //       "Pelvic Floor Therapy",
//   //       "Urodynamic Testing",
//   //       "Sexual Counseling & Psychosexual Therapy",
//   //       "Management of Genitourinary Syndrome",
//   //     ],
//   //   },
//   //   {
//   //     title: "Reconstructive & Cosmetic Gynecology",
//   //     image: Images.service3,
//   //     href: "/services/reconstructive-cosmetic-gynecology",
//   //     tags: [
//   //       "Pelvic Organ Prolapse Repair",
//   //       "Perineal Reconstruction",
//   //       "Monsplasty",
//   //       "Vaginal Wall Repair",
//   //       "Fistula Repair Surgery",
//   //       "Vaginal Stenosis Treatment",
//   //       "Labiaplasty",
//   //       "Vaginoplasty",
//   //       "Radiofrequency Vaginal Rejuvenation",
//   //       "G-Spot Augmentation",
//   //     ],
//   //   },
//   // ];

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"],
//   });

//   return (
//     <section
//       ref={containerRef}
//       className="relative w-full py-16 px-4 sm:px-6 lg:px-16 bg-[#F3C0D233]"
//     >
//       <div className="max-w-6xl mx-auto space-y-16">
//         <SubHeader title="Our Services" />

//         {/* Scroll Space */}
//         <div className="relative h-[300vh]">
//           {serviceList.map((item, index) => {
//             const start = index / serviceList.length;
//             const end = (index + 1) / serviceList.length;

//             const opacity = useTransform(scrollYProgress, [start, end], [1, 0]);

//             const scale = useTransform(
//               scrollYProgress,
//               [start, end],
//               [1, 0.94]
//             );

//             const y = useTransform(scrollYProgress, [start, end], [0, -100]);

//             return (
//               <motion.div
//                 key={index}
//                 style={{ opacity, scale, y }}
//                 className="sticky top-24 mb-24 bg-white rounded-2xl shadow-xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-8"
//               >
//                 <Image
//                   src={item.image?.url}
//                   width={500}
//                   height={500}
//                   alt={item.name}
//                   className="w-full h-auto rounded-2xl object-cover"
//                 />

//                 <div className="lg:col-span-2 space-y-6">
//                   <h2 className="text-2xl sm:text-3xl font-medium text-gray-900">
//                     {item.name}
//                   </h2>

//                   {/* <div className="flex flex-wrap gap-3">
//                     {item.tags.map((tag, i) => (
//                       <span
//                         key={i}
//                         className="px-5 py-2 bg-[#FFF2F6] hover:bg-[#FBCADD] text-gray-800 rounded-full text-sm sm:text-base md:text-lg shadow-sm transition"
//                       >
//                         {tag}
//                       </span>
//                     ))}
//                   </div> */}

//                   <LinkBtn text="Read more" href={`/services`} />
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// import Image from "next/image";
// import { SubHeader } from "../Ui/SubHeader";
// import { LinkBtn } from "../Ui/LinkBtn";
// import { Images } from "@/public/accets/assets";

// export default function OurService() {
//   const servicesData = [
//     {
//       title: "Urogynecology",
//       // image: "/accets/ser1.png",
//       image: Images.service1,
//       href: "/services/urogynecology",
//       tags: [
//         "Comprehensive Pelvic Exam",
//         "Pelvic Organ Prolapse",
//         "Fistula Repair",
//         "Urinary Incontinence Treatment",
//         "Fecal Incontinence",
//         "Pelvic Floor Dysfunction",
//         "Minimally Invasive Pelvic",
//         "Urodynamic Testing",
//         "Postpartum Pelvic Floor",
//       ],
//     },
//     {
//       title: "Sexual Medicine",
//       image: Images.service2,
//       href: "/services/sexual-medicine",
//       tags: [
//         "Hormone Therapy",
//         "Female Sexual Dysfunction Evaluation",
//         "Vaginal Rejuvenation",
//         "Pelvic Floor Therapy",
//         "Urodynamic Testing",
//         "Sexual Counseling & Psychosexual Therapy",
//         "Urodynamic Testing",
//         "Management of Genitourinary Syndrome",
//       ],
//     },
//     {
//       title: "Reconstructive & Cosmetic Gynecology",
//       image: Images.service3,
//       href: "/services/reconstructive-cosmetic-gynecology",
//       tags: [
//         "Pelvic Organ Prolapse Repair",
//         "Perineal Reconstruction",
//         "Monsplasty",
//         "Vaginal Wall Repair",
//         "Fistula Repair Surgery",
//         "Vaginal Stenosis Treatment",
//         "Labiaplasty",
//         "Vaginoplasty",
//         "Radiofrequency Vaginal Rejuvenation",
//         "MonG-Spot Augmentationsplasty",
//       ],
//     },
//   ];

//   return (
//     <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#F3C0D233] overflow-hidden">
//       <div className="max-w-6xl mx-auto space-y-8">
//         <SubHeader title="Our Services" />

//         <div className="space-y-12">
//           {servicesData.map((item, index) => (
//             <div
//               key={index}
//               className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 rounded-2xl shadow-xl bg-white"
//             >
//               <div>
//                 <Image
//                   src={item.image}
//                   width={500}
//                   height={500}
//                   alt={item.title}
//                   className="w-full h-auto rounded-2xl object-cover"
//                 />
//               </div>

//               <div className="col-span-1 lg:col-span-2 space-y-6">
//                 <h2 className="text-2xl sm:text-3xl font-medium text-gray-900">
//                   {item.title}
//                 </h2>

//                 <div className="flex flex-wrap gap-3">
//                   {item.tags.map((tag, i) => (
//                     <span
//                       key={i}
//                       className="px-5 py-2 bg-[#FFF2F6] hover:bg-[#FBCADD] text-gray-800 rounded-full text-sm sm:text-base md:text-lg shadow-sm transition"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 <LinkBtn text="Read more" href={item.href} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

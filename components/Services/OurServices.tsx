import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import Link from "next/link";

export default function OurService() {
  const servicesData = [
    {
      title: "Sexual Medicine",
      image: "/accets/ser4.png",
      para: `A urogynecologist is a medical doctor who specializes in treating conditions related to the female pelvic floor. This includes disorders involving the bladder, uterus, vagina, and rectum. Urogynecologists are specially trained in both gynecology and urology, making them uniquely qualified to manage complex pelvic health issues such as urinary incontinence, pelvic organ prolapse, and overactive bladder.`,
    },
    {
      title: "Urogynecology",
      image: "/accets/ser2.png",
      para: `A urogynecologist is a medical doctor who specializes in treating conditions related to the female pelvic floor. This includes disorders involving the bladder, uterus, vagina, and rectum. Urogynecologists are specially trained in both gynecology and urology, making them uniquely qualified to manage complex pelvic health issues such as urinary incontinence, pelvic organ prolapse, and overactive bladder.`,
    },
    {
      title: "Reconstructive & Cosmetic Gynecology",
      image: "/accets/ser3.png",
      para: `Reconstructive and cosmetic gynecology is a specialized field that combines functional restoration with aesthetic enhancement of the female genital area. It addresses a wide range of concerns—from childbirth-related changes and age-related laxity to aesthetic preferences and sexual wellness. These procedures aim to improve not just the appearance but also the comfort, confidence, and quality of life for women.`,
    },
  ];

  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3]">
      <div className="max-w-6xl mx-auto space-y-8">
        <SubHeader title="Our Services" />

        <div className="space-y-8">
          {servicesData.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 rounded-2xl bg-white shadow-xl"
            >
              <div>
                <Image
                  src={item.image}
                  width={500}
                  height={500}
                  alt={item.title}
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>

              <div className="col-span-1 lg:col-span-2 space-y-6">
                <h2 className="text-2xl sm:text-3xl font-medium text-gray-900">
                  {item.title}
                </h2>

                <p className="text-gray-700 rounded-full text-xl leading-relaxed transition">
                  {item.para}
                </p>

                <Link
                  href={`/services/${item.title
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="bg-[#E8F5DB] hover:bg-[#cfeac6] px-8 py-2 rounded-full text-green-900 text-md font-medium transition-all cursor-pointer"
                >
                  Read more
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

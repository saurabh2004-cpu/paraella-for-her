import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";
import { LinkBtn } from "../Ui/LinkBtn";
import { Images } from "@/public/accets/assets";

export default function OurService() {
  const servicesData = [
    {
      title: "Urogynecology",
      // image: "/accets/ser1.png",
      image: Images.service1,
      href: "/services/urogynecology",
      tags: [
        "Comprehensive Pelvic Exam",
        "Pelvic Organ Prolapse",
        "Fistula Repair",
        "Urinary Incontinence Treatment",
        "Fecal Incontinence",
        "Pelvic Floor Dysfunction",
        "Minimally Invasive Pelvic",
        "Urodynamic Testing",
        "Postpartum Pelvic Floor",
      ],
    },
    {
      title: "Sexual Medicine",
      image: Images.service2,
      href: "/services/sexual-medicine",
      tags: [
        "Hormone Therapy",
        "Female Sexual Dysfunction Evaluation",
        "Vaginal Rejuvenation",
        "Pelvic Floor Therapy",
        "Urodynamic Testing",
        "Sexual Counseling & Psychosexual Therapy",
        "Urodynamic Testing",
        "Management of Genitourinary Syndrome",
      ],
    },
    {
      title: "Reconstructive & Cosmetic Gynecology",
      image: Images.service3,
      href: "/services/reconstructive-cosmetic-gynecology",
      tags: [
        "Pelvic Organ Prolapse Repair",
        "Perineal Reconstruction",
        "Monsplasty",
        "Vaginal Wall Repair",
        "Fistula Repair Surgery",
        "Vaginal Stenosis Treatment",
        "Labiaplasty",
        "Vaginoplasty",
        "Radiofrequency Vaginal Rejuvenation",
        "MonG-Spot Augmentationsplasty",
      ],
    },
  ];

  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#F3C0D233] overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-8">
        <SubHeader title="Our Services" />

        <div className="space-y-12">
          {servicesData.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 rounded-2xl shadow-xl bg-white"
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

                <div className="flex flex-wrap gap-3">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-5 py-2 bg-[#FFF2F6] hover:bg-[#FBCADD] text-gray-800 rounded-full text-sm sm:text-base md:text-lg shadow-sm transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <LinkBtn text="Read more" href={item.href} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

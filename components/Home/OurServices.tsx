import Image from "next/image";
import { SubHeader } from "../Ui/SubHeader";

export default function OurService() {
  const servicesData = [
    {
      title: "Urogynecology",
      image: "/accets/ser1.png",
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
      title: "Fertility Care",
      image: "/accets/ser2.png",
      tags: [
        "Ovulation Induction",
        "IVF Counselling",
        "Hormone Evaluation",
        "Follicular Monitoring",
        "Tubal Assessment",
        "Pre-Conception Planning",
      ],
    },
    {
      title: "Pregnancy Care",
      image: "/accets/ser3.png",
      tags: [
        "Antenatal Checkups",
        "High-Risk Pregnancy",
        "Ultrasound Scans",
        "Diet & Wellness Planning",
        "Labor Support",
        "Postpartum Care",
      ],
    },
  ];

  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="Our Services" />

        <div className="space-y-8">
          {servicesData.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 rounded-2xl shadow-xl"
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
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
                  {item.title}
                </h2>

                <div className="flex flex-wrap gap-3">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-5 py-2 bg-[#FFF2F6] hover:bg-[#FBCADD] text-gray-800 rounded-full text-sm sm:text-md shadow-sm transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="bg-[#E8F5DB] hover:bg-[#cfeac6] px-8 py-2 rounded-full text-green-900 text-md font-medium transition-all">
                  Read more
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

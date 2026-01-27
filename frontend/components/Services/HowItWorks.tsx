"use client";

import React from "react";
import { MessageCircle, Heart, ClipboardList, Smile } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";

export function HowItWorks() {
  // const steps = [
  //   {
  //     icon: <MessageCircle className="w-8 h-8 text-[#F558A4]" />,
  //     title: "Schedule Consultation",
  //     description:
  //       "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
  //   },
  //   {
  //     icon: <Heart className="w-8 h-8 text-[#F558A4]" />,
  //     title: "Diagnostic Testing",
  //     description:
  //       "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
  //   },
  //   {
  //     icon: <ClipboardList className="w-8 h-8 text-[#F558A4]" />,
  //     title: "Customized Plan",
  //     description:
  //       "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
  //   },
  //   {
  //     icon: <Smile className="w-8 h-8 text-[#F558A4]" />,
  //     title: "Begin Treatment",
  //     description:
  //       "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
  //   },
  // ];

  const steps = [
    {
      icon: <MessageCircle className="w-8 h-8 text-[#F558A4]" />,
      title: "Expert Consultation",
      description:
        "A safe, confidential consultation to understand concerns related to sexual health, pelvic floor symptoms, hormonal changes, or intimacy issues.",
    },
    {
      icon: <Heart className="w-8 h-8 text-[#F558A4]" />,
      title: "Detailed Evaluation",
      description:
        "Thorough medical, hormonal, and pelvic assessments to identify conditions such as PCOS, fibroids, endometriosis, or menopause changes.",
    },
    {
      icon: <ClipboardList className="w-8 h-8 text-[#F558A4]" />,
      title: "Personalized Care Plan",
      description:
        "An individualized, holistic treatment plan combining medical therapy, counseling, pelvic floor care, and advanced non-surgical options.",
    },
    {
      icon: <Smile className="w-8 h-8 text-[#F558A4]" />,
      title: "Treatment & Support",
      description:
        "Ongoing treatment with regular follow-ups focused on improving comfort, confidence, intimacy, and long-term overall well-being.",
    },
  ];

  return (
    <section className="w-full py-8 px-0 sm:px-0 lg:px-0 bg-[#FDEFF3] overflow-hidden">
      <div className="w-full mx-auto space-y-12 py-8 pb-36 bg-white">
        <div className="max-w-7xl mx-4 sm:mx-6 lg:mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8">
            <div className="space-y-4">
              <SubHeader title="How It Works" align="start" />

              <h2 className="text-3xl sm:text-4xl font-normal text-gray-900 whitespace-nowrap">
                How ParaElla Works for You..
              </h2>
            </div>
            {/* <div className="lg:pt-8"> */}
            <div>
              <p className="max-w-xl lg:ml-40 text-gray-500 text-xl leading-relaxed">
                Para Ella - For Her empowers women by improving their intimate,
                sexual, and overall health through world-class, holistic
                gynecological care. Where women’s health, intimacy, and
                confidence come first.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-4 sm:mx-6 lg:mx-auto -mt-20 z-10">
        <div className="bg-[#F3C0D280] rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 space-y-4 shadow-sm"
              >
                <div className="space-y-12">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>

                  <h3 className="text-xl font-medium text-gray-900">
                    {step.title}
                  </h3>
                </div>

                <p className="text-base text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

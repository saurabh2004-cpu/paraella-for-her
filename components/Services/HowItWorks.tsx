"use client";

import React from "react";
import { MessageCircle, Heart, ClipboardList, Smile } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";

export function HowItWorks() {
  const steps = [
    {
      icon: <MessageCircle className="w-6 h-6 text-pink-500" />,
      title: "Schedule Consultation",
      description:
        "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
    },
    {
      icon: <Heart className="w-6 h-6 text-pink-500" />,
      title: "Diagnostic Testing",
      description:
        "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
    },
    {
      icon: <ClipboardList className="w-6 h-6 text-pink-500" />,
      title: "Customized Plan",
      description:
        "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
    },
    {
      icon: <Smile className="w-6 h-6 text-pink-500" />,
      title: "Begin Treatment",
      description:
        "Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis ligula",
    },
  ];

  return (
    <section className="w-full py-8 px-0 sm:px-0 lg:px-0 bg-[#FDEFF3]">
      {/* Header */}
      <div className="w-full mx-auto space-y-12 py-8 pb-36 bg-white">
        <div className="max-w-7xl mx-4 sm:mx-6 lg:mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-1 lg:col-span-2 space-y-4">
              <SubHeader title="How It Works" align="start" />

              <h2 className="text-3xl sm:text-4xl font-medium text-gray-900">
                How ParaElla Works for You..
              </h2>
            </div>
            <div className="lg:pt-12">
              <p className="text-gray-500 leading-relaxed">
                Aliquam interdum, erat a tincidunt auctor, lorem lacus convallis
                ligula, sed ultricies lectus elit et eros. Curabitur malesuada
                arcu vitae vehicula malesuada.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Cards */}
      <div className="max-w-7xl mx-4 sm:mx-6 lg:mx-auto -mt-20 z-10">
        <div className="bg-[#F3C0D280] rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 space-y-4 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center">
                  {step.icon}
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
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

"use client";

import Image from "next/image";
import { useState } from "react";
import { SubHeader } from "../Ui/SubHeader";

export function Faqs() {
  const faqs = [
    {
      question: "What is the first step in fertility treatment?",
      answer:
        "The first step is usually a detailed consultation and initial testing.",
    },
    {
      question: "How long does treatment take?",
      answer: "Treatment duration varies depending on diagnosis and procedure.",
    },
    {
      question: "Is fertility treatment painful?",
      answer: "Most treatments are minimally invasive and not painful.",
    },
    {
      question: "Can lifestyle affect fertility?",
      answer: "Yes, stress, diet, and sleep can impact fertility health.",
    },
  ];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) =>
    setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="w-full pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-2">
          <SubHeader title="FAQs" align="start" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium mb-6 text-gray-800">
            Answers to Common Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#F9E8EE] border border-[#F6D7E4] rounded-xl px-5 py-4 cursor-pointer"
                onClick={() => toggle(index)}
              >
                <div className="flex justify-between items-center">
                  <p className="text-gray-700 text-[15px] font-medium">
                    {faq.question}
                  </p>

                  <span
                    className={`text-pink-600 font-bold text-xl transition-transform duration-300 ${
                      openIndex === index ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </div>

                {openIndex === index && (
                  <p className="text-gray-600 text-sm mt-3">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-start lg:justify-end">
          <Image
            src="/accets/faq1.png"
            width={450}
            height={450}
            alt="FAQ Illustration"
            className="w-[260px] sm:w-[300px] md:w-[360px] lg:w-[420px] h-auto"
          />
        </div>
      </div>
    </section>
  );
}

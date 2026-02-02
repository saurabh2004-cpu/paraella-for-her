"use client";

import Image from "next/image";
import { useState } from "react";
import { SubHeader } from "./SubHeader";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useImages } from "@/public/Assets/assets";

export function Faqs() {
  const images = useImages();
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
    <section className="w-full pt-16 px-4 sm:px-6 lg:px-16 bg-[#FDEFF3] overflow-hidden">
      {/* <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-y-12"> */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-y-8 lg:gap-0 items-start">
        <div className="space-y-6">
          <SubHeader title="FAQs" align="start" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium mb-6 text-gray-800">
            Answers to Common Questions
          </h2>

          <div className="max-w-2xl space-y-6 lg:pb-8">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#F9E8EE] border border-[#F6D7E4] rounded-xl px-5 py-4 cursor-pointer"
                  onClick={() => toggle(index)}
                >
                  <div className="flex justify-between items-center">
                    <p className="text-gray-700 text-xl font-normal">
                      {faq.question}
                    </p>

                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Plus size={20} className="text-pink-600" />
                    </motion.div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="text-gray-600 text-lg mt-3 overflow-hidden"
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative h-[400px] sm:h-[500px] lg:h-[550px]">
          <Image
            src={images.faq}
            fill
            alt="FAQ Illustration"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}

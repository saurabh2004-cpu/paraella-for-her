"use client";

import Image from "next/image";
import React from "react";
import { SubHeader } from "../Ui/SubHeader";
import { LinkBtn } from "../Ui/LinkBtn";
// import { Modal } from "../Ui/Modal";
// import { Form } from "../Ui/Form";
import { SubService } from "@/context/MyUserContext";

interface NonSurgicalProps {
  heading: string;
  parentSlug?: string;
  list?: SubService[];
}

export const NonSurgical = ({
  heading,
  list = [],
  parentSlug,
}: NonSurgicalProps) => {
  // const [openModal, setOpenModal] = useState(false);
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 space-y-16 bg-[#FDEFF3] overflow-hidden">
      <SubHeader title={heading} />
      {list.map((item, index) => (
        <div
          key={index}
          className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-12"
        >
          <div
            className={`space-y-6 ${index % 2 !== 0 ? "lg:order-last" : ""}`}
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-[#CA0958]">
              {item.name}
            </h3>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              {item.description}
            </p>
            {/* <LinkBtn text="Read More" href={`/services/${item._id}`} /> */}
            <LinkBtn
              text="Read more"
              href={`/services/${parentSlug}/${item.slug}`}
            />
          </div>

          {/* <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
            <Form />
          </Modal> */}

          <div className="relative w-full min-h-[200px] md:min-h-[280px] lg:min-h-[320px]">
            {item.image?.url && (
              <Image
                src={item.image.url}
                fill
                alt={item.name}
                className="rounded-xl object-cover"
                priority
              />
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

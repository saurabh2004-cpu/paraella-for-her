"use client";

import { Faqs } from "@/components/Ui/Faqs";
import { Cta } from "@/components/Services/Cta";
import { HowItWorks } from "@/components/Services/HowItWorks";
import OurService from "@/components/Services/OurServices";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useContext, useEffect } from "react";
import { MyUserContext } from "@/context/MyUserContext";

export default function Services() {
 

  // useEffect(() => {
  //   fetchServiceList();
  // }, []);

  return (
    <>
      <PageBanner
        title="Our Services"
        description="Trusted expertise, modern treatments, and compassionate care. Because every woman deserves the best support."
        image="/accets/servicebg.png"
      />
      <OurService />
      <HowItWorks />
      <Cta />
      <Faqs />
    </>
  );
}

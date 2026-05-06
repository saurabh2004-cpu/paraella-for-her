"use client";

import { useContext, useEffect } from "react";
import { useParams } from "next/navigation";
import { SubServiceIntro1 } from "@/components/Services/SubServiceIntro1";
import { SubServiceIntro2 } from "@/components/Services/SubServiceIntro2";
import { SubServicePara } from "@/components/Services/SubServicePara";
import { PageBanner } from "@/components/Ui/PageBanner";
import { MyUserContext } from "@/context/MyUserContext";
import { ServiceFaqs } from "@/components/Ui/ServiceFaqs";
import { Faqs } from "@/components/Ui/Faqs";
import BackBtn from "@/components/Services/BackBtn";
import { ServiceFormSection } from "@/components/Services/ServiceFormSection";


export default function SubServicePage() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { fetchSubserviceDetails, serviceDetails } = context;

  const { slug, subSlug } = useParams<{
    slug: string;
    subSlug: string;
  }>();

  useEffect(() => {
    // console.log(subSlug);

    if (slug && subSlug) {
      fetchSubserviceDetails(subSlug);
    }
  }, [slug, subSlug]);

  useEffect(() => {
    const el = document.getElementById("service-section");
    if (el) {
      window.scrollTo({ top: 0, behavior: "auto" });
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, []);

  if (!serviceDetails) {
    return <p className="text-center py-10">Service not found</p>;
  }

  // const surgicalList = serviceDetails.subservices?.filter(
  //   (service) => service.isSurgical === true,
  // );

  // const nonsurgicalList = serviceDetails.subservices?.filter(
  //   (service) => service.isSurgical === false,
  // );

  const whyitisneeded = serviceDetails.whyNeeded;

  const whyitisdone = serviceDetails.whyDone;

  const serviceFaqs = serviceDetails.faqs;

  return (
    <>
      <PageBanner
        title={serviceDetails.name}
        image={serviceDetails.bgImage?.url}
      />

      <SubServicePara
        heading={serviceDetails.name}
        list={serviceDetails.overview}
      />

      {whyitisneeded && whyitisneeded.length > 0 && (
        <SubServiceIntro1
          heading="Why it is needed?"
          needImage={serviceDetails.needImage?.url}
          list={serviceDetails.whyNeeded}
        />
      )}

      {whyitisdone && whyitisdone.length > 0 && (
        <SubServiceIntro2
          heading="Who needs it?"
          list={serviceDetails.whyDone}
        />
      )}

      {!serviceFaqs || serviceFaqs.length === 0 ? (
        <Faqs />
      ) : (
        <ServiceFaqs list={serviceFaqs} />
      )}

      <ServiceFormSection />

      <BackBtn />
    </>
  );
}

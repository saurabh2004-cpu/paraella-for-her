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

export default function SubServicePage() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { fetchSubserviceDetails, serviceDetails } = context;

  const { slug, subSlug } = useParams<{
    slug: string;
    subSlug: string;
  }>();

  useEffect(() => {
    console.log(subSlug);

    if (slug && subSlug) {
      fetchSubserviceDetails(subSlug);
    }
  }, [slug, subSlug]);

  if (!serviceDetails) {
    return <p className="text-center py-10">Service not found</p>;
  }

  // const surgicalList = serviceDetails.subservices?.filter(
  //   (service) => service.isSurgical === true,
  // );

  // const nonsurgicalList = serviceDetails.subservices?.filter(
  //   (service) => service.isSurgical === false,
  // );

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

      <SubServiceIntro1
        heading="Why is it needed?"
        needImage={serviceDetails.needImage?.url}
        list={serviceDetails.whyNeeded}
      />

      <SubServiceIntro2
        heading="Why is it done?"
        list={serviceDetails.whyDone}
      />

      {!serviceFaqs || serviceFaqs.length === 0 ? (
        <Faqs />
      ) : (
        <ServiceFaqs list={serviceFaqs} />
      )}
    </>
  );
}

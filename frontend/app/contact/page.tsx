"use client";

import { ContactDetails } from "@/components/Contact/ContactDetails";
import { MapForm } from "@/components/Contact/MapForm";
import { Faqs } from "@/components/Ui/Faqs";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useImages } from "@/public/Assets/assets";

export default function Contact() {
  const images = useImages();
  return (
    <>
      <PageBanner
        title="Contact us"
        description="We’re here to listen, guide, and support you. Reach out to us with your questions or appointments."
        image={images.contactbg}
      />
      <ContactDetails />
      <MapForm />
      <Faqs />
    </>
  );
}

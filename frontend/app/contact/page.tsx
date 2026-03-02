"use client";

import { ContactDetails } from "@/components/Contact/ContactDetails";
import { MapForm } from "@/components/Contact/MapForm";
import { Faqs } from "@/components/Ui/Faqs";
import { PageBanner } from "@/components/Ui/PageBanner";
import { useImages } from "@/public/Assets/assets";
import { useEffect } from "react";

export default function Contact() {
  const images = useImages();

  useEffect(() => {
    const el = document.getElementById("contact-section");
    if (el) {
      window.scrollTo({ top: 0, behavior: "auto" });
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, []);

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

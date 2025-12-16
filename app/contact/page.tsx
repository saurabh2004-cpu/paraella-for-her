import { ContactDetails } from "@/components/Contact/ContactDetails";
import { MapForm } from "@/components/Contact/MapForm";
import { Faqs } from "@/components/Home/Faqs";
import { PageBanner } from "@/components/Ui/PageBanner";

export default function Contact() {
  return (
    <>
      <PageBanner
        title="Contact us"
        description="We’re here to listen, guide, and support you. Reach out to us with your questions or appointments."
        image="/accets/contactbg.png"
      />
      <ContactDetails />
      <MapForm />
      <Faqs />
    </>
  );
}

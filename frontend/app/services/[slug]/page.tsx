import { Faqs } from "@/components/Ui/Faqs";
import { NonSurgical } from "@/components/Services/NonSurgical";
import { SubServiceIntro1 } from "@/components/Services/SubServiceIntro1";
import { SubServiceIntro2 } from "@/components/Services/SubServiceIntro2";
import { SubServicePara } from "@/components/Services/SubServicePara";
import { Surgical } from "@/components/Services/Surgical";
import { PageBanner } from "@/components/Ui/PageBanner";
import { servicesData } from "@/data/serviceData";

export default function SubService() {
  const service = servicesData[0];
  return (
    <>
      <PageBanner title={service.title} />
      <SubServicePara heading={service.title} list={service.description} />
      <SubServiceIntro1 heading="Why is it needed?" list={service.introlist1} />
      <SubServiceIntro2 heading="Why is it done?" list={service.introlist2} />
      <Surgical heading="Surgical Treatments" list={service.surgical} />
      <NonSurgical
        heading="Noon-Surgical Treatments"
        list={service.nonsurgical}
      />
      <Faqs />
    </>
  );
}

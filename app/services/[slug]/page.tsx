import { Faqs } from "@/components/Home/Faqs";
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

// import { Faqs } from "@/components/Home/Faqs";
// import { SubServiceIntro1 } from "@/components/Services/SubServiceIntro1";
// import { SubServiceIntro2 } from "@/components/Services/SubServiceIntro2";
// import { SubServicePara } from "@/components/Services/SubServicePara";
// import { PageBanner } from "@/components/Ui/PageBanner";
// import { servicesData } from "@/data/serviceData";

// export default function SubService() {
//   const list = [
//     `Reconstructive Cosmetic Gynecology is an advanced subspecialty of
//           women’s health that goes beyond traditional gynecology. It combines
//           the principles of reconstructive surgery with the artistry of cosmetic
//           enhancement, specifically focusing on a woman’s intimate areas. Unlike
//           standard medical care that addresses only disease or injury, this
//           field takes a holistic approach—restoring natural anatomy, improving
//           function, and enhancing appearance, while also supporting a woman’s
//           physical comfort and emotional confidence.`,
//     `Over the course of a woman’s life, the intimate region may undergo
//           several changes. Childbirth, multiple pregnancies, natural aging,
//           hormonal fluctuations, and certain medical conditions can weaken
//           tissues, reduce elasticity, or alter the vaginal and vulvar structure.
//           These changes may lead to physical issues such as vaginal laxity,
//           urinary incontinence, pelvic floor weakness, or scarring, along with
//           concerns about appearance, confidence, and sexual wellbeing. Many
//           women silently accept these challenges, often believing they are a
//           “normal” part of life, when in reality, safe and effective solutions
//           are available.`,
//     `Through real-life case studies, engaging discussions, and interactive
//           Q&A sessions, our doctors will simplify complex medical topics and
//           offer practical advice that can be easily applied in everyday life.
//           From understanding early signs of hormonal imbalance to adopting a
//           balanced lifestyle, participants will learn actionable steps to stay
//           healthy at every stage of life.`,
//   ];

//   const introlist1 = [
//     "World-class cosmetic and functional gynecological procedures",
//     "Personalized sex and relationship counseling",
//     "Workshops on sexual wellness, intimacy, and emotional health",
//     "Community health camps and awareness drives",
//     "Personalized sex and relationship counseling",
//     "Workshops on sexual wellness, intimacy, and emotional health",
//     "Community health camps and awareness drives",
//   ];

//   const introlist2 = [
//     "World-class cosmetic and functional gynecological procedures",
//     "Personalized sex and relationship counseling",
//     "Workshops on sexual wellness, intimacy, and emotional health",
//     "Community health camps and awareness drives",
//   ];

//   return (
//     <>
//       <PageBanner title="Reconstructive & Cosmetic Gynecology" />
//       <SubServicePara
//         heading="Reconstructive & Cosmetic Gynecology"
//         list={list}
//       />
//       <SubServiceIntro1 heading="Why is it needed?" list={introlist1} />
//       <SubServiceIntro2 heading="Why is it done?" list={introlist2} />
//       <Faqs />
//     </>
//   );
// }

import logo from "../Images/logo.png";
import logo1 from "../Images/logo1.png";
import logo2 from "../Images/logo2.png";

import homebg from "../Images/homebg.png";
import decor1 from "../Images/ourstory1.png";
import story from "../Images/ourstory-vid.png";
import decor2 from "../Images/blogpost11.png";
import doctor3 from "../Images/contact1.png";
import leaf from "../Images/testi1.png";
import doublequote from "../Images/testi2.png";
import profileplaceholder from "../Images/profile-placeholder.png";
import bgplaceholder from "../Images/bg-placeholder.png";
import headingbg from "../Images/subheadingbg.png";
import faq from "../Images/faq.png";
import footerbg from "../Images/footerbg.png";

import aboutbg from "../Images/aboutbg.png";
import gallery1 from "../Images/gallery1.jpeg";
import gallery2 from "../Images/gallery2.jpeg";
import gallery3 from "../Images/gallery3.jpeg";
import gallery4 from "../Images/gallery4.jpeg";
import gallery5 from "../Images/gallery5.png";
import doctor4 from "../Images/about2.png";

import servicebg from "../Images/servicebg.png";
import cta1 from "../Images/ctabg.png";
import client from "../Images/client.png";
import servicebgillustration from "../Images/service-illustraions.png";
import servicewhyneedillustration from "../Images/service-whyneed.png";
import servicecontactillustration from "../Images/service-contact.jpeg";

import mindcraftbg from "../Images/mindcraftbg.jpg";
import seminar from "../Images/seminar.png";

import blogbg from "../Images/blogsbg.png";
import doctor2 from "../Images/blog-placeholder.png";

import podcast1 from "../Images/pod-vid1.png";
import podcast2 from "../Images/pod-vid2.png";

import contactbg from "../Images/contactbg.png";

import nutritionintro from "../Images/nutri-intro.png";
import nutritionintro2 from "../Images/nutri-intro2.png";
import nutritionintro3 from "../Images/nutri-intro3.png";
import decor3 from "../Images/nutri-decor1.png";
import decor4 from "../Images/nutri-decor2.png";
import decor5 from "../Images/nutri-decor3.png";
import way1 from "../Images/way1.png";
import way2 from "../Images/way2.png";
import way3 from "../Images/way3.png";
import fruits from "../Images/nutri-fruits.png";
import decor6 from "../Images/pricing1.png";
import decor7 from "../Images/quote1.png";
import decor8 from "../Images/quote2.png";
import decor9 from "../Images/quote3.png";
import recipeeplaceholder from "../Images/recipe-placeholder.png";
import nutrition1 from "../Images/nutri1.png";
import nutrition2 from "../Images/nutri2.png";
import nutrition3 from "../Images/nutri3.png";
import nutrition4 from "../Images/nutri4.png";
import stamp from "../Images/nutri-stamp.png";
import doctor1 from "../Images/nutri-her.png";
import vegetables from "../Images/nutri-vegitables.png";

import training from "../Images/training.png";

import call from "../Images/call-icon.png";
import whatsapp from "../Images/whatsapp-icon.png";
import facebook from "../Images/facebook.png";
import instagram from "../Images/instagram.png";
import linkedin from "../Images/linkedin.png";
import youtube from "../Images/youtube.png";

import { useContext } from "react";
import { MyUserContext } from "@/context/MyUserContext";

export const useImages = () => {
  const context = useContext(MyUserContext);

  if (!context) {
    throw new Error("useImages must be used inside MyUserContextProvider");
  }

  const { cloudfrontUrl } = context;

  return {
    logo: `${cloudfrontUrl}/frontend/logo.png`,
    logo1: `${cloudfrontUrl}/frontend/logo1.png`,
    logo2: `${cloudfrontUrl}/frontend/logo2.png`,
    // homebg: `${cloudfrontUrl}/frontend/homebg.png`,
    // homebg: `${cloudfrontUrl}/frontend/homebg2.png`,
    homebg: `${cloudfrontUrl}/frontend/homebg3.png`,
    decor1: `${cloudfrontUrl}/frontend/ourstory1.png`,
    // story: `${cloudfrontUrl}/frontend/ourstory-vid.png`,
    story: `${cloudfrontUrl}/frontend/story.mp4`,
    decor2: `${cloudfrontUrl}/frontend/blogpost11.png`,
    doctor3: `${cloudfrontUrl}/frontend/contact1.png`,
    leaf: `${cloudfrontUrl}/frontend/testi1.png`,
    doublequote: `${cloudfrontUrl}/frontend/testi2.png`,
    profileplaceholder: `${cloudfrontUrl}/frontend/profile-placeholder.png`,
    faq: `${cloudfrontUrl}/frontend/faq.png`,
    footerbg: `${cloudfrontUrl}/frontend/footerbg.png`,
    bgplaceholder: `${cloudfrontUrl}/frontend/bg-placeholder.png`,
    headingbg: `${cloudfrontUrl}/frontend/subheadingbg.png`,

    // aboutbg: `${cloudfrontUrl}/frontend/aboutbg.png`,
    aboutbg: `${cloudfrontUrl}/frontend/aboutbg2.png`,
    gallery1: `${cloudfrontUrl}/frontend/gallery1.jpeg`,
    gallery2: `${cloudfrontUrl}/frontend/gallery2.jpeg`,
    gallery3: `${cloudfrontUrl}/frontend/gallery3.jpeg`,
    gallery4: `${cloudfrontUrl}/frontend/gallery4.jpeg`,
    gallery5: `${cloudfrontUrl}/frontend/gallery5.png`,
    doctor4: `${cloudfrontUrl}/frontend/about2.png`,
    renuka1: `${cloudfrontUrl}/frontend/renuka1.JPG`,
    renuka1c: `${cloudfrontUrl}/frontend/renuka1c.jpg`,
    renuka2: `${cloudfrontUrl}/frontend/renuka2.JPG`,
    renuka3: `${cloudfrontUrl}/frontend/renuka3.png`,

    // servicebg: `${cloudfrontUrl}/frontend/servicebg.png`,
    servicebg: `${cloudfrontUrl}/frontend/servicebg0.png`,
    cta1: `${cloudfrontUrl}/frontend/ctabg.png`,
    client: `${cloudfrontUrl}/frontend/client.png`,
    servicebgillustration: `${cloudfrontUrl}/frontend/service-illustraions.png`,
    servicewhyneedillustration: `${cloudfrontUrl}/frontend/service-whyneed.png`,
    servicecontactillustration: `${cloudfrontUrl}/frontend/service-contact.jpeg`,

    // mindcraftbg: `${cloudfrontUrl}/frontend/mindcraftbg.jpg`,
    mindcraftbg: `${cloudfrontUrl}/frontend/mindcraftbg2.png`,
    seminar: `${cloudfrontUrl}/frontend/seminar.png`,

    // blogbg: `${cloudfrontUrl}/frontend/blogsbg.png`,
    blogbg: `${cloudfrontUrl}/frontend/blogsbg2.png`,
    doctor2: `${cloudfrontUrl}/frontend/blog-placeholder.png`,

    podcast1: `${cloudfrontUrl}/frontend/pod-vid1.png`,
    podcast2: `${cloudfrontUrl}/frontend/pod-vid2.png`,

    // contactbg: `${cloudfrontUrl}/frontend/contactbg.png`,
    contactbg: `${cloudfrontUrl}/frontend/contactbg2.png`,

    nutritionintro: `${cloudfrontUrl}/frontend/nutri-intro.png`,
    nutritionintro2: `${cloudfrontUrl}/frontend/nutri-intro2.png`,
    nutritionintro3: `${cloudfrontUrl}/frontend/nutri-intro3.png`,
    decor3: `${cloudfrontUrl}/frontend/nutri-decor1.png`,
    decor4: `${cloudfrontUrl}/frontend/nutri-decor2.png`,
    decor5: `${cloudfrontUrl}/frontend/nutri-decor3.png`,
    way1: `${cloudfrontUrl}/frontend/way1.png`,
    way2: `${cloudfrontUrl}/frontend/way2.png`,
    way3: `${cloudfrontUrl}/frontend/way3.png`,
    fruits: `${cloudfrontUrl}/frontend/nutri-fruits.png`,
    decor6: `${cloudfrontUrl}/frontend/pricing1.png`,
    decor7: `${cloudfrontUrl}/frontend/quote1.png`,
    decor8: `${cloudfrontUrl}/frontend/quote2.png`,
    decor9: `${cloudfrontUrl}/frontend/quote3.png`,
    recipeeplaceholder: `${cloudfrontUrl}/frontend/recipe-placeholder.png`,
    nutrition1: `${cloudfrontUrl}/frontend/nutri1.png`,
    nutrition2: `${cloudfrontUrl}/frontend/nutri2.png`,
    nutrition3: `${cloudfrontUrl}/frontend/nutri3.png`,
    nutrition4: `${cloudfrontUrl}/frontend/nutri4.png`,
    stamp: `${cloudfrontUrl}/frontend/nutri-stamp.png`,
    doctor1: `${cloudfrontUrl}/frontend/nutri-her.png`,
    vegetables: `${cloudfrontUrl}/frontend/nutri-vegitables.png`,

    training: `${cloudfrontUrl}/frontend/training.png`,

    call: `${cloudfrontUrl}/frontend/call-icon.png`,
    whatsapp: `${cloudfrontUrl}/frontend/whatsapp-icon.png`,
    facebook: `${cloudfrontUrl}/frontend/facebook.png`,
    instagram: `${cloudfrontUrl}/frontend/instagram.png`,
    linkedin: `${cloudfrontUrl}/frontend/linkedin.png`,
    youtube: `${cloudfrontUrl}/frontend/youtube.png`,
  };
};

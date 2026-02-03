"use client";

import React, {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";
import axios from "axios";
import { toast } from "react-toastify";

export interface SubService {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: {
    url: string;
  };
  isSurgical: boolean;
}

export interface ServiceOverview {
  _id: string;
  paragraph: string;
}
export interface ServiceWhyNeeded {
  _id: string;
  text: string;
}
export interface ServiceWhyDone {
  _id: string;
  text: string;
}
export interface ServiceFaq {
  _id: string;
  question: string;
  answer: string;
}

export interface Service {
  _id: string;
  name: string;
  slug: string;
  description: string;
  overview?: ServiceOverview[];
  image?: {
    url: string;
  };
  bgImage?: {
    url: string;
  };
  needImage?: {
    url: string;
  };
  whyNeeded?: ServiceWhyNeeded[];
  whyDone?: ServiceWhyDone[];
  faqs?: ServiceFaq[];
  subservices?: SubService[];
}

export interface Podcast {
  _id: string;
  name: string;
  source: string;
}

export interface Testimonial {
  _id: string;
  name: string;
  content: string;
  location: string;
  image?: {
    url: string;
  };
}

export interface BlogContent {
  _id: string;
  paragraph: string;
}

export interface Blog {
  _id: string;
  name: string;
  slug: string;
  image?: {
    url: string;
  };
  bgImage?: {
    url: string;
  };
  author: string;
  category: string;
  isMain: boolean;
  createdAt: string;
  content: BlogContent[];
}

export interface RecipeContent {
  heading: string;
  list: string[];
}

export interface Recipe {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image?: {
    url: string;
  };
  bgImage?: {
    url: string;
  };
  author: string;
  category: string;
  content: RecipeContent[];
  createdAt: string;
}

export interface MyUserContextType {
  backendUrl: string;
  cloudfrontUrl: string;

  fetchServiceWithSubserviceList: () => Promise<void>;
  fetchServiceList: () => Promise<void>;
  fetchServiceDetails: (serviceId: string) => Promise<void>;
  fetchSubserviceDetails: (serviceId: string) => Promise<void>;
  fetchSubServiceList: () => Promise<void>;
  // fetchSubServiceDetails: (subserviceId: string) => Promise<void>;
  fetchSubServiceByService: (serviceId: string) => Promise<void>;
  fetchPodcastList: () => Promise<void>;
  fetchtestimonialList: () => Promise<void>;
  fetchblogList: () => Promise<void>;
  fetchBlogDetails: (blogId: string) => Promise<void>;
  fetchRecipeList: () => Promise<void>;
  fetchRecipeDetails: (recipeId: string) => Promise<void>;

  serviceWithSubserviceList: Service[];
  serviceList: Service[];
  serviceDetails: Service | null;
  subserviceList: SubService[];
  relatedSubserviceList: SubService[];
  podcastList: Podcast[];
  testimonialList: Testimonial[];
  blogList: Blog[];
  blogDetails: Blog | null;
  recipeList: Recipe[];
  recipeDetails: Recipe | null;
}

export const MyUserContext = createContext<MyUserContextType | null>(null);

interface ProviderProps {
  children: ReactNode;
}

export const MyUserContextProvider = ({ children }: ProviderProps) => {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
  const cloudfrontUrl = process.env.NEXT_PUBLIC_CLOUDFRONT_URL || "";

  const [serviceList, setServiceList] = useState<Service[]>([]);
  const [serviceWithSubserviceList, setServiceWithSubserviceList] = useState<
    Service[]
  >([]);
  const [serviceDetails, setServiceDetails] = useState<Service | null>(null);

  const [subserviceList, setSubServiceList] = useState<SubService[]>([]);
  const [relatedSubserviceList, setRelatedSubServiceList] = useState<
    SubService[]
  >([]);
  const [podcastList, setPodcastList] = useState<Podcast[]>([]);
  const [testimonialList, setTestimonialList] = useState<Testimonial[]>([]);
  const [blogList, setBlogList] = useState<Blog[]>([]);
  const [blogDetails, setBlogDetails] = useState<Blog | null>(null);
  const [recipeList, setRecipeList] = useState<Recipe[]>([]);
  const [recipeDetails, setRecipeDetails] = useState<Recipe | null>(null);

  // Oprations for service
  const fetchServiceWithSubserviceList = async () => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/service/allwithsubservice`,
      );
      if (response.data.success) {
        const services = response.data.services;
        setServiceWithSubserviceList(services);
        // console.log("My Servicelist With Subservices:", services);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchServiceList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/service/all`);
      if (response.data.success) {
        const services = response.data.services;
        setServiceList(services);
        // console.log("My Servicelist:", services);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchServiceDetails = async (slug: string) => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/service/slug/${slug}`,
      );
      if (response.data.success) {
        const service = response.data.service;
        setServiceDetails(service);
        // console.log("My Service Details:", service);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchSubserviceDetails = async (slug: string) => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/subservice/slug/${slug}`,
      );
      if (response.data.success) {
        const service = response.data.service;
        setServiceDetails(service);
        // console.log("My Service Details:", service);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // const fetchServiceDetails = async (serviceId: string) => {
  //   try {
  //     const response = await axios.get(
  //       `${backendUrl}/api/service/fromboth/${serviceId}`
  //     );
  //     if (response.data.success) {
  //       const service = response.data.service;
  //       setServiceDetails(service);
  //       console.log("My Service Details:", service);
  //     } else {
  //       toast.error(response.data.message);
  //     }
  //   } catch (error: any) {
  //     toast.error(error.response?.data?.message || error.message);
  //   }
  // };

  // Oprations for subservice
  const fetchSubServiceList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/subservice/all`);
      if (response.data.success) {
        const subservices = response.data.subservices;
        setSubServiceList(subservices);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // const fetchSubServiceDetails = async (subserviceId: string) => {
  //   try {
  //     const response = await axios.get(
  //       `${backendUrl}/api/subservice/${subserviceId}`
  //     );
  //     if (response.data.success) {
  //       const subservice = response.data.subservice;
  //       setRelatedSubServiceList([subservice]);
  //       setServiceDetails(subservice);
  //     }
  //   } catch (error: any) {
  //     toast.error(error.response?.data?.message || error.message);
  //   }
  // };

  const fetchSubServiceByService = async (serviceId: string) => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/subservice/all/${serviceId}`,
      );
      if (data.success) {
        setRelatedSubServiceList(data.subservices);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for podcast
  const fetchPodcastList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/podcast/all`);
      if (response.data.success) {
        const podcast = response.data.podcast;
        setPodcastList(podcast);
        // console.log("My Podcastlist:", podcast);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for testimonial
  const fetchtestimonialList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/testimonial/all`);
      if (response.data.success) {
        const testimonial = response.data.testimonial;
        setTestimonialList(testimonial);
        // console.log("My Tstimoniallist:", testimonial);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for blog
  const fetchblogList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/blog/all`);
      if (response.data.success) {
        const blog = response.data.blogs;
        setBlogList(blog);
        // console.log("My Bloglist:", blog);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchBlogDetails = async (blogId: string) => {
    try {
      const response = await axios.get(`${backendUrl}/api/blog/slug/${blogId}`);
      if (response.data.success) {
        const blog = response.data.blog;
        setBlogDetails(blog);
        // console.log("My Blog Details:", blog);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };
  // const fetchBlogDetails = async (blogId: string) => {
  //   try {
  //     const response = await axios.get(`${backendUrl}/api/blog/${blogId}`);
  //     if (response.data.success) {
  //       const blog = response.data.blog;
  //       setBlogDetails(blog);
  //       console.log("My Blog Details:", blog);
  //     } else {
  //       toast.error(response.data.message);
  //     }
  //   } catch (error: any) {
  //     toast.error(error.response?.data?.message || error.message);
  //   }
  // };

  // Oprations for recipe
  const fetchRecipeList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/receipe/all`);
      if (response.data.success) {
        const recipes = response.data.recipes;
        setRecipeList(recipes);
        // console.log("My Recipelist:", recipes);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchRecipeDetails = async (recipeId: string) => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/receipe/slug/${recipeId}`,
      );
      if (response.data.success) {
        const recipe = response.data.recipe;
        setRecipeDetails(recipe);
        // console.log("My Recipe Details:", recipe);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || error.message);
    }
  };
  // const fetchRecipeDetails = async (recipeId: string) => {
  //   try {
  //     const response = await axios.get(`${backendUrl}/api/receipe/${recipeId}`);
  //     if (response.data.success) {
  //       const recipe = response.data.recipe;
  //       setRecipeDetails(recipe);
  //       console.log("My Recipe Details:", recipe);
  //     } else {
  //       toast.error(response.data.message);
  //     }
  //   } catch (error: any) {
  //     toast.error(error.response?.data?.message || error.message);
  //   }
  // };

  useEffect(() => {
    fetchServiceWithSubserviceList();
    fetchServiceList();
    fetchPodcastList();
    fetchtestimonialList();
    fetchblogList();
    fetchRecipeList();
  }, []);

  const value: MyUserContextType = {
    backendUrl,
    cloudfrontUrl,

    fetchServiceWithSubserviceList,
    fetchServiceList,
    fetchServiceDetails,
    fetchSubserviceDetails,
    fetchSubServiceList,
    // fetchSubServiceDetails,
    fetchSubServiceByService,
    fetchPodcastList,
    fetchtestimonialList,
    fetchblogList,
    fetchBlogDetails,
    fetchRecipeList,
    fetchRecipeDetails,

    serviceWithSubserviceList,
    serviceList,
    serviceDetails,
    subserviceList,
    relatedSubserviceList,
    podcastList,
    testimonialList,
    blogList,
    blogDetails,
    recipeList,
    recipeDetails,
  };

  return (
    <MyUserContext.Provider value={value}>{children}</MyUserContext.Provider>
  );
};

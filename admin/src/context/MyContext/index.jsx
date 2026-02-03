import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export const MyContext = createContext();
export const MyContextProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [serviceList, setServiceList] = useState([]);
  const [filteredServiceList, setFilteredServiceList] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  const [subserviceList, setSubServiceList] = useState([]);
  const [filteredSubServiceList, setFilteredSubServiceList] = useState([]);
  const [selectedSubService, setSelectedSubService] = useState(null);

  const [allserviceList, setAllServiceList] = useState([]);
  const [filteredAllServiceList, setFilteredAllServiceList] = useState([]);
  const [selectedAllService, setSelectedAllService] = useState(null);
  const [selectedAllService2, setSelectedAllService2] = useState(null);
  const [selectedAllService3, setSelectedAllService3] = useState(null);

  const [selectedWhyNeeded, setSelectedWhyNeeded] = useState(null);
  const [whyNeedDetails, setWhyNeedDetails] = useState({
    type: null,
    whyNeeded: [],
    needImage: null,
    serviceId: null,
  });

  const [selectedWhyDone, setSelectedWhyDone] = useState(null);
  const [whyDoneDetails, setWhyDoneDetails] = useState({
    type: null,
    whyDone: [],
    serviceId: null,
  });

  const [selectedFaqs, setSelectedFaqs] = useState(null);
  const [faqDetails, setFaqDetails] = useState({
    type: null,
    faqs: [],
    serviceId: null,
  });

  const [podcastList, setPodcastList] = useState([]);
  const [filteredPodcastList, setFilteredPodcastList] = useState([]);
  const [selectedPodcast, setSelectedPodcast] = useState(null);
  const [podcastDetails, setPodcastDetails] = useState(null);

  const [testimonialList, setTestimonialList] = useState([]);
  const [filteredTestimonialList, setFilteredTestimonialList] = useState([]);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [testimonialDetails, setTestimonialDetails] = useState(null);

  const [formList, setFormList] = useState([]);
  const [filteredFormList, setFilteredFormList] = useState([]);
  const [selectedForm, setSelectedForm] = useState(null);
  const [formDetails, setFormDetails] = useState(null);

  const [blogsList, setBlogsList] = useState([]);
  const [filteredBlogsList, setFilteredBlogsList] = useState([]);
  const [selectedBlogs, setSelectedBlogs] = useState(null);
  const [blogsDetails, setBlogsDetails] = useState(null);

  const [recipeList, setRecipeList] = useState([]);
  const [filteredRecipeList, setFilteredRecipeList] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeDetails, setRecipeDetails] = useState(null);

  const [token, setToken] = useState(
    localStorage.getItem('token') ? localStorage.getItem('token') : '',
  );
  useEffect(() => {
    localStorage.setItem('token', token);
  }, [token]);

  // Oprations for service
  const fetchServiceList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/service/all`);
      if (response.data.success) {
        const services = response.data.services;
        setServiceList(services);
        setFilteredServiceList(services);
        // console.log('My Servicelist:', services);
        // Auto select first service
        if (services.length > 0) {
          selectService(services[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchServiceDetails = async (serviceId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/service/${serviceId}`);
      if (response.data.success) {
        setSelectedService(response.data.service);
        // console.log('My Service Details:', response.data.service);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectService = (service) => {
    if (!service?._id) return;
    setSelectedService(service);
    fetchServiceDetails(service._id);
  };

  const deleteService = async (serviceId) => {
    if (!serviceId) return;
    try {
      const response = await axios.delete(`${backendUrl}/api/service/${serviceId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message || 'Service deleted successfully');
        await fetchServiceList();
        setSelectedService(null);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for subservices
  const fetchSubServiceList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/subservice/all`);
      if (response.data.success) {
        const subservices = response.data.subservices;
        // console.log('My Subservicelist:', subservices);
        setSubServiceList(subservices);
        setFilteredSubServiceList(subservices);
        if (subservices.length > 0) {
          selectSubService(subservices[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchSubServiceDetails = async (subserviceId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/subservice/${subserviceId}`);
      if (response.data.success) {
        setSelectedSubService(response.data.subservice);
        // console.log('My Subservice Details:', response.data.subservice);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectSubService = (subservice) => {
    if (!subservice?._id) return;
    setSelectedSubService(subservice);
    fetchSubServiceDetails(subservice._id);
  };

  const deleteSubService = async (subserviceId) => {
    if (!subserviceId) return;
    try {
      const response = await axios.delete(`${backendUrl}/api/subservice/${subserviceId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message || 'Subservice deleted successfully');
        await fetchSubServiceList();
        setSelectedSubService(null);
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  // Oprations for allservices
  const fetchAllService = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/whyneed/both`);
      if (response.data.success) {
        const { services, subservices } = response.data;
        const allServices = [...services, ...subservices];
        // console.log('My Allservicelist:', allServices);
        setAllServiceList(allServices);
        setFilteredAllServiceList(allServices);

        if (allServices.length > 0) {
          const firstService = allServices[0];

          selectAllService(firstService);
          selectAllService2(firstService);
          selectAllService3(firstService);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectAllService = (service) => {
    if (!service?._id) return;
    setSelectedAllService(service);
    fetchWhyNeeded(service._id);
  };

  // Oprations for all why needed
  const fetchWhyNeeded = async (serviceId) => {
    try {
      const res = await axios.get(`${backendUrl}/api/whyneed/all/${serviceId}`);
      if (res.data.success) {
        setWhyNeedDetails({
          type: res.data.type,
          whyNeeded: res.data.whyNeeded || [],
          needImage: res.data.needImage || null,
          serviceId,
        });
      }

      if (res.data.whyNeeded?.length) {
        setSelectedWhyNeeded(res.data.whyNeeded[0]);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const selectAllService2 = (service) => {
    if (!service?._id) return;
    setSelectedAllService2(service);
    fetchWhyDone(service._id);
  };

  // Oprations for all why done
  const fetchWhyDone = async (serviceId) => {
    try {
      const res = await axios.get(`${backendUrl}/api/whydone/all/${serviceId}`);
      if (res.data.success) {
        setWhyDoneDetails({
          type: res.data.type,
          whyDone: res.data.whyDone || [],
          serviceId,
        });
      }

      if (res.data.whyDone?.length) {
        setSelectedWhyDone(res.data.whyDone[0]);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const selectAllService3 = (service) => {
    if (!service?._id) return;
    setSelectedAllService3(service);
    fetchFaqs(service._id);
  };

  // Oprations for faqs
  const fetchFaqs = async (serviceId) => {
    try {
      const res = await axios.get(`${backendUrl}/api/faqs/all/${serviceId}`);
      if (res.data.success) {
        setFaqDetails({
          type: res.data.type,
          faqs: res.data.faqs || [],
          serviceId,
        });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  // Oprations for podcasts
  const fetchPodcastList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/podcast/all`);
      if (response.data.success) {
        const podcast = response.data.podcast;
        setPodcastList(podcast);
        setFilteredPodcastList(podcast);
        // console.log('My Podcastlist:', podcast);
        // Auto select first podcast
        if (podcast.length > 0) {
          selectPodcast(podcast[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchPodcastDetails = async (podcastId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/podcast/${podcastId}`);
      if (response.data.success) {
        setPodcastDetails(response.data.podcast);
        // console.log('My Podcast Details:', response.data.podcast);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectPodcast = (podcast) => {
    if (!podcast?._id) return;
    setSelectedPodcast(podcast);
    fetchPodcastDetails(podcast._id);
  };

  const deletePodcast = async (podcastId) => {
    if (!podcastId) return;
    try {
      const response = await axios.delete(`${backendUrl}/api/podcast/${podcastId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message || 'Podcast deleted successfully');
        setSelectedPodcast(null);
        setPodcastDetails(null);
        await fetchPodcastList();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for testimonials
  const fetchTestimonialList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/testimonial/all`);
      if (response.data.success) {
        const testimonial = response.data.testimonial;
        setTestimonialList(testimonial);
        setFilteredTestimonialList(testimonial);
        // console.log('My Testimonilalist:', testimonial);
        // Auto select first podcast
        if (testimonial.length > 0) {
          selectTestimonial(testimonial[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchTestimonialDetails = async (testimonialId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/testimonial/${testimonialId}`);
      if (response.data.success) {
        setTestimonialDetails(response.data.testimonial);
        // console.log('My Testimonial Details:', response.data.testimonial);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectTestimonial = (testimonial) => {
    if (!testimonial?._id) return;
    setSelectedTestimonial(testimonial);
    fetchTestimonialDetails(testimonial._id);
  };

  const deleteTestimonial = async (testimonialId) => {
    if (!testimonialId) return;
    try {
      const response = await axios.delete(`${backendUrl}/api/testimonial/${testimonialId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message || 'Testimonial deleted successfully');
        setSelectedTestimonial(null);
        setTestimonialDetails(null);
        await fetchTestimonialList();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for forms
  const fetchFormList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/form/all`);
      if (response.data.success) {
        const form = response.data.forms;
        setFormList(form);
        setFilteredFormList(form);
        // console.log('My Formlist:', form);
        // Auto select first podcast
        if (form.length > 0) {
          selectForm(form[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchFormDetails = async (formId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/form/${formId}`);
      if (response.data.success) {
        setFormDetails(response.data.form);
        // console.log('My Form Details:', response.data.form);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectForm = (form) => {
    if (!form?._id) return;
    setSelectedForm(form);
    fetchFormDetails(form._id);
  };

  const deleteForm = async (formId) => {
    if (!formId) return;
    try {
      const response = await axios.delete(`${backendUrl}/api/form/${formId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message || 'Form deleted successfully');
        setSelectedForm(null);
        setFormDetails(null);
        await fetchFormList();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for blogs
  const fetchBlogsList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/blog/all`);
      if (response.data.success) {
        const blogs = response.data.blogs;
        setBlogsList(blogs);
        setFilteredBlogsList(blogs);
        // console.log('My Blogslist:', blogs);
        if (blogs.length > 0) {
          selectBlogs(blogs[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchBlogsDetails = async (blogId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/blog/${blogId}`);
      if (response.data.success) {
        setBlogsDetails(response.data.blog);
        // console.log('My Blog Details:', response.data.blog);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectBlogs = (blog) => {
    if (!blog?._id) return;
    setSelectedBlogs(blog);
    fetchBlogsDetails(blog._id);
  };

  const deleteBlogs = async (blogId) => {
    if (!blogId) return;
    try {
      const response = await axios.delete(`${backendUrl}/api/blog/${blogId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message || 'Blog deleted successfully');
        setSelectedBlogs(null);
        setBlogsDetails(null);
        await fetchBlogsList();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Oprations for recipe
  const fetchRecipeList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/receipe/all`);
      if (response.data.success) {
        const recipe = response.data.recipes;
        setRecipeList(recipe);
        setFilteredRecipeList(recipe);
        // console.log('My Recipelist:', recipe);
        if (recipe.length > 0) {
          selectRecipe(recipe[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchRecipeDetails = async (recipeId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/receipe/${recipeId}`);
      if (response.data.success) {
        setRecipeDetails(response.data.recipe);
        // console.log('My Recipe Details:', response.data.recipe);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const selectRecipe = (recipe) => {
    if (!recipe?._id) return;
    setSelectedRecipe(recipe);
    fetchRecipeDetails(recipe._id);
  };

  const deleteRecipe = async (recipeId) => {
    if (!recipeId) return;
    try {
      const response = await axios.delete(`${backendUrl}/api/receipe/${recipeId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message || 'Recipe deleted successfully');
        setSelectedRecipe(null);
        setRecipeDetails(null);
        await fetchRecipeList();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const value = {
    backendUrl,
    token,
    setToken,

    serviceList,
    filteredServiceList,
    setFilteredServiceList,
    fetchServiceList,
    selectedService,
    setSelectedService,
    selectService,
    fetchServiceDetails,
    deleteService,

    subserviceList,
    filteredSubServiceList,
    setFilteredSubServiceList,
    fetchSubServiceList,
    selectedSubService,
    setSelectedSubService,
    selectSubService,
    fetchSubServiceDetails,
    deleteSubService,

    allserviceList,
    filteredAllServiceList,
    setFilteredAllServiceList,
    fetchAllService,
    selectedAllService,
    setSelectedAllService,
    selectAllService,

    selectedWhyNeeded,
    setSelectedWhyNeeded,
    fetchWhyNeeded,
    whyNeedDetails,

    selectAllService2,
    selectedAllService2,
    selectedWhyDone,
    setSelectedWhyDone,
    fetchWhyDone,
    whyDoneDetails,

    selectAllService3,
    selectedAllService3,
    selectedFaqs,
    setSelectedFaqs,
    faqDetails,
    fetchFaqs,

    podcastList,
    filteredPodcastList,
    setFilteredPodcastList,
    fetchPodcastList,
    selectedPodcast,
    setSelectedPodcast,
    selectPodcast,
    fetchPodcastDetails,
    podcastDetails,
    deletePodcast,

    testimonialList,
    filteredTestimonialList,
    setFilteredTestimonialList,
    selectedTestimonial,
    setSelectedTestimonial,
    testimonialDetails,
    fetchTestimonialList,
    fetchTestimonialDetails,
    selectTestimonial,
    deleteTestimonial,

    formList,
    filteredFormList,
    setFilteredFormList,
    selectedForm,
    setSelectedForm,
    formDetails,
    fetchFormList,
    fetchFormDetails,
    selectForm,
    deleteForm,

    blogsList,
    filteredBlogsList,
    setFilteredBlogsList,
    selectedBlogs,
    setSelectedBlogs,
    blogsDetails,
    fetchBlogsList,
    fetchBlogsDetails,
    selectBlogs,
    deleteBlogs,

    recipeList,
    filteredRecipeList,
    setFilteredRecipeList,
    selectedRecipe,
    setSelectedRecipe,
    recipeDetails,
    fetchRecipeList,
    fetchRecipeDetails,
    selectRecipe,
    deleteRecipe,
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

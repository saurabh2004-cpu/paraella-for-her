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

  const [whyNeedDetails, setWhyNeedDetails] = useState({
    type: null,
    whyNeeded: [],
    needImage: null,
    serviceId: null,
  });
  const [selectedWhyNeeded, setSelectedWhyNeeded] = useState(null);

  const [whyDoneDetails, setWhyDoneDetails] = useState({
    type: null,
    whyDone: [],
    serviceId: null,
  });
  const [selectedWhyDone, setSelectedWhyDone] = useState(null);

  const [token, setToken] = useState(
    localStorage.getItem('token') ? localStorage.getItem('token') : '',
  );
  useEffect(() => {
    localStorage.setItem('token', token);
  }, [token]);

  // Fetch services
  const fetchServiceList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/service/all`);
      if (response.data.success) {
        const services = response.data.services;
        setServiceList(services);
        setFilteredServiceList(services);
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

  // Fetch services details
  const fetchServiceDetails = async (serviceId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/service/${serviceId}`);
      if (response.data.success) {
        setSelectedService(response.data.service);
        console.log(response.data.service);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Delete a service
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

  // Function to select a service
  const selectService = (service) => {
    if (!service?._id) return;
    setSelectedService(service);
    fetchServiceDetails(service._id);
  };

  // Fetch subservices
  const fetchSubServiceList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/subservice/all`);
      if (response.data.success) {
        const subservices = response.data.subservices;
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

  // Fetch subservices details
  const fetchSubServiceDetails = async (subserviceId) => {
    try {
      const response = await axios.get(`${backendUrl}/api/subservice/${subserviceId}`);
      if (response.data.success) {
        setSelectedSubService(response.data.subservice);
        console.log(response.data.subservice);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Delete a subservice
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

  // Function to select a subservice
  const selectSubService = (subservice) => {
    if (!subservice?._id) return;
    setSelectedSubService(subservice);
    fetchSubServiceDetails(subservice._id);
  };

  // Fetch all services
  const fetchAllService = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/whyneed/both`);
      if (response.data.success) {
        const { services, subservices } = response.data;
        const allServices = [...services, ...subservices];
        // console.log(allServices);
        setAllServiceList(allServices);
        setFilteredAllServiceList(allServices);
        if (allServices.length > 0) {
          selectAllService(allServices[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Function to select a all service
  const selectAllService = (service) => {
    if (!service?._id) return;
    setSelectedAllService(service);
    fetchWhyNeeded(service._id);
  };

  // Fetch all why needed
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

  // Function to select a all service
  const selectAllService2 = (service) => {
    if (!service?._id) return;
    setSelectedAllService(service);
    fetchWhyDone(service._id);
  };

  // Fetch all why needed
  const fetchWhyDone = async (serviceId) => {
    try {
      const res = await axios.get(`${backendUrl}/api/whydone/all/${serviceId}`);
      if (res.data.success) {
        setWhyDoneDetails({
          type: res.data.type,
          whyDone: res.data.whyDone || [],
          serviceId,
        });
        console.log(whyDoneDetails);
      }

      if (res.data.whyDone?.length) {
        setSelectedWhyDone(res.data.whyDone[0]);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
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

    selectedWhyDone,
    setSelectedWhyDone,
    fetchWhyDone,
    whyDoneDetails,
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

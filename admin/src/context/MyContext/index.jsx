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
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

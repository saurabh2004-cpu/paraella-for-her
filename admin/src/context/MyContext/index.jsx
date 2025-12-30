import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export const MyContext = createContext();
export const MyContextProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [serviceList, setServiceList] = useState([]);
  const [filteredServiceList, setFilteredServiceList] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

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
      console.log(response.data);
      if (response.data.success) {
        setServiceList(response.data.services);
        setFilteredServiceList(serviceList);
        if (serviceList.length > 0 && !selectedService) {
          selectService(services[0]);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // Fetch services details
  const fetchServiceDetails = async (serviceId) => {
    if (!serviceId) return;
    try {
      const res = await axios.get(`${backendUrl}/api/service/${serviceId}`);
      if (res.data.success) {
        setSelectedService(res.data.service);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Function to select a service
  const selectService = (service) => {
    setSelectedService(service);
    fetchServiceDetails(service._id);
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
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

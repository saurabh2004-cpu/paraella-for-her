"use client";

import React, { createContext, ReactNode, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export interface MyUserContextType {
  backendUrl: string;
  serviceList: any[];
  podcastList: any[];
}

export const MyUserContext = createContext<MyUserContextType | null>(null);

interface ProviderProps {
  children: ReactNode;
}

export const MyUserContextProvider = ({ children }: ProviderProps) => {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
  const [serviceList, setServiceList] = useState<any[]>([]);
  const [podcastList, setPodcastList] = useState<any[]>([]);

  // Oprations for service
  const fetchServiceList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/service/all`);
      if (response.data.success) {
        const services = response.data.services;
        setServiceList(services);
        console.log("My Servicelist:", services);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || error.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  // Oprations for podcast
  const fetchPodcastList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/podcast/all`);
      if (response.data.success) {
        const podcast = response.data.podcast;
        setPodcastList(podcast);
        console.log("My Podcastlist:", podcast);
      } else {
        toast.error(response.data.message);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || error.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  useEffect(() => {
    fetchServiceList();
    fetchPodcastList();
  }, []);

  const value: MyUserContextType = {
    backendUrl,
    serviceList,
    podcastList,
  };

  return (
    <MyUserContext.Provider value={value}>{children}</MyUserContext.Provider>
  );
};

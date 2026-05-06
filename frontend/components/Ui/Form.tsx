"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { MyUserContext } from "@/context/MyUserContext";

interface FormProps {
  isRgister?: boolean;
  space?: boolean;
  btnText?: string;
  isServicePage?: boolean;
}

export function Form({
  isRgister,
  space,
  btnText = "Send Message",
  isServicePage = false,
}: FormProps) {
  const context = useContext(MyUserContext);
  const serviceList = context?.serviceList || [];

  const pathname = usePathname();

  const [loading, setLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialization: "",
    hospitalName: "",
    preferredCourse: "",
    message: "",
    pageUrl: "",
    service: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setFormData((prev) => ({
        ...prev,
        pageUrl: window.location.href,
      }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { firstName, lastName, email, phone, message, service } = formData;

    // Validation based on page type
    if (isServicePage) {
      if (!firstName || !lastName || !phone || !message || !service) {
        toast.error("Please fill all required fields");
        return;
      }
    } else {
      if (!firstName || !lastName || !email || !phone || !message) {
        toast.error("Please fill all required fields");
        return;
      }
    }

    try {
      setLoading(true);

      // Prepare payload based on requirements
      const payload = isServicePage
        ? { firstName, lastName, phone, service, message, pageUrl: formData.pageUrl }
        : { firstName, lastName, email, phone, message, pageUrl: formData.pageUrl };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/form/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      toast.success("Form submitted successfully");

      // reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        specialization: "",
        hospitalName: "",
        preferredCourse: "",
        message: "",
        pageUrl: formData.pageUrl,
        service: "",
      });
      setAcceptedTerms(false);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const gridCols = isServicePage ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2";

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-[#FFC7DA] rounded-3xl space-y-6 ${space ? "p-6 sm:p-8 lg:py-12 lg:px-24" : "p-6 sm:p-10"
        }
    `}
    >
      <div className={`grid ${gridCols} gap-6`}>
        <div>
          <label htmlFor="firstName" className="text-base font-medium text-gray-900">
            First Name
          </label>
          <input
            type="text"
            required
            id="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full mt-1 bg-white rounded-full px-5 py-3 outline-none text-gray-900 border-none shadow-sm"
          />
        </div>

        <div>
          <label htmlFor="lastName" className="text-base font-medium text-gray-900">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
            className="w-full mt-1 bg-white rounded-full px-5 py-3 outline-none text-gray-900 border-none shadow-sm"
          />
        </div>
      </div>

      <div className={`grid ${gridCols} gap-6`}>
        {!isServicePage && (
          <div>
            <label htmlFor="email" className="text-base font-medium text-gray-900">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 bg-white rounded-full px-5 py-3 outline-none text-gray-900 border-none shadow-sm"
            />
          </div>
        )}

        <div>
          <label htmlFor="phone" className="text-base font-medium text-gray-900">
            Phone
          </label>
          <input
            id="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full mt-1 bg-white rounded-full px-5 py-3 outline-none text-gray-900 border-none shadow-sm"
          />
        </div>

        {isServicePage && (
          <div>
            <label htmlFor="service" className="text-base font-medium text-gray-900">
              Services
            </label>
            <div className="relative">
              <select
                id="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full mt-1 bg-white rounded-full px-5 py-3 pr-12 outline-none appearance-none text-gray-900 border-none shadow-sm"
              >
                <option value="">Select services</option>
                {serviceList.map((service) => (
                  <option key={service._id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
              <span className="absolute inset-y-0 right-5 flex items-center pointer-events-none">
                <ChevronDown size={22} className="text-gray-500" />
              </span>
            </div>
          </div>
        )}
      </div>

      {isRgister && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="specialization"
                className="text-base font-medium text-gray-900"
              >
                Specialization
              </label>
              <input
                id="specialization"
                required
                value={formData.specialization}
                onChange={handleChange}
                className="w-full mt-1 bg-white rounded-full px-5 py-3 outline-none text-gray-900 border-none shadow-sm"
              />
            </div>

            <div>
              <label htmlFor="hospitalName" className="text-base font-medium text-gray-900">
                Hospital Name
              </label>
              <input
                id="hospitalName"
                required
                value={formData.hospitalName}
                onChange={handleChange}
                className="w-full mt-1 bg-white rounded-full px-5 py-3 outline-none text-gray-900 border-none shadow-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="preferredCourse"
              className="text-base font-medium text-gray-900"
            >
              Preferred Course
            </label>
            <div className="relative">
              <select
                id="preferredCourse"
                required
                value={formData.preferredCourse}
                onChange={handleChange}
                className="w-full mt-1 bg-white rounded-full px-5 py-3 pr-12 outline-none appearance-none text-gray-900 border-none shadow-sm"
              >
                <option value="">Select a course</option>
                <option value="course1">Course 1</option>
                <option value="course2">Course 2</option>
                <option value="course3">Course 3</option>
              </select>
              <span className="absolute inset-y-0 right-5 flex items-center pointer-events-none">
                <ChevronDown size={22} className="text-gray-500" />
              </span>
            </div>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className="text-base font-medium text-gray-900">
          Your message
        </label>
        <textarea
          id="message"
          required
          value={formData.message}
          onChange={handleChange}
          className="w-full mt-1 bg-white rounded-[2rem] px-5 py-4 h-32 outline-none resize-none text-gray-900 border-none shadow-sm"
        />
      </div>



      <div className="flex justify-center">
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-fit bg-[#CA0958] text-white py-3 px-16 rounded-full text-lg font-semibold hover:opacity-95 transition-all shadow-md active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? "Sending..." : btnText}
        </button>
      </div>
    </form>
  );
}

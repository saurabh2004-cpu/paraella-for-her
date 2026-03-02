"use client";

import { div } from "framer-motion/client";
import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface FormProps {
  isRgister?: boolean;
  space?: boolean;
  btnText?: string;
}

export function Form({
  isRgister,
  space,
  btnText = "Send Message",
}: FormProps) {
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
  });

  // useEffect(() => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     pageUrl: pathname,
  //   }));
  // }, [pathname]);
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

    const { firstName, lastName, email, phone, message } = formData;

    if (!firstName || !lastName || !email || !phone || !message) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!acceptedTerms) {
      toast.error("Please accept Terms & Conditions");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/form/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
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
        pageUrl: "",
      });
      setAcceptedTerms(false);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-[#FFC7DA] rounded-2xl space-y-8 ${
        space ? "p-6 sm:p-8 lg:py-12 lg:px-24" : "p-6 sm:p-8"
      }
    `}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="firstName" className="text-base text-gray-900">
            First Name
          </label>
          <input
            type="text"
            required
            id="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none text-gray-900"
          />
        </div>

        <div>
          <label htmlFor="lastName" className="text-base text-gray-900">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
            className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none text-gray-900"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="email" className="text-base text-gray-900">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none text-gray-900"
          />
        </div>

        <div>
          <label htmlFor="phone" className="text-base text-gray-900">
            Phone
          </label>
          <input
            id="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none text-gray-900"
          />
        </div>
      </div>

      {isRgister && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <label
                htmlFor="specialization"
                className="text-base text-gray-900"
              >
                Specialization
              </label>
              <input
                id="specialization"
                required
                value={formData.specialization}
                onChange={handleChange}
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none text-gray-900"
              />
            </div>

            <div>
              <label htmlFor="hospitalName" className="text-base text-gray-900">
                Hospital Name
              </label>
              <input
                id="hospitalName"
                required
                value={formData.hospitalName}
                onChange={handleChange}
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none text-gray-900"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="preferredCourse"
              className="text-base text-gray-900"
            >
              Preferred Course
            </label>
            <div className="relative">
              <select
                id="preferredCourse"
                required
                value={formData.preferredCourse}
                onChange={handleChange}
                className="w-full mt-1 bg-white rounded-full px-4 py-2 pr-10 outline-none appearance-none text-gray-900"
              >
                <option value="">Select a course</option>
                <option value="course1">Course 1</option>
                <option value="course2">Course 2</option>
                <option value="course3">Course 3</option>
              </select>
              <span className="absolute inset-y-0 right-4 flex items-center">
                <ChevronDown size={22} />
              </span>
            </div>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className="text-base text-gray-900">
          Your message
        </label>
        <textarea
          id="message"
          required
          value={formData.message}
          onChange={handleChange}
          className="w-full mt-1 bg-white rounded-2xl px-4 py-3 h-28 outline-none resize-none text-gray-900"
        />
      </div>

      <div className="flex items-start gap-3 cursor-pointer">
        {/* Hidden Native Checkbox */}
        <input
          type="checkbox"
          id="terms"
          checked={acceptedTerms}
          onChange={(e) => setAcceptedTerms(e.target.checked)}
          className="hidden"
        />

        <label
          htmlFor="terms"
          className="flex items-start gap-3 cursor-pointer"
        >
          <div
            className={`w-5 h-5 flex items-center justify-center rounded-md border-2 transition-all duration-200
        ${acceptedTerms ? "bg-[#CA0958] border-[#CA0958]" : "border-gray-400"}`}
          >
            {acceptedTerms && (
              <Check size={20} className="text-gray-100 font-medium" />
            )}
          </div>

          {/* Text */}
          <span className="text-sm sm:text-base text-gray-900">
            I agree to the{" "}
            <Link
              href="/terms-and-conditions"
              className="font-medium hover:text-[#CA0958] transition"
            >
              Terms & Conditions
            </Link>
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-fit bg-[#CA0958] text-white py-2 px-12 rounded-full text-lg font-medium hover:opacity-90 transition cursor-pointer"
      >
        {loading ? "Sending..." : btnText}
      </button>
    </form>
  );
}

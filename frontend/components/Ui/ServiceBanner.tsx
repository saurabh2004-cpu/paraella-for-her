"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useImages } from "@/public/Assets/assets";
import { StaticImageData } from "next/image";
import { toast } from "react-toastify";
import { Check } from "lucide-react";
import Link from "next/link";

interface ServiceBannerProps {
  title: string;
  description?: string;
  image?: string | StaticImageData;
}

export function ServiceBanner({
  title,
  description,
  image,
}: ServiceBannerProps) {
  const images = useImages();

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

    // Check full name (must contain at least 2 words)
    if (!firstName || !lastName) {
      toast.error("Please enter your full name (first and last name)");
      return;
    }

    if (!email || !phone || !message) {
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

  // Split title if it contains ()
  const formatTitle = (text: string) => {
    const match = text.match(/^(.*?)\s*(\(.*\))$/);
    if (!match) return { main: text, sub: null };

    return {
      main: match[1],
      sub: match[2],
    };
  };

  const { main, sub } = formatTitle(title);
  return (
    // <section className="relative w-full min-h-[90vh] flex items-end justify-start py-28 px-6 sm:px-10 lg:px-24 mt-18 sm:mt-24">
    <section className="relative w-full min-h-[90vh] grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-y-12 py-28 px-6 sm:px-10 lg:px-24">
      <div className="absolute inset-0">
        <Image
          src={image || images.bgplaceholder}
          alt={title}
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      {/* <div className="absolute top-0 left-0 right-0 h-24 bg-black/30 backdrop-blur-md z-20" /> */}
      <div className="hidden lg:block absolute top-0 left-0 right-0 h-24 bg-white/30 backdrop-blur-md z-20" />

      <div className="absolute inset-0 bg-black/25"></div>

      <div className="mx-auto lg:mx-0 z-10 text-white space-y-4 mt-auto lg:pl-6">
        <h2 className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold leading-tight">
          {/* {title} */}
          {main}
          {sub && (
            <>
              <br />
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal">
                {/* <span className=""> */}
                {sub}
              </span>
            </>
          )}
        </h2>
        <p className="max-w-lg text-sm sm:text-lg opacity-90 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mx-auto lg:mx-0 z-10 text-white space-y-4 lg:px-6 w-full sm:max-w-lg mt-auto lg:pt-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 space-y-4 rounded-3xl text-left"
        >
          <h3 className="text-[#F558A4] text-xl sm:text-2xl text-center">
            Get In Touch With Us
          </h3>
          <div>
            <label htmlFor="fullName" className="text-base text-gray-900">
              Full Name
            </label>
            <input
              type="text"
              required
              id="fullName"
              value={`${formData.firstName} ${formData.lastName}`.trim()}
              onChange={(e) => {
                const value = e.target.value;

                const [firstName, ...rest] = value.trim().split(" ");
                const lastName = rest.join(" ");

                setFormData((prev) => ({
                  ...prev,
                  firstName: firstName || "",
                  lastName: lastName || "",
                }));
              }}
              className="w-full mt-1 rounded-lg px-4 py-2 border border-gray-300 text-gray-900"
            />
          </div>

          <div>
            <label htmlFor="email" className="text-base text-gray-900">
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 rounded-lg px-4 py-2 border border-gray-300 text-gray-900"
            />
          </div>

          <div>
            <label htmlFor="phone" className="text-base text-gray-900">
              Phone
            </label>
            <input
              type="text"
              id="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full mt-1 rounded-lg px-4 py-2 border border-gray-300 text-gray-900"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-base text-gray-900">
              Subject
            </label>
            <textarea
              id="message"
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full mt-1 rounded-lg px-4 py-2 border border-gray-300 text-gray-900"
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
        ${acceptedTerms ? "bg-[#F558A4] border-[#F558A4]" : "border-gray-400"}`}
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
                  className="font-medium hover:text-[#F558A4] transition"
                >
                  Terms & Conditions
                </Link>
              </span>
            </label>
          </div>

          <div className="text-center">
            <button
              type="submit"
              disabled={loading}
              className="w-fit bg-[#F558A4] text-gray-900 py-2 px-12 rounded-full text-lg font-normal hover:opacity-90 transition cursor-pointer"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

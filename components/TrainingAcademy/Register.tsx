"use client";

import { SubHeader } from "../Ui/SubHeader";

export function Register() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-16 py-8 bg-[#FDEFF3]">
      <div className="max-w-7xl mx-auto space-y-8">
        <SubHeader title="Register" />
        <p className="mx-auto text-[#F558A4] text-center">
          “Seats are limited. Register early to confirm your participation.”
        </p>
        <form className="max-w-6xl mx-auto bg-[#FFC7DA] p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="firstName" className="text-sm text-gray-700">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
              />
            </div>

            <div>
              <label htmlFor="lastName" className="text-sm text-gray-700">
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="email" className="text-sm text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
              />
            </div>

            <div>
              <label htmlFor="phone" className="text-sm text-gray-700">
                Phone
              </label>
              <input
                type="text"
                id="phone"
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="specialization" className="text-sm text-gray-700">
                Specialization
              </label>
              <input
                type="text"
                id="specialization"
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
              />
            </div>

            <div>
              <label htmlFor="hospitalName" className="text-sm text-gray-700">
                Hospital Name
              </label>
              <input
                type="text"
                id="hospitalName"
                className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="preferredCourse" className="text-sm text-gray-700">
              Preferred Course
            </label>
            <input
              type="text"
              id="preferredCourse"
              className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-sm text-gray-700">
              Your message
            </label>
            <textarea
              id="message"
              className="w-full mt-1 bg-white rounded-2xl px-4 py-3 h-28 outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#D92E81] text-white py-2 rounded-full text-lg font-medium hover:opacity-90 transition cursor-pointer"
          >
            Join Now
          </button>
        </form>
      </div>
    </section>
  );
}

import React from "react";

export const Join = () => {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium mb-6 text-gray-800">
          Willing to Join?
        </h2>
        <p className="max-w-5xl mx-auto text-base text-gray-700 leading-relaxed">
          Join hands with leading gynecologists and women’s health experts
          dedicated to spreading awareness and empowering women with the right
          knowledge for a healthier future.
        </p>
        <div className="text-left">
          <form className="bg-[#FFC7DA] p-6 sm:p-8 lg:px-24 rounded-2xl space-y-6">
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
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

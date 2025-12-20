interface FormProps {
  isRgister?: boolean;
  space?: boolean;
}

export function Form({ isRgister, space }: FormProps) {
  return (
    <form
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
            id="firstName"
            className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
          />
        </div>

        <div>
          <label htmlFor="lastName" className="text-base text-gray-900">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="email" className="text-base text-gray-900">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full mt-1 bg-white rounded-full px-4 py-2 outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="text-base text-gray-900">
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
        <label htmlFor="message" className="text-base text-gray-900">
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
  );
}

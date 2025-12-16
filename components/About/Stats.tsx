"use client";

export function Stats() {
  const stats = [
    { value: "15 +", label: "Years Experience" },
    { value: "90 %", label: "Happy Patient" },
    { value: "4.5 +", label: "Google Reviews" },
  ];
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 text-center">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`py-4 space-y-6 border-gray-400 ${
                index === 2
                  ? " border-r-0"
                  : "border-b-1 border-r-0 sm:border-b-0 sm:border-r-1"
              }`}
            >
              <h3 className="text-5xl font-medium text-gray-900">
                {item.value}
              </h3>
              <p className="text-md font-medium text-[#F558A4]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

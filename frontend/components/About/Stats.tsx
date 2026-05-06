"use client";

import { useEffect, useRef, useState } from "react";

function Counter({
  target,
  suffix = "",
  start,
}: {
  target: number;
  suffix?: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const duration = 1500;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      current += increment;

      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [start, target]);

  return (
    <span>
      {target % 1 !== 0 ? count.toFixed(1) : Math.floor(count)} {suffix}
    </span>
  );
}

export function Stats() {
  const stats = [
    { value: 15, suffix: "+", label: "Years Experience" },
    { value: 95, suffix: "%", label: "Patient Satisfaction" },
    { value: 4.5, suffix: "+", label: "Google Reviews" },
    { value: 5000, suffix: "+", label: "Happy Patient " },
  ];

  const ref = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={ref}
      className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-0 text-center">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`py-4 space-y-6 border-gray-400 ${index === 3
                ? " border-r-0"
                : "border-b-1 border-r-0 sm:border-b-0 sm:border-r-1"
                }`}
            >
              <h3 className="font-serif font-medium text-gray-900 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                <Counter
                  target={item.value}
                  suffix={item.suffix}
                  start={start}
                />
              </h3>

              <p className="text-md font-medium text-[#F558A4]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// "use client";

// export function Stats() {
//   const stats = [
//     { value: "15 +", label: "Years Experience" },
//     { value: "90 %", label: "Happy Patient" },
//     { value: "4.5 +", label: "Google Reviews" },
//   ];
//   return (
//     <section
//       id="stats"
//       className="w-full py-8 px-4 sm:px-6 lg:px-16 bg-[#FFF2F6] overflow-hidden"
//     >
//       <div className="max-w-6xl mx-auto">
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 text-center">
//           {stats.map((item, index) => (
//             <div
//               key={index}
//               className={`py-4 space-y-6 border-gray-400 ${
//                 index === 2
//                   ? " border-r-0"
//                   : "border-b-1 border-r-0 sm:border-b-0 sm:border-r-1"
//               }`}
//             >
//               <h3 className="font-serif font-medium text-gray-900 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
//                 {item.value}
//               </h3>

//               <p className="text-md font-medium text-[#F558A4]">{item.label}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

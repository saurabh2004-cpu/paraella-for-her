"use client";

import { ArrowUpRight } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";

type EventItem = {
  id: number;
  date: string;
  month: string;
  title: string;
  time: string;
  mode: string;
  variant: "light" | "dark";
};

const events: EventItem[] = [
  {
    id: 1,
    month: "MAY",
    date: "4",
    title: "Advanced Laparoscopy in Gynecology",
    time: "15:00 - 17:00",
    mode: "Online",
    variant: "light",
  },
  {
    id: 2,
    month: "MAY",
    date: "4",
    title: "Advanced Laparoscopy in Gynecology",
    time: "15:00 - 17:00",
    mode: "Online",
    variant: "dark",
  },
  {
    id: 3,
    month: "MAY",
    date: "4",
    title: "Advanced Laparoscopy in Gynecology",
    time: "15:00 - 17:00",
    mode: "Online",
    variant: "light",
  },
  {
    id: 4,
    month: "MAY",
    date: "4",
    title: "Advanced Laparoscopy in Gynecology",
    time: "15:00 - 17:00",
    mode: "Online",
    variant: "dark",
  },
  {
    id: 5,
    month: "MAY",
    date: "4",
    title: "Advanced Laparoscopy in Gynecology",
    time: "15:00 - 17:00",
    mode: "Online",
    variant: "light",
  },
  {
    id: 6,
    month: "MAY",
    date: "4",
    title: "Advanced Laparoscopy in Gynecology",
    time: "15:00 - 17:00",
    mode: "Online",
    variant: "dark",
  },
];

export function UpComing() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-16 py-12 bg-white">
      <div className="max-w-7xl mx-auto space-y-16">
        <SubHeader title="Upcoming Programs" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {events.map((item, index) => {
            const isDark = index % 2 !== 0;

            return (
              <div
                key={item.id}
                className={`relative p-6 space-y-3 ${
                  isDark ? "bg-[#F65CA8]" : "bg-[#FDE1EE]"
                }`}
              >
                <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white flex items-center justify-center">
                  <ArrowUpRight
                    size={14}
                    className={isDark ? "text-[#F65CA8]" : "text-[#F65CA8]"}
                  />
                </div>

                <p className="text-base font-medium text-gray-700">
                  {item.month}
                </p>
                <p className="text-3xl font-semibold text-gray-900">
                  {item.date}
                </p>

                <h3 className="text-lg font-medium text-gray-900 leading-snug">
                  {item.title}
                </h3>

                <p className="text-base text-gray-700">{item.time}</p>
                <p className="text-base text-gray-700">{item.mode}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

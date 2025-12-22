"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SubHeader } from "../Ui/SubHeader";
import { Images } from "@/public/accets/assets";

const recipes = [
  {
    id: 1,
    image: Images.recipee,
    tag: "Diet",
    time: "25 Minutes",
    level: "Easy",
    title: "5 Ways Restricting Calories Can Be Harmful",
  },
  {
    id: 2,
    image: Images.recipee,
    tag: "Diet",
    time: "25 Minutes",
    level: "Easy",
    title: "5 Ways Restricting Calories Can Be Harmful",
  },
  {
    id: 3,
    image: Images.recipee,
    tag: "Diet",
    time: "25 Minutes",
    level: "Easy",
    title: "5 Ways Restricting Calories Can Be Harmful",
  },
  {
    id: 4,
    image: Images.recipee,
    tag: "Diet",
    time: "25 Minutes",
    level: "Easy",
    title: "5 Ways Restricting Calories Can Be Harmful",
  },
];

export function Recipes() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto text-center space-y-16">
        <div className="space-y-6">
          <SubHeader title="Popular Recipes" />
          <p className="max-w-2xl mx-auto text-gray-900 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna velum
            aliquyam erat, sed diam voluptua
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="space-y-4">
              <div className="relative w-full min-h-[360px] overflow-hidden">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex items-center gap-3 text-base text-gray-900 font-medium">
                <span className="bg-[#E8F5DB] px-3 py-0.5">
                  {recipe.tag.toUpperCase()}
                </span>
                <span>•</span>
                <span>{recipe.time}</span>
                <span>•</span>
                <span>{recipe.level}</span>
              </div>

              <h3 className="text-base text-left font-medium text-gray-900 leading-relaxed">
                {recipe.title}
              </h3>

              <button className="flex items-center gap-1 text-base text-[#5C9331] font-medium hover:gap-2 transition-all cursor-pointer">
                Read More
                <ArrowUpRight size={20} className="" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

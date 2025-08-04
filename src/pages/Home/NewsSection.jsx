import React from "react";
import { Link } from "react-router-dom";

const newsData = [
  {
    date: "13th March 2025",
    title: "Let's start bring sale on this saummer vacation.",
    image: "https://kumo-shreethemes.netlify.app/assets/bl-1-CdDye6FF.png", // Update path as needed
  },
  {
    date: "5th May 2025",
    title: "Let's start bring sale on this saummer vacation.",
    image: "https://kumo-shreethemes.netlify.app/assets/bl-2-4UCM5263.png",
  },
  {
    date: "19th June 2025",
    title: "Let's start bring sale on this saummer vacation.",
    image: "https://kumo-shreethemes.netlify.app/assets/bl-3-CjqwiAi1.png",
  },
];

export default function NewsSection() {
  return (
    <div className="py-16 px-4 sm:px-8 md:px-16 lg:px-20">
      {/* Headings */}
      <div className="relative flex flex-col items-center text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-200 absolute -top-4 sm:-top-6 z-0 select-none pointer-events-none italic font-ks">
          Latest News
        </h2>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 relative z-10 font-dm">
          New Updates
        </h3>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsData.map((item, idx) => (
          <div key={idx} className="space-y-4">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-64 object-cover rounded-md"
            />
            <p className="text-sm text-gray-500">{item.date}</p>
            <h4 className="text-lg font-semibold leading-snug">
              {item.title}
            </h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            </p>
            <Link
              to="#"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Continue Reading..
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

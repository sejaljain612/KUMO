import React, { useState } from "react";
import { categories } from "../../items/CategoryData"
export default function Category() {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className="text-center px-4 py-12">
      {/* Tab Buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {["All", "Men", "Women", "Kids"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 border rounded-full font-medium transition ${
              activeTab === tab ? "bg-black text-white" : "bg-white text-black border-gray-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {categories[activeTab]?.map((item, index) => (
          <div key={index} className="flex flex-col items-center space-y-2">
            <div className="w-20 h-20 border rounded-full flex items-center justify-center hover:shadow-md transition">
              <img src={item.icon} alt={item.label} className="w-8 h-8" />
            </div>
            <span className="text-sm font-medium text-gray-700">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

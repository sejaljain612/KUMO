import React, { useState } from "react";
import { productData } from "../../items/ProductData";


export default function Products() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Men", "Women", "Kids"];

  return (
    <div className="text-center md:px-4 md:py-12">
      {/* Tabs */}
      <div className="flex justify-center gap-8 mb-2  pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-md font-semibold ${
              activeTab === tab ? "text-black border-b-2 border-dashed border-black pb-1" : "text-gray-500"
            }`}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-6 ">
        {productData[activeTab].map((item) => (
          <div key={item.id} className="bg-white rounded-md shadow-sm hover:shadow-md transition p-2 md:p-4 relative items-center">
            {/* Badge */}
            {item.tag && (
              <div className="absolute top-8 left-5 bg-red-400 text-white text-xs px-2 py-0.5 rounded">
                {item.tag}
              </div>
            )}
            {/* Discount (optional) */}
            {item.discount && (
              <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                {item.discount}
              </div>
            )}
            {/* Image */}
            <img src={item.image} alt={item.title} className="w-full h-64 object-cover rounded" />

         

            {/* Reviews */}
            <div className="text-xs text-yellow-500 mb-1 mt-2">
              {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)} ({item.reviews} Reviews)
            </div>
               {/* Title */}
            <h3 className="text-sm font-semibold mb-1">{item.title}</h3>

            {/* Price */}
            <p className="text-base font-bold">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import { FiHeart } from "react-icons/fi";

const productList = [
  {
    id: 1,
    title: "Women Striped Shirt Dress",
    price: "$99.00",
    tag: "SALE",
    tagColor: "bg-green-500",
    image: "https://kumo-shreethemes.netlify.app/assets/9-DtiHRH-v.jpg",
    colors: ["#FDEEF2", "#E4EBE4", "#E5D1F1", "#D7D4F2"],
  },
  {
    id: 2,
    title: "Boys Solid Sweatshirt",
    price: "$129.00",
    tag: "NEW",
    tagColor: "bg-green-600",
    image: "https://kumo-shreethemes.netlify.app/assets/2-B_3Zl4dm.jpg",
    colors: ["#FDEEF2", "#FFF7DD", "#F0DEEF", "#ECDCF5"],
  },
  {
    id: 3,
    title: "Women Printed A-Line Dress",
    price: "$110.00",
    tag: "HOT",
    tagColor: "bg-red-500",
    image: "https://kumo-shreethemes.netlify.app/assets/1-CV2Nvn-C.jpg",
    colors: ["#FDEEF2", "#E4EBE4", "#E5D1F1", "#D7D4F2"],
  },
  {
    id: 4,
    title: "Girls Fit and Flare Dress",
    price: "$99.00",
    tag: "SOLD",
    tagColor: "bg-gray-800",
    image: "https://kumo-shreethemes.netlify.app/assets/14-DsBUL7Rw.jpg",
    colors: ["#FDEEF2", "#E4EBE4", "#E5D1F1", "#D7D4F2"],
  },
];

export default function TrendingProducts() {
  return (
    <section className="bg-gray-50 text-center py-4 px-2  md:py-12 md:px-4">
      <div className="relative flex flex-col items-center text-center mb-3 ">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-200 absolute -top-4 sm:-top-6 z-0 select-none pointer-events-none italic font-ks">
          Trending Products
        </h2>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 relative z-10 font-dm">
          Our Trending Products
        </h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8  mt-4 ">
        {productList.map((product) => (
          <div key={product.id} className="rounded-md" >
            
            {/* Tag Badge */}
            <span className={`absolute top-3 left-3 text-xs text-white px-2 py-0.5 rounded ${product.tagColor}`}>
              {product.tag}
            </span>

            {/* Wishlist Icon */}
           
            {/* Image */}
            <img src={product.image} alt={product.title} className="mx-auto h-72 " />

            {/* Color dots */}
            <div className="flex  space-x-2 mt-2 mb-4">
              {product.colors.map((color, i) => (
                <span
                  key={i}
                  className="w-4 h-4 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: color }}
                ></span>
              ))}
            </div>

            {/* Title and Price */}
            <h3 className=" text-left text-sm font-semibold">{product.title}</h3>
            <p className=" text-left text-md font-bold text-gray-800">{product.price}</p>
             <FiHeart className="absolute bottom-20 right-3 text-gray-500 hover:text-red-500 cursor-pointer" />
          </div>
        ))}
      </div>
    </section>
  );
}

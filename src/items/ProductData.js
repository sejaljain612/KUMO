// productData.js
export const productData = {
  All: [
   
    {
      id: 2,
      category: "Women",
      title: "Women Printed A-Line Dress",
      price: "$110.00",
      reviews: 42,
      rating: 4,
      tag: "HOT",
      image: "https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg",
    },
      {
      id: 2,
      category: "Kids",
      title: "Kids Sweatshirt",
      price: "$110.00",
      reviews: 42,
      rating: 4,
      tag: "HOT",
      image: "https://images.pexels.com/photos/2752045/pexels-photo-2752045.jpeg",
    },
       {
      id: 2,
      category: "Men",
      title: "Men Sweatshirt",
      price: "$110.00",
      reviews: 42,
      rating: 4,
      tag: "HOT",
      image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg",
    },
       {
      id: 2,
      category: "Women",
      title: "women wear",
      price: "$110.00",
      reviews: 42,
      rating: 4,
      tag: "HOT",
      image: "https://images.pexels.com/photos/2010812/pexels-photo-2010812.jpeg",
    },
       {
      id: 2,
      category: "Women",
      title: "Women dress",
      price: "$110.00",
      reviews: 42,
      rating: 4,
      tag: "HOT",
      image: "https://images.pexels.com/photos/2233703/pexels-photo-2233703.jpeg",
    },
 
  ],
};
productData.Men = productData.All.filter((p) => p.category === "Men");
productData.Women = productData.All.filter((p) => p.category === "Women");
productData.Kids = productData.All.filter((p) => p.category === "Kids");

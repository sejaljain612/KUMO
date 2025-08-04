// categoryData.js

const men = [
  { label: "Men's Wear", icon: "https://img.icons8.com/ios/50/000000/tuxedo.png" },
  { label: "Men's Shoes", icon: "https://img.icons8.com/ios/50/000000/sneakers.png" },
  { label: "Men's Pants", icon: "https://img.icons8.com/ios/50/000000/trousers.png" },
];

const women = [
  { label: "Women's Wear", icon: "https://img.icons8.com/ios/50/000000/dress-front-view.png" },
  { label: "Accessories", icon: "https://img.icons8.com/ios/50/000000/handbag.png" },
];

const kids = [
  { label: "Kid's Wear", icon: "https://img.icons8.com/ios/50/000000/baby-clothes.png" },
  { label: "Toys", icon: "https://img.icons8.com/ios/50/000000/teddy-bear.png" },
];

export const categories = {
  All: [...men, ...women, ...kids],
  Men: men,
  Women: women,
  Kids: kids,
};

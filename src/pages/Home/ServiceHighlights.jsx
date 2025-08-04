import { FaShoppingBasket, FaCreditCard, FaShieldAlt, FaHeadphonesAlt } from "react-icons/fa";

const ServiceHighlights = () => {
  const features = [
    {
      icon: <FaShoppingBasket className="text-3xl text-black" />,
      title: "FREE SHIPPING",
      desc: "Capped at $10 per order",
    },
    {
      icon: <FaCreditCard className="text-3xl text-black" />,
      title: "SECURE PAYMENTS",
      desc: "Up to 6 months installments",
    },
    {
      icon: <FaShieldAlt className="text-3xl text-black" />,
      title: "15–DAYS RETURNS",
      desc: "Shop with fully confidence",
    },
    {
      icon: <FaHeadphonesAlt className="text-3xl text-black" />,
      title: "24X7 FULLY SUPPORT",
      desc: "Get friendly support",
    },
  ];

  return (
    <div className="w-full border-b py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {features.map((item, index) => (
          <div key={index} className="flex items-start sm:items-center sm:justify-center gap-4 text-left">
            <div>{item.icon}</div>
            <div>
              <h4 className="font-semibold text-sm text-black uppercase">{item.title}</h4>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceHighlights;

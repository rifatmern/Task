import React from "react";
import { FaCarSide, FaClock, FaShieldAlt, FaHeadset } from "react-icons/fa";
import { RiFileList3Fill } from "react-icons/ri";
import { MdEventAvailable } from "react-icons/md";
import { Arsenal } from "next/font/google";

const arsenal = Arsenal({ subsets: ["latin"], weight: ["400", "700"] });

function Why() {
  const features = [
    {
      icon: <FaCarSide className="text-4xl text-red-600" />,
      title: "Wide Range of Vehicles",
      description:
        "Choose from economy cars, SUVs, luxury models, and vans – we have the perfect vehicle for every trip and budget.",
    },
    {
      icon: <RiFileList3Fill className="text-4xl text-red-600" />,
      title: "Flexible Rental Plans",
      description:
        "Transparent pricing with no hidden fees. Enjoy competitive rates whether you need a car for a day, a week, or longer.",
    },
    {
      icon: <MdEventAvailable className="text-4xl text-red-600" />,
      title: "Easy Online Booking",
      description:
        "Reserve your car in minutes with our user-friendly website. Pick your car, location, and dates — and you’re ready to go.",
    },
    {
      icon: <FaClock className="text-4xl text-red-600" />,
      title: "Flexible Pickup & Drop-Off",
      description:
        "Multiple locations and flexible hours make it convenient to pick up and return your rental on your own schedule. Book online in minutes.",
    },
    {
      icon: <FaShieldAlt className="text-4xl text-red-600" />,
      title: "Safe & Clean Vehicles",
      description:
        "Every car in our fleet is regularly cleaned, inspected, and serviced to ensure your safety and comfort. All vehicles are sanitized.",
    },
    {
      icon: <FaHeadset className="text-4xl text-red-600" />,
      title: "24/7 Customer Support",
      description:
        "Our support team is always available to help — from booking changes to roadside assistance, we got you covered.",
    },
  ];

  return (
    <section className={`py-[100px] bg-gray-50 ${arsenal.className}`}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-600 text-sm">Why Choose Us</p>
        <h2 className="text-2xl md:text-3xl font-bold text-[#B51819] mt-2 mb-10">
          Find the Perfect Ride For Your Next Journey
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border border-[#B51819] rounded-lg shadow-sm p-6 text-left hover:shadow-md transition"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm mb-4">
                {feature.description}
              </p>
              <a
                href="#"
                className="text-red-600 text-sm font-medium hover:underline flex items-center"
              >
                Read more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Why;

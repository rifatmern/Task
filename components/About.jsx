import React from "react";
import Image from "next/image";
import aboutimg from "@/assets/about.png";
import { Arsenal } from "next/font/google";

const arsenal = Arsenal({ subsets: ["latin"], weight: ["400", "700"] });

function About() {
  return (
    <section
      className={`py-[100px] px-6 md:px-16 bg-white ${arsenal.className}`}
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10">
        <div>
          <p className="text-sm text-gray-500 mb-2">About us</p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#B51819] mb-4">
            Find Our Best Bargain
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Each vehicle is crafted with attention to detail — whether it’s the
            luxurious interior materials, advanced infotainment systems, or
            intelligent safety technology that anticipates your every move. Fuel
            efficiency, low maintenance, and smart hybrid or electric options
            make it a perfect choice for modern lifestyles.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Whether you're navigating city streets, heading out on a weekend
            adventure, or simply enjoying the drive, our cars adapt to your
            journey. With responsive handling, smooth suspension, and quiet
            cabins, every mile is a pleasure. Explore a range of models suited
            for every need — from compact and efficient to bold and spacious.
          </p>
          <button className="bg-[#B51819] text-white px-5 py-2 rounded hover:bg-red-800 transition">
            Learn more
          </button>
        </div>

        <div className="flex justify-center">
          <Image
            src={aboutimg}
            alt="About Us"
            width={500}
            height={300}
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default About;

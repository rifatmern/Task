import React from "react";
import { FiSearch } from "react-icons/fi";
import Image from "next/image";
import bannerImg from "@/assets/bannar.jpg";
import { Arsenal } from "next/font/google";
import { WiTime8 } from "react-icons/wi";

const arsenal = Arsenal({ subsets: ["latin"], weight: ["400", "700"] });
const Banner = () => {
  return (
    <section
      className={`relative h-[750px] bg-cover bg-center flex items-center justify-center ${arsenal.className}`}
      style={{ backgroundImage: `url(${bannerImg.src})` }}
    >
      <div className="absolute inset-0  bg-opacity-50"></div>
      <div className="relative z-10 text-white max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4">
          Drive Your Dream Car <br /> Explore Our Top Deals
        </h1>
        <p className="text-gray-200 text-xs sm:text-sm md:text-lg mb-6 mt-6 max-w-full sm:max-w-md md:max-w-[638px]">
          Browse through a wide selection of cars, trucks, and SUVs from trusted
          dealers and private sellers. With detailed listings, high-quality
          photos, and transparent vehicle history reports, you'll find the
          perfect car.
        </p>
        <button className="bg-white text-black font-semibold px-8 sm:px-10 md:px-11 py-2 sm:py-3 rounded hover:bg-gray-200 transition">
          Learn more
        </button>
      </div>
      <div className="absolute bottom-[-6rem] left-1/2 transform -translate-x-1/2 w-full max-w-[1150px] px-4">
        <div className="bg-white justify-between rounded shadow-lg flex flex-col md:flex-row items-center gap-4 p-6 h-auto md:h-[169px]">
          <input
            type="text"
            placeholder="Your Destination"
            className="w-full md:w-auto h-[50px] border-b border-gray-300 focus:border-[#B51819] px-4 py-2 outline-none rounded-sm transition-all"
          />
          <input
            type="Date"
            placeholder="Pick Up Date "
            className="w-full md:w-[300px] h-[50px] border border-gray-300 focus:border-[#B51819] px-4 outline-none rounded-sm transition-all"
          />
          <select
            className="w-full md:w-auto h-[50px] border border-gray-300 focus:border-[#B51819] px-4 outline-none rounded-sm transition-all"
          
          >
            <option value="" >
              <WiTime8 />
              Pick Up Time
            </option>
            <option value="08:00">08:00 AM</option>
            <option value="09:00">09:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="12:00">12:00 PM</option>
            <option value="13:00">01:00 PM</option>
            <option value="14:00">02:00 PM</option>
            <option value="15:00">03:00 PM</option>
            <option value="16:00">04:00 PM</option>
            <option value="17:00">05:00 PM</option>
            <option value="18:00">06:00 PM</option>
            <option value="19:00">07:00 PM</option>
            <option value="20:00">08:00 PM</option>
          </select>
          <button className="w-full md:w-auto bg-[#B51819] px-6 py-3 flex items-center justify-center gap-2 text-white font-semibold rounded hover:bg-[#B51819] transition">
            Search <FiSearch className="text-lg" />
          </button>
        </div>
      </div>
    </section>
  );
};
export default Banner;

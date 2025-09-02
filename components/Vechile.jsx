import React from "react";
import Image from "next/image";
import one from "@/assets/one.png";
import two from "@/assets/two.png";
import three from "@/assets/three.png";
import four from "@/assets/four.png";
import five from "@/assets/five.png";
import six from "@/assets/six.png";
import seven from "@/assets/seven.png";
import eight from "@/assets/eight.png";
import { Arsenal } from "next/font/google";

const arsenal = Arsenal({ subsets: ["latin"], weight: ["400", "700"] });

const Vechile = () => {
  return (
    <section className={`py-[100px] bg-gray-50 ${arsenal.className}`}>
      <div className="text-center mt-[80px] mb-12">
        <h3 className="text-gray-600 text-lg">Our Vehicle</h3>
        <h2 className="text-3xl md:text-4xl font-bold text-[#B51819]">
          Check Out Best Offer
        </h2>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={one}
              alt="Car 1"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={two}
              alt="Car 2"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={three}
              alt="Car 3"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={four}
              alt="Car 4"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={five}
              alt="Car 5"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={six}
              alt="Car 6"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={seven}
              alt="Car 7"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-sm overflow-hidden hover:shadow-lg transition">
          <div className="p-4">
            <Image
              src={eight}
              alt="Car 8"
              width={400}
              height={200}
              className="w-full h-[212px] mb-[16px] object-contain rounded"
            />
            <h3 className="text-lg font-semibold mb-[8px]">Toyota Corolla</h3>
            <p className="text-gray-600 text-sm mb-[16px]">
              Whether you're commuting in the city or cruising down the highway,
              our cars offer cutting-edge technology, fuel efficiency, and
              unmatched reliability.
            </p>
            <button className="bg-[#B51819] text-white py-[6px] px-[42px] rounded hover:bg-red-700 transition">
              Rent Car
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vechile;

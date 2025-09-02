import React from "react";
import Container from "./Container";
import Image from "next/image";
import { IoIosCall } from "react-icons/io";
import { CiMail } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";
import { Arsenal } from "next/font/google";

const arsenal = Arsenal({ subsets: ["latin"], weight: ["400", "700"] });

const Footer = () => {
  return (
    <footer
      className={`bg-black text-white ${arsenal.className} py-16 md:py-22 md:ml-[10px]`}
    >
      <Container>
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 md:gap-20">
          <div className="flex flex-col space-y-4 md:w-[350px]">
            <h1 className="text-xl md:text-2xl">CarVenture</h1>
            <p className="text-sm leading-6">
              Elephant In The Room LLC, Zina Ortiz and affiliated team of
              clinicians fully comply with all local and Colorado State cannabis
              laws, and all federal regulations.
            </p>
          </div>

          <div className="flex flex-col space-y-2 md:w-[250px]">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <p className="text-sm">Home</p>
            <p className="text-sm">About us</p>
            <p className="text-sm">Services</p>
            <p className="text-sm">Free Consultation</p>
            <p className="text-sm">Rates & Insurance</p>
            <p className="text-sm">Contact</p>
          </div>

          <div className="flex flex-col space-y-2 md:w-[250px]">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="flex flex-col gap-1 text-sm">
              <li>
                <a href="#">Virtual Therapy</a>
              </li>
              <li>
                <a href="#">EMDR Therapy</a>
              </li>
              <li>
                <a href="#">EMDR Consultation</a>
              </li>
              <li>
                <a href="#">Rapid Resolution Therapy</a>
              </li>
              <li>
                <a href="#">Sensorimotor Psychotherapy</a>
              </li>
              <li>
                <a href="#">Somatic Psychotherapy</a>
              </li>
              <li>
                <a href="#">Brainspotting Therapy</a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col space-y-4 md:w-[250px]">
            <h3 className="text-lg font-semibold">Information</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a href="#" className="flex items-center gap-2">
                  <IoIosCall />
                  (719) 223-3261
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2">
                  <CiMail />
                  info@elephantintheroomllc.com
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2">
                  <FaLocationDot />
                  info@elephantintheroomllc.com
                </a>
              </li>
            </ul>
            <div className="space-x-0 md:space-x-4 mt-2 md:mt-[16px]">
              <h3 className="text-lg font-semibold">Information</h3>
              <ul>
                <li>Become an affiliate Provider</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between text-sm py-4 border-t border-white/20 mt-10 gap-2 md:gap-0">
          <div>
            Copyright © 2025 Elephant In The Room LLC All Right Reserved.
          </div>
          <div>
            <ul className="flex flex-col md:flex-row gap-2 md:gap-4">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Accessibility Statement</li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

import React from "react";

// 1. Saari Images ke Imports (Names explorer ke mutabiq hain)
import Imglogo from "./assets/main-image.png";
import Imghero from "./assets/Mask-group.png"; 
import ImgLastsection from "./assets/last.png";
import ImgTools from "./assets/image-40.png";

// Company Logos Imports
import brand1 from "./assets/image-14.png";
import brand2 from "./assets/image-16.png";
import brand3 from "./assets/image-15.png";
import brand4 from "./assets/image-17.png";
import brand5 from "./assets/image-18.png";
import brand6 from "./assets/image-19.png";

// Award Badges Imports
import award1 from "./assets/image-23.png";
import award2 from "./assets/image-26.png";
import award3 from "./assets/image-27.png";
import award4 from "./assets/image-31.png";
import award5 from "./assets/image-32.png";
import VectorIcon from "./assets/Vector.png";

export default function App() {
  return (
    <div className="bg-white min-h-screen min-w-full overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex h-25 items-center justify-between bg-white px-10 py-4 border-b border-gray-100 shadow-sm">
        <div className="flex gap-15 pl-20 font-medium text-black text-sm">
          <a href="#" className="text-black">Features</a>
          <a href="#" className="text-black">Pricing</a>
          <a href="#" className="text-black">Testimonials</a>
          <a href="#" className="text-black">Resources</a>
        </div>

        <div className="flex justify-between h-20 w-auto">
          {/* FIXED: Using variable Imglogo */}
          <img src={Imglogo} alt="logo" />
        </div>

        <div className="flex gap-20 mr-40 pt-9 font-medium text-sm ">
          <a href="#" className="text-black">Company</a>
          <a href="#" className="text-black">Contact</a>
          <button className="bg-white border border-cyan-400 text-blue-300 mb-5 px-10 py-2">
            LOGIN
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-200 w-full text-black flex-col flex justify-center items-center font-medium py-20">
        <h1 className="text-4xl text-center font-bold">
          A powerful online engagement tool <br /> that’s intuitive and simple to use.
        </h1>
        <p className="text-gray-700 mt-4 text-center">
          With stellar one-click reports and unmatched support, <br /> see how
          Circle will make a difference in your business.
        </p>
        <button className="bg-blue-400 text-white px-10 py-3 my-8 rounded">
          Get started free
        </button>

        <div className="max-w-4xl">
          {/* FIXED: Using variable Imghero */}
          <img src={Imghero} alt="hero-section-image" className="w-full h-auto" />
        </div>
      </section>

      {/* Second Section - Trusted Brands */}
      <section className="w-full py-16 text-black flex justify-center items-center flex-col ">
        <h3 className="text-gray-500 mb-10">Trusted by 100,000+ customers in 90+ countries</h3>
        <div className="flex flex-wrap justify-center items-center gap-10">
          {/* FIXED: Using variables for all brands */}
          <img src={brand1} alt="brand" className="h-8" />
          <img src={brand2} alt="brand" className="h-8" />
          <img src={brand3} alt="brand" className="h-8" />
          <img src={brand4} alt="brand" className="h-8" />
          <img src={brand5} alt="brand" className="h-8" />
          <img src={brand6} alt="brand" className="h-8" />
        </div>
      </section>

      {/* Third Section - Integrations */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center items-center gap-20">
          <div>
            <p className="text-[30px] font-bold">Tool built for people.</p>
            <p className="text-gray-600 mt-4">
              Circle has 100+ integrations with tools you <br /> already use and love.
            </p>
            <button className="bg-blue-400 text-white px-10 py-3 mt-8 rounded">
              Get started free
            </button>
          </div>
          <div className="max-w-md">
            {/* FIXED: Using variable ImgTools */}
            <img src={ImgTools} alt="section-image" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Awards Grid - Showing All 6 including Vector */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            An award winning platform, loved by customers.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="bg-orange-50 p-10 rounded-lg flex flex-col items-center shadow-sm text-center">
            <img src={award1} alt="badge" className="h-24 mb-4" />
            <p className="font-semibold">Market leader</p>
          </div>
          <div className="bg-pink-50 p-10 rounded-lg flex flex-col items-center shadow-sm text-center">
            <img src={award2} alt="badge" className="h-24 mb-4" />
            <p className="font-semibold">Most loved tool</p>
          </div>
          <div className="bg-cyan-50 p-10 rounded-lg flex flex-col items-center shadow-sm text-center">
            <img src={award3} alt="badge" className="h-24 mb-4" />
            <p className="font-semibold">Category leader</p>
          </div>
          <div className="bg-orange-50 p-10 rounded-lg flex flex-col items-center shadow-sm text-center">
            <img src={award4} alt="badge" className="h-24 mb-4" />
            <p className="font-semibold">Global Leader</p>
          </div>
          <div className="bg-pink-50 p-10 rounded-lg flex flex-col items-center shadow-sm text-center">
            <img src={award5} alt="badge" className="h-24 mb-4" />
            <p className="font-semibold">Customer Choice</p>
          </div>
          <div className="bg-cyan-50 p-10 rounded-lg flex flex-col items-center shadow-sm text-center">
            {/* FIXED: Using VectorIcon variable */}
            <img src={VectorIcon} alt="badge" className="h-24 mb-4" />
            <p className="font-semibold">Top Quality</p>
          </div>
        </div>

        {/* Create Section */}
        <section className="w-full mt-20 py-10">
          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            <div className="max-w-md">
              <p className="text-[28px] font-bold">Create advanced research software</p>
              <button className="bg-blue-500 text-white px-8 py-3 mt-6 rounded-md">
                Get started free
              </button>
            </div>
            <div className="max-w-lg">
              {/* FIXED: Using variable ImgLastsection */}
              <img src={ImgLastsection} alt="section-image" className="w-full rounded-lg shadow-sm" />
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] w-full py-16 text-white">
        <div className="max-w-full mx-auto px-10 md:px-20 text-center">
          <p className="text-gray-400">© 2026 Circle. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
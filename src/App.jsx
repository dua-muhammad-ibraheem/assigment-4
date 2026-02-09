import React, { useState } from "react"; // 1. State add ki toggle ke liye

// --- SARE IMPORTS ---
import Imglogo from "./assets/main-image.png"; 
import Imghero from "./assets/Mask-group.png"; 
import ImgTools from "./assets/image-40.png";
import ImgCreate from "./assets/last.png"; 

// Brands
import brand1 from "./assets/image-14.png";
import brand2 from "./assets/image-15.png";
import brand3 from "./assets/image-16.png";
import brand4 from "./assets/image-17.png";
import brand5 from "./assets/image-18.png";
import brand6 from "./assets/image-19.png";

// Awards
import award1 from "./assets/image-23.png";
import award2 from "./assets/image-26.png";
import award3 from "./assets/image-27.png";
import award4 from "./assets/image-31.png";
import award5 from "./assets/image-32.png";
import VectorIcon from "./assets/Vector.png";

export default function App() {
  const [isOpen, setIsOpen] = useState(false); // 2. Toggle state

  return (
    <div className="bg-white min-h-screen w-full font-sans overflow-x-hidden">
      
      {/* --- NAVBAR WITH TOGGLE --- */}
      <nav className="w-full bg-white border-b border-gray-50 sticky top-0 z-50 h-24 flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-20 w-full flex items-center relative">
          
          {/* Mobile Menu Icon (Hamburger) */}
          <button 
            className="lg:hidden z-50 text-gray-800" 
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Left: Desktop Links */}
          <div className="hidden lg:flex gap-6 text-[15px] font-semibold text-gray-800">
            <a href="#" className="hover:text-blue-500">Features</a>
            <a href="#" className="hover:text-blue-500">Pricing</a>
            <a href="#" className="hover:text-blue-500">Testimonials</a>
            <a href="#" className="hover:text-blue-500">Resources</a>
          </div>

          {/* Center: Logo (Hamesha Center mein) */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <img src={Imglogo} alt="Circle" className="h-10 md:h-12 object-contain" />
          </div>
          
          {/* Right: Buttons */}
          <div className="flex items-center gap-6 text-[15px] font-semibold ml-auto">
            <a href="#" className="hidden sm:block text-gray-800 hover:text-blue-500">Company</a>
            <a href="#" className="hidden sm:block text-gray-800 hover:text-blue-500">Contact</a>
            <button className="border-2 border-cyan-400 text-cyan-500 px-8 py-2 rounded font-bold hover:bg-cyan-50">
              LOGIN
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Jab toggle khulay ga) */}
        {isOpen && (
          <div className="absolute top-24 left-0 w-full bg-white border-b shadow-xl flex flex-col items-center py-8 gap-6 lg:hidden z-40 animate-in fade-in slide-in-from-top-4">
            <a href="#" className="text-gray-800 font-semibold text-lg" onClick={() => setIsOpen(false)}>Features</a>
            <a href="#" className="text-gray-800 font-semibold text-lg" onClick={() => setIsOpen(false)}>Pricing</a>
            <a href="#" className="text-gray-800 font-semibold text-lg" onClick={() => setIsOpen(false)}>Testimonials</a>
            <a href="#" className="text-gray-800 font-semibold text-lg" onClick={() => setIsOpen(false)}>Resources</a>
            <a href="#" className="text-gray-800 font-semibold text-lg sm:hidden" onClick={() => setIsOpen(false)}>Company</a>
          </div>
        )}
      </nav>

      {/* --- Baki Saara Code Waisa hi hai --- */}
      <section className="bg-[#D2E9FF] pt-20 pb-0 flex flex-col items-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight max-w-4xl tracking-tight">
          A powerful online engagement tool <br /> that’s intuitive and simple to use.
        </h1>
        <p className="text-gray-600 mt-6 text-lg max-w-2xl">
          With stellar one-click reports and unmatched support, see how Circle will make a difference in your business.
        </p>
        <button className="bg-[#4D97FF] text-white px-10 py-4 mt-10 rounded shadow-lg font-bold text-lg hover:bg-blue-600 mb-10">
          Get started free
        </button>
        <div className="max-w-5xl relative -mb-32 md:-mb-52 z-10 px-4 mt-10">
          <img src={Imghero} alt="Hero" className="w-full h-auto drop-shadow-2xl" />
        </div>
      </section>

      <div className="h-40 md:h-64 bg-white"></div>

      {/* Brands Section */}
      <section className="py-10 flex flex-col items-center bg-white">
        <p className="text-gray-500 text-sm font-medium mb-12 italic">Trusted by 100,000+ customers in 90+ countries</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 px-6">
          <img src={brand1} alt="brand" className="h-8" />
          <img src={brand2} alt="brand" className="h-8" />
          <img src={brand3} alt="brand" className="h-8" />
          <img src={brand4} alt="brand" className="h-8" />
          <img src={brand5} alt="brand" className="h-8" />
          <img src={brand6} alt="brand" className="h-8" />
        </div>
      </section>

      {/* Integrations */}
      <section className="py-24 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 leading-snug">Tool built for people.</h2>
          <p className="text-gray-600 text-lg mb-6">Whether you want to edit your Google Docs, resolve Jira issues, or collaborate over Zoom.</p>
          <button className="bg-[#4D97FF] text-white px-10 py-4 rounded font-bold hover:bg-blue-600">
            Get started free
          </button>
        </div>
        <div className="md:w-1/2">
          <img src={ImgTools} alt="Integrations" className="w-full h-auto rounded-2xl" />
        </div>
      </section>

      {/* Awards Section (Jaisa aapne manga tha, no changes) */}
      <section className="py-24 px-6 bg-white">
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-cyan-500 text-[11px] font-bold tracking-[0.2em] uppercase border border-cyan-100 px-4 py-1.5 rounded-md mb-6 bg-cyan-50">Awards</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 max-w-3xl leading-tight">An award winning platform, loved by customers.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="bg-[#FFF9F2] p-12 rounded-3xl flex flex-col items-center text-center shadow-sm">
            <img src={award1} alt="Award" className="h-28 mb-8" />
            <p className="font-bold text-gray-800 text-lg leading-tight">Market leader across 18 categories</p>
          </div>
          <div className="bg-[#FFF2F9] p-12 rounded-3xl flex flex-col items-center text-center shadow-sm">
            <img src={award2} alt="Award" className="h-28 mb-8" />
            <p className="font-bold text-gray-800 text-lg leading-tight">Most loved SaaS tool in 2021</p>
          </div>
          <div className="bg-[#F2FDFF] p-12 rounded-3xl flex flex-col items-center text-center shadow-sm">
            <img src={award3} alt="Award" className="h-28 mb-8" />
            <p className="font-bold text-gray-800 text-lg leading-tight">Category leader in 2022</p>
          </div>
          <div className="bg-[#FFF9F2] p-12 rounded-3xl flex flex-col items-center text-center shadow-sm">
            <img src={award4} alt="Award" className="h-28 mb-8" />
            <p className="font-bold text-gray-800 text-lg leading-tight">Market leader across 18 categories</p>
          </div>
          <div className="bg-[#FFF2F9] p-12 rounded-3xl flex flex-col items-center text-center shadow-sm">
            <img src={award5} alt="Award" className="h-28 mb-8" />
            <p className="font-bold text-gray-800 text-lg leading-tight">Most loved SaaS tool in 2021</p>
          </div>
          <div className="bg-[#F2FDFF] p-12 rounded-3xl flex flex-col items-center text-center shadow-sm">
            <img src={VectorIcon} alt="Award" className="h-28 mb-8" />
            <p className="font-bold text-gray-800 text-lg leading-tight">Category leader in 2022</p>
          </div>
        </div>
      </section>

      {/* Create Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <p className="text-center font-bold text-gray-900 text-xl mb-20 italic">Easy for beginners. Powerful for experts.</p>
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">Create</h3>
            <p className="text-gray-500 leading-relaxed mb-10 text-[17px]">
              Ask the right questions and get the answers you need.
            </p>
            <button className="bg-[#4D97FF] text-white px-10 py-4 rounded font-bold hover:bg-blue-600">
              Get started free
            </button>
          </div>
          <div className="md:w-1/2">
            <img src={ImgCreate} alt="Research" className="w-full h-auto rounded-xl shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C1C1C] py-20 px-10 md:px-24 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="bg-[#00D5FF] p-6 rounded-xl w-fit text-gray-900 font-bold">
            Made with ❤️ in <br /> San Francisco
          </div>
          <div className="flex gap-24">
             <div className="flex flex-col gap-4 text-gray-400">
                <h5 className="font-bold text-white text-lg mb-2">Products</h5>
                <p>Delta</p><p>Sigma</p><p>Zeta</p>
             </div>
             <div className="flex flex-col gap-4 text-gray-400">
                <h5 className="font-bold text-white text-lg mb-2">Resources</h5>
                <p>Help</p><p>Webinars</p>
             </div>
             <div className="flex flex-col gap-4 text-gray-400">
                <h5 className="font-bold text-white text-lg mb-2">Company</h5>
                <p>About Us</p><p>Contact</p>
             </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
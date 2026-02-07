import React from "react";

// Logo ka naam bohot lamba hai, explorer se copy-paste karein ya asan rename kar dein
import Imglogo from "./assets/main-image.png";

// Mask-group.png (Dash zaroori hai kyunke aapke folder mein dash hai)
import Imghero from "./assets/Mask-group.png";

// main-image.png (Jo aapne explorer mein dikhayi hai)
import ImgLastsection from "./assets/main-image.png";

// image-40.png (Dash check karein)
import ImgTools from "./assets/image-40.png";
export default function App() {
  return (
    // div container
    <div className="bg-white min-h-screen min-w-full">
      <nav className="flex h-25 items-center justify-between bg-white px-10 py-4 border-b border-gray-100 shadow-sm">
        <div className="flex gap-15 pl-20 font-medium  text-black text-sm">
          <a href="#" className="text-black">
            Features
          </a>
          <a href="#" className="text-black">
            Pricing
          </a>
          <a href="#" className="text-black">
            Testimonials
          </a>
          <a href="#" className="text-black">
            Resources
          </a>
        </div>

        {/* image */}
        <div className="flex justify-between  h-20 w-auto ">
          <img
            src="/src/assets/main-image.png"
            alt="logo"
          />
        </div>

        {/* link */}
        <div className="flex gap-20 mr-40 pt-9 font-medium text-sm ">
          <a href="#" className="text-black">
            Company
          </a>
          <a href="#" className="text-black">
            Contact
          </a>
          <button className="bg-white border  border-cyan-400 text-blue-300 mb-5 px-10 py-2">
            LOGIN
          </button>
        </div>
      </nav>
      {/* hero sec */}
      <section className="bg-blue-200 w-1,440 h-140 text-black flex-col flex justify-center items-center font-medium pt-70 mb-50">
        <h1>
          A powerful online engagement tool <br /> that’s intuitive and simple
          to use.
        </h1>
        <p className="text-gray-700">
          With stellar one-click reports and unmatched support, <br /> see how
          Circle will make a difference in your business.
        </p>
        <button className="border-b border-blue-600 bg-blue-400 w-45 py-3 my-8 ">
          Get started free
        </button>
        <div>
          <img src="/src/assets/Mask-group.png" alt="hero-section-image" />
        </div>
      </section>

      {/* second sec */}
      <section className="w-1,140 h-70 text-black flex justify-center items-center flex-col ">
        <h3>Trusted by 100,000+ customers in 90+ countries</h3>
        <div className=" flex justify-center items-center  mt-10 h-15 gap-5">
          <img src="/src/assets/image-14.png" alt="compony-Name" />

          <img src="/src/assets/image-16.png" alt="compony-Name" />

          <img src="/src/assets/image-15.png" alt="compony-Name" />

          <img src="/src/assets/imag-17.png" alt="compony-Name" />

          <img src="/src/assets/image-18.png" alt="compony-Name" />

          <img src="/src/assets/image-19.png" alt="compony-Name" />
        </div>

        <div className="flex  gap-10">
          <div className="flex gap-1">
            <span className="tl text-blue-400">18281 </span>
            <p> signed up last month</p>
          </div>

          <div className="flex gap-1">
            <span className="tl text-blue-400">GDPR</span>
            <p> -&</p>
            <span className="tl text-blue-300">CCPA</span>
            <p>-ready</p>
          </div>

          <div className="flex gap-1">
            <span className="tl text-blue-400">Leader@G2</span>
            <p>Summer</p>
          </div>
        </div>
      </section>

      {/* third section */}
      <section className=" w-380 h-150 pt-6">
        <div className="flex justify-center items-center text-black  gap-50 ">
          <div className="text-[20px]">
            <p className="text-[30px] font-medium">Tool built for people.</p>{" "}
            <br />
            <p>
              Whether you want to edit your Google Docs, <br /> resolve Jira
              issues, or collaborate over Zoom. <br /> <br />
              Circle has 100+ integrations with tools you <br /> already use and
              love.
            </p>
            <button className="border-b border-blue-600 bg-blue-400 w-45 py-3 my-8 ">
              Get started free
            </button>
          </div>
          <div>
            <img src="/src/assets/image-40.png" alt="section-image" />
          </div>
        </div>
      </section>


{/* third section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12 w-full flex flex-col items-center">
          <span className="text-cyan-400 text-[10px] font-bold tracking-[0.2em] uppercase border border-cyan-100 px-2 py-1 rounded">
            Awards
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-4 max-w-2xl leading-tight text-gray-900">
            An <span className="text-black">award winning</span> platform,
            <span className="font-bold">loved by customers.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-orange-50 p-10 rounded-lg flex flex-col items-center text-center shadow-sm">
            <img
              src="/src/assets/image-23.png"
              alt="badge"
              className="h-24 mb-4"
            />
            <p className="font-semibold text-gray-800">
              Market leader across 18 categories
            </p>
          </div>

          <div className="bg-pink-50 p-10 rounded-lg flex flex-col items-center text-center shadow-sm">
            <img
              src="/src/assets/image-26.png"
              alt="badge"
              className="h-24 mb-4"
            />
            <p className="font-semibold text-gray-800">
              Most loved SaaS tool in 2021
            </p>
          </div>

          <div className="bg-cyan-50 p-10 rounded-lg flex flex-col items-center text-center shadow-sm">
            <img
              src="/src/assets/image-27.png"
              alt="badge"
              className="h-24 mb-4"
            />
            <p className="font-semibold text-gray-800">
              Category leader in 2022
            </p>
          </div>

          <div className="bg-orange-50 p-10 rounded-lg flex flex-col items-center text-center shadow-sm">
            <img
              src="/src/assets/image-31.png"
              alt="badge"
              className="h-24 mb-4"
            />
            <p className="font-semibold text-gray-800">
              Market leader across 18 categories
            </p>
          </div>

          <div className="bg-pink-50 p-10 rounded-lg flex flex-col items-center text-center shadow-sm">
            <img
              src="/src/assets/image-32.png"
              alt="badge"
              className="h-24 mb-4"
            />
            <p className="font-semibold text-gray-800">
              Most loved SaaS tool in 2021
            </p>
          </div>

          <div className="bg-cyan-50 p-10 rounded-lg flex flex-col items-center text-center shadow-sm">
            <img
              src="/src/assets/Vector.png"
              alt="badge"
              className="h-24 mb-4"
            />
            <p className="font-semibold text-gray-800">
              Category leader in 2022
            </p>
          </div>
        </div>

      
{/* Last Section before Footer - Iska mt-0 aur mb-0 gap khatam kar dega */}
      <section className="w-full mt-0 mb-0 py-10 bg-white"> 
        <p className="text-black text-center text-xl md:text-2xl font-semibold mb-6">
          Easy for beginners. Powerful for experts.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center text-black gap-12 px-10">
          <div className="max-w-md">
            <p className="text-[28px] font-bold text-gray-900 leading-tight mb-2">Create</p>
            <p className="font-bold mb-4">Advanced research software</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Ask the right questions and get the answers you need with the most secure and collaborative survey platform on the market featuring powerful logic, sophisticated analytics, and built-in automation and integration.
            </p>
            <button className="bg-blue-500 text-white font-medium px-8 py-3 mt-6 rounded-md hover:bg-blue-600 transition">
              Get started free
            </button>
          </div>
          <div className="max-w-lg">
            <img 
              src="/src/assets/last.png" 
              alt="section-image" 
              className="w-full h-auto rounded-lg shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Footer - Is par mt-0 lagaya hai taake upar wale section ke sath chipak jaye */}
  {/* 1. Yahan awards wala main container band ho raha hai */}
      </div> 

      {/* 2. Footer ab container se bahar hai, is liye ye poori screen cover karega */}
      <footer className="bg-[#1a1a1a] w-full py-16 mt-0 block">
        {/* Is div ko max-w-full diya hai taake content phail jaye */}
        <div className="max-w-full mx-auto px-10 md:px-20">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
            <div className="flex flex-col items-start">
               <div className="bg-cyan-400 text-black font-bold p-4 rounded-lg w-40 text-center text-[11px] leading-tight">
                Made with ❤️ in San Francisco
              </div>
            </div>

            {/* Links Columns */}
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg text-white">Products</h4>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-white hover:text-cyan-400">Delta</a>
                <a href="#" className="text-white hover:text-cyan-400">Sigma</a>
                <a href="#" className="text-white hover:text-cyan-400">Zeta</a>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg text-white">Resources</h4>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-white hover:text-cyan-400">Help</a>
                <a href="#" className="text-white hover:text-cyan-400">Webinars</a>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg text-white">Company</h4>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-white hover:text-cyan-400">About Us</a>
                <a href="#" className="text-white hover:text-cyan-400">Contact</a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 text-[13px] gap-6">
            <p className="text-gray-400">© 2026 Circle. All rights reserved.</p>
            <div className="flex gap-8">
              <span className="text-white hover:text-cyan-400 cursor-pointer">LinkedIn</span>
              <span className="text-white hover:text-cyan-400 cursor-pointer">Twitter</span>
            </div>
          </div>
        </div>
      </footer>
    {/* Ye last div hai jo App component ko band karta hai */}
    </div>
  );
}

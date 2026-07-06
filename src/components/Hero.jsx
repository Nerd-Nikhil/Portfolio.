import React from "react";

const Hero = () => {
  return (
    
    <div id="home" className="min-h-screen py-12 px-6 md:px-20 lg:px-32 font-[Poppins] flex flex-col md:flex-row items-center justify-center md:justify-between gap-12 lg:gap-20 max-w-7xl mx-auto">
      
      
      <div className="flex flex-col gap-6 md:gap-8 flex-1 text-center md:text-left order-2 md:order-1">
        <div>
          <h2 className="text-[#4e535a] text-[20px] md:text-[24px] lg:text-[28px] font-medium mb-2">
            Hey, I'm Nikhil
          </h2>
          
          <h1 className="text-[#24262f] tracking-tight font-bold text-[42px] sm:text-[54px] md:text-[64px] lg:text-[80px] leading-[1.1]">
            <span className="text-[#6e06f2]">Full</span>stack Developer
          </h1>
        </div>
        
        <div>
          
          <p className="text-[#4e535a] text-base md:text-lg lg:text-xl max-w-xl mx-auto md:mx-0 leading-relaxed">
            I'm a fullstack developer based in India. I'll help you build beautiful
            websites your users will love.
          </p>
        </div>

        
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-4">
          <a href="https://www.linkedin.com/in/nikhil-kumar-57b161199/" className="px-6 py-3.5 md:px-8 md:py-4 rounded-xl text-white bg-[#6e06f2] font-semibold text-sm md:text-base shadow-lg shadow-purple-200 hover:bg-[#5b05cc] hover:shadow-xl transition-all duration-300 cursor-pointer">
            Get In Touch
          </a>
          <a href="#projects" className="px-6 py-3.5 md:px-8 md:py-4 border border-gray-300 rounded-xl text-[#24262f] font-semibold text-sm md:text-base hover:bg-gray-100 transition-all duration-300 cursor-pointer">
            Browse Projects
          </a>
        </div>
      </div>

      
      <div className="flex-1 flex justify-center items-center order-1 md:order-2 w-full">
        <div className="relative w-65 h-65 sm:w-[320px] sm:h-80 md:w-95 md:h-95 lg:w-110 lg:h-110 rounded-full p-3 bg-linear-to-tr from-purple-100 to-transparent shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer">
          <img 
            src="img.jpg" 
            alt="Nikhil Portfolio"
            className="w-full h-full object-cover rounded-full border-4 border-white shadow-inner"
          />
        </div>
      </div>

    </div>
  );
};

export default Hero;
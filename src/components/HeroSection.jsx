import React from "react";

export default function HeroSection() {
  return (
    <section className="w-full bg-white py-6 md:py-10 overflow-hidden font-mona">
      <div className="flex flex-row items-stretch w-full max-w-[1520px] mx-auto gap-2 md:gap-4 px-2 md:px-0">
        
        <div className="hidden md:block md:w-[10%] h-[500px] shrink-0 relative">
          <img
            src="/images/image19.png"
            alt="left pet"
            className="w-full h-full object-cover rounded-tr-[40px] rounded-br-[40px]"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2">
            <img src="/images/Group 239.png" alt="previous" className="w-10 h-10 rotate-180" />
          </button>
        </div>

        <div className="flex-1 relative h-[400px] sm:h-[450px] md:h-[500px] rounded-[30px] md:rounded-[40px] overflow-hidden flex items-center px-6 sm:px-12 md:px-20">
          
          <div className="absolute inset-0 w-full h-full">
            <img
              src="/images/Mask group.png"
              alt="center pet"
              className="w-full h-full object-cover object-right"
            />
          </div>

          <div className="relative z-10 w-full max-w-2xl">
            <h3 className="text-[#261000] text-lg sm:text-xl md:text-[40px] font-semibold mb-2 md:mb-6">
              Furrmaa Pet Care
            </h3>
            
            <div className="max-w-[650px] mb-4 md:mb-6">
              <h2 className="text-[#261000] text-[32px] sm:text-[40px] md:text-[50px] font-extrabold leading-[1.1]">
                Everything Your Pet Needs. <br className="hidden sm:block" />
                One Caring Platform.
              </h2>
            </div>

            <p className="text-sm md:text-[18px] text-[#1F2E46] opacity-90 mb-6 md:mb-10 max-w-[280px] sm:max-w-md font-medium ">
              Smart pet care for dogs and cats — shop essentials, train better, stay healthy, 
              connect socially, and get help when it matters most.
            </p>

            <button className="bg-white text-[#1F2E46] px-8 py-3 md:py-4 rounded-full text-sm md:text-[18px] font-bold shadow-md hover:shadow-lg">
              SHOP NOW →
            </button>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
            <div className="flex items-center gap-1.5 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <span className="w-2 h-2 rounded-full bg-[#1F2E46]"></span>
              {[...Array(6)].map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-white"></span>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden md:block md:w-[10%] h-[500px] shrink-0 relative">
          <img
            src="/images/image 20.png"
            alt="right pet"
            className="w-full h-full object-cover rounded-tl-[40px] rounded-bl-[40px]"
          />
          <button className="absolute left-4 top-1/2 -translate-y-1/2">
            <img src="/images/Group 238.png" alt="next" className="w-10 h-10" />
          </button>
        </div>

      </div>
    </section>
  );
}
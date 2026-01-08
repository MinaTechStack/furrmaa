import React from 'react';

export default function Wellness() {
    const categories = [
        { name: "Kidney Care", img: "/images/Kidney Care.png" },
        { name: "Dewormer", img: "/images/Dewormer.png" },
        { name: "Tick & Fleas", img: "/images/Tick & Fleas.png" },
        { name: "Joint Care", img: "/images/Joint Care.png" },
        { name: "Cardiac Care", img: "/images/Cardiac Care.png" },
        { name: "Liver Care", img: "/images/Liver Care.png" },
        { name: "Beds & Mats", img: "/images/bed.png" },
        { name: "Travel", img: "/images/Travel.png" },
    ];

    return (
        <div className="w-full flex font-mona flex-col items-center py-10 px-4 md:px-0 font-mona bg-white">

            <div className="text-center mb-12">
                <h2 className='font-bold font-mona text-[#0E0E0E] text-[36px] md:text-[48px]'>
                  All Round Wellness
                </h2>
            </div>

            <div className="relative w-full max-w-[1520px] flex items-center justify-center px-4 md:px-8">

                <button className="absolute left-0 md:left-4 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#E5E7EB] rounded-full hover:bg-gray-300 transition-colors">
                    <span className="text-xl text-gray-600">{"<"}</span>
                </button>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-3 max-w-[1300px]">
                    {categories.map((item, index) => (
                        <div key={index} className="flex flex-col items-center group">
                            <div className="w-full h-[180px] aspect-square bg-[#EBF3FF] rounded-[24px] md:rounded-[28px] flex items-center justify-center p-4 md:p-6">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <span className="mt-4 opacity-80 text-[#1F2E46] text-[16px] md:text-[18px] font-normal">
                                {item.name}
                            </span>

                        </div>
                    ))}
                </div>

                {/* Right Arrow Icon */}
                <button className="absolute right-0 md:right-4 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#E5E7EB] rounded-full hover:bg-gray-300 transition-colors">
                    <span className="text-xl text-gray-600">{">"}</span>
                </button>
            </div>
        </div>
    );
}
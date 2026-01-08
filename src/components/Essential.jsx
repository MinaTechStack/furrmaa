import React from 'react';

export default function Essential() {
    const categories = [
        { name: "Food", img: "/images/food.png" },
        { name: "Treats", img: "/images/Treats.png" },
        { name: "Diet", img: "/images/Diet.png" },
        { name: "Supplements", img: "/images/Supplements.png" },
        { name: "Toys", img: "/images/toys.png" },
        { name: "Grooming", img: "/images/Grooming.png" },
        { name: "Walk", img: "/images/Walk.png" },
        { name: "Feeders", img: "/images/Feeders.png" },
    ];

    return (
        <div className="w-full flex font-mona flex-col items-center py-10 px-4 md:px-0 font-mona bg-white">

            <div className="bg-[#F8F9FB] border border-[#D9DCE2] w-full max-w-[500px] h-[70px] md:h-[80px] rounded-full px-2 py-2 flex gap-2 mb-10 shadow-sm">
                <button className="bg-[#1F2E46] flex-1 text-white rounded-full h-full flex items-center justify-center gap-3 shadow-md">
                    <img src="/images/dogface.png" alt="dog" className='w-6 h-6 md:w-7 md:h-7 object-contain' />
                    <span className="text-[16px] md:text-[18px] font-bold">Dog Essentials</span>
                </button>
                <button className="bg-transparent flex-1 text-[#667085] rounded-full h-full flex items-center justify-center gap-3">
                    <img src="/images/catface.png" alt="cat" className='w-6 h-6 md:w-7 md:h-7 object-contain opacity-60' />
                    <span className="text-[16px] md:text-[18px] font-bold">Cat Essentials</span>
                </button>
            </div>

            <div className="text-center mb-12">
                <h2 className='font-bold font-mona text-[#0E0E0E] text-[36px] md:text-[48px]'>
                    Everyday Essentials
                </h2>
            </div>

            <div className="relative w-full max-w-[1520px] flex items-center justify-center px-4 md:px-8">

                {/* Left Arrow Icon */}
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

                <button className="absolute right-0 md:right-4 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#E5E7EB] rounded-full hover:bg-gray-300 transition-colors">
                    <span className="text-xl text-gray-600">{">"}</span>
                </button>
            </div>
        </div>
    );
}
import React from 'react'

export default function Careabout() {
    return (
        <section className="w-full bg-gray-50 py-10">
            <div className="max-w-7xl lg:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col xl:flex-row items-center justify-center gap-6">

                    <div className="w-full xl:w-[740px] aspect-[740/400] rounded-[12px] overflow-hidden shadow-sm bg-white">
                        <img
                            src="/images/image 9.png"
                            alt="Care about left"
                            className="w-full h-full object-fill"
                        />
                    </div>

                    <div className="w-full xl:w-[740px] aspect-[740/400] rounded-[12px] overflow-hidden shadow-sm bg-white">
                        <img
                            src="/images/image 10.png"
                            alt="Care about right"
                            className="w-full h-full object-fill"
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}
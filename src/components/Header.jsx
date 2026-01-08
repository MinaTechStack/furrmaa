import React from 'react'

export default function HeaderUI() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl lg:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 py-3">

          {/* Left: Logo and title */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-3 md:w-[254px] h-[60px] flex-shrink-0">
              <div className="w-10 h-10 md:w-[61px] md:h-[60px] flex items-center justify-center shadow-md rounded-full overflow-hidden bg-white">
                <img src="/images/furmalogo.png" alt="Furrmaa logo" className="w-full h-full object-contain" />
              </div>
              <div className="hidden sm:block">
                <div className="text-lg font-semibold text-[#1F2E46]">FURRMAA</div>
                <div className="text-[10px] text-[#1F2E46]">WHERE EVERY TAIL FEELS AT HOME</div>
              </div>
            </div>

            {/* small-screen quick actions */}
            <div className="md:hidden flex items-center gap-2">
              <button className="text-sm text-gray-700">Login</button>
              <button className="bg-[#1F2E46] text-white px-3 py-1 rounded-md text-sm">App</button>
            </div>
          </div>

          {/* Center: Search */}
          <div className="w-full md:flex-1 md:px-6 mt-3 md:mt-0">
            <div className="mx-auto w-full max-w-[400px]">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search food, toys, meds & more..."
                  className="w-full h-11 md:h-[50px] rounded-full pl-10 md:pl-12 pr-12 text-sm md:text-[13px] shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <img
                  src="/images/search-normal.jpg"
                  alt="search"
                  className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-[24px] md:h-[24px] object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex flex-wrap md:flex-nowrap items-center gap-3 mt-3 md:mt-0 justify-end w-full md:w-auto">
            <div className="flex items-center gap-2 border border-[#D9DCE2] rounded-full min-w-[304px] p-3 flex-shrink-0">
              <img src="/images/Group230.png" alt="ai" className="w-6 h-6 md:w-[24px] md:h-[24px]" />
              <div className="text-sm text-[#1F2E46] truncate">Furrmaa Pet AI Chat</div>
              <img src="/images/Premium.jpg" alt="premium" className="w-9 h-5 md:w-[75px] ml-2 object-contain" />
            </div>

            {/* Login/Register with Profile Pic */}
            <button className="flex items-center text-sm text-gray-700 border-[1px] rounded-2xl border-[#D9DCE2] pt-[13px] pr-[20px] pb-[13px] pl-[4px] md:w-[176px] flex-shrink-0">
              <img
                src="/images/profile.jpg"
                alt="profile"
                className="w-6 h-6 md:w-[24] md:h-[24] rounded-full object-cover ml-3 mr-3"
              />
              Login/Register
            </button>

            <div className="flex items-center text-sm text-[#1F2E46] border-[#D9DCE2] border-[1px] p-3 rounded-2xl flex-shrink-0 gap-2">
              <img src="/images/cart.jpg" alt="cart" className="w-6 h-6 md:w-[24] md:h-[24] rounded-full object-cover ml-3 mr-3" />
              Cart (0)
            </div>

            <button className="bg-[#1F2E46] flex md:w-[178px] relative hover:bg-gray-800 text-white px-3 py-2 rounded-md text-sm flex-shrink-0">
              <img
                src="/images/download.png"
                alt="profile"
                className="w-6 h-6 md:w-[24] md:h-[24] rounded-full object-cover ml-3 mr-3"
              />
              Download App
            </button>
          </div>
        </div>
      </div>


      <nav className="border-t border-b border-[#D9DCE2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="
        flex items-center
        gap-5 sm:gap-6 lg:gap-8
        h-[60px] sm:h-[70px]
        overflow-x-auto lg:overflow-x-visible
        justify-start lg:justify-center
      "
          >
            {/* ITEM */}
            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/Subtract.png" className="w-4 h-4 sm:w-[17px] sm:h-[20px]" />
              <span>Shop</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/Vector.png" className="w-4 h-4 sm:w-[16px] sm:h-[20px]" />
              <span>Food</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/Union.png" className="w-4 h-4 sm:w-[22px] sm:h-[16px]" />
              <span>Medicine</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/newUnion.png" className="w-4 h-4 sm:w-[20px] sm:h-[20px]" />
              <span>Toys</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/Union2.png" className="w-4 h-4 sm:w-[20px] sm:h-[20px]" />
              <span>Accessories</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/Vector1.png" className="w-4 h-4 sm:w-[20px] sm:h-[20px]" />
              <span>Groomings</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/Vector2.png" className="w-4 h-4 sm:w-[17px] sm:h-[22px]" />
              <span>Supplements</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/pet.png" className="w-4 h-4 sm:w-[15px] sm:h-[12px]" />
              <span>Pet Training</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/Vector3.png" className="w-4 h-4 sm:w-[20px] sm:h-[20px]" />
              <span>Vet Services</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/lovely.png" className="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
              <span>Hope</span>
            </a>

            <a className="flex items-center gap-2 text-[14px] sm:text-[15px] whitespace-nowrap text-[#1F2E46]">
              <img src="/images/calendar-2.png" className="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
              <span>Pet Events</span>
            </a>
          </div>
        </div>
      </nav>


    </header>
  )
}

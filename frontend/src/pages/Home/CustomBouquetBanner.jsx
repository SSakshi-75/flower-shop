import React from "react";
import { Link } from "react-router-dom";
import threeBouquetsImg from "../../assets/three-bouquets-trio.png";

const CustomBouquetBanner = () => {
  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="w-full px-3 sm:px-6 lg:px-10">
        <div className="relative rounded-3xl bg-[#FBEAF0] overflow-hidden border border-[#E05A84]/20 shadow-sm flex flex-col lg:flex-row items-center justify-between lg:h-[430px] px-6 sm:px-10 lg:px-14">
          {/* Left Content */}
          <div className="lg:w-[44%] relative z-10 flex flex-col justify-center py-10 lg:py-10 text-center lg:text-left">
            <span className="inline-block text-[10px] font-bold tracking-[2.5px] uppercase text-[#C89B4B] mb-2.5">
              Special Offer · Bespoke Gifting
            </span>

            <h2 className="font-serif text-3xl sm:text-[38px] font-bold text-[#3D162C] leading-[1.15] mb-3.5">
              Design Your Own{" "}
              <span className="italic font-normal text-[#E05A84]">
                Dream Bouquet
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-[#6B4E5C] leading-6 max-w-md mx-auto lg:mx-0 mb-7">
              Delight your loved ones even from afar. Choose your blooms,
              velvet wrap, and a handwritten note — delivered fresh in 2 hours.
            </p>

            <div>
              <Link
                to="/custom-bouquet"
                className="inline-flex items-center gap-2.5 bg-[#E05A84] text-white px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-[#3D162C] transition-all duration-300 shadow-md"
              >
                Choose Bouquet
                <span>→</span>
              </Link>
            </div>

            <p className="font-editorial italic text-sm text-[#3D162C]/75 mt-4">
              “Fresh flowers are always a good idea ♡”
            </p>
          </div>

          {/* Right Side: Single Wide Transparent PNG of 3 Big Bouquets */}
          <div className="lg:w-[56%] relative h-[280px] sm:h-[360px] lg:h-full flex items-center justify-center lg:justify-end py-3">
            <img
              src={threeBouquetsImg}
              alt="Three luxury hand-tied floral bouquets"
              loading="lazy"
              className="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomBouquetBanner;

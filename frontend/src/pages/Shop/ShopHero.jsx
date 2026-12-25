import React from "react";
import pageHeroBanner from "../../assets/page-hero-banner-light.jpg";

const ShopHero = () => {
  return (
    <section className="relative bg-[#FFF6F8] text-[#3D162C] py-14 sm:py-16 lg:py-20 overflow-hidden border-b border-[#F3D5DF]">
      <img
        src={pageHeroBanner}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-white/75 sm:bg-white/45 md:bg-transparent"></div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10 text-center">
        <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 rounded-full bg-white/90 border border-[#C89B4B]/50 text-[#3D162C] text-[10px] sm:text-xs font-bold tracking-[2px] uppercase mb-4 sm:mb-5 shadow-sm">
          ✿ Bloomify Boutique
        </span>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-5">
          Explore Our Fresh{" "}
          <span className="italic font-normal text-[#E05A84]">Floral Shop</span>
        </h1>

        <p className="text-[#593F4B] text-xs sm:text-sm md:text-base leading-6 sm:leading-7 max-w-xl mx-auto mb-6 sm:mb-8">
          Handcrafted rose bags, velvet bouquets, pastel tulips, and luxury gift
          boxes — freshly arranged and delivered straight to your doorstep.
        </p>

        <div className="inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs font-semibold text-[#3D162C]">
          <span className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 border border-[#C89B4B]/40 shadow-sm">
            Free Delivery Above ₹999
          </span>
          <span className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 border border-[#C89B4B]/40 shadow-sm">
            Same-Day Delivery Available
          </span>
          <span className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 border border-[#C89B4B]/40 shadow-sm">
            100% Farm-Fresh Blooms
          </span>
        </div>
      </div>
    </section>
  );
};

export default ShopHero;

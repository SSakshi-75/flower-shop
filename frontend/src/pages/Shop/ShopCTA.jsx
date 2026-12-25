import React from "react";

const ShopCTA = () => {
  return (
    <section className="bg-[#FFF9F7] py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="bg-[#3D162C] text-white rounded-[32px] p-10 sm:p-16 text-center relative overflow-hidden border-2 border-[#C89B4B]/50 shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
              Need Something Unique?
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold mt-3 mb-5">
              Can't Find The Exact <span className="italic text-[#F9D9E2]">Bouquet?</span>
            </h2>
            <p className="text-sm sm:text-base text-[#E9DCE1] leading-7 mb-8">
              Build your own custom bouquet with your favourite flowers, wrapping style, satin ribbon, and a handwritten note.
            </p>
            <a
              href="/custom-bouquet"
              className="inline-flex items-center gap-3 bg-[#E05A84] text-white px-9 py-4 rounded-full text-sm font-bold tracking-wide hover:bg-[#C89B4B] transition-all duration-300 shadow-lg"
            >
              Create Custom Bouquet →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopCTA;
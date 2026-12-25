import React from "react";

const CategoriesCTA = () => {
  return (
    <section className="bg-[#FFF9F7] pb-20 pt-4">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="bg-[#3D162C] text-white rounded-[32px] p-10 sm:p-16 text-center border-2 border-[#C89B4B]/50 shadow-xl">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Bespoke Florals
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold mt-3 mb-5">
            Want To Mix & Match <span className="italic text-[#F9D9E2]">Your Own?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#E9DCE1] leading-7 max-w-2xl mx-auto mb-8">
            Create a personalized bouquet by choosing your favourite stems, wrapping paper, ribbon color, and keepsake note card.
          </p>
          <a
            href="/custom-bouquet"
            className="inline-flex items-center gap-3 bg-[#E05A84] text-white px-9 py-4 rounded-full text-sm font-bold tracking-wide hover:bg-[#C89B4B] transition-all duration-300 shadow-lg"
          >
            Build Custom Bouquet →
          </a>
        </div>
      </div>
    </section>
  );
};

export default CategoriesCTA;
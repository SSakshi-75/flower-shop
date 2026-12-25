import React from "react";

const SeasonalHighlights = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 bg-[#FFF9F7] rounded-[32px] p-8 sm:p-12 border border-[#C89B4B]/30 shadow-sm">
          <div className="h-80 sm:h-96 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=900&q=85"
              alt="Seasonal limited edition bouquet"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#F9D9E2] text-[#3D162C] text-xs font-bold tracking-[2px] uppercase mb-5">
              ✿ Limited Season Edit
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3D162C] leading-tight mb-5">
              The Winter Velvet &{" "}
              <span className="italic text-[#E05A84]">Blush Collection</span>
            </h2>
            <p className="text-sm sm:text-base text-[#6B4E5C] leading-8 mb-8">
              Discover our seasonal hand-tied bouquets blending deep plum foliage,
              blush garden roses, and champagne gold satin ribbons—crafted in limited numbers each week.
            </p>
            <a
              href="/shop"
              className="inline-flex items-center gap-3 bg-[#3D162C] text-white px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:bg-[#E05A84] transition-all duration-300 shadow-md"
            >
              Shop Seasonal Edit →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeasonalHighlights;
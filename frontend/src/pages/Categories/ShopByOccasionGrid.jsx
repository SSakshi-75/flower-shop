import React from "react";

const occasions = [
  { title: "Birthdays", emoji: "🎂", desc: "Cheerful bouquets for their special day" },
  { title: "Anniversaries", emoji: "💍", desc: "Deep velvet roses for lasting love" },
  { title: "Weddings", emoji: "💐", desc: "Dreamy blush & gold arrangements" },
  { title: "Congratulations", emoji: "🎉", desc: "Celebrate big wins with fresh blooms" },
  { title: "Thank You", emoji: "🌸", desc: "Thoughtful flowers that show gratitude" },
  { title: "Just Because", emoji: "✨", desc: "Brighten someone's ordinary day" },
];

const ShopByOccasionGrid = () => {
  return (
    <section className="bg-[#F9D9E2]/35 py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Special Moments
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D162C] mt-2">
            Shop By <span className="italic text-[#E05A84]">Occasion</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {occasions.map((occ) => (
            <a
              key={occ.title}
              href="/shop"
              className="group bg-white p-7 rounded-3xl border border-[#C89B4B]/30 hover:border-[#E05A84] shadow-sm hover:shadow-xl transition-all duration-300 flex items-center gap-5"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F9D9E2] flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                {occ.emoji}
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#3D162C] group-hover:text-[#E05A84] transition">
                  {occ.title}
                </h3>
                <p className="text-xs text-[#6B4E5C] mt-1 leading-5">{occ.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByOccasionGrid;
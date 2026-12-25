import React from "react";

const combos = [
  {
    id: 1,
    title: "Rose Bag + Belgian Chocolates",
    price: "₹2,199",
    desc: "Our signature blush rose tote paired with artisan truffle chocolates and a gold-foiled card.",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 2,
    title: "Pastel Tulips + Scented Candle",
    price: "₹2,499",
    desc: "Fresh soft pink tulips with a hand-poured vanilla rose soy wax candle in a keepsake box.",
    image: "https://plus.unsplash.com/premium_photo-1674502312436-fe0d277118fe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

const FeaturedCombos = () => {
  return (
    <section className="bg-white py-20 border-y border-[#F9D9E2]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Curated Gift Sets
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D162C] mt-2">
            Luxury <span className="italic text-[#E05A84]">Gift Combos</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {combos.map((combo) => (
            <div
              key={combo.id}
              className="grid grid-cols-1 sm:grid-cols-2 bg-[#FFF9F7] rounded-3xl overflow-hidden border border-[#C89B4B]/30 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="h-64 sm:h-auto overflow-hidden">
                <img
                  src={combo.image}
                  alt={combo.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-8 flex flex-col justify-center">
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#C89B4B] mb-2">
                  Special Combo
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#3D162C] mb-3">
                  {combo.title}
                </h3>
                <p className="text-sm text-[#6B4E5C] leading-6 mb-5">
                  {combo.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-[#E05A84]">{combo.price}</span>
                  <button className="px-6 py-2.5 rounded-full bg-[#3D162C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#E05A84] transition">
                    Shop Combo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCombos;
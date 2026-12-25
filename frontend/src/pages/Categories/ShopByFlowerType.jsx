import React from "react";

const flowerTypes = [
  { name: "Roses", emoji: "🌹", desc: "Romantic & Timeless" },
  { name: "Tulips", emoji: "🌷", desc: "Soft & Elegant" },
  { name: "Lilies", emoji: "🤍", desc: "Fragrant & Graceful" },
  { name: "Sunflowers", emoji: "🌻", desc: "Bright & Cheerful" },
  { name: "Orchids", emoji: "🪻", desc: "Exotic & Luxury" },
  { name: "Baby's Breath", emoji: "✿", desc: "Airy & Delicate" },
];

const ShopByFlowerType = () => {
  return (
    <section className="bg-white py-20 border-y border-[#F9D9E2]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Pick Your Bloom
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3D162C] mt-2">
            Browse By <span className="italic text-[#E05A84]">Flower Type</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {flowerTypes.map((flower) => (
            <a
              key={flower.name}
              href="/shop"
              className="group bg-[#FFF9F7] border border-[#F9D9E2] rounded-3xl p-6 text-center hover:border-[#C89B4B] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-[#F9D9E2]/70 flex items-center justify-center text-3xl mb-4 group-hover:bg-[#3D162C] transition-colors duration-300">
                {flower.emoji}
              </div>
              <h3 className="font-serif text-lg font-bold text-[#3D162C] group-hover:text-[#E05A84] transition">
                {flower.name}
              </h3>
              <p className="text-[11px] text-[#6B4E5C] mt-1">{flower.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByFlowerType;
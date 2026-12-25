import React from "react";

const flowerOptions = [
  { id: "roses", name: "Velvet Roses", price: 699, emoji: "🌹", desc: "10 fresh long-stem roses" },
  { id: "tulips", name: "Pastel Tulips", price: 899, emoji: "🌷", desc: "8 soft imported tulips" },
  { id: "lilies", name: "White Lilies", price: 799, emoji: "🤍", desc: "6 fragrant oriental lilies" },
  { id: "mixed", name: "Seasonal Mix", price: 749, emoji: "💐", desc: "Curated daily fresh blooms" },
  { id: "sunflower", name: "Sunflowers", price: 599, emoji: "🌻", desc: "5 bright golden sunflowers" },
  { id: "babybreath", name: "Baby's Breath", price: 499, emoji: "✿", desc: "Cloudy delicate pink/white" },
];

const FlowerSelector = ({ selectedFlower, setSelectedFlower, size, setSize }) => {
  const sizes = [
    { id: "classic", label: "Classic", extra: 0, stems: "Standard Bunch" },
    { id: "grand", label: "Grand", extra: 400, stems: "1.5x Fuller" },
    { id: "luxury", label: "Luxury", extra: 800, stems: "Double Volume" },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F9D9E2] shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-8 h-8 rounded-full bg-[#3D162C] text-[#C89B4B] font-serif font-bold text-sm flex items-center justify-center">
          1
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3D162C]">
          Choose Your Flowers & Size
        </h2>
      </div>

      {/* Flower Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {flowerOptions.map((flower) => {
          const active = selectedFlower.id === flower.id;
          return (
            <button
              key={flower.id}
              type="button"
              onClick={() => setSelectedFlower(flower)}
              className={`text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                active
                  ? "border-[#E05A84] bg-[#FFF9F7] shadow-md"
                  : "border-[#F9D9E2] hover:border-[#C89B4B] bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl">{flower.emoji}</span>
                <span className="text-sm font-bold text-[#E05A84]">₹{flower.price}</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#3D162C]">{flower.name}</h3>
              <p className="text-xs text-[#6B4E5C] mt-1">{flower.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Size Selector */}
      <p className="text-xs font-bold uppercase tracking-widest text-[#C89B4B] mb-3">
        Select Bouquet Size
      </p>
      <div className="grid grid-cols-3 gap-3">
        {sizes.map((s) => {
          const active = size.id === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSize(s)}
              className={`p-3.5 rounded-2xl border-2 text-center transition-all duration-300 ${
                active
                  ? "bg-[#3D162C] text-white border-[#3D162C]"
                  : "bg-[#FFF9F7] text-[#3D162C] border-[#F9D9E2] hover:border-[#C89B4B]"
              }`}
            >
              <p className="font-serif text-base font-bold">{s.label}</p>
              <p className={`text-[11px] mt-0.5 ${active ? "text-[#F9D9E2]" : "text-[#6B4E5C]"}`}>
                {s.extra === 0 ? "Included" : `+₹${s.extra}`}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FlowerSelector;
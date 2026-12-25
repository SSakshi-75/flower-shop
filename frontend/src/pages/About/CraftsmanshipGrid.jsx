import React from "react";

const pillars = [
  {
    title: "Intentional Palette",
    desc: "Deep plum, rose pink, ivory, and gold ribbons balanced so every bouquet photographs and feels cohesive.",
    icon: "✿",
  },
  {
    title: "Morning Selection",
    desc: "Stems are inspected for tight buds, clean foliage, and natural vase life before entering our studio.",
    icon: "🌷",
  },
  {
    title: "Personal Touch",
    desc: "Every custom order can carry a complimentary handwritten note card for the person receiving it.",
    icon: "✉",
  },
];

const CraftsmanshipGrid = () => {
  return (
    <section className="bg-white py-20 border-y border-[#F9D9E2]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            What Guides Us
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#3D162C] mt-2">
            Crafted With <span className="italic text-[#E05A84]">Character</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-[#FFF9F7] rounded-3xl p-8 border border-[#F9D9E2] hover:border-[#C89B4B] hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#3D162C] text-[#C89B4B] flex items-center justify-center text-xl mb-5">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#3D162C] mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#6B4E5C] leading-7">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftsmanshipGrid;
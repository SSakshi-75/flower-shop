import React from "react";

const tips = [
  {
    step: "01",
    title: "Trim Stems Slightly",
    desc: "Cut 1 inch off the stems at a 45° angle before placing them in fresh water.",
  },
  {
    step: "02",
    title: "Refresh Water Daily",
    desc: "Use cool, clean water every 2 days to keep petals vibrant and fragrant longer.",
  },
  {
    step: "03",
    title: "Keep Away From Heat",
    desc: "Place your bouquet in a cool spot away from direct sunlight and AC vents.",
  },
];

const CareAndFreshness = () => {
  return (
    <section className="bg-[#F9D9E2]/35 py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Floral Care Guide
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3D162C] mt-2">
            Keep Your Blooms <span className="italic text-[#E05A84]">Fresh Longer</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip) => (
            <div
              key={tip.step}
              className="bg-white rounded-3xl p-8 border border-[#C89B4B]/30 shadow-sm text-center"
            >
              <span className="inline-flex w-12 h-12 rounded-full bg-[#3D162C] text-[#C89B4B] font-serif text-lg font-bold items-center justify-center mb-4">
                {tip.step}
              </span>
              <h3 className="font-serif text-xl font-bold text-[#3D162C] mb-2">
                {tip.title}
              </h3>
              <p className="text-sm text-[#6B4E5C] leading-7">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareAndFreshness;
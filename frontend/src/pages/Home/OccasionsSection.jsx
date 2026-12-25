import React from "react";
import {
  Cake,
  Heart,
  Flower2,
  Gift,
  Feather,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import occasionsFlowersImg from "../../assets/occasions-flowers-left.png";

const occasions = [
  {
    title: "Birthdays",
    Icon: Cake,
    desc: "Bright blooms to make their special day shine with joy.",
  },
  {
    title: "Anniversaries",
    Icon: Heart,
    desc: "Deep velvet roses crafted for timeless love and warmth.",
  },
  {
    title: "Weddings",
    Icon: Flower2,
    desc: "Dreamy blush and gold floral styling for grand celebrations.",
  },
  {
    title: "Thank You",
    Icon: Gift,
    desc: "Graceful hand-tied bouquets that speak heartfelt gratitude.",
  },
  {
    title: "Sympathy",
    Icon: Feather,
    desc: "Gentle white florals arranged with quiet care and serenity.",
  },
  {
    title: "Just Because",
    Icon: Sparkles,
    desc: "No reason needed to brighten someone's everyday moment.",
  },
];

const OccasionsSection = () => {
  return (
    <section className="relative bg-white overflow-hidden py-16 lg:py-24">
      {/* Left-Edge Transparent PNG Flowers with Soft Melt & Shadow */}
      <div className="relative lg:absolute lg:top-0 lg:left-0 lg:w-[46%] h-72 sm:h-88 lg:h-full pointer-events-none">
        <img
          src={occasionsFlowersImg}
          alt="Fresh white, blush and lilac floral arrangement"
          loading="lazy"
          className="w-full h-full object-contain object-left-top drop-shadow-[0_16px_26px_rgba(61,22,44,0.14)]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white via-white/70 to-transparent" />
      </div>

      {/* Right Editorial List */}
      <div className="max-w-[1320px] mx-auto px-6 lg:px-14 relative z-10">
        <div className="lg:ml-[42%] max-w-2xl pt-6 lg:pt-0">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Every Moment Matters
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#E05A84] mt-2 mb-9">
            Shop By{" "}
            <span className="text-[#3D162C] italic font-normal">Occasion</span>
          </h2>

          <ul className="space-y-6">
            {occasions.map((occ) => {
              const Icon = occ.Icon;
              return (
                <li key={occ.title}>
                  <a
                    href={`/shop?occasion=${occ.title.toLowerCase()}`}
                    className="group flex items-center justify-between gap-4 py-1 transition"
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E05A84] to-[#C89B4B] text-white flex items-center justify-center shrink-0 shadow-md group-hover:from-[#3D162C] group-hover:to-[#E05A84] group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </span>
                      <p className="text-base sm:text-lg text-[#4B3640] leading-relaxed">
                        <span className="font-serif text-lg sm:text-xl font-bold text-[#3D162C] group-hover:text-[#E05A84] transition-colors">
                          {occ.title}:
                        </span>{" "}
                        {occ.desc}
                      </p>
                    </div>

                    <ArrowRight className="w-5 h-5 text-[#C89B4B] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default OccasionsSection;

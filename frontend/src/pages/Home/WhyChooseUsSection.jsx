import React, { useState } from "react";
import { Sprout, Sparkles, Truck, PenTool, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import birthdayGiftsImg from "../../assets/birthday-gifts.jpg";

const features = [
  {
    number: "01",
    title: "Farm-Fresh Guarantee",
    tag: "Morning Harvest",
    Icon: Sprout,
    desc: "Sourced directly from boutique growers every morning for lasting fragrance and vibrant petals.",
  },
  {
    number: "02",
    title: "Luxury Gold Packaging",
    tag: "Signature Wrap",
    Icon: Sparkles,
    desc: "Each bouquet is thoughtfully wrapped in blush textured paper with our signature satin ribbon.",
  },
  {
    number: "03",
    title: "Express Same-Day Delivery",
    tag: "Under 2 Hours",
    Icon: Truck,
    desc: "Order before 4 PM for careful, temperature-safe doorstep delivery across the city.",
  },
  {
    number: "04",
    title: "Handwritten Note Cards",
    tag: "Gold-Foiled",
    Icon: PenTool,
    desc: "Add a personal message calligraphed on our ivory gold-foiled keepsake card.",
  },
];

const WhyChooseUsSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = features[activeIdx];

  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-14 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-[#F3D5DF]">
          <div>
            <span className="text-[11px] font-bold tracking-[3px] uppercase text-[#C89B4B]">
              ✿ The Bloomify Standard · 2026
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D162C] mt-2">
              Why Choose{" "}
              <span className="italic font-normal text-[#E05A84]">Bloomify</span>
            </h2>
          </div>

          <Link
            to="/about"
            className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-[#3D162C] border-b border-[#C89B4B] pb-1 hover:text-[#E05A84] hover:border-[#E05A84] transition"
          >
            Our Floral Craft
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 2026 Card-Free Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Botanical Feature */}
          <div className="lg:col-span-5 relative rounded-[36px] overflow-hidden min-h-[380px] lg:min-h-[470px] flex flex-col justify-end group">
            <img
              src={birthdayGiftsImg}
              alt="Bloomify luxury floral craft"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/80 via-[#3D162C]/20 to-transparent" />

            <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#3D162C] text-[11px] font-bold uppercase tracking-wider">
              ✦ {current.tag}
            </div>

            <div className="relative z-10 p-7 text-white">
              <span className="font-editorial italic text-2xl text-[#F9D9E2] block mb-1.5">
                {current.number} — {current.title}
              </span>
              <p className="text-xs sm:text-sm text-[#FFF9F7]/90 leading-relaxed">
                {current.desc}
              </p>
            </div>
          </div>

          {/* Right Staircase (Sidhi) Layout with Big Icons & Zero Card Boxes */}
          <div className="lg:col-span-7 space-y-6">
            {features.map((item, idx) => {
              const Icon = item.Icon;
              const isActive = idx === activeIdx;
              const indentClasses = [
                "",
                "sm:ml-8 lg:ml-10",
                "sm:ml-16 lg:ml-20",
                "sm:ml-24 lg:ml-28",
              ];
              return (
                <button
                  key={item.number}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative w-full text-left py-4 border-b border-[#F3D5DF] flex items-center justify-between gap-5 transition-all ${
                    indentClasses[idx] || ""
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                        isActive
                          ? "bg-gradient-to-br from-[#3D162C] to-[#E05A84] text-white scale-110 shadow-lg"
                          : "bg-[#FFF9F7] border border-[#F3D5DF] text-[#E05A84] group-hover:scale-105"
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </span>

                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-editorial italic text-xl font-bold transition-colors ${
                            isActive ? "text-[#E05A84]" : "text-[#C89B4B]"
                          }`}
                        >
                          {item.number}
                        </span>
                        <h3
                          className={`font-serif text-xl sm:text-2xl font-bold transition-colors ${
                            isActive
                              ? "text-[#E05A84]"
                              : "text-[#3D162C] group-hover:text-[#E05A84]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#6B4E5C] mt-1 leading-relaxed max-w-md">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Animated Active Underline */}
                  <span
                    className={`absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-[#E05A84] to-[#C89B4B] transition-all duration-500 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;

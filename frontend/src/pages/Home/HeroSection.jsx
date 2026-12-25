import React from "react";
import { Award, Camera, Gift } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative bg-white overflow-hidden border-b border-[#F3D5DF]">
      {/* Right Large Curved Circular Bouquet Visual */}
      <div className="relative lg:absolute lg:top-0 lg:right-0 lg:w-[44%] h-[360px] sm:h-[440px] lg:h-full pointer-events-none">
        <div className="w-full h-full lg:rounded-l-full overflow-hidden border-l-0 lg:border-l-4 border-[#C89B4B]/40 shadow-2xl bg-[#FFF9F7]">
          <img
            src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1100&q=85"
            alt="Bloomify luxury blush rose bouquet"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/20 via-transparent to-transparent lg:rounded-l-full" />
        </div>
      </div>

      {/* Left Editorial Content + Staggered Features */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
        <div className="lg:w-[52%] pt-28 pb-12 lg:pt-28 lg:pb-14 min-h-screen flex flex-col justify-center gap-14 lg:gap-16">
          <div>
            <span className="animate-bloom-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF9F7] border border-[#C89B4B]/40 text-[#3D162C] text-[11px] font-bold tracking-[2.5px] uppercase mb-6">
              <span className="text-[#E05A84]">✿</span>
              Flowers That Speak Your Heart
            </span>

            <h1 className="animate-bloom-up-delay-1 font-serif text-4xl sm:text-5xl lg:text-[64px] leading-[1.1] font-bold text-[#3D162C] mb-5">
              Luxury Blooms
              <br />
              Crafted With{" "}
              <span className="italic font-normal text-[#E05A84]">Grace.</span>
            </h1>

            <p className="animate-bloom-up-delay-2 text-[#6B4E5C] text-sm sm:text-base leading-7 max-w-md mb-8">
              Discover hand-tied floral bags, velvet rose bouquets, and bespoke
              arrangements designed to turn everyday moments into timeless
              memories.
            </p>

            {/* Buttons */}
            <div className="animate-bloom-up-delay-3 flex flex-wrap items-center gap-4">
              <a
                href="/shop"
                className="inline-flex items-center justify-center gap-2.5 bg-[#3D162C] text-white px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#E05A84] shadow-lg shadow-[#3D162C]/20 hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore Collection
                <span>→</span>
              </a>

              <a
                href="/custom-bouquet"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-[#C89B4B] text-[#3D162C] text-xs font-bold tracking-widest uppercase hover:bg-[#C89B4B] hover:text-white transition-all duration-300"
              >
                Customize Bouquet
              </a>
            </div>
          </div>

          {/* Clean 3-Column Trust Features */}
          <div className="mt-2 pt-8 border-t border-[#F3D5DF] grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-[#E05A84]" />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3D162C]">
                  100% Garden Fresh
                </h3>
                <p className="text-xs text-[#6B4E5C] mt-1 leading-relaxed">
                  Direct from growers every morning
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] flex items-center justify-center shrink-0">
                <Camera className="w-5 h-5 text-[#C89B4B]" />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3D162C]">
                  Same-Day Delivery
                </h3>
                <p className="text-xs text-[#6B4E5C] mt-1 leading-relaxed">
                  Photo preview &amp; doorstep care
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] flex items-center justify-center shrink-0">
                <Gift className="w-5 h-5 text-[#E05A84]" />
              </span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3D162C]">
                  4.9 ★ Happy Customers
                </h3>
                <p className="text-xs text-[#6B4E5C] mt-1 leading-relaxed">
                  Free gold-foiled gift note card
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

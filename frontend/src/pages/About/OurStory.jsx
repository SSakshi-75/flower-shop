import React from "react";

const OurStory = () => {
  return (
    <section className="bg-[#FFF9F7] py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Editorial Arch Image */}
          <div className="relative flex justify-center">
            <div className="absolute w-full max-w-md h-[430px] rounded-t-full border-2 border-[#C89B4B] -translate-x-3 -translate-y-3"></div>
            <div className="relative w-full max-w-md h-[430px] rounded-t-full rounded-b-3xl overflow-hidden border-[8px] border-white shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=85"
                alt="Bloomify floral studio story"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Story Content */}
          <div>
            <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
              How It Began
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#3D162C] leading-tight mt-2 mb-6">
              Turning Fresh Petals Into{" "}
              <span className="italic text-[#E05A84]">Living Memories</span>
            </h2>

            <p className="text-sm sm:text-base text-[#6B4E5C] leading-8 mb-5">
              Bloomify started with a simple belief: gifting flowers should feel just as memorable as the emotion behind them. Instead of rushed wrapping, we focus on sculptural silhouettes, soft blush tones, and gold accents.
            </p>

            <p className="text-sm sm:text-base text-[#6B4E5C] leading-8 mb-8">
              Every arrangement is prepared close to dispatch so stems arrive crisp, fragrant, and ready to brighten birthdays, anniversaries, weddings, or quiet thank-you notes.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#3D162C] text-white px-7 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#E05A84] transition"
              >
                Explore Shop →
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 border-2 border-[#C89B4B] text-[#3D162C] px-7 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C89B4B] hover:text-white transition"
              >
                Talk To Us
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;
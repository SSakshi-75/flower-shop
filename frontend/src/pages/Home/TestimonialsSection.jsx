import React from "react";

const reviews = [
  {
    name: "Ananya Sharma",
    city: "Lucknow",
    occasion: "Birthday Gift",
    text: "The blush rose tote bag looked even prettier in person! My mother was genuinely speechless on her birthday.",
  },
  {
    name: "Riya Verma",
    city: "Delhi",
    occasion: "Anniversary Surprise",
    text: "Packaging is super luxurious—the gold ribbon and fresh scent made it feel like a high-end boutique gift.",
  },
  {
    name: "Meera Nair",
    city: "Mumbai",
    occasion: "Same-Day Delivery",
    text: "Same-day delivery was right on time and every single tulip stayed fresh for almost a whole week.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="relative bg-[#FFF9F7] py-20 lg:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#F9D9E2]/45 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 w-80 h-80 rounded-full bg-[#C89B4B]/10 blur-3xl" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-white border border-[#C89B4B]/40 text-[11px] font-bold tracking-[3px] uppercase text-[#C89B4B]">
            ✿ Love Notes
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D162C] mt-3">
            Words From Our <span className="italic text-[#E05A84]">Customers</span>
          </h2>
          <p className="text-sm text-[#6B4E5C] mt-3">
            Real stories from heartfelt celebrations across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.name}
              className="group bg-white rounded-3xl p-8 border border-[#F9D9E2] shadow-sm hover:-translate-y-2 hover:border-[#C89B4B]/60 hover:shadow-2xl transition-all duration-500 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="text-[#C89B4B] text-base tracking-[4px]">
                    ★★★★★
                  </div>
                  <span className="font-editorial text-5xl leading-none text-[#F9D9E2] group-hover:text-[#C89B4B]/50 transition select-none">
                    “
                  </span>
                </div>

                <p className="font-editorial text-[#3D162C] text-xl sm:text-[22px] leading-relaxed italic font-medium mb-7">
                  “{rev.text}”
                </p>
              </div>

              <div className="border-t border-[#F9D9E2] pt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3D162C] to-[#E05A84] text-white font-serif font-bold flex items-center justify-center text-sm shrink-0">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#3D162C] leading-tight">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-[#9A818D]">{rev.city}</p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-[#FFF9F7] border border-[#F9D9E2] text-[10px] font-bold uppercase tracking-wider text-[#C89B4B]">
                  {rev.occasion}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

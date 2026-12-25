import React from "react";

const ContactCTA = () => {
  return (
    <section className="bg-[#FFF9F7] py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="bg-[#3D162C] text-white rounded-[32px] p-10 sm:p-16 text-center border-2 border-[#C89B4B]/50 shadow-xl">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Ready To Order?
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold mt-3 mb-5">
            Find A Bouquet They'll{" "}
            <span className="italic text-[#F9D9E2]">Never Forget</span>
          </h2>
          <p className="text-sm sm:text-base text-[#E9DCE1] leading-7 max-w-2xl mx-auto mb-8">
            Explore our ready-to-gift floral bags and velvet roses, or design a custom arrangement from scratch.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-[#E05A84] text-white px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:bg-[#C89B4B] transition"
            >
              Browse Shop →
            </a>
            <a
              href="/custom-bouquet"
              className="inline-flex items-center justify-center gap-2 border border-[#C89B4B] text-[#F9D9E2] px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:bg-white hover:text-[#3D162C] transition"
            >
              Custom Bouquet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
import React from "react";
import pageHeroBanner from "../../assets/page-hero-banner-light.jpg";

const ContactHero = () => {
  return (
    <section className="relative bg-[#FFF6F8] text-[#3D162C] py-14 sm:py-16 lg:py-20 overflow-hidden border-b border-[#F3D5DF]">
      <img
        src={pageHeroBanner}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-white/75 sm:bg-white/45 md:bg-transparent"></div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10 text-center">
        <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 rounded-full bg-white/90 border border-[#C89B4B]/50 text-[#3D162C] text-[10px] sm:text-xs font-bold tracking-[2px] uppercase mb-4 sm:mb-5 shadow-sm">
          ✿ We&apos;re Here To Help
        </span>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-5">
          Get In{" "}
          <span className="italic font-normal text-[#E05A84]">Touch</span>
        </h1>

        <p className="text-[#593F4B] text-xs sm:text-sm md:text-base leading-6 sm:leading-7 max-w-xl mx-auto">
          Have a question about a bouquet, wedding floral styling, or a same-day
          delivery? Write to us and our floral studio team will get back to you
          promptly.
        </p>
      </div>
    </section>
  );
};

export default ContactHero;

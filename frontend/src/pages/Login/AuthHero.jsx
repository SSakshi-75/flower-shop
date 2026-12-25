import React from "react";
import pageHeroBanner from "../../assets/page-hero-banner-light.jpg";

const AuthHero = ({ isRegister }) => {
  return (
    <section className="relative bg-[#FFF6F8] text-[#3D162C] py-12 sm:py-16 lg:py-20 overflow-hidden border-b border-[#F3D5DF]">
      <img
        src={pageHeroBanner}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-white/75 sm:bg-white/45 md:bg-transparent"></div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 relative z-10 text-center">
        <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 rounded-full bg-white/90 border border-[#C89B4B]/50 text-[#3D162C] text-[10px] sm:text-xs font-bold tracking-[2px] uppercase mb-4 shadow-sm">
          ✿ Bloomify Member Access
        </span>

        <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight mb-3">
          {isRegister ? (
            <>
              Create Your{" "}
              <span className="italic font-normal text-[#E05A84]">Account</span>
            </>
          ) : (
            <>
              Welcome{" "}
              <span className="italic font-normal text-[#E05A84]">Back</span>
            </>
          )}
        </h1>

        <p className="text-[#593F4B] text-xs sm:text-sm md:text-base max-w-xl mx-auto">
          Track bouquet deliveries, save favourite floral bags, and manage your
          custom gift notes in one place.
        </p>
      </div>
    </section>
  );
};

export default AuthHero;

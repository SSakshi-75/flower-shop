import React from "react";
import birthdayGiftsImg from "../../assets/birthday-gifts.jpg";
import weddingDayImg from "../../assets/wedding-day.jpg";

const CategorySection = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 space-y-16 lg:space-y-24">
        {/* Row 1: Birthday & Gifts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-[11px] font-semibold tracking-[3.5px] uppercase text-[#3D162C]/80">
              Introducing
            </span>
            <div className="w-10 h-[1px] bg-[#3D162C]/40 my-4" />

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D162C] leading-snug">
              Flowers for the{" "}
              <span className="italic font-normal text-[#7B4B62]">
                Birthday &amp; Gifts
              </span>
            </h2>

            <p className="text-sm text-[#6B4E5C] leading-7 mt-4">
              We&apos;re a boutique floral and design studio crafting bespoke
              arrangements. Everything is cut fresh to order, wrapped by hand,
              and delivered the same day within the city — with personal care.
            </p>

            <div className="mt-8 flex lg:justify-end">
              <a
                href="/shop"
                className="inline-block border border-[#3D162C] px-8 py-3 text-[11px] font-bold tracking-[2.5px] uppercase text-[#3D162C] hover:bg-[#3D162C] hover:text-white transition-all duration-300"
              >
                Shop Now
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden bg-[#FFF9F7] shadow-sm">
              <img
                src={birthdayGiftsImg}
                alt="Flowers for Birthday and Gifts"
                loading="lazy"
                className="w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Wedding Day */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="group relative overflow-hidden bg-[#FFF9F7] shadow-sm">
              <div className="pointer-events-none absolute inset-3 border border-white/75 z-10" />
              <img
                src={weddingDayImg}
                alt="Flowers for the Wedding Day"
                loading="lazy"
                className="w-full h-[320px] sm:h-[400px] lg:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col">
            <span className="text-[11px] font-semibold tracking-[3.5px] uppercase text-[#3D162C]/80">
              Introducing
            </span>
            <div className="w-10 h-[1px] bg-[#3D162C]/40 my-4" />

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D162C] leading-snug">
              Flowers for the{" "}
              <span className="italic font-normal text-[#7B4B62]">
                Wedding Day
              </span>
            </h2>

            <p className="text-sm text-[#6B4E5C] leading-7 mt-4">
              Weddings, table centrepieces, and bespoke bridal bouquets. Tell us
              the venue and your palette, and we&apos;ll curate what&apos;s
              loveliest in season — handcrafted exclusively for your celebration.
            </p>

            <div className="mt-8 flex lg:justify-end">
              <a
                href="/categories"
                className="inline-block border border-[#3D162C] px-8 py-3 text-[11px] font-bold tracking-[2.5px] uppercase text-[#3D162C] hover:bg-[#3D162C] hover:text-white transition-all duration-300"
              >
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;

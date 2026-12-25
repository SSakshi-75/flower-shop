import React from "react";

const perks = [
  "Instant order tracking & same-day delivery updates",
  "Saved recipient addresses & anniversary reminders",
  "Quick reorder for your favourite custom bouquets",
  "Priority seasonal drops & member gift offers",
];

const AuthBenefitsCard = () => {
  return (
    <div className="bg-[#3D162C] text-white rounded-3xl p-8 sm:p-10 border-2 border-[#C89B4B]/50 shadow-xl h-full flex flex-col justify-between">
      <div>
        <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
          Member Privileges
        </span>
        <h3 className="font-serif text-3xl sm:text-4xl font-bold mt-2 mb-4 leading-tight">
          Gifting Made{" "}
          <span className="italic text-[#F9D9E2]">Effortless</span>
        </h3>
        <p className="text-sm text-[#E9DCE1] leading-7 mb-8">
          Keep every special date organized so your blush wraps, velvet roses, and handwritten cards always arrive on time.
        </p>

        <div className="space-y-4 border-t border-white/15 pt-6 text-sm text-[#E9DCE1]">
          {perks.map((perk) => (
            <p key={perk} className="flex items-center gap-3.5">
              <span className="w-8 h-8 rounded-full bg-white/10 text-[#C89B4B] flex items-center justify-center shrink-0">
                ✿
              </span>
              {perk}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between gap-4">
        <span className="text-xs text-[#F9D9E2]">Flowers That Speak Your Heart</span>
        <a
          href="/shop"
          className="text-xs font-bold uppercase tracking-wider text-[#C89B4B] hover:text-white transition whitespace-nowrap"
        >
          Shop Now →
        </a>
      </div>
    </div>
  );
};

export default AuthBenefitsCard;
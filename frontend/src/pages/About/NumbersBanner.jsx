import React from "react";

const stats = [
  { value: "100%", label: "Freshly Trimmed Stems" },
  { value: "48+", label: "Signature & Custom Styles" },
  { value: "Same Day", label: "Careful Local Dispatch" },
  { value: "0", label: "Compromise On Wrapping" },
];

const NumbersBanner = () => {
  return (
    <section className="bg-[#3D162C] text-white py-16 border-b-4 border-[#C89B4B]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-white/5 border border-[#C89B4B]/30"
            >
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#C89B4B]">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-[#E9DCE1] mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NumbersBanner;
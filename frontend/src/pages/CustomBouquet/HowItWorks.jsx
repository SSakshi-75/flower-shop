import React from "react";

const steps = [
  { step: "01", title: "Handpicked Daily", desc: "Our florists select only the freshest stems for your custom order." },
  { step: "02", title: "Artfully Arranged", desc: "Wrapped in your chosen paper with a signature satin ribbon bow." },
  { step: "03", title: "Delivered With Care", desc: "Safely handed over on the same day with your handwritten note." },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-20 border-t border-[#F9D9E2]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Our Process
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3D162C] mt-2">
            How We Craft <span className="italic text-[#E05A84]">Your Bouquet</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-[#FFF9F7] rounded-3xl p-8 border border-[#F9D9E2] text-center"
            >
              <span className="font-serif text-3xl font-bold text-[#C89B4B]">{item.step}</span>
              <h3 className="font-serif text-xl font-bold text-[#3D162C] mt-3 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B4E5C] leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
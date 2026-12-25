import React from "react";

const promises = [
  {
    step: "01",
    title: "Hydration First",
    desc: "Bouquets are conditioned so petals stay perky during transit and open gracefully at home.",
  },
  {
    step: "02",
    title: "Protective Framing",
    desc: "Structured sleeves and blush tote bags prevent crushing on bumpy routes.",
  },
  {
    step: "03",
    title: "Transparent Care",
    desc: "Simple trimming and water tips are easy to follow so your flowers last as long as possible.",
  },
];

const FloristPromise = () => {
  return (
    <section className="bg-[#F9D9E2]/35 py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Studio Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3D162C] mt-2">
            Our Florist <span className="italic text-[#E05A84]">Promise</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promises.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-8 border border-[#C89B4B]/30 shadow-sm"
            >
              <span className="font-serif text-3xl font-bold text-[#E05A84]">
                {item.step}
              </span>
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

export default FloristPromise;
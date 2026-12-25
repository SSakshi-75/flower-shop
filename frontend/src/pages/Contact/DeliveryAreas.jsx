import React from "react";

const highlights = [
  {
    title: "Express Same-Day",
    desc: "Available on standard bouquets placed before 4:00 PM.",
  },
  {
    title: "Midnight Surprises",
    desc: "Schedule birthday and anniversary deliveries in advance.",
  },
  {
    title: "Careful Packaging",
    desc: "Structured blush bags and sleeves keep petals safe in transit.",
  },
];

const DeliveryAreas = () => {
  return (
    <section className="bg-[#F9D9E2]/35 py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-7 border border-[#C89B4B]/30 shadow-sm text-center"
            >
              <h3 className="font-serif text-xl font-bold text-[#3D162C] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B4E5C] leading-6">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliveryAreas;
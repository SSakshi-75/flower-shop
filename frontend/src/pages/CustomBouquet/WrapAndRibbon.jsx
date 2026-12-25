import React from "react";

const wraps = [
  { id: "blush", name: "Blush Pink Paper", color: "#F9D9E2", price: 0 },
  { id: "plum", name: "Royal Velvet Plum", color: "#3D162C", price: 150 },
  { id: "ivory", name: "Ivory Kraft Wrap", color: "#F4EDE4", price: 50 },
  { id: "gold", name: "Gold-Edged Tote Bag", color: "#C89B4B", price: 250 },
];

const ribbons = [
  { id: "champagne", name: "Champagne Gold Satin", color: "#C89B4B" },
  { id: "rose", name: "Rose Petal Pink", color: "#E05A84" },
  { id: "wine", name: "Deep Plum Velvet", color: "#3D162C" },
  { id: "white", name: "Pearl White Silk", color: "#F5F5F5" },
];

const WrapAndRibbon = ({ wrap, setWrap, ribbon, setRibbon }) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F9D9E2] shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-8 h-8 rounded-full bg-[#3D162C] text-[#C89B4B] font-serif font-bold text-sm flex items-center justify-center">
          2
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3D162C]">
          Wrapping & Ribbon Style
        </h2>
      </div>

      {/* Wrapping */}
      <p className="text-xs font-bold uppercase tracking-widest text-[#C89B4B] mb-3">
        Choose Wrapping
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
        {wraps.map((w) => {
          const active = wrap.id === w.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setWrap(w)}
              className={`flex items-center gap-3.5 p-4 rounded-2xl border-2 text-left transition-all ${
                active
                  ? "border-[#E05A84] bg-[#FFF9F7]"
                  : "border-[#F9D9E2] hover:border-[#C89B4B]"
              }`}
            >
              <span
                className="w-9 h-9 rounded-full border border-black/10 shrink-0 shadow-inner"
                style={{ backgroundColor: w.color }}
              ></span>
              <div className="flex-1">
                <p className="text-sm font-bold text-[#3D162C]">{w.name}</p>
                <p className="text-[11px] text-[#6B4E5C]">
                  {w.price === 0 ? "Free" : `+₹${w.price}`}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Ribbon */}
      <p className="text-xs font-bold uppercase tracking-widest text-[#C89B4B] mb-3">
        Choose Satin Ribbon
      </p>
      <div className="flex flex-wrap gap-3">
        {ribbons.map((r) => {
          const active = ribbon.id === r.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setRibbon(r)}
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border-2 text-xs font-bold transition-all ${
                active
                  ? "border-[#3D162C] bg-[#3D162C] text-white"
                  : "border-[#F9D9E2] bg-[#FFF9F7] text-[#3D162C] hover:border-[#C89B4B]"
              }`}
            >
              <span
                className="w-4 h-4 rounded-full border border-black/15"
                style={{ backgroundColor: r.color }}
              ></span>
              {r.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default WrapAndRibbon;
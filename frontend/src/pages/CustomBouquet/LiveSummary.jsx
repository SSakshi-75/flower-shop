import React, { useState } from "react";

const LiveSummary = ({ selectedFlower, size, wrap, ribbon, selectedAddOns, note, totalPrice }) => {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="bg-[#3D162C] text-white rounded-3xl p-7 border-2 border-[#C89B4B]/60 shadow-2xl sticky top-28">
      <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#C89B4B]">
        Your Creation
      </span>
      <h3 className="font-serif text-3xl font-bold mt-1 mb-6">
        Bouquet Summary
      </h3>

      <div className="space-y-4 text-sm border-y border-white/15 py-5 mb-6">
        <div className="flex justify-between">
          <span className="text-[#E9DCE1]">
            {selectedFlower.emoji} {selectedFlower.name}
          </span>
          <span className="font-bold">₹{selectedFlower.price}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#E9DCE1]">Size: {size.label}</span>
          <span className="font-bold">{size.extra === 0 ? "Included" : `+₹${size.extra}`}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#E9DCE1]">Wrap: {wrap.name}</span>
          <span className="font-bold">{wrap.price === 0 ? "Free" : `+₹${wrap.price}`}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#E9DCE1]">Ribbon: {ribbon.name}</span>
          <span className="font-bold text-[#F9D9E2]">Included</span>
        </div>

        {selectedAddOns.map((item) => (
          <div key={item.id} className="flex justify-between">
            <span className="text-[#E9DCE1]">
              {item.emoji} {item.name}
            </span>
            <span className="font-bold">+₹{item.price}</span>
          </div>
        ))}

        {note.trim() && (
          <div className="bg-white/10 rounded-xl p-3 text-xs text-[#F9D9E2] italic">
            Card Note: "{note.slice(0, 60)}{note.length > 60 ? "..." : ""}"
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-[#E9DCE1]">Total Price</span>
        <span className="font-serif text-3xl font-bold text-[#C89B4B]">
          ₹{totalPrice.toLocaleString("en-IN")}
        </span>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="w-full py-4 rounded-full bg-[#E05A84] text-white text-sm font-bold tracking-wide hover:bg-[#C89B4B] transition-all duration-300 shadow-lg"
      >
        {added ? "✓ Added to Cart!" : "Add Custom Bouquet to Cart"}
      </button>

      <p className="text-[11px] text-center text-[#D9C8D0] mt-4">
        Freshly handcrafted right before delivery • Free note card
      </p>
    </div>
  );
};

export default LiveSummary;
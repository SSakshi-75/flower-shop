import React from "react";

const addOnList = [
  { id: "choco", name: "Artisan Chocolates", price: 399, emoji: "🍫" },
  { id: "candle", name: "Scented Rose Candle", price: 349, emoji: "🕯️" },
  { id: "teddy", name: "Mini Plush Bear", price: 299, emoji: "🧸" },
];

const MessageCard = ({ note, setNote, selectedAddOns, toggleAddOn }) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F9D9E2] shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-8 h-8 rounded-full bg-[#3D162C] text-[#C89B4B] font-serif font-bold text-sm flex items-center justify-center">
          3
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3D162C]">
          Add-Ons & Personal Note
        </h2>
      </div>

      {/* Add-ons */}
      <p className="text-xs font-bold uppercase tracking-widest text-[#C89B4B] mb-3">
        Optional Luxury Add-Ons
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
        {addOnList.map((item) => {
          const active = selectedAddOns.some((a) => a.id === item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleAddOn(item)}
              className={`p-4 rounded-2xl border-2 text-center transition-all ${
                active
                  ? "border-[#E05A84] bg-[#F9D9E2]/35"
                  : "border-[#F9D9E2] bg-[#FFF9F7] hover:border-[#C89B4B]"
              }`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <p className="text-xs font-bold text-[#3D162C] mt-2">{item.name}</p>
              <p className="text-xs font-bold text-[#E05A84] mt-0.5">+₹{item.price}</p>
            </button>
          );
        })}
      </div>

      {/* Note */}
      <label className="block text-xs font-bold uppercase tracking-widest text-[#C89B4B] mb-2">
        Handwritten Keepsake Card (Free)
      </label>
      <textarea
        rows="4"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your heartfelt message here..."
        maxLength={200}
        className="w-full p-4 rounded-2xl bg-[#FFF9F7] border border-[#F9D9E2] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B] resize-none"
      ></textarea>
      <p className="text-[11px] text-[#9A818D] text-right mt-1">{note.length}/200 characters</p>
    </div>
  );
};

export default MessageCard;
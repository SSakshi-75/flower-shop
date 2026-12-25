import React from "react";

const EmptyCart = () => {
  return (
    <div className="bg-white rounded-3xl p-12 text-center border border-[#F9D9E2] max-w-xl mx-auto shadow-sm">
      <div className="w-16 h-16 mx-auto rounded-full bg-[#F9D9E2] text-[#3D162C] flex items-center justify-center text-3xl mb-5">
        ✿
      </div>
      <h2 className="font-serif text-3xl font-bold text-[#3D162C] mb-3">
        Your Cart Is Empty
      </h2>
      <p className="text-sm text-[#6B4E5C] leading-7 mb-8">
        Explore our signature blush flower bags or craft a custom bouquet with a handwritten note.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <a
          href="/shop"
          className="px-7 py-3.5 rounded-full bg-[#3D162C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#E05A84] transition"
        >
          Shop Flowers →
        </a>
        <a
          href="/custom-bouquet"
          className="px-7 py-3.5 rounded-full border-2 border-[#C89B4B] text-[#3D162C] text-xs font-bold uppercase tracking-wider hover:bg-[#C89B4B] hover:text-white transition"
        >
          Custom Bouquet
        </a>
      </div>
    </div>
  );
};

export default EmptyCart;
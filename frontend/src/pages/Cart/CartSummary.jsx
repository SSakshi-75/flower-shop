import React, { useState } from "react";

const CartSummary = ({ subtotal, onCheckout }) => {
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [msg, setMsg] = useState("");

  const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 99;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const applyCoupon = (e) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "BLOOM10") {
      setDiscount(Math.round(subtotal * 0.1));
      setMsg("✓ 10% Bloomify welcome discount applied!");
    } else {
      setDiscount(0);
      setMsg("Try code BLOOM10 for 10% off.");
    }
  };

  return (
    <div className="bg-[#3D162C] text-white rounded-3xl p-7 border-2 border-[#C89B4B]/60 shadow-2xl sticky top-28">
      <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#C89B4B]">
        Order Summary
      </span>
      <h2 className="font-serif text-3xl font-bold mt-1 mb-6">Checkout</h2>

      <form onSubmit={applyCoupon} className="flex gap-2 mb-6">
        <input
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder="Promo code (BLOOM10)"
          className="flex-1 h-11 px-4 rounded-xl bg-white text-[#3D162C] text-xs font-semibold outline-none"
        />
        <button
          type="submit"
          className="px-4 h-11 rounded-xl bg-[#C89B4B] text-[#3D162C] text-xs font-bold uppercase hover:bg-[#F9D9E2] transition"
        >
          Apply
        </button>
      </form>
      {msg && <p className="text-xs text-[#F9D9E2] -mt-4 mb-5">{msg}</p>}

      <div className="space-y-3.5 text-sm border-y border-white/15 py-5 mb-6">
        <div className="flex justify-between">
          <span className="text-[#E9DCE1]">Subtotal</span>
          <span className="font-bold">₹{subtotal.toLocaleString("en-IN")}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-[#F9D9E2]">
            <span>Discount (BLOOM10)</span>
            <span className="font-bold">−₹{discount.toLocaleString("en-IN")}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-[#E9DCE1]">Delivery</span>
          <span className="font-bold">
            {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-[#E9DCE1]">Total</span>
        <span className="font-serif text-3xl font-bold text-[#C89B4B]">
          ₹{total.toLocaleString("en-IN")}
        </span>
      </div>

      <button
        type="button"
        onClick={onCheckout}
        className="w-full py-4 rounded-full bg-[#E05A84] text-white text-sm font-bold tracking-wide hover:bg-[#C89B4B] transition-all duration-300 shadow-lg"
      >
        Proceed To Checkout →
      </button>
    </div>
  );
};

export default CartSummary;
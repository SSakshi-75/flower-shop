import React from "react";

const CartItemsList = ({ items, onQtyChange, onRemove }) => {
  const freeDeliveryThreshold = 999;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  return (
    <div className="space-y-6">
      {/* Free Delivery Bar */}
      <div className="bg-white rounded-3xl p-5 border border-[#F9D9E2] shadow-sm">
        <p className="text-xs sm:text-sm font-semibold text-[#3D162C] mb-2.5">
          {remaining === 0 ? (
            <>✓ You unlocked <span className="text-[#E05A84] font-bold">Free Delivery</span>!</>
          ) : (
            <>
              Add <span className="text-[#E05A84] font-bold">₹{remaining.toLocaleString("en-IN")}</span> more for{" "}
              <span className="font-bold">Free Delivery</span>
            </>
          )}
        </p>
        <div className="w-full h-2.5 rounded-full bg-[#F9D9E2] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#E05A84] to-[#C89B4B] transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Cart Cards */}
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F9D9E2] shadow-sm flex flex-col sm:flex-row items-center gap-6"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-28 h-28 rounded-2xl object-cover border border-[#F9D9E2] shrink-0"
          />

          <div className="flex-1 text-center sm:text-left">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C89B4B]">
              {item.category}
            </span>
            <h3 className="font-serif text-xl font-bold text-[#3D162C] mt-0.5">
              {item.name}
            </h3>
            {item.note && (
              <p className="text-xs text-[#6B4E5C] italic mt-1">
                Note: "{item.note}"
              </p>
            )}
            <p className="text-base font-bold text-[#E05A84] mt-2">
              ₹{item.price.toLocaleString("en-IN")}
            </p>
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#F9D9E2] bg-[#FFF9F7]">
              <button
                type="button"
                onClick={() => onQtyChange(item.id, item.qty - 1)}
                className="w-9 h-9 text-[#3D162C] font-bold hover:text-[#E05A84]"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-bold text-[#3D162C]">
                {item.qty}
              </span>
              <button
                type="button"
                onClick={() => onQtyChange(item.id, item.qty + 1)}
                className="w-9 h-9 text-[#3D162C] font-bold hover:text-[#E05A84]"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="text-xs font-bold text-[#9A818D] hover:text-[#E05A84] px-2 py-1"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartItemsList;
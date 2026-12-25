import React, { useState } from "react";
import CartHero from "./CartHero";
import CartItemsList from "./CartItemsList";
import CartSummary from "./CartSummary";
import EmptyCart from "./EmptyCart";

const initialItems = [
  {
    id: 1,
    name: "Blush Rose Tote Bag",
    category: "Flower Bags",
    price: 1499,
    qty: 1,
    note: "Happy Birthday, stay blooming!",
    image:
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    name: "Soft Pink Tulip Wrap",
    category: "Tulips",
    price: 1399,
    qty: 1,
    note: "",
    image:
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=500&q=80",
  },
];

const Cart = () => {
  const [items, setItems] = useState(initialItems);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleQtyChange = (id, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item))
    );
  };

  const handleRemove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    setItems([]);
  };

  return (
    <>
      <CartHero itemCount={totalCount} />

      <section className="bg-[#FFF9F7] py-16 lg:py-20 min-h-[420px]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          {orderPlaced && (
            <div className="max-w-2xl mx-auto mb-8 p-5 rounded-2xl bg-[#F9D9E2] border border-[#C89B4B] text-center text-sm font-bold text-[#3D162C]">
              ✓ Order placed! Our florists are preparing your fresh blooms.
            </div>
          )}

          {items.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-10 items-start">
              <CartItemsList
                items={items}
                onQtyChange={handleQtyChange}
                onRemove={handleRemove}
              />
              <CartSummary subtotal={subtotal} onCheckout={handleCheckout} />
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Cart;
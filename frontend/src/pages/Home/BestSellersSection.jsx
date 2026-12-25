import React from "react";

const products = [
  {
    id: 1,
    name: "Blush Rose Tote Bag",
    price: "₹1,499",
    oldPrice: "₹1,899",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Crimson Velvet Bouquet",
    price: "₹1,199",
    oldPrice: "₹1,499",
    tag: "Trending",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Golden Peony Arrangement",
    price: "₹1,799",
    oldPrice: "₹2,199",
    tag: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Pink Baby's Breath Box",
    price: "₹999",
    oldPrice: "₹1,299",
    tag: "Most Loved",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&q=85",
  },
];

const BestSellersSection = () => {
  return (
    <section className="bg-[#FFF9F7] py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Customer Favourites
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D162C] mt-2">
            Our Signature{" "}
            <span className="italic text-[#E05A84]">Best Sellers</span>
          </h2>
          <p className="text-sm text-[#6B4E5C] mt-3">
            Handpicked by our florists and adored for every celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {products.map((item, idx) => (
            <div
              key={item.id}
              className={`group bg-white rounded-3xl overflow-hidden border border-[#F9D9E2] shadow-sm hover:shadow-2xl hover:border-[#C89B4B]/60 hover:-translate-y-2 transition-all duration-500 flex flex-col ${
                idx % 2 === 1 ? "lg:mt-7" : ""
              }`}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-4 left-4 bg-[#3D162C] text-white text-[11px] font-semibold px-3.5 py-1 rounded-full shadow">
                  {item.tag}
                </span>
                <a
                  href="/shop"
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 px-5 py-2 rounded-full bg-white text-[#3D162C] text-[11px] font-bold uppercase tracking-wider shadow-lg whitespace-nowrap"
                >
                  Quick Shop →
                </a>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#3D162C] group-hover:text-[#E05A84] transition">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2.5 mt-2">
                    <span className="text-lg font-bold text-[#E05A84]">
                      {item.price}
                    </span>
                    <span className="text-sm text-[#9A818D] line-through">
                      {item.oldPrice}
                    </span>
                  </div>
                </div>

                <a
                  href="/shop"
                  className="mt-5 block text-center py-3 rounded-full bg-[#3D162C] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#E05A84] transition"
                >
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellersSection;

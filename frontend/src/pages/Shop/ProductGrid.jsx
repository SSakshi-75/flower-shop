import React, { useState } from "react";

const ProductGrid = ({ products }) => {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="bg-[#FFF9F7] py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between mb-10">
          <p className="text-sm text-[#6B4E5C]">
            Showing <span className="font-bold text-[#3D162C]">{products.length}</span> floral arrangements
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#F9D9E2]">
            <p className="font-serif text-2xl text-[#3D162C] mb-2">No bouquets found</p>
            <p className="text-sm text-[#6B4E5C]">Try changing the category or search text.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((item) => {
              const isLiked = wishlist.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#F9D9E2] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-4 left-4 bg-[#3D162C] text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                    <button
                      onClick={() => toggleWishlist(item.id)}
                      aria-label="Wishlist"
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 shadow-md flex items-center justify-center text-base hover:scale-110 transition"
                    >
                      <span className={isLiked ? "text-[#E05A84]" : "text-[#9A818D]"}>
                        {isLiked ? "♥" : "♡"}
                      </span>
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#C89B4B] mb-1">
                        {item.category}
                      </p>
                      <h3 className="font-serif text-xl font-bold text-[#3D162C]">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-2.5 mt-2">
                        <span className="text-lg font-bold text-[#E05A84]">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-xs text-[#9A818D] line-through">
                          ₹{item.oldPrice.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    <button className="mt-5 w-full py-3 rounded-full bg-[#3D162C] text-white text-xs font-bold tracking-widest uppercase hover:bg-[#E05A84] transition-all duration-300">
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
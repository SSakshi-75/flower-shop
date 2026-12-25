import React from "react";

const categories = ["All", "Flower Bags", "Roses", "Tulips", "Gift Boxes", "Wedding"];

const ShopFilterBar = ({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
}) => {
  return (
    <section className="bg-white py-6 border-b border-[#F9D9E2] sticky top-24 z-30 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 border ${
                selectedCategory === cat
                  ? "bg-[#3D162C] text-white border-[#3D162C] shadow-md"
                  : "bg-[#FFF9F7] text-[#3D162C] border-[#F9D9E2] hover:border-[#C89B4B] hover:text-[#E05A84]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bouquets..."
            className="w-full sm:w-56 h-10 px-4 rounded-full bg-[#FFF9F7] border border-[#F9D9E2] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B]"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-44 h-10 px-4 rounded-full bg-[#FFF9F7] border border-[#F9D9E2] text-xs font-semibold text-[#3D162C] outline-none focus:border-[#C89B4B] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

      </div>
    </section>
  );
};

export default ShopFilterBar;
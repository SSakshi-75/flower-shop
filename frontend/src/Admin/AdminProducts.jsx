import React, { useState } from "react";
import { Flower2, Search, Trash2, Plus } from "lucide-react";
import AdminLayout from "./AdminLayout.jsx";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=85";

const sampleProducts = [
  {
    id: 1,
    name: "Blush Rose Tote Bag",
    category: "Flower Bags",
    price: 1499,
    oldPrice: 1899,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Crimson Velvet Bouquet",
    category: "Roses",
    price: 1199,
    oldPrice: 1499,
    tag: "Trending",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Soft Pink Tulip Wrap",
    category: "Tulips",
    price: 1399,
    oldPrice: 1699,
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1615669527168-8766827a7159?q=80&w=1171&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Royal Bridal Bouquet",
    category: "Wedding",
    price: 2499,
    oldPrice: 2999,
    tag: "Luxury",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=85",
  },
];

const categories = [
  "All",
  "Flower Bags",
  "Roses",
  "Tulips",
  "Gift Boxes",
  "Wedding",
];

export default function AdminProducts() {
  const [products, setProducts] = useState(sampleProducts);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [form, setForm] = useState({
    name: "",
    category: "Flower Bags",
    price: "",
    oldPrice: "",
    tag: "Bestseller",
    image: "",
  });

  const handleAdd = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice || form.price),
      tag: form.tag.trim() || "New",
      image: form.image.trim() || FALLBACK_IMAGE,
    };
    setProducts((prev) => [newItem, ...prev]);
    setForm({
      name: "",
      category: "Flower Bags",
      price: "",
      oldPrice: "",
      tag: "Bestseller",
      image: "",
    });
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const filtered = products.filter((p) => {
    const matchCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <AdminLayout
      title="Products & Bouquets"
      subtitle="Curate your floral catalog with live image previews and instant filtering."
    >
      <div className="grid grid-cols-1 xl:grid-cols-[380px_1fr] gap-6 items-start">
        {/* Add Bouquet Form */}
        <form
          onSubmit={handleAdd}
          className="bg-white p-5 sm:p-6 border border-[#F3D5DF] space-y-4 xl:sticky xl:top-6"
        >
          <div className="pb-3 border-b border-[#F3D5DF]">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[2px] text-[#C89B4B]">
              <Flower2 className="w-3 h-3" />
              New Creation
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#3D162C]">
              Add New Bouquet
            </h2>
          </div>

          {/* Live Image Preview */}
          <div className="relative h-40 overflow-hidden border border-[#F3D5DF] bg-[#FFF9F7]">
            <img
              src={form.image.trim() || FALLBACK_IMAGE}
              alt="Bouquet preview"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/65 via-transparent to-transparent" />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-white text-[#3D162C] text-[10px] font-bold uppercase tracking-wider">
              {form.tag || "Preview"}
            </span>
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
              <span className="font-serif text-sm font-bold truncate">
                {form.name || "Bouquet Preview"}
              </span>
              {form.price && (
                <span className="text-xs font-bold text-[#F9D9E2] shrink-0 ml-2">
                  ₹{Number(form.price).toLocaleString("en-IN")}
                </span>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 text-[#3D162C]">
              Bouquet Name
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Royal Orchid Box"
              className="w-full h-11 px-4 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 text-[#3D162C]">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full h-11 px-3 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B]"
              >
                <option>Flower Bags</option>
                <option>Roses</option>
                <option>Tulips</option>
                <option>Gift Boxes</option>
                <option>Wedding</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 text-[#3D162C]">
                Tag
              </label>
              <input
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                placeholder="Bestseller"
                className="w-full h-11 px-4 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 text-[#3D162C]">
                Price (₹)
              </label>
              <input
                required
                type="number"
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="1499"
                className="w-full h-11 px-4 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 text-[#3D162C]">
                Old Price (₹)
              </label>
              <input
                type="number"
                min="1"
                value={form.oldPrice}
                onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                placeholder="1899"
                className="w-full h-11 px-4 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 text-[#3D162C]">
              Image URL
            </label>
            <input
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full h-11 px-4 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 w-full py-3.5 bg-[#3D162C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#E05A84] transition"
          >
            <Plus className="w-4 h-4" />
            Save Bouquet
          </button>
        </form>

        {/* Catalog Grid */}
        <div className="bg-white p-5 sm:p-6 border border-[#F3D5DF] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F3D5DF]">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#3D162C]">
                Catalog ({filtered.length})
              </h2>
              <p className="text-xs text-[#6B4E5C]">
                Visual cards synced with your Bloomify storefront
              </p>
            </div>
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-[#6B4E5C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search bouquet..."
                className="w-full h-10 pl-9 pr-4 bg-[#FFF9F7] border border-[#F3D5DF] text-xs outline-none focus:border-[#C89B4B]"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                    active
                      ? "bg-[#3D162C] text-white"
                      : "bg-[#FFF9F7] border border-[#F3D5DF] text-[#6B4E5C] hover:border-[#C89B4B] hover:text-[#3D162C]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Product Cards */}
          {filtered.length === 0 ? (
            <div className="py-14 text-center bg-[#FFF9F7] border border-dashed border-[#F3D5DF]">
              <p className="font-serif text-lg font-bold text-[#3D162C]">
                No bouquets found
              </p>
              <p className="text-xs text-[#6B4E5C] mt-1">
                Try a different search term or category filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filtered.map((p) => {
                const discount =
                  p.oldPrice > p.price
                    ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
                    : 0;

                return (
                  <div
                    key={p.id}
                    className="group bg-[#FFF9F7] border border-[#F3D5DF] overflow-hidden flex flex-col"
                  >
                    <div className="relative h-48 overflow-hidden bg-white">
                      <img
                        src={p.image || FALLBACK_IMAGE}
                        alt={p.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/45 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 bg-white text-[#3D162C] text-[10px] font-bold uppercase tracking-wider">
                        {p.tag}
                      </span>
                      {discount > 0 && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#E05A84] text-white text-[10px] font-bold">
                          -{discount}%
                        </span>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#C89B4B]">
                          {p.category}
                        </p>
                        <h3 className="font-serif text-lg font-bold text-[#3D162C] mt-0.5">
                          {p.name}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#F3D5DF]">
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-lg font-bold text-[#E05A84]">
                            ₹{p.price.toLocaleString("en-IN")}
                          </span>
                          {p.oldPrice > p.price && (
                            <span className="text-xs text-[#6B4E5C] line-through">
                              ₹{p.oldPrice.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDelete(p.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-[#F3D5DF] text-[11px] font-bold text-[#E05A84] hover:bg-[#E05A84] hover:text-white hover:border-[#E05A84] transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

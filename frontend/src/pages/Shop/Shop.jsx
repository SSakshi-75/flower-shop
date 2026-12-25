import React, { useState, useMemo } from "react";
import ShopHero from "./ShopHero";
import ShopFilterBar from "./ShopFilterBar";
import ProductGrid from "./ProductGrid";
import FeaturedCombos from "./FeaturedCombos";
import CareAndFreshness from "./CareAndFreshness";
import ShopCTA from "./ShopCTA";

const allProducts = [
  {
    id: 1,
    name: "Blush Rose Tote Bag",
    category: "Flower Bags",
    price: 1499,
    oldPrice: 1899,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Crimson Velvet Bouquet",
    category: "Roses",
    price: 1199,
    oldPrice: 1499,
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Soft Pink Tulip Wrap",
    category: "Tulips",
    price: 1399,
    oldPrice: 1699,
    tag: "New",
    image: "https://images.unsplash.com/photo-1615669527168-8766827a7159?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 4,
    name: "Pink Baby's Breath Box",
    category: "Gift Boxes",
    price: 999,
    oldPrice: 1299,
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    name: "Royal Bridal Bouquet",
    category: "Wedding",
    price: 2499,
    oldPrice: 2999,
    tag: "Luxury",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6,
    name: "Golden Peony Arrangement",
    category: "Flower Bags",
    price: 1799,
    oldPrice: 2199,
    tag: "Limited",
    image: "https://images.unsplash.com/photo-1656944382875-c0bdc081b417?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 7,
    name: "Classic Red Rose Dozen",
    category: "Roses",
    price: 899,
    oldPrice: 1199,
    tag: "Classic",
    image: "https://plus.unsplash.com/premium_photo-1669997826684-785d9039f547?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 8,
    name: "Blush Ribbon Gift Box",
    category: "Gift Boxes",
    price: 1599,
    oldPrice: 1999,
    tag: "Gifting",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=700&q=85",
  },
];

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = allProducts.filter((item) => {
      const matchCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchSearch = item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (sortBy === "low-to-high") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-to-low") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <>
      <ShopHero />
      <ShopFilterBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <ProductGrid products={filteredProducts} />
      <FeaturedCombos />
      <CareAndFreshness />
      <ShopCTA />
    </>
  );
};

export default Shop;
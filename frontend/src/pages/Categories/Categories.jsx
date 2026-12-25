import React from "react";
import CategoriesHero from "./CategoriesHero";
import MainCategoriesGrid from "./MainCategoriesGrid";
import ShopByFlowerType from "./ShopByFlowerType";
import ShopByOccasionGrid from "./ShopByOccasionGrid";
import SeasonalHighlights from "./SeasonalHighlights";
import CategoriesCTA from "./CategoriesCTA";

const Categories = () => {
  return (
    <>
      <CategoriesHero />
      <MainCategoriesGrid />
      <ShopByFlowerType />
      <ShopByOccasionGrid />
      <SeasonalHighlights />
      <CategoriesCTA />
    </>
  );
};

export default Categories;
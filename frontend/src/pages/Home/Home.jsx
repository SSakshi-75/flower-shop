import React from "react";
import RevealSection from "../../components/RevealSection.jsx";
import HeroSection from "./HeroSection";
import CategorySection from "./CategorySection";
import BestSellersSection from "./BestSellersSection";
import CustomBouquetBanner from "./CustomBouquetBanner";
import OccasionsSection from "./OccasionsSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import TestimonialsSection from "./TestimonialsSection";
import InstagramGallery from "./InstagramGallery";

const Home = () => {
  return (
    <>
      <HeroSection />
      <RevealSection>
        <CategorySection />
      </RevealSection>
      <RevealSection>
        <BestSellersSection />
      </RevealSection>
      <RevealSection>
        <CustomBouquetBanner />
      </RevealSection>
      <RevealSection>
        <OccasionsSection />
      </RevealSection>
      <RevealSection>
        <WhyChooseUsSection />
      </RevealSection>
      <RevealSection>
        <TestimonialsSection />
      </RevealSection>
      <RevealSection>
        <InstagramGallery />
      </RevealSection>
    </>
  );
};

export default Home;

import React, { useState } from "react";
import CustomHero from "./CustomHero";
import FlowerSelector from "./FlowerSelector";
import WrapAndRibbon from "./WrapAndRibbon";
import MessageCard from "./MessageCard";
import LiveSummary from "./LiveSummary";
import HowItWorks from "./HowItWorks";

const CustomBouquet = () => {
  const [selectedFlower, setSelectedFlower] = useState({
    id: "roses",
    name: "Velvet Roses",
    price: 699,
    emoji: "🌹",
  });

  const [size, setSize] = useState({ id: "classic", label: "Classic", extra: 0 });
  const [wrap, setWrap] = useState({ id: "blush", name: "Blush Pink Paper", price: 0 });
  const [ribbon, setRibbon] = useState({ id: "champagne", name: "Champagne Gold Satin" });
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [note, setNote] = useState("");

  const toggleAddOn = (item) => {
    setSelectedAddOns((prev) =>
      prev.some((a) => a.id === item.id)
        ? prev.filter((a) => a.id !== item.id)
        : [...prev, item]
    );
  };

  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const totalPrice = selectedFlower.price + size.extra + wrap.price + addOnsTotal;

  return (
    <>
      <CustomHero />

      <section className="bg-[#FFF9F7] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-8 items-start">
            <div className="space-y-8">
              <FlowerSelector
                selectedFlower={selectedFlower}
                setSelectedFlower={setSelectedFlower}
                size={size}
                setSize={setSize}
              />
              <WrapAndRibbon
                wrap={wrap}
                setWrap={setWrap}
                ribbon={ribbon}
                setRibbon={setRibbon}
              />
              <MessageCard
                note={note}
                setNote={setNote}
                selectedAddOns={selectedAddOns}
                toggleAddOn={toggleAddOn}
              />
            </div>

            <LiveSummary
              selectedFlower={selectedFlower}
              size={size}
              wrap={wrap}
              ribbon={ribbon}
              selectedAddOns={selectedAddOns}
              note={note}
              totalPrice={totalPrice}
            />
          </div>
        </div>
      </section>

      <HowItWorks />
    </>
  );
};

export default CustomBouquet;
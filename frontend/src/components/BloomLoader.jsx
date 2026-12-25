import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export default function BloomLoader() {
  const [phase, setPhase] = useState("loading"); // loading | opening | done

  useEffect(() => {
    const openTimer = setTimeout(() => {
      setPhase("opening");
    }, 1150);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 1850);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        phase === "opening" ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Top & Bottom Botanical Curtains (Opening / Closing Reveal) */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#FFF9F7] border-b border-[#C89B4B]/30 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          phase === "opening" ? "-translate-y-full" : "translate-y-0"
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#FFF9F7] border-t border-[#C89B4B]/30 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          phase === "opening" ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Center Logo Emblem & Ring */}
      <div
        className={`relative z-10 flex flex-col items-center text-center px-6 transition-all duration-500 ${
          phase === "opening" ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
          {/* Rotating Gold & Rose Botanical Rings */}
          <div className="absolute inset-0 rounded-full border-2 border-[#C89B4B]/30 border-t-[#C89B4B] animate-spin" />
          <div className="absolute inset-3 rounded-full border border-[#E05A84]/35 border-b-[#E05A84] animate-[spin_2.4s_linear_infinite_reverse]" />

          {/* White Medallion with Logo */}
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-xl border border-[#F9D9E2] flex items-center justify-center p-3">
            <img
              src={logo}
              alt="Bloomify"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <p className="mt-5 font-serif text-lg sm:text-xl italic text-[#3D162C] tracking-wide">
          Rooted in Luxury Florals
        </p>

        {/* Smooth Progress Bar */}
        <div className="mt-3 w-40 h-[2px] bg-[#F9D9E2] overflow-hidden rounded-full">
          <div className="h-full bg-gradient-to-r from-[#E05A84] via-[#C89B4B] to-[#3D162C] animate-bloom-progress" />
        </div>
      </div>
    </div>
  );
}

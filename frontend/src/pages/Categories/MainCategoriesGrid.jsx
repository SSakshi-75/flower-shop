
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:64376"
).replace(/\/+$/, "");

const resolveCategoryImageUrl = (imageUrl, cacheKey) => {
  if (!imageUrl || !String(imageUrl).trim()) return "";

  const raw = String(imageUrl).trim();
  const baseUrl = /^https?:\/\//i.test(raw)
    ? raw
    : `${API_BASE}${raw.startsWith("/") ? "" : "/"}${raw}`;

  return `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}v=${encodeURIComponent(cacheKey)}`;
};

const MainCategoriesGrid = () => {
  const [categories, setCategories] = useState([]);
  const [brokenIds, setBrokenIds] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      try {
        const res = await fetch(
          `${API_BASE}/Admin/Categories.aspx/GetPublicCategories`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json; charset=utf-8",
            },
            body: JSON.stringify({}),
          }
        );

        const outer = await res.json();
        const data = outer.d || outer;

        if (active && res.ok && data.success) {
          setCategories(
            Array.isArray(data.categories) ? data.categories : []
          );
        }
      } catch (error) {
        console.error("Category loading error:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="bg-[#FFF9F7] py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Signature Lineup
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D162C] mt-3">
            Our Floral{" "}
            <span className="italic text-[#E05A84]">Collections</span>
          </h2>
        </div>

        {/* Loading */}
        {loading ? (
          <p className="text-center text-sm text-[#6B4E5C]">
            Loading collections...
          </p>
        ) : categories.length === 0 ? (
          <p className="text-center text-sm text-[#6B4E5C]">
            Abhi koi active category available nahi hai.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

            {categories.map((cat) => {
              const imgSrc = resolveCategoryImageUrl(
                cat.ImageUrl,
                `${cat.CategoryId}-${cat.ImageUrl || ""}`
              );

              const showImage =
                Boolean(imgSrc) && !brokenIds[cat.CategoryId];

              return (
                <Link
                  key={cat.CategoryId}
                  to={`/shop?category=${encodeURIComponent(cat.Name)}`}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#F9D9E2] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
                >
                  {/* Image Container */}
                  <div className="relative w-full h-[380px] sm:h-[400px] lg:h-[430px] overflow-hidden bg-[#F9D9E2]/40">

                    {showImage ? (
                      <img
                        src={imgSrc}
                        alt={cat.Name}
                        loading="lazy"
                        onError={() =>
                          setBrokenIds((prev) => ({
                            ...prev,
                            [cat.CategoryId]: true,
                          }))
                        }
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#3D162C]/70 gap-2">
                        <span className="text-5xl">✿</span>
                        <span className="text-xs font-semibold">
                          No image uploaded
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/50 via-transparent to-transparent pointer-events-none" />

                    <span className="absolute top-4 right-4 bg-white/95 text-[#3D162C] text-[11px] font-bold px-3.5 py-1.5 rounded-full border border-[#C89B4B]/40">
                      Active
                    </span>
                  </div>

                  {/* Category Details */}
                  <div className="min-h-[112px] p-6 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3D162C] group-hover:text-[#E05A84] transition">
                        {cat.Name}
                      </h3>

                      <p className="text-sm text-[#6B4E5C] mt-2 line-clamp-2">
                        {cat.Description || "Handcrafted floral arrangements"}
                      </p>
                    </div>

                    <span className="w-11 h-11 rounded-full bg-[#F9D9E2] text-[#3D162C] flex items-center justify-center text-lg shrink-0 group-hover:bg-[#3D162C] group-hover:text-white transition-all duration-300">
                      →
                    </span>
                  </div>
                </Link>
              );
            })}

          </div>
        )}
      </div>
    </section>
  );
};

export default MainCategoriesGrid;

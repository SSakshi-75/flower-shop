import React from "react";

const galleryImages = [
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80",
  "https://i.etsystatic.com/37337655/r/il/bf2c10/7080115331/il_fullxfull.7080115331_rxx9.jpg",
  "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=600&q=80",
];

const InstagramGallery = () => {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            @bloomify.india
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#3D162C] mt-2">
            Follow Our{" "}
            <span className="italic text-[#E05A84]">Floral Diary</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {galleryImages.map((img, idx) => (
            <a
              key={idx}
              href="#"
              className={`group relative rounded-3xl overflow-hidden shadow-sm border border-[#F9D9E2] hover:border-[#C89B4B] hover:-translate-y-1.5 transition-all duration-500 ${
                idx % 2 === 0 ? "h-52 lg:h-64" : "h-52 lg:h-52"
              }`}
            >
              <img
                src={img}
                alt={`Bloomify gallery ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#3D162C]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1">
                <span className="text-white text-xl">♥</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F9D9E2]">
                  @bloomify
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramGallery;

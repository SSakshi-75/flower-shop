import React from "react";

const infoItems = [
  {
    icon: "✉",
    title: "Email Us",
    detail: "support@bloomify.com",
    sub: "Replies typically within a few hours",
  },
  {
    icon: "☎",
    title: "Call / WhatsApp",
    detail: "+91 98765 43210",
    sub: "Mon – Sun, 9:00 AM – 8:00 PM",
  },
  {
    icon: "⌖",
    title: "Floral Studio",
    detail: "India",
    sub: "Online orders & scheduled pickups",
  },
  {
    icon: "✿",
    title: "Same-Day Support",
    detail: "Order Before 4 PM",
    sub: "For same-day bouquet dispatch",
  },
];

const ContactInfoCards = () => {
  return (
    <section className="bg-[#FFF9F7] py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoItems.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-7 border border-[#F9D9E2] shadow-sm hover:border-[#C89B4B] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#3D162C] text-[#C89B4B] flex items-center justify-center text-xl mb-4">
                {item.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-[#3D162C]">
                {item.title}
              </h3>
              <p className="text-sm font-bold text-[#E05A84] mt-2">
                {item.detail}
              </p>
              <p className="text-xs text-[#6B4E5C] mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfoCards;
import React, { useState } from "react";

const faqs = [
  {
    q: "How do I customize my bouquet?",
    a: "Visit our Custom Bouquet page to choose your flowers, size, wrapping paper, satin ribbon, add-ons, and a free handwritten note card.",
  },
  {
    q: "Do you offer same-day delivery?",
    a: "Yes, orders placed before 4:00 PM are generally eligible for same-day dispatch depending on availability and delivery location.",
  },
  {
    q: "Can I add a personal message?",
    a: "Yes! Every bouquet can include a complimentary keepsake note card with your custom message.",
  },
  {
    q: "How should I keep my flowers fresh longer?",
    a: "Trim the stems slightly at an angle, keep them in cool fresh water, refresh water every couple of days, and place away from direct heat.",
  },
];

const ContactFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
            Quick Answers
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3D162C] mt-2">
            Frequently Asked <span className="italic text-[#E05A84]">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#F9D9E2] bg-[#FFF9F7] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-serif text-lg font-bold text-[#3D162C]"
                >
                  <span>{item.q}</span>
                  <span className="text-[#E05A84] text-xl shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#6B4E5C] leading-7 border-t border-[#F9D9E2]/70 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;
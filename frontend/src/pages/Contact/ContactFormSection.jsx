import React, { useState } from "react";
import contactFlowersImg from "../../assets/contact-flowers-horizontal.png";

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "General Inquiry",
      message: "",
    });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
      {/* Bottom-Left Anchored Plum & Rose PNG with Pure White Seamless Melt */}
      <div className="relative lg:absolute lg:bottom-0 lg:left-0 lg:w-[50%] h-80 sm:h-96 lg:h-full pointer-events-none">
        <img
          src={contactFlowersImg}
          alt="Plum and pink roses floral arrangement"
          loading="lazy"
          className="w-full h-full object-contain object-left-bottom scale-110 origin-bottom-left"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white/80 to-transparent" />
      </div>

      <div className="max-w-[1380px] mx-auto px-6 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="hidden lg:block lg:col-span-6" />

          {/* Right Proper Tall Structured Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#F3D5DF] shadow-[0_14px_40px_rgba(61,22,44,0.08)] min-h-[580px] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
                  Send A Message
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3D162C] mt-2 mb-6">
                  Write To{" "}
                  <span className="italic text-[#E05A84]">Bloomify</span>
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 rounded-2xl bg-[#F9D9E2]/60 border border-[#C89B4B] text-sm font-semibold text-[#3D162C]">
                    ✓ Thank you! Your message has been received. We&apos;ll
                    reply shortly.
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full h-12 px-4 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B] focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full h-12 px-4 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full h-12 px-4 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B] focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full h-12 px-4 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B] focus:bg-white cursor-pointer transition"
                      >
                        <option>General Inquiry</option>
                        <option>Custom Bouquet Request</option>
                        <option>Wedding &amp; Event Florals</option>
                        <option>Order Tracking / Support</option>
                        <option>Corporate Gifting</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
                      Message
                    </label>
                    <textarea
                      rows="6"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your bouquet, occasion, or question..."
                      className="w-full p-4 rounded-xl bg-[#FFF9F7] border border-[#F3D5DF] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B] focus:bg-white resize-none transition"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#3D162C] text-white text-sm font-bold tracking-wide hover:bg-[#E05A84] transition-all duration-300 shadow-lg"
                  >
                    Send Message →
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;

// import React from "react";
// import logo from "../../assets/logo.png";

// const Footer = () => {
//   const quickLinks = [
//     ["Home", "/"],
//     ["Shop", "/shop"],
//     ["Categories", "/categories"],
//     ["Custom Bouquet", "/custom-bouquet"],
//     ["About Us", "/about"],
//     ["Contact Us", "/contact"],
//   ];

//   const supportLinks = [
//     ["My Orders", "/my-orders"],
//     ["Track Your Order", "/track-order"],
//     ["Shipping Policy", "/shipping-policy"],
//     ["Return & Refund Policy", "/return-policy"],
//     ["Privacy Policy", "/privacy-policy"],
//     ["FAQs", "/faq"],
//   ];

//   const socialLinks = [
//     { name: "Facebook", icon: "f", url: "#" },
//     { name: "Instagram", icon: "ig", url: "#" },
//     { name: "Pinterest", icon: "p", url: "#" },
//     { name: "YouTube", icon: "▶", url: "#" },
//   ];

//   return (
//     <footer className="bg-[#49313C] text-white font-sans">
//       {/* Main Footer */}
//       <div className="max-w-[1440px] mx-auto px-6 lg:px-16 pt-16 pb-12">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

//           {/* Brand Section */}
//           <div className="flex flex-col items-start">
//             <a href="/" className="inline-block mb-6">
//               <img
//                 src={logo}
//                 alt="Bloomify Logo"
//                 className="h-20 w-auto object-contain bg-white rounded-xl p-2.5 shadow-md"
//               />
//             </a>

//             <p className="text-sm text-[#E9DCE1] leading-7 max-w-xs">
//               Bringing happiness and beauty through fresh flowers.
//               Make every moment special with our beautiful floral
//               collections and customized bouquets.
//             </p>

//             {/* Social Icons */}
//             <div className="flex items-center gap-3 mt-6">
//               {socialLinks.map((social) => (
//                 <a
//                   key={social.name}
//                   href={social.url}
//                   aria-label={social.name}
//                   className="w-10 h-10 rounded-full border border-[#D77D98]/60 flex items-center justify-center text-sm font-bold hover:bg-[#D77D98] hover:border-[#D77D98] hover:-translate-y-1 transition-all duration-300"
//                 >
//                   {social.icon}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-base font-bold tracking-wide mb-6">
//               Quick Links
//             </h3>

//             <ul className="space-y-3.5">
//               {quickLinks.map(([name, path]) => (
//                 <li key={name}>
//                   <a
//                     href={path}
//                     className="text-sm text-[#E9DCE1] hover:text-[#F3A9BE] hover:translate-x-1 inline-block transition-all duration-300"
//                   >
//                     {name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Customer Support */}
//           <div>
//             <h3 className="text-base font-bold tracking-wide mb-6">
//               Customer Support
//             </h3>

//             <ul className="space-y-3.5">
//               {supportLinks.map(([name, path]) => (
//                 <li key={name}>
//                   <a
//                     href={path}
//                     className="text-sm text-[#E9DCE1] hover:text-[#F3A9BE] hover:translate-x-1 inline-block transition-all duration-300"
//                   >
//                     {name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Newsletter */}
//           <div>
//             <h3 className="text-base font-bold tracking-wide mb-6">
//               Stay Connected
//             </h3>

//             <p className="text-sm text-[#E9DCE1] leading-7 mb-5">
//               Subscribe to our newsletter for fresh floral
//               collections, exclusive offers and special updates.
//             </p>

//             <form
//               onSubmit={(e) => e.preventDefault()}
//               className="flex flex-col gap-3"
//             >
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 required
//                 className="w-full h-12 px-4 rounded-lg bg-white text-[#49313C] placeholder:text-[#987E88] text-sm outline-none border-2 border-transparent focus:border-[#D77D98]"
//               />

//               <button
//                 type="submit"
//                 className="h-12 rounded-lg bg-[#D77D98] text-white text-sm font-bold tracking-wide hover:bg-[#B85F7D] transition duration-300"
//               >
//                 Subscribe Now
//               </button>
//             </form>

//             {/* Contact Information */}
//             <div className="mt-6 space-y-3.5">
//               <p className="flex items-center gap-3 text-sm text-[#E9DCE1]">
//                 <span className="text-[#F3A9BE]">✉</span>
//                 support@bloomify.com
//               </p>

//               <p className="flex items-center gap-3 text-sm text-[#E9DCE1]">
//                 <span className="text-[#F3A9BE]">☎</span>
//                 +91 98765 43210
//               </p>

//               <p className="flex items-center gap-3 text-sm text-[#E9DCE1]">
//                 <span className="text-[#F3A9BE]">⌖</span>
//                 India
//               </p>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="border-t border-white/15">
//         <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-6">
//           <div className="flex flex-col md:flex-row items-center justify-between gap-4">
//             <p className="text-xs text-[#D9C8D0] text-center">
//               © {new Date().getFullYear()} Bloomify. All Rights Reserved.
//             </p>

//             <p className="text-xs text-[#D9C8D0] text-center">
//               Made with <span className="text-[#F3A9BE]">♥</span> for every beautiful moment.
//             </p>

//             <div className="flex items-center gap-5 text-xs text-[#D9C8D0]">
//               <a href="/terms" className="hover:text-[#F3A9BE] transition">
//                 Terms & Conditions
//               </a>

//               <a href="/privacy-policy" className="hover:text-[#F3A9BE] transition">
//                 Privacy Policy
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import logo from "../../assets/logo.png";

const Footer = () => {
  const quickLinks = [
    ["Home", "/"],
    ["Shop", "/shop"],
    ["Categories", "/categories"],
    ["Custom Bouquet", "/custom-bouquet"],
    ["About Us", "/about"],
    ["Contact Us", "/contact"],
  ];

  const supportLinks = [
    ["My Orders", "/my-orders"],
    ["Track Your Order", "/track-order"],
    ["Shipping Policy", "/shipping-policy"],
    ["Return & Refund Policy", "/return-policy"],
    ["Privacy Policy", "/privacy-policy"],
    ["FAQs", "/faq"],
  ];

  return (
    <footer className="bg-[#3D162C] text-white border-t-4 border-[#C89B4B]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div>
            <a href="/" className="inline-block mb-5">
              <img
                src={logo}
                alt="Bloomify Logo"
                className="h-20 w-auto object-contain bg-white rounded-xl p-2"
              />
            </a>
            <p className="text-sm text-[#E9DCE1] leading-7 max-w-xs">
              Flowers That Speak Your Heart. Bringing luxury, freshness, and
              timeless beauty to every celebration.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold text-[#C89B4B] mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3.5">
              {quickLinks.map(([name, path]) => (
                <li key={name}>
                  <a href={path} className="text-sm text-[#E9DCE1] hover:text-[#F9D9E2] transition">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold text-[#C89B4B] mb-6">
              Customer Support
            </h3>
            <ul className="space-y-3.5">
              {supportLinks.map(([name, path]) => (
                <li key={name}>
                  <a href={path} className="text-sm text-[#E9DCE1] hover:text-[#F9D9E2] transition">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold text-[#C89B4B] mb-6">
              Stay Connected
            </h3>
            <p className="text-sm text-[#E9DCE1] leading-7 mb-4">
              Join our list for exclusive seasonal blooms and offers.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full h-12 px-4 rounded-lg bg-white text-[#3D162C] text-sm outline-none focus:ring-2 focus:ring-[#C89B4B]"
              />
              <button
                type="submit"
                className="h-12 rounded-lg bg-[#E05A84] text-white text-sm font-bold hover:bg-[#C89B4B] transition"
              >
                Subscribe Now
              </button>
            </form>
          </div>

        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#D9C8D0]">
          <p>© {new Date().getFullYear()} Bloomify. All Rights Reserved.</p>
          <p>Made with <span className="text-[#E05A84]">♥</span> for every beautiful moment.</p>
          <div className="flex gap-5">
            <a href="/terms" className="hover:text-[#F9D9E2]">Terms & Conditions</a>
            <a href="/privacy-policy" className="hover:text-[#F9D9E2]">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
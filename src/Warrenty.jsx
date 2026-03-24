// import Herosection from "./Herosection.mp4";
// import logo from "./logo.png";
// export default function WarrantyFooterExact() {
//   const trustItems = [
//     {
//       icon: (
//         <svg
//           width="28"
//           height="28"
//           fill="none"
//           stroke="#374151"
//           strokeWidth="1.6"
//           viewBox="0 0 24 24"
//         >
//           <rect x="3" y="4" width="18" height="18" rx="2" />
//           <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
//         </svg>
//       ),
//       label: "1 - year Limited\nWarranty",
//     },
//     {
//       icon: (
//         <svg
//           width="28"
//           height="28"
//           fill="none"
//           stroke="#374151"
//           strokeWidth="1.6"
//           viewBox="0 0 24 24"
//         >
//           <circle cx="12" cy="12" r="8" />
//           <path
//             d="M12 8v4l2.5 2.5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <path
//             d="M5.5 5.5A9.95 9.95 0 0112 3c2.76 0 5.26 1.12 7.07 2.93"
//             strokeLinecap="round"
//           />
//           <path
//             d="M5 3l.5 2.5L8 5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       ),
//       label: "30- Day Return\nPolicy",
//     },
//     {
//       icon: (
//         <svg
//           width="28"
//           height="28"
//           fill="none"
//           stroke="#374151"
//           strokeWidth="1.6"
//           viewBox="0 0 24 24"
//         >
//           <path
//             d="M12 3l7.5 3.75v5.25C19.5 16.5 16.2 20.7 12 22 7.8 20.7 4.5 16.5 4.5 12V6.75L12 3z"
//             strokeLinejoin="round"
//           />
//           <path
//             d="M9 12l2 2 4-4"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       ),
//       label: "Secure Checkout",
//     },
//     {
//       icon: (
//         <svg
//           width="28"
//           height="28"
//           fill="none"
//           stroke="#374151"
//           strokeWidth="1.6"
//           viewBox="0 0 24 24"
//         >
//           <circle cx="12" cy="12" r="9" />
//           <ellipse cx="12" cy="12" rx="3.5" ry="9" />
//           <path d="M3.5 8.5h17M3.5 15.5h17" strokeLinecap="round" />
//         </svg>
//       ),
//       label: "Global Support\nNetwork",
//     },
//   ];

//   const quickLinks = [
//     "Home",
//     "About Us",
//     "Intelligent Infrastructure",
//     "Institutional Solutions",
//     "Smart Shoe",
//     "Product",
//     "Advances",
//     "Contact Us",
//   ];

//   return (
//     <div
//       style={{
//         fontFamily: "'Segoe UI', sans-serif",
//         backgroundColor: "#ffffff",
//         color: "#1a1a1a",
//       }}
//     >
//       <section className="w-full max-w-[1255px] mx-auto px-6 py-[40px]">
//         <h2 className="text-[60px] font-semibold text-[#000000F2] leading-[56px] tracking-[-1.44px] font-['Inter'] mb-6">
//           Warranty & Trust Signals
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[14px]">
//           {trustItems.map((item, i) => (
//             <div
//               key={i}
//               className="w-[295px] h-[212px] bg-gray-100 rounded-[14px] px-[16px] py-[18px] flex flex-col gap-[12px]"
//             >
//               <div className="w-[48px] h-[48px] flex items-center justify-center">
//                 {item.icon}
//               </div>

//               <p className="w-[263px] relative top-[-1px] font-semibold text-[26.69px] leading-[32px] tracking-[0.2px] text-[#1D1D1F] whitespace-pre-line">
//                 {item.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="w-full max-w-[1240px] mx-auto px-6 pb-[36px]">
//         <div className="relative w-full h-[469px] rounded-[18px] overflow-hidden flex items-center justify-center bg-black">
//           {/* 🎥 Background Video */}
//           <video
//             autoPlay
//             muted
//             loop
//             playsInline
//             className="absolute inset-0 w-full h-full object-cover opacity-60"
//           >
//             <source src={Herosection} type="video/mp4" />
//           </video>

//           <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />

//           {/* 📝 Content */}
//           <div className="relative z-10 text-center px-4">
//             {/* <h2 className="text-white text-[30px] font-extrabold leading-[1.3] tracking-[-0.3px] mb-5">
//               The Next Standard <br />
//               Begins Here.
//             </h2> */}
//             <h2 className="w-[579px] h-[120px] text-white text-[60px] font-semibold leading-[100%] tracking-[2%] text-center mb-5">
//               The Next Standard <br />
//               Begins Here.
//             </h2>

//             <button className="bg-white text-[#111] text-[13px] font-semibold px-[24px] py-[9px] rounded-full tracking-[0.2px] hover:bg-gray-200 transition">
//               Request Demo
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* ── SECTION 3: FOOTER ── */}
//       <footer className="w-full max-w-[1240px] mx-auto px-6 ">
//         <div className="max-w-[1440px] mx-auto px-6 pt-[32px]">
//           {/* Top Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.4fr] gap-[40px] pb-[32px]">
//             {/* 🔵 Column 1: Brand */}
//             <div>
//               <div className="absolute top-[167px] left-[100px] opacity-100">
//                 <img
//                   src="/logo.png"
//                   alt="CLEVA Logo"
//                   className="w-[161.5px] h-[81.5px] object-contain"
//                 />
//               </div>

//               <p className="text-[11.5px] text-gray-500 leading-[1.7]">
//                 Cleva's innovative smart customizable shoes redefine footwear
//                 with revolutionary comfort, dynamic functionality, and limitless
//                 personalization for all ages. Featuring groundbreaking
//                 advancements like self-energy harvesting and precise
//                 self-lacing, Cleva offers bespoke branding options to amplify
//                 client presence in diverse environments, from schools to sports.
//               </p>
//             </div>

//             {/* 🔗 Column 2: Quick Links */}
//             <div>
//               <h4 className="text-[13px] font-bold text-[#111] mb-[14px]">
//                 Quick Links
//               </h4>

//               <ul className="flex flex-col gap-[8px]">
//                 {quickLinks.map((link) => (
//                   <li key={link}>
//                     <a
//                       href="#"
//                       className="text-[12px] text-gray-700 hover:text-purple-700 transition"
//                     >
//                       {link}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* 📞 Column 3: Contact */}
//             <div>
//               <h4 className="text-[13px] font-bold text-[#111] mb-[14px]">
//                 Contact Us
//               </h4>

//               <div className="flex flex-col gap-[12px]">
//                 {/* Email */}
//                 <div className="flex items-center gap-2">
//                   <svg
//                     width="14"
//                     height="14"
//                     fill="none"
//                     stroke="#374151"
//                     strokeWidth="1.7"
//                     viewBox="0 0 24 24"
//                   >
//                     <rect x="2" y="4" width="20" height="16" rx="2" />
//                     <path d="M2 7l10 7 10-7" strokeLinecap="round" />
//                   </svg>
//                   <span className="text-[12px] text-gray-700">
//                     Info@Cleva.in
//                   </span>
//                 </div>

//                 {/* Address */}
//                 <div className="flex items-start gap-2">
//                   <svg
//                     width="14"
//                     height="14"
//                     fill="none"
//                     stroke="#374151"
//                     strokeWidth="1.7"
//                     viewBox="0 0 24 24"
//                     className="mt-[2px]"
//                   >
//                     <path d="M12 21s-7-6.5-7-11a7 7 0 0114 0c0 4.5-7 11-7 11z" />
//                     <circle cx="12" cy="10" r="2.5" />
//                   </svg>
//                   <span className="text-[12px] text-gray-700 leading-[1.6]">
//                     Prestige Trade Tower, level11,
//                     <br />
//                     Palace Road, Bengaluru
//                     <br />
//                     560001
//                   </span>
//                 </div>

//                 {/* Phone */}
//                 <div className="flex items-center gap-2">
//                   <svg
//                     width="14"
//                     height="14"
//                     fill="none"
//                     stroke="#374151"
//                     strokeWidth="1.7"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M3 5.5A1.5 1.5 0 014.5 4h2.38a.5.5 0 01.48.37l.9 3.6a.5.5 0 01-.13.49l-1.5 1.5a11 11 0 005.88 5.88l1.5-1.5a.5.5 0 01.49-.13l3.6.9a.5.5 0 01.37.48V19.5A1.5 1.5 0 0119.5 21C10.44 21 3 13.56 3 5.5z" />
//                   </svg>
//                   <span className="text-[12px] text-gray-700">
//                     +91 78995 88688
//                   </span>
//                 </div>
//               </div>

//               <p className="text-[11px] text-gray-400 mt-[16px] leading-[1.6] italic">
//                 Partner with Cleva to revolutionise comfort, safety and
//                 performance through intelligent footwear innovation.
//               </p>
//             </div>
//           </div>

//           {/* Bottom Bar */}
//           <div className="border-t border-gray-200 pt-[16px] pb-[20px] flex flex-col md:flex-row items-center justify-between gap-4">
//             <p className="text-[11px] text-gray-400">
//               © Copyright 2026, Cleva All Rights Reserved
//             </p>

//             <div className="flex gap-[24px]">
//               {["Support", "Terms & Conditions", "Privacy Policy"].map(
//                 (item) => (
//                   <a
//                     key={item}
//                     href="#"
//                     className="text-[11px] text-gray-700 hover:text-purple-700 transition"
//                   >
//                     {item}
//                   </a>
//                 )
//               )}
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }
import Herosection from "./Herosection.mp4";
import logo from "./logo.png";

export default function WarrantyFooterExact() {
  const trustItems = [
    {
      icon: (
        <svg
          width="28"
          height="28"
          fill="none"
          stroke="#374151"
          strokeWidth="1.6"
          viewBox="0 0 24 24"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
        </svg>
      ),
      label: "1 - year Limited\nWarranty",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          fill="none"
          stroke="#374151"
          strokeWidth="1.6"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="8" />
          <path
            d="M12 8v4l2.5 2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 5.5A9.95 9.95 0 0112 3c2.76 0 5.26 1.12 7.07 2.93"
            strokeLinecap="round"
          />
          <path
            d="M5 3l.5 2.5L8 5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "30- Day Return\nPolicy",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          fill="none"
          stroke="#374151"
          strokeWidth="1.6"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 3l7.5 3.75v5.25C19.5 16.5 16.2 20.7 12 22 7.8 20.7 4.5 16.5 4.5 12V6.75L12 3z"
            strokeLinejoin="round"
          />
          <path
            d="M9 12l2 2 4-4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      label: "Secure Checkout",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          fill="none"
          stroke="#374151"
          strokeWidth="1.6"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="3.5" ry="9" />
          <path d="M3.5 8.5h17M3.5 15.5h17" strokeLinecap="round" />
        </svg>
      ),
      label: "Global Support\nNetwork",
    },
  ];

  const quickLinks = [
    "Home",
    "About Us",
    "Intelligent Infrastructure",
    "Institutional Solutions",
    "Smart Shoe",
    "Product",
    "Advances",
    "Contact Us",
  ];

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        backgroundColor: "#ffffff",
        color: "#1a1a1a",
      }}
    >
      <section className="w-full max-w-[1255px] mx-auto px-6 py-[40px]">
        <h2 className="text-[60px] font-semibold text-[#000000F2] leading-[56px] tracking-[-1.44px] font-['Inter'] mb-6">
          Warranty & Trust Signals
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[14px]">
          {trustItems.map((item, i) => (
            <div
              key={i}
              className="w-[295px] h-[212px] bg-gray-100 rounded-[14px] px-[16px] py-[18px] flex flex-col gap-[12px]"
            >
              <div className="w-[48px] h-[48px] flex items-center justify-center">
                {item.icon}
              </div>

              <p className="w-[263px] relative top-[-1px] font-semibold text-[26.69px] leading-[32px] tracking-[0.2px] text-[#1D1D1F] whitespace-pre-line">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full max-w-[1240px] mx-auto px-6 pb-[36px]">
        <div className="relative w-full h-[469px] rounded-[18px] overflow-hidden flex items-center justify-center bg-black">
          {/* 🎥 Background Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          >
            <source src={Herosection} type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />

          {/* 📝 Content */}
          <div className="relative z-10 text-center px-4">
            <h2 className="w-[579px] h-[120px] text-white text-[60px] font-semibold leading-[100%] tracking-[2%] text-center mb-5">
              The Next Standard <br />
              Begins Here.
            </h2>

            <button className="bg-white text-[#111] text-[13px] font-semibold px-[24px] py-[9px] rounded-full tracking-[0.2px] hover:bg-gray-200 transition">
              Request Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: FOOTER ── */}
      <footer className="w-full max-w-[1240px] mx-auto px-6">
        <div className="max-w-[1440px] mx-auto px-6 pt-[32px]">
          {/* Top Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.4fr] gap-[40px] pb-[32px]">
            {/* 🔵 Column 1: Brand */}
            <div>
              {/* Logo with exact CSS specs: width 161.5px, height 81.5px, top 167px, left 100px, opacity 1, angle 0deg */}
              <img
                src={logo}
                alt="CLEVA Logo"
                style={{
                  position: "absolute",
                  width: "161.5px",
                  height: "81.5px",
                  //   top: "167px",
                  left: "100px",
                  transform: "rotate(0deg)",
                  opacity: 1,
                  objectFit: "contain",
                }}
              />

              <p className="w-[359px] h-[198px] absolute left-[123px] text-[16px] leading-[140%] tracking-[0.02em] font-normal text-[#000000F2] opacity-100">
                Cleva's innovative smart customizable shoes redefine footwear
                with revolutionary comfort, dynamic functionality, and limitless
                personalization for all ages. Featuring groundbreaking
                advancements like self-energy harvesting and precise
                self-lacing, Cleva offers bespoke branding options to amplify
                client presence in diverse environments, from schools to sports.
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-bold text-[#111] mb-[14px]">
                Quick Links
              </h4>

              <ul className="flex flex-col gap-[8px]">
                {quickLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[12px] text-gray-700 hover:text-purple-700 transition"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-bold text-[#111] mb-[14px]">
                Contact Us
              </h4>

              <div className="flex flex-col gap-[12px]">
                {/* Email */}
                <div className="flex items-center gap-2">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="#374151"
                    strokeWidth="1.7"
                    viewBox="0 0 24 24"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M2 7l10 7 10-7" strokeLinecap="round" />
                  </svg>
                  <span className="text-[12px] text-gray-700">
                    Info@Cleva.in
                  </span>
                </div>

                {/* Address */}
                <div className="flex items-start gap-2">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="#374151"
                    strokeWidth="1.7"
                    viewBox="0 0 24 24"
                    className="mt-[2px]"
                  >
                    <path d="M12 21s-7-6.5-7-11a7 7 0 0114 0c0 4.5-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span className="text-[12px] text-gray-700 leading-[1.6]">
                    Prestige Trade Tower, level11,
                    <br />
                    Palace Road, Bengaluru
                    <br />
                    560001
                  </span>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-2">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="#374151"
                    strokeWidth="1.7"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 5.5A1.5 1.5 0 014.5 4h2.38a.5.5 0 01.48.37l.9 3.6a.5.5 0 01-.13.49l-1.5 1.5a11 11 0 005.88 5.88l1.5-1.5a.5.5 0 01.49-.13l3.6.9a.5.5 0 01.37.48V19.5A1.5 1.5 0 0119.5 21C10.44 21 3 13.56 3 5.5z" />
                  </svg>
                  <span className="text-[12px] text-gray-700">
                    +91 78995 88688
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-gray-400 mt-[16px] leading-[1.6] italic">
                Partner with Cleva to revolutionise comfort, safety and
                performance through intelligent footwear innovation.
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-200 pt-[16px] pb-[20px] flex flex-col md:flex-row items-center justify-between gap-4">
            {/* <p className="text-[11px] text-gray-400">
              © Copyright 2026, Cleva All Rights Reserved
            </p> */}
            <p
              className="text-[16px] leading-[140%] tracking-[0.02em] text-black/95 font-normal"
              style={{ fontFamily: "Epilogue" }}
            >
              © Copyright 2026, Cleva All Rights Reserved
            </p>
            <div className="flex gap-[24px]">
              {["Support", "Terms & Conditions", "Privacy Policy"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-[16px] leading-[140%] tracking-[0.02em] text-black/95 font-normal hover:text-purple-700 transition font-epilogue"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

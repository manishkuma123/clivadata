// import { useState } from "react";

// const specs = {
//   "Normal Shoe": [
//     { id: 1, icon: "battery",      label: "Battery Life", value: "Up to 18 hours",       theme: "purple" },
//     { id: 2, icon: "weight",       label: "Weight",       value: "1.2 KG",               theme: "dark"   },
//     { id: 3, icon: "material",     label: "Material",     value: "Aerospace grade alloy", theme: "dark"   },
//     { id: 4, icon: "connectivity", label: "Connectivity", value: "Wifi 6/ Bluetooth 5.3", theme: "blue"   },
//   ],
//   "Smart Shoe": [
//     { id: 1, icon: "battery",      label: "Battery Life", value: "Up to 24 hours",        theme: "purple" },
//     { id: 2, icon: "weight",       label: "Weight",       value: "1.5 KG",                theme: "dark"   },
//     { id: 3, icon: "sensor",       label: "Sensors",      value: "GPS + Accelerometer",   theme: "dark"   },
//     { id: 4, icon: "connectivity", label: "Connectivity", value: "Wifi 6/ Bluetooth 5.3", theme: "blue"   },
//   ],
// };

// const themeStyles = {
//     // background: var(--P3, #59168B);
// // background: #1D1D1F;background: #0071E3;


//   purple: { card: "bg-[#59168B]", label: "text-purple-200", value: "text-white" }, 
//   dark:   { card: "bg-[#1D1D1F]", label: "text-gray-400",   value: "text-white" },
//   blue:   { card: "bg-[#0071E3]", label: "text-blue-200",   value: "text-white" },
// };

// /* ── Icons ── */
// // const BatteryIcon = () => (
// //   <svg viewBox="0 0 48 22" fill="none" className="w-10 h-5">
// //     <rect x="1" y="3" width="38" height="16" rx="3" stroke="white" strokeWidth="2" fill="none"/>
// //     <rect x="3" y="5" width="16" height="12" rx="1.5" fill="white"/>
// //     <rect x="41" y="8" width="6" height="6" rx="1.5" stroke="white" strokeWidth="2" fill="none"/>
// //   </svg>
// // );
// const BatteryIcon = () => (
//   <svg
//     width="82"
//     height="82"
//     viewBox="0 0 82 82"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     {/* Outer battery body */}
//     <rect
//       x="4"
//       y="22"
//       width="62"
//       height="38"
//       rx="7"
//       stroke="white"
//       strokeWidth="5"
//       fill="none"
//     />
//     {/* Inner charge fill (roughly half full) */}
//     <rect
//       x="12"
//       y="30"
//       width="24"
//       height="22"
//       rx="3"
//       fill="white"
//     />
//     {/* Terminal nub on right */}
//     <rect
//       x="70"
//       y="33"
//       width="9"
//       height="16"
//       rx="3"
//       fill="white"
//     />
//   </svg>
// );

// const WeightIcon = () => (
//   <svg viewBox="0 0 36 42" fill="none" className="w-8 h-10">
//     <rect x="3" y="8" width="30" height="28" rx="4" stroke="white" strokeWidth="2" fill="none"/>
//     <path d="M14 8V5M22 8V5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
//     <text x="18" y="28" textAnchor="middle" fill="white" fontSize="11" fontWeight="700" fontFamily="sans-serif">kg</text>
//   </svg>
// );

// const MaterialIcon = () => (
//   <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
//     <path d="M6 30L12 10H24L30 30H6Z" stroke="white" strokeWidth="2" strokeLinejoin="round" fill="none"/>
//     <path d="M9 22H27" stroke="white" strokeWidth="2" strokeLinecap="round"/>
//     <path d="M7 26H29" stroke="white" strokeWidth="2" strokeLinecap="round"/>
//   </svg>
// );

// const WifiBtIcon = () => (
//   <svg viewBox="0 0 56 26" fill="none" className="w-12 h-6">
//     {/* Bluetooth */}
//     <path d="M4 8L14 16L9 21V3L14 8L4 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     {/* WiFi */}
//     <path d="M22 20C25 17 31 17 34 20"  stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
//     <path d="M19 15C24 10 33 10 38 15"  stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
//     <path d="M16 10C23 3 35 3 42 10"    stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
//     <circle cx="28" cy="24" r="2.5" fill="white"/>
//   </svg>
// );

// const SensorIcon = () => (
//   <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
//     <circle cx="18" cy="18" r="4" fill="white"/>
//     <circle cx="18" cy="18" r="8"  stroke="white" strokeWidth="2"   fill="none"/>
//     <circle cx="18" cy="18" r="13" stroke="white" strokeWidth="1.5" strokeDasharray="3 2" fill="none"/>
//   </svg>
// );

// function SpecIcon({ type }) {
//   switch (type) {
//     case "battery":      return <BatteryIcon />;
//     case "weight":       return <WeightIcon />;
//     case "material":     return <MaterialIcon />;
//     case "connectivity": return <WifiBtIcon />;
//     case "sensor":       return <SensorIcon />;
//     default:             return <BatteryIcon />;
//   }
// }

// export default function Specifications() {
//   const [selected, setSelected] = useState("Normal Shoe");
//   const [open, setOpen] = useState(false);
//   const options = ["Normal Shoe", "Smart Shoe"];
//   const cards = specs[selected];

//   return (
//     // bg-[#F4F4F6]bg-white rounded-3xl
//     // <div style={{ width: 500, height: 670 }} className="bg-[#F4F4F6] flex items-center justify-center font-sans">
//     //   <div className="bg-white shadow-xl p-5" style={{ width: 460, borderRadius: 18 }}>
// <div className="w-full h-full  flex items-center justify-center font-sans">
//   <div className="w-[1080px] h-[1545px]   p-7 relative">

//         {/* Header Row */}
//         <div className="flex items-start justify-between mb-4">
//           <div>
//             <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">
//               Specifications
//             </h1>
//             <p className="text-[10px] text-[#59168B] font-semibold tracking-widest mt-1 uppercase">
//               Powerful · Portable · Purposeful
//             </p>
//           </div>

//           {/* Dropdown */}
//           <div className="relative mt-1">
//             <p className="text-[10px] text-gray-400 mb-1 text-right">Select a shoe:</p>
//             <button
//               onClick={() => setOpen(!open)}
//               className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 bg-white text-sm font-semibold text-gray-800 shadow-sm hover:border-[#59168B] transition-all"
//             >
//               {selected}
//               <svg
//                 className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
//                 fill="none" viewBox="0 0 24 24" stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
//               </svg>
//             </button>

//             {open && (
//               <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-100 rounded-xl shadow-lg z-20 overflow-hidden">
//                 {options.map((opt) => (
//                   <button
//                     key={opt}
//                     onClick={() => { setSelected(opt); setOpen(false); }}
//                     className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors flex items-center gap-2
//                       ${opt === selected ? "bg-[#F3E8FF] text-[#59168B]" : "text-gray-700 hover:bg-gray-50"}`}
//                   >
//                     {opt === selected && (
//                       <svg className="w-3.5 h-3.5 text-[#59168B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/>
//                       </svg>
//                     )}
//                     {opt !== selected && <span className="w-3.5"/>}
//                     {opt}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-2 gap-3">
//           {cards.map((card, i) => {
//             const t = themeStyles[card.theme];
//             return (
//             //   <div
//             //     key={card.id}
//             //     className={`${t.card} p-4 flex flex-col justify-between transition-transform hover:scale-[1.02] hover:shadow-md cursor-default`}
//             //     style={{ borderRadius: 18, minHeight: 140 }}
//             //   >
//             <div
//   key={card.id}
//   className={`${t.card} p-5 rounded-[18px] w-[500px] h-[670px] flex flex-col justify-between transition-transform hover:scale-[1.02] hover:shadow-md cursor-default`}
// >
//                 <SpecIcon type={card.icon} />
//                 <div className="mt-3">
//                   {/* <p className={`text-[10px] font-semibold uppercase tracking-wider mb-0.5 ${t.label}`}>
//                     {card.label}
//                   </p> */}
//               <p className="font-inter font-bold text-[clamp(32px,5vw,64px)] leading-tight tracking-[-0.58px]">
//   {card.label}
// </p>
           
//                   {/* <p className={`text-base font-extrabold leading-snug ${t.value}`}> 
//                    */}
//                   <p className="font-inter font-bold text-[clamp(32px,5vw,64px)] leading-tight tracking-[-0.58px]">
//   {card.value}
// </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//       </div>
//     </div>
//   );
// }
import { useState } from "react";

const specs = {
  "Normal Shoe": [
    { id: 1, icon: "battery",      text: "Battery Life\nUp to 18 hours",        theme: "purple" },
    { id: 2, icon: "weight",       text: "Weight\n1.2 KG",                       theme: "dark"   },
    { id: 3, icon: "material",     text: "Material\nAerospace grade alloy",      theme: "dark"   },
    { id: 4, icon: "connectivity", text: "Connectivity\nWifi 6 / Bluetooth 5.3", theme: "blue"   },
  ],
  "Smart Shoe": [
    { id: 1, icon: "battery",      text: "Battery Life\nUp to 24 hours",         theme: "purple" },
    { id: 2, icon: "weight",       text: "Weight\n1.5 KG",                        theme: "dark"   },
    { id: 3, icon: "sensor",       text: "Sensors\nGPS + Accelerometer",         theme: "dark"   },
    { id: 4, icon: "connectivity", text: "Connectivity\nWifi 6 / Bluetooth 5.3", theme: "blue"   },
  ],
};

const themeStyles = {
  purple: { card: "bg-[#59168B]" },
  dark:   { card: "bg-[#1D1D1F]" },
  blue:   { card: "bg-[#0071E3]" },
};

/* ── Icons ── */
const BatteryIcon = () => (
  <svg width="82" height="82" viewBox="0 0 82 82" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="22" width="62" height="38" rx="7" stroke="white" strokeWidth="5" fill="none" />
    <rect x="12" y="30" width="24" height="22" rx="3" fill="white" />
    <rect x="70" y="33" width="9" height="16" rx="3" fill="white" />
  </svg>
);

// const WeightIcon = () => (
//   <svg viewBox="0 0 36 42" fill="none" className="w-8 h-10">
//     <rect x="3" y="8" width="30" height="28" rx="4" stroke="white" strokeWidth="2" fill="none" />
//     <path d="M14 8V5M22 8V5" stroke="white" strokeWidth="2" strokeLinecap="round" />
//     <text x="18" y="28" textAnchor="middle" fill="white" fontSize="11" fontWeight="700" fontFamily="sans-serif">kg</text>
//   </svg>
// );
const WeightIcon = () => (
  <svg viewBox="0 0 82 82" className="w-[82px] h-[82px]" fill="none">
    
    {/* Top circle (handle) */}
    <circle
      cx="41"
      cy="18"
      r="10"
      stroke="white"
      strokeWidth="3"
    />

    {/* Trapezoid base */}
    <path
      d="M12 70 L70 70 L58 30 L24 30 Z"
      fill="white"
    />

    {/* KG text */}
    <text
      x="41"
      y="55"
      textAnchor="middle"
      fill="black"
      fontSize="16"
      fontWeight="700"
      fontFamily="sans-serif"
    >
      Kg
    </text>

  </svg>
);
const MaterialIcon = () => (
  <svg viewBox="0 0 82 82" className="w-[82px] h-[82px]" fill="none">

    {/* Back tag */}
    <g transform="rotate(-20 30 40)">
      <rect
        x="12"
        y="20"
        width="36"
        height="48"
        rx="8"
        fill="white"
        opacity="0.6"
      />
    </g>

    {/* Middle tag */}
    <g transform="rotate(-10 36 40)">
      <rect
        x="18"
        y="18"
        width="36"
        height="48"
        rx="8"
        fill="white"
        opacity="0.8"
      />
    </g>

    {/* Front tag */}
    <g transform="rotate(5 42 40)">
      <rect
        x="24"
        y="16"
        width="36"
        height="48"
        rx="10"
        fill="white"
      />

      {/* Hole */}
      <circle cx="30" cy="22" r="3" fill="black" />
    </g>

  </svg>
);

const WifiBtIcon = () => (
  <svg
    width="209"
    height="140"
    viewBox="0 0 209 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Bluetooth icon — positioned at left:45, top:58 within the card */}
    <g transform="translate(45, 58)">
      {/* Vertical spine */}
      <line x1="41" y1="0" x2="41" y2="82" stroke="white" strokeWidth="5" strokeLinecap="round"/>
      {/* Upper right diagonal: spine top → right point → center */}
      <polyline
        points="41,0 72,24 41,41"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Lower right diagonal: center → right point → spine bottom */}
      <polyline
        points="41,41 72,58 41,82"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Left cross arms */}
      <line x1="41" y1="24" x2="10" y2="0"  stroke="white" strokeWidth="5" strokeLinecap="round"/>
      <line x1="41" y1="58" x2="10" y2="82" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    </g>

    {/* WiFi icon — positioned at left:127, top:58 within the card */}
    <g transform="translate(127, 58)">
      {/* Dot */}
      <circle cx="41" cy="74" r="6" fill="white"/>
      {/* Arc 1 (smallest) */}
      <path
        d="M24 57 Q41 44 58 57"
        stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"
      />
      {/* Arc 2 (medium) */}
      <path
        d="M12 44 Q41 26 70 44"
        stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"
      />
      {/* Arc 3 (largest) */}
      <path
        d="M1 31 Q41 8 81 31"
        stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"
      />
    </g>
  </svg>
);

// const WifiBtIcon = () => (
//   <svg viewBox="0 0 56 26" fill="none" className="w-12 h-6">
//     <path d="M4 8L14 16L9 21V3L14 8L4 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//     <path d="M22 20C25 17 31 17 34 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
//     <path d="M19 15C24 10 33 10 38 15" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
//     <path d="M16 10C23 3 35 3 42 10"   stroke="white" strokeWidth="2.5" strokeLinecap="round" />
//     <circle cx="28" cy="24" r="2.5" fill="white" />
//   </svg>
// );

const SensorIcon = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
    <circle cx="18" cy="18" r="4" fill="white" />
    <circle cx="18" cy="18" r="8"  stroke="white" strokeWidth="2"   fill="none" />
    <circle cx="18" cy="18" r="13" stroke="white" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
  </svg>
);

function SpecIcon({ type }) {
  switch (type) {
    case "battery":      return <BatteryIcon />;
    case "weight":       return <WeightIcon />;
    case "material":     return <MaterialIcon />;
    case "connectivity": return <WifiBtIcon />;
    case "sensor":       return <SensorIcon />;
    default:             return <BatteryIcon />;
  }
}

export default function Specifications() {
  const [selected, setSelected] = useState("Normal Shoe");
  const [open, setOpen] = useState(false);
  const options = ["Normal Shoe", "Smart Shoe"];
  const cards = specs[selected];

  return (
    <div className="w-full h-full flex items-center justify-center font-sans">
      <div className="w-[1080px] h-[1545px] p-7 relative">

        {/* Header Row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            {/* <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-tight">
              Specifications
            </h1> */}
            <h1 className="text-[60px] font-semibold leading-[68px] tracking-[-0.58px] text-black/90">
  Specifications
</h1>
            
            <p className="font-inter font-medium text-[28px] leading-[68px] tracking-[-0.58px] bg-gradient-to-r from-[#0F172B] via-[#1C398E] to-[#59168B] bg-clip-text text-transparent">
  Powerful · Portable · Purposeful
</p>
          </div>

          {/* Dropdown */}
          <div className="relative mt-1">
            {/* <p className="text-[10px] text-gray-400 mb-1 text-right">Select a shoe:</p> */}
            <p className="text-[22px] font-medium leading-[31px] tracking-[-0.58px] text-[#6E6E73] mb-1 text-right">
  Select a shoe:
</p>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 bg-white text-sm font-semibold text-gray-800 shadow-sm hover:border-[#59168B] transition-all"
            >
              {selected}
              <svg
                className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {open && (
              <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-100 rounded-xl shadow-lg z-20 overflow-hidden">
                {options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setSelected(opt); setOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors flex items-center gap-2
                      ${opt === selected ? "bg-[#F3E8FF] text-[#59168B]" : "text-gray-700 hover:bg-gray-50"}`}
                  >
                    {opt === selected && (
                      <svg className="w-3.5 h-3.5 text-[#59168B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                    {opt !== selected && <span className="w-3.5" />}
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 gap-3">
          {cards.map((card) => {
            const [line1, line2] = card.text.split("\n");
            const t = themeStyles[card.theme];
            return (
              <div
                key={card.id}
                className={`${t.card} p-5 rounded-[18px] w-[500px] h-[670px] flex flex-col justify-between transition-transform hover:scale-[1.02] hover:shadow-md cursor-default`}
              > 

                <SpecIcon type={card.icon} />
                <div className="mt-3">
                  <p className="font-inter font-bold text-[clamp(32px,5vw,64px)] leading-tight tracking-[-0.58px]  text-[#FFFFFF]">
                    {line1}
                  </p>
                  <p className="font-inter font-bold text-[clamp(32px,5vw,64px)] leading-tight tracking-[-0.58px] text-[#FFFFFF]">
                    {line2}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
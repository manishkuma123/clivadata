import { useState } from "react";
import normal from "./Frame1.png";
import smart from "./frame2.png";


import icon1 from "./ncoin1.png";
import icon2 from "./ncoin2.png";
import icon3 from "./ncoin3.png";
import icon4 from "./ncoin4.png";
import icon5 from "./ncoin5.png";
import icon6 from "./ncoin6.png";

const normalFeatures = [
  { customIcon: icon1, label: "Normal shoe structure" },
  { customIcon: icon2, label: "Manual string lacing" },
  { customIcon: icon3, label: "Standard factory branding" },
  { customIcon: icon4, label: "Basic Water Proofing" },
  { customIcon: icon5, label: "No integrated sensors" },
  { customIcon: icon6, label: "Standard Light Cushion" },
];
const smartFeatures = [
  { customIcon: icon1, label: "Self Energy Harvesting" },
  { customIcon: icon2, label: "Self Lacing with Rotatory Knob" },
  { customIcon: icon3, label: "Custom Branding Options" },
  { customIcon: icon4, label: "Water Proof & Durability" },
  { customIcon: icon5, label: "Smart Sensor Integration" },
  { customIcon: icon6, label: "Adaptive Responsive Cushioning" },
];
// const smartFeatures = [
//   { icon: "⚡", label: "Self Energy Harvesting" },
//   { icon: "🔩", label: "Self Lacing with Rotatory Knob" },
//   { icon: "🎨", label: "Custom Branding Options" },
//   { icon: "🛡️", label: "Water Proof & Durability" },
//   { icon: "📶", label: "Smart Sensor Integration" },
//   { icon: "🌊", label: "Adaptive Responsive Cushioning" },
// ];

const NORMAL_IMG = normal;
const SMART_IMG = smart;

export default function ShoeComparison() {
  const [isSmart, setIsSmart] = useState(false);

  const features = isSmart ? smartFeatures : normalFeatures;
  const img = isSmart ? SMART_IMG : NORMAL_IMG;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 flex flex-col items-center justify-center px-4 py-16 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .display { font-family: 'Syne', sans-serif; }
        .toggle-track { transition: background 0.4s ease; }
        .toggle-thumb {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.4s ease;
        }
        .feature-item { animation: fadeSlideIn 0.35s ease both; }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .shoe-img { transition: opacity 0.5s ease, transform 0.5s ease; }
      `}</style>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-semibold text-black/90 tracking-tight leading-[68px]">
          Comparison
        </h1>
        <p className="mt-2 text-lg md:text-2xl font-medium text-black/90 leading-[56px] tracking-[-1.44px]">
          Which one is right for you?
        </p>
      </div>

      <div
        className={`w-full max-w-[1236px] h-[755px] rounded-[18px] shadow-[2px_2px_4px_0px_#00000040] overflow-hidden transition-all duration-700 ${
          isSmart ? "bg-[#0e0e1a] text-[#FAFAFA]" : "bg-white/80 backdrop-blur-md text-slate-900"
        }`}
        style={{
          border: isSmart
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: isSmart
              ? "radial-gradient(circle at 60% 40%, #6c47ff33 0%, transparent 70%)"
              : "radial-gradient(circle at 30% 60%, #6c47ff11 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 p-8 md:p-12">
          {/* Toggle Row */}
          <div className="flex items-center justify-center gap-6 mb-10">
            {/* <span className="text-[38px] leading-[68px] tracking-[-0.58px] font-semibold bg-[linear-gradient(105.03deg,#0F172B_11.29%,#1C398E_50.84%,#59168B_90.05%)] bg-clip-text text-transparent drop-shadow-[0_2px_6px_rgba(28,57,142,0.3)]">
              Normal Shoe
            </span> */}

            <span className={`text-[38px] leading-[68px] tracking-[-0.58px] font-semibold transition-colors duration-300 ${
  isSmart
    ? "text-white"
    : "bg-[linear-gradient(105.03deg,#0F172B_11.29%,#1C398E_50.84%,#59168B_90.05%)] bg-clip-text text-transparent drop-shadow-[0_2px_6px_rgba(28,57,142,0.3)]"
}`}>
  Normal Shoe
</span>

            <button
              onClick={() => setIsSmart(!isSmart)}
              aria-label="Toggle shoe type"
              className="relative w-16 h-8 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span
                className={`toggle-track absolute inset-0 rounded-full ${
                  isSmart ? "bg-indigo-600" : "bg-amber-400"
                }`}
              />
              <span
                className={`toggle-thumb absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md`}
                style={{ transform: isSmart ? "translateX(32px)" : "translateX(0)" }}
              />
            </button>

            <span
              className={`text-[38px] leading-[68px] tracking-[-0.58px] font-semibold transition-colors duration-300 ${
                isSmart ? "text-amber-400" : "text-slate-400"
              }`}
            >
              Cleva Smart Shoe
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Shoe Image */}
            <div className="w-full md:w-[597px] h-[524px] rounded-[12px] overflow-hidden shadow-[2px_2px_4px_0px_#00000040] flex-shrink-0">
              <img
                key={isSmart ? "smart" : "normal"}
                src={img}
                alt={isSmart ? "Cleva Smart Shoe" : "Normal Shoe"}
                className="w-full h-full object-cover"
              />
            </div>

           <ul className="w-full md:w-1/2 space-y-4">
  {features.map((f, i) => (
    <li
      key={`${isSmart}-${i}`}
      className="feature-item flex items-center gap-3 pb-4"
      style={{
        animationDelay: `${i * 60}ms`,
        borderBottom: i < features.length  ? "1px solid #E2E8F0" : "none",
        width: "322px", // inline width
      }}
    >
      <span
        className={`w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0 ${
          isSmart ? "bg-indigo-900/60" : "bg-indigo-50"
        }`}
      >
        {/* {!isSmart && f.customIcon ? (
          <img src={f.customIcon} alt="" style={{ width: 25, height: 25 }} />
        ) : (
          <span className="text-lg text-amber-400">{f.icon}</span>
        )} */}

        <img src={f.customIcon} alt="" style={{ width: 25, height: 25 }} />
      </span>

      <span
        className={`text-[22px] leading-[100%] font-normal ${
          isSmart ? "text-slate-200" : "text-slate-700"
        }`}
      >
        {f.label}
      </span>
    </li>
  ))}
</ul>
          </div>
        </div>
      </div>
    </div>
  );
}
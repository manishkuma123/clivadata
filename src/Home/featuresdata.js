import PerformanceImage from "./shosefull.png";
import DesignImage from "../dropshipping.png";     
import IntelligenceImage from "../pngtree.png"; 
import Vectorsss from "./Vectorsss.png";
import React, { useState } from "react";
import Vectorsecond from "./Vectorsecond.png";


const FEATURES = [
  {
    id: "performance",
    label: "Performance",
    icon: Vectorsecond,
    image: PerformanceImage,
    description:
      "Built with next-generation architecture, [Product Name] delivers unmatched speed and responsiveness — whether you're working, training, or creating.",
    stat: "Upto 2x faster Processing",
  },
  {
    id: "design",
    label: "Design",
    icon: Vectorsss,
    image: DesignImage,
    description:
      "Crafted with precision and purpose, [Product Name] blends aesthetics with intuitive usability for a seamless experience.",
    stat: "Award-winning UI",
  },
  {
    id: "intelligence",
    label: "Intelligence",
    icon: Vectorsss,
    image: IntelligenceImage,
    description:
      "Powered by smart algorithms, [Product Name] adapts and learns to deliver smarter, faster outcomes every time.",
    stat: "Advance thermal Stability",
  },
];

// Fixed top positions for each card (collapsed state baseline)
const CARD_TOPS = {
  performance: 215,
  design: 471,
  intelligence: 606,
};

export default function FeaturesPage() {
  const [active, setActive] = useState("performance");
  const activeFeature = FEATURES.find((f) => f.id === active);

  return (
    <div className="relative w-[1440px] h-[828px] bg-white border border-black overflow-hidden">

      {/* Heading */}
      <h1
        className="absolute text-[60px] font-semibold text-black/90"
        style={{ top: "103px", left: "92px" }}
      >
        Features
      </h1>

      {/* ── Cards ── */}
      {FEATURES.map((feature) => {
        const isActive = active === feature.id;
        return (
          <div
            key={feature.id}
            onClick={() => setActive(feature.id)}
            className="absolute cursor-pointer"
            style={{
              left: "92px",
              top: `${CARD_TOPS[feature.id]}px`,
              width: isActive ? "505px" : "auto",
              height: isActive ? "216px" : "95px",
              backgroundColor: isActive ? "#1C398E" : "#E8ECF8",
              borderRadius: "64px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: isActive ? "21px 27px" : "0 27px",
              display: "flex",
              flexDirection: isActive ? "column" : "row",
              alignItems: isActive ? "flex-start" : "center",
              gap: isActive ? "0" : "10px",
              transition: "height 0.35s cubic-bezier(0.4,0,0.2,1), background-color 0.3s ease, padding 0.35s ease",
              overflow: "hidden",
            }}
          >
            {/* Icon + Label row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginTop: isActive ? "8px" : "0",
              }}
            >
              <img
                src={feature.icon}
                alt=""
                style={{
                  width: "37px",
                  height: "37px",
                  flexShrink: 0,
                  filter: isActive
                    ? "none"
                    : "invert(30%) sepia(60%) saturate(400%) hue-rotate(200deg)",
                }}
              />
              <h2
                style={{
                  fontSize: "35px",
                  fontWeight: 500,
                  lineHeight: 1,
                  color: isActive ? "#fff" : "#1C398E",
                  whiteSpace: "nowrap",
                  margin: 0,
                }}
              >
                {feature.label}
              </h2>
            </div>

            {/* Description — animates in when active */}
            <p
              style={{
                marginTop: "12px",
                marginLeft: "49px",
                width: "380px",
                fontSize: "18px",
                color: "#fff",
                opacity: isActive ? 1 : 0,
                maxHeight: isActive ? "120px" : "0px",
                transition: "opacity 0.3s ease 0.1s, max-height 0.35s ease",
                overflow: "hidden",
                lineHeight: "1.5",
              }}
            >
              {feature.description}
            </p>
          </div>
        );
      })}

      {/* ── Feature Image (changes on click) ── */}
      <img
        key={active}
        src={activeFeature.image}
        alt={`${activeFeature.label} visual`}
        className="absolute"
        style={{
          width: "677px",
          height: "350px",
          top: "271px",
          left: "692px",
          animation: "fadeIn 0.4s ease",
        }}
      />

      {/* ── Vertical Line ── */}
      <div
        className="absolute bg-black"
        style={{ width: "1px", height: "84px", top: "539px", left: "723px" }}
      />

      {/* ── Bottom-left stat ── */}
      <div
        className="absolute text-[#848489]"
        style={{
          width: "243px",
          top: "640px",
          left: "662px",
          fontFamily: "Poppins, sans-serif",
          fontSize: "28px",
          lineHeight: "25px",
          letterSpacing: "0.02em",
          opacity: 0.8,
        }}
      >
        40% improved efficiency
      </div>

      {/* ── Top-right stat ── */}
      <div
        key={`stat-${active}`}
        className="absolute text-[#848489]"
        style={{
          width: "260px",
          top: "212px",
          left: "1110px",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 400,
          fontSize: "28px",
          lineHeight: "1.3",
          letterSpacing: "0.02em",
          opacity: 0.8,
          animation: "fadeIn 0.4s ease",
        }}
      >
        {activeFeature.stat}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
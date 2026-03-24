// import { useState } from "react";
// import frame3 from "./frame3.png"
// import frame4 from "./frame4.png"

// const content = {
//   school: {
//     description:
//       "Automated attendance and real-time campus safety monitoring. Our systems help reduce lost instructional time by managing student transitions seamlessly.",
//     ranges: [
//       { name: "Artix", subtitle: "School Uniform Excellence" },
//       { name: "StrikeX", subtitle: "Multi-Sport Performance" },
//     ],
//   },
//   enterprise: {
//     description:
//       "Connected safety boots that detect falls and monitor physical stress. This proactive approach prevents accidents before they happen and optimizes work schedules. Connected safety boots that detect falls and monitor physical stress. This proactive approach prevents accidents before they happen and optimizes work schedules.",
//   },
// };

// export default function InstitutionalSolution() {
//   const [active, setActive] = useState("school");
//   const current = content[active];

//   return (
//     <div className="min-h-screen bg-[#f5f3ee] flex flex-col items-center font-sans">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&family=Poppins:wght@400&display=swap');
//         .display { font-family: 'Playfair Display', serif; }
//         body, * { font-family: 'DM Sans', sans-serif; }
//         .fade-in {
//           animation: fadeUp 0.45s ease both;
//         }
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(12px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .pill-btn {
//           transition: background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
//         }
//       `}</style>

//       {/* Title */}
//       <div className="w-full max-w-3xl px-6 pt-14 pb-6 text-center">
//         <h1 className="display text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
//           Institutional Solution
//         </h1>
//       </div>

//       {/* Hero Image */}
//       <div className="w-full overflow-hidden rounded-none shadow-lg" style={{ height: 511 }}>
//         <img
//           src={active === "enterprise" ? frame4 : frame3}
//           alt="Institutional shoes on campus floor"
//           className="w-full h-full object-cover object-top"
//           style={{ filter: "brightness(0.97) contrast(1.02)" }}
//         />
//       </div>

    
// <div
//  className="mt-10"
//   style={{
//     width: 460,
//     height: 66,
//     borderRadius: 36,
//     backgroundColor: "white",
//     border: "1px solid #e2e8f0",
//     padding: "4px",
//     display: "flex",
//     alignItems: "center",
//     boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
//   }}
// >
//   {["school", "enterprise"].map((tab) => (
//     <button
//       key={tab}
//       onClick={() => setActive(tab)}
//       className="pill-btn"
//       style={{
//         flex: 1,
//         height: "100%",
//         borderRadius: 32,
//         border: "none",
//         cursor: "pointer",
//         fontSize: 14,
//         fontWeight: 600,
//         fontFamily: "DM Sans, sans-serif",
//         transition: "background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease",
//         backgroundColor: active === tab ? "#333336" : "transparent",
//         color: active === tab ? "#ffffff" : "#333336",
//         boxShadow: active === tab ? "0 2px 8px rgba(0,0,0,0.18)" : "none",
//       }}
//     >
//       {tab === "school" ? "School Overview" : "Enterprise Overview"}
//     </button>
//   ))}
// </div>

//       <div
//         key={active}
//         className="fade-in mt-10 text-center"
//         style={{ maxWidth: 1100, width: "100%", padding: "0 24px" }}
//       >
//         {active === "enterprise" ? (
//           /* Enterprise: description only, fixed box with vertical centering */
//           <div
//             style={{
//               width: 775,
//               height: 170,
//               margin: "0 auto",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             <p
//               style={{
//                 fontFamily: "Poppins, sans-serif",
//                 fontWeight: 400,
//                 fontSize: 22,
//                 lineHeight: "34px",
//                 letterSpacing: "-0.58px",
//                 color: "#000000",
//                 textAlign: "center",
//               }}
//             >
//               {current.description}
//             </p>
//           </div>
//         ) : (
//           /* School: description + ranges */
//           <div className="space-y-4">
//             <p
//               style={{
//                 fontFamily: "Poppins, sans-serif",
//                 fontWeight: 400,
//                 fontSize: 28,
//                 lineHeight: "34px",
//                 letterSpacing: "-0.58px",
//                 color: "#000000",
//                 textAlign: "center",
//               }}
//             >
//               {current.description}
//             </p>

//             <div className="space-y-1">
//               <p
//                 style={{
//                   fontFamily: "Poppins, sans-serif",
//                   fontWeight: 400,
//                   fontSize: 22,
//                   lineHeight: "34px",
//                   letterSpacing: "-0.58px",
//                   color: "#000000",
//                   textAlign: "center",
//                 }}
//               >
//                 These have{" "}
//                 <span style={{ fontWeight: 400 }}>
//                   {current.ranges.length} Different Product Ranges:
//                 </span>
//               </p>
//               {current.ranges.map((r) => (
//                 <p
//                   key={r.name}
//                   style={{
//                     fontFamily: "Poppins, sans-serif",
//                     fontWeight: 400,
//                     fontSize: 22,
//                     lineHeight: "34px",
//                     letterSpacing: "-0.58px",
//                     color: "#000000",
//                     textAlign: "center",
//                   }}
//                 >
//                   {r.name}: {r.subtitle}
//                 </p>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

      

//       <div className="mt-10 mb-16 flex justify-center">
//   <button
//     className="
//       w-[194px] h-[59px]          /* width & height */
//       rounded-[980px]             /* border-radius */
//       border border-black         /* 1px solid #000000 */
//       px-[13px] py-[11px]         /* padding */
//       text-sm font-semibold text-slate-900
//       hover:bg-slate-900 hover:text-white
//       transition-all duration-300 ease-out
//       shadow-[2px_2px_4px_0_rgba(0,0,0,0.25)]
//       flex items-center justify-center gap-[10px]
//     "
//     onClick={() => {
//       console.log("Button clicked! Navigation logic goes here.");
//     }}
//   >
//     Know More
//   </button>
// </div>
//     </div>
//   );
// }

import { useState } from "react";
import frame3 from "./frame3.png"
import frame4 from "./frame4.png"

const content = {
  school: {
    description:
      "Automated attendance and real-time campus safety monitoring. Our systems help reduce lost instructional time by managing student transitions seamlessly.",
    ranges: [
      { name: "Artix", subtitle: "School Uniform Excellence" },
      { name: "StrikeX", subtitle: "Multi-Sport Performance" },
    ],
  },
  enterprise: {
    description:
      "Connected safety boots that detect falls and monitor physical stress. This proactive approach prevents accidents before they happen and optimizes work schedules. Connected safety boots that detect falls and monitor physical stress. This proactive approach prevents accidents before they happen and optimizes work schedules.",
  },
};

export default function InstitutionalSolution() {
  const [active, setActive] = useState("school");
  const current = content[active];

  return (
    <div className="min-h-screen bg-[#f5f3ee] flex flex-col items-center font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&family=Poppins:wght@400&family=Inter:wght@500&display=swap');
        .display { font-family: 'Playfair Display', serif; }
        body, * { font-family: 'DM Sans', sans-serif; }
        .fade-in {
          animation: fadeUp 0.45s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pill-btn {
          transition: background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
        }
        .tab-label {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-style: normal;
          font-size: 17px;
          line-height: 34px;
          letter-spacing: -0.58px;
          vertical-align: middle;
          width: 155px;
          height: 34px;
          opacity: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      {/* Title */}
      <div className="w-full max-w-3xl px-6 pt-14 pb-6 text-center">
        <h1 className="display text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
          Institutional Solution
        </h1>
      </div>

      {/* Hero Image */}
      <div className="w-full overflow-hidden rounded-none shadow-lg" style={{ height: 511 }}>
        <img
          src={active === "enterprise" ? frame4 : frame3}
          alt="Institutional shoes on campus floor"
          className="w-full h-full object-cover object-top"
          style={{ filter: "brightness(0.97) contrast(1.02)" }}
        />
      </div>

      {/* Toggle */}
      <div
        className="mt-10"
        style={{
          width: 460,
          height: 66,
          borderRadius: 36,
          backgroundColor: "white",
          border: "1px solid #e2e8f0",
          padding: "4px",
          display: "flex",
          alignItems: "center",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        }}
      >
        {["school", "enterprise"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className="pill-btn"
            style={{
              flex: 1,
              height: "100%",
              borderRadius: 32,
              border: "none",
              cursor: "pointer",
              transition: "background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease",
              backgroundColor: active === tab ? "#333336" : "transparent",
              color: active === tab ? "#FFFFFF" : "#333336",
              boxShadow: active === tab ? "0 2px 8px rgba(0,0,0,0.18)" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="tab-label">
              {tab === "school" ? "School Overview" : "Enterprise Overview"}
            </span>
          </button>
        ))}
      </div>

      <div
        key={active}
        className="fade-in mt-10 text-center"
        style={{ maxWidth: 1100, width: "100%", padding: "0 24px" }}
      >
        {active === "enterprise" ? (
          <div
            style={{
              width: 775,
              height: 170,
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 400,
                fontSize: 22,
                lineHeight: "34px",
                letterSpacing: "-0.58px",
                color: "#000000",
                textAlign: "center",
              }}
            >
              {current.description}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 400,
                fontSize: 28,
                lineHeight: "34px",
                letterSpacing: "-0.58px",
                color: "#000000",
                textAlign: "center",
              }}
            >
              {current.description}
            </p>

            <div className="space-y-1">
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 400,
                  fontSize: 22,
                  lineHeight: "34px",
                  letterSpacing: "-0.58px",
                  color: "#000000",
                  textAlign: "center",
                }}
              >
                These have{" "}
                <span style={{ fontWeight: 400 }}>
                  {current.ranges.length} Different Product Ranges:
                </span>
              </p>
              {current.ranges.map((r) => (
                <p
                  key={r.name}
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontSize: 22,
                    lineHeight: "34px",
                    letterSpacing: "-0.58px",
                    color: "#000000",
                    textAlign: "center",
                  }}
                >
                  {r.name}: {r.subtitle}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 mb-16 flex justify-center">
        <button
          className="
            w-[194px] h-[59px]
            rounded-[980px]
            border border-black
            px-[13px] py-[11px]
            text-sm font-semibold text-slate-900
            hover:bg-slate-900 hover:text-white
            transition-all duration-300 ease-out
            shadow-[2px_2px_4px_0_rgba(0,0,0,0.25)]
            flex items-center justify-center gap-[10px]
          "
          onClick={() => {
            console.log("Button clicked! Navigation logic goes here.");
          }}
        >
          Know More
        </button>
      </div>
    </div>
  );
}
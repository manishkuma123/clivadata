// import React, { useState } from "react";
// import home from "../home.mp4";
// import sidebarShapeClosed from "./Vector8.png";
// import sidebarShapeOpen from "./Vector8.png";
// import clevaLogo from "./logo.png";
// import closeButtonImg from "./Vector.png";
// import openButtonImg from "./vectors.png";
// import scrollup from './firstpage.png'
// const menuItems = [
//   { label: "Home" },
//   { label: "About Us" },
//   { label: "Intelligent Infrastructure" },
//   { label: "Institutional Solutions" },
//   { label: "Smart Shoe" },
//   { label: "Product" },
//   { label: "Advance" },
//   { label: "Contact Us" },
// ];

// const FullScreenVideo = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="relative w-screen h-[904px]  overflow-hidden font-sans bg-white">

   
//       <video
//         style={{
//           position: "absolute",
//           inset: 0,
//           width: "100%",
//           height: "100%",
//           objectFit: "cover",
//           zIndex: 0,
//         }}
//         src={home}
//         autoPlay
//         loop
//         muted
//       />

//       {/* ── Headline text ── */}
//       <div
//         style={{
//           position: "absolute",
//           color: "white",
//           top: "80px",
//           right: "80px",
//           width: "379px",
//           height: "180px",
//           fontWeight: 600,
//           fontSize: "60px",
//           lineHeight: "100%",
//           letterSpacing: "-0.02em",
//           fontFamily: "'Inter', sans-serif",
//           display: "flex",
//           alignItems: "center",
//           zIndex: 1,
//         }}
//       >
//         The Dignity of Every Step
//       </div>

//       {/* ── Sidebar shape — CLOSED ── */}
//       <img
//         src={sidebarShapeClosed}
//         alt=""
//         aria-hidden="true"
//         style={{
//           position: "absolute",
//           width: "473px",
//           height: "1190px",
//           top: "-111px",
//           left: "-325px",
//           opacity: isOpen ? 0 : 1,
//           pointerEvents: "none",
//           userSelect: "none",
//           zIndex: 10,
//           transition: "opacity 0.3s ease-out",
//         }}
//       />

//       {/* ── Sidebar shape — OPEN ── */}
//       <img
//         src={sidebarShapeOpen}
//         alt=""
//         aria-hidden="true"
//         style={{
//           position: "absolute",
//           width: "586px",
//           height: "1474px",
//           top: "-257px",
//           left: "-263px",
//           opacity: isOpen ? 1 : 0,
//           pointerEvents: "none",
//           userSelect: "none",
//           zIndex: 10,
//           transition: "opacity 0.3s ease-out",
//         }}
//       />

//       {/* ── CLEVA Logo ── */}
//       <img
//         src={clevaLogo}
//         alt="CLEVA"
//         style={{
//           position: "absolute",
//           width: isOpen ? "143px" : "105px",
//           height: isOpen ? "72px" : "53px",
//           top: isOpen ? "56px" : "88px",
//           left: isOpen ? "46px" : "7px",
//           opacity: 1,
//           zIndex: 20,
//           objectFit: "contain",
//           transition: "width 0.3s ease-out, height 0.3s ease-out, top 0.3s ease-out, left 0.3s ease-out",
//         }}
//       />

      
//       {!isOpen && (
//         <button
//           onClick={() => setIsOpen(true)}
//           aria-label="Open menu"
//           style={{
//             position: "absolute",
//             width: "63px",
//             height: "63px",
//             top: "141px",
//             left: "25px",
//             background: "none",
//             border: "none",
//             cursor: "pointer",
//             padding: 0,
//             zIndex: 30,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           <img
//             src={openButtonImg}
//             alt="Open menu"
//             style={{ width: "63px", height: "63px", objectFit: "contain" }}
//           />
//         </button>
//       )}

     
//       {isOpen && (
//         <div
//           style={{
//             position: "absolute",
//             top: "156px",
//             left: "55px",
//             zIndex: 20,
//             display: "flex",
//             flexDirection: "column",
//             animation: "fadeIn 0.3s ease-out",
//           }}
//         >
//           {/* Nav links */}
//           <nav>
//             <ul
//               style={{
//                 listStyle: "none",
//                 margin: 0,
//                 padding: 0,
//                 paddingTop: "3px",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "7px",
//               }}
//             >
//               {menuItems.map(({ label }, idx) => (
//                 <li
//                   key={idx}
//                   style={{
//                     cursor: "pointer",
//                     color: "#222",
//                     fontFamily: "Inter, sans-serif",
//                     fontWeight: 400,
//                     fontSize: "20px",
//                     lineHeight: "24px",
//                     letterSpacing: "0.04em",
//                     transition: "color 0.2s",
//                   }}
//                   onMouseEnter={(e) => (e.currentTarget.style.color = "#1a56db")}
//                   onMouseLeave={(e) => (e.currentTarget.style.color = "#222")}
//                 >
//                   {label}
//                 </li>
//               ))}
//             </ul>
//           </nav>

         
//           <button
//             onClick={() => setIsOpen(false)}
//             aria-label="Close menu"
//             style={{
//               marginTop: "24px",
//               background: "none",
//               border: "none",
//               cursor: "pointer",
//               padding: 0,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "flex-start",
//             }}
//           >
//             <img
//               src={closeButtonImg}
//               alt="Close"
//               style={{ width: "55px", height: "59px", objectFit: "contain" }}
//             />
//           </button>
//         </div>
//       )}

      
//       <style>{`
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to   { opacity: 1; }
//         }
//       `}</style>

// {/* <img
//   src={scrollup}
//   alt="Scroll"
//   className="
//     absolute w-[46.02px] h-[8.07px] top-[845.09px] left-[697.08px]
//     -rotate-[179.5deg] opacity-100 border border-[#9CC6E2]
//     shadow-[2px_2px_4px_0_rgba(131,137,145,0.5)] z-[1]
//   "
// /> */}

//       {/* ── Scroll Up Text ── */}
//       {/* <div
//         style={{
//           position: "absolute",
//           width: "91px",
//           height: "23px",
//           top: "865px",
//           left: "675px",
//           opacity: 1,
//           fontFamily: "Inter, sans-serif",
//           fontWeight: 400,
//           fontSize: "22px",
//           lineHeight: "104%",
//           letterSpacing: "0%",
//           color: "#A9E7F5",
//           boxShadow: "2px 2px 4px 0px #83899180",
//           zIndex: 1,
//         }}
//       >
//         Scroll up
//       </div> */}
//     </div>
//   );
// };

// export default FullScreenVideo;
import React, { useState } from "react";
import home from "../home.mp4";
import sidebarShapeClosed from "./Vector8.png";
import sidebarShapeOpen from "./Vector8.png";
import clevaLogo from "./logo.png";
import closeButtonImg from "./Vector.png";
import openButtonImg from "./vectors.png";
import firstshoespic from './firstshoespic.png';

const menuItems = [
  { label: "Home" },
  { label: "About Us" },
  { label: "Intelligent Infrastructure" },
  { label: "Institutional Solutions" },
  { label: "Smart Shoe" },
  { label: "Product" },
  { label: "Advance" },
  { label: "Contact Us" },
];

const FullScreenVideo = () => {
  const [isOpen, setIsOpen] = useState(false);
// const [isOpen, setIsOpen] = useState(false);
const [activeIndex, setActiveIndex] = useState(0); // 👈 add this
  return (
    <div className="relative w-screen h-[904px] overflow-hidden font-sans bg-white">

      {/* ── Video ── */}
      <video
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
        src={home}
        autoPlay
        loop
        muted
      />

      {/* ── Headline text ── */}
      <div
        style={{
          position: "absolute",
          color: "white",
          top: "80px",
          right: "80px",
          width: "379px",
          height: "180px",
          fontWeight: 600,
          fontSize: "60px",
          lineHeight: "100%",
          letterSpacing: "-0.02em",
          fontFamily: "'Inter', sans-serif",
          display: "flex",
          alignItems: "center",
          zIndex: 1,
        }}
      >
        The Dignity of Every Step
      </div>

      {/* ── Sidebar shape — CLOSED ── */}
      <img
        src={sidebarShapeClosed}
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "473px",
          height: "1190px",
          top: "-111px",
          left: "-325px",
          opacity: isOpen ? 0 : 1,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 10,
          transition: "opacity 0.3s ease-out",
        }}
      />

      {/* ── Sidebar shape — OPEN ── */}
      <img
        src={sidebarShapeOpen}
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "586px",
          height: "1474px",
          top: "-257px",
          left: "-263px",
          opacity: isOpen ? 1 : 0,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 10,
          transition: "opacity 0.3s ease-out",
        }}
      />

      {/* ── CLEVA Logo ── */}
      <img
        src={clevaLogo}
        alt="CLEVA"
        style={{
          position: "absolute",
          width: isOpen ? "143px" : "105px",
          height: isOpen ? "72px" : "53px",
          top: isOpen ? "56px" : "88px",
          left: isOpen ? "46px" : "7px",
          opacity: 1,
          zIndex: 20,
          objectFit: "contain",
          transition: "width 0.3s ease-out, height 0.3s ease-out, top 0.3s ease-out, left 0.3s ease-out",
        }}
      />

      {/* ── Open Button — always show when closed ── */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        style={{
          position: "absolute",
          width: "63px",
          height: "63px",
          top: "141px",
          left: "25px",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          zIndex: 30,
          display: isOpen ? "none" : "flex",   
          alignItems: "center",
          justifyContent: "center",
          transition: "all 300ms ease-out",
        }}
      >
        <img
          src={openButtonImg}
          alt="Open menu"
          style={{ width: "63px", height: "63px", objectFit: "contain" }}
        />
      </button>

      {/* ── Nav Menu ── */}
      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "156px",
            left: "55px",
            zIndex: 20,
            display: "flex",
            flexDirection: "column",
            animation: "fadeIn 0.3s ease-out",
          }}
        >
          {/* <nav>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                paddingTop: "3px",
                display: "flex",
                flexDirection: "column",
                gap: "7px",
              }}
            >
              {menuItems.map(({ label }, idx) => (
                <li
                  key={idx}
                  style={{
                    cursor: "pointer",
                    color: "#222",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 400,
                    fontSize: "20px",
                    lineHeight: "24px",
                    letterSpacing: "0.04em",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#1a56db")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#222")}
                >
                  {label}
                </li>
              ))}
            </ul>
          </nav>
           */}

           <nav>
  <ul
    style={{
      listStyle: "none",
      margin: 0,
      padding: 0,
      paddingTop: "3px",
      display: "flex",
      flexDirection: "column",
      gap: "7px",
    }}
  >
    {menuItems.map(({ label }, idx) => (
     
      <li
  key={idx}
  onClick={() => setActiveIndex(idx)}
  style={{
    cursor: "pointer",
    color: activeIndex === idx ? "#000000" : "#000000B2",
    fontFamily: "Inter, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "20px",
    lineHeight: "24px",
    letterSpacing: "0.04em",
    verticalAlign: "middle",
    width: "251px",        // 👈 added
    height: "24px",        // 👈 added
    opacity: 1,            // 👈 added
    display: "flex",       // 👈 for vertical align middle
    alignItems: "center",  // 👈 for vertical align middle
    transition: "color 0.2s",
  }}
  onMouseEnter={(e) =>
    (e.currentTarget.style.color = "#000000")
  }
  onMouseLeave={(e) =>
    (e.currentTarget.style.color =
      activeIndex === idx ? "#000000" : "#000000B2")
  }
>
  {label}
</li>
    ))}
  </ul>
</nav>
        </div>
      )}

      {/* ── Close Button ── */}
      <button
        onClick={() => setIsOpen(false)}
        aria-label="Close menu"
        style={{
          position: "absolute",
          width: "55px",
          height: "59px",
          top: "770px",
          left: "84px",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          zIndex: 30,
          display: isOpen ? "flex" : "none",   
          alignItems: "center",
          justifyContent: "flex-start",
          transition: "all 300ms ease-out",
        }}
      >
        <img
          src={closeButtonImg}
          alt="Close"
          style={{
            width: "55px",
            height: "59px",
            objectFit: "contain",
            opacity: 1,
          }}
        />
      </button>

      {/* <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style> */}
{/* ── Shoe Icon ── */}
      <img
        src={firstshoespic}
        alt="Shoe"
        style={{
          position: "absolute",
          width: "21px",
          height: "21px",
          top: "160px",
          left: "25px",
          // transform: "rotate(-180deg)",
          opacity: 1,
          zIndex: 30,
          objectFit: "contain",
          animation: "shoeEntrance 0.6s ease-out forwards",
        }}
      />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes shoeEntrance {
          0% {
            opacity: 0;
            // transform: rotate(-180deg) scale(0.3);
          }
          60% {
            // transform: rotate(-180deg) scale(1.1);
          }
          100% {
            opacity: 1;
            // transform: rotate(-180deg) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default FullScreenVideo;
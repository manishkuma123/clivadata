
import right from "./right.png";
import up from "./up.png";
import lefft from "./left.png";

import  Vectorsss from "./Vectorsss.png"
  
import React from "react";
import Vectorsecond from "./Vectorsecond.png";
import FeatureImage from "./shosefull.png";

export default function FeaturesPage() {
  return (
    // <div className="relative w-screen h-screen bg-white">
    <div className="relative w-[1440px] h-[828px] bg-white border border-black">

      {/* Heading */}
      <h1
        className="absolute text-[60px] font-semibold text-black/90"
        style={{ top: "103px", left: "92px" }}
      >
        Features
      </h1>

      
      <div
        className="absolute bg-[#1C398E] rounded-[64px] shadow-md px-[27px] py-[21px]"
        style={{
          width: "505px",
          height: "216px",
          top: "215px",
          left: "92px",
        }}
      >
        <img
          src={Vectorsecond}
          alt=""
          className="absolute top-[47px] left-[28px] w-[37px] h-[37px] "
        />

        <h2 className="absolute top-[39px] left-[85px] text-[35px] text-white font-medium">
          Performance
        </h2>

        <p className="absolute top-[100px] left-[85px] w-[380px] text-white text-[18px]">
          Built with next-generation architecture,{" "}
          <span className="font-medium">[Product Name]</span> delivers unmatched
          speed and responsiveness.
        </p>
      </div>

      {/* Design Card */}
      <div
        className="absolute bg-[#1C398E] rounded-[64px] shadow-md flex items-center gap-[10px] px-[27px] py-[21px]"
        style={{
          width: "276px",
          height: "95px",
          top: "471px",
          left: "92px",
        }}
      >
        <img
          src={Vectorsss}
          alt=""
          className="w-[37px] h-[37px] "
        />

        <h2 className="text-[35px] text-white font-medium leading-none">
          Design
        </h2>
      </div>

      {/* Intelligence Card */}
      <div
        className="absolute bg-[#1C398E] rounded-[64px] shadow-md flex items-center gap-[10px] px-[27px] py-[21px]"
        style={{
          width: "395px",
          height: "95px",
          top: "606px",
          left: "92px",
        }}
      >
        <img
          src={Vectorsss}
          alt=""
          className="w-[37px] h-[37px]"
        />

        <h2 className="text-[35px] text-white font-medium leading-none">
          Intelligence
        </h2>
      </div>

      {/* Feature Image */}
      <img
        src={FeatureImage}
        alt="feature visual"
        className="absolute"
        style={{
          width: "677px",
          height: "350px",
          top: "271px",
          left: "692px",
        }}
      />

      {/* Vertical Line */}
      <div
        className="absolute bg-black"
        style={{
          width: "1px",
          height: "84px",
          top: "539px",
          left: "723px",
        }}
      />

      {/* Text */}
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



<div
  className="absolute  text-[#848489]"
  style={{
    width: "243px",
    height: "59px",
    top: "212px",
    left: "1110px",
    fontFamily: "Poppins, sans-serif",
    fontWeight: 400,
    fontSize: "28px",
    lineHeight: "25px",
    letterSpacing: "0.02em",
    opacity: 0.8,
  }}
>
  Upto 2x faster Processing
</div>
<div  
  className="absolute text-[#848489]"
  style={{
    width: "243px",
    height: "59px",
    top: "628px",
    left: "1061px",
    fontFamily: "Poppins, sans-serif",
    fontWeight: 400,
    fontSize: "28px",
    lineHeight: "25px",
    letterSpacing: "0.02em",
    opacity: 0.8,
  }}
>
  Advance thermal Stability
</div>
{/* <img
  src={up}
  alt="line"
  className="absolute"
  style={{
    width: "52px",
    height: "81px",
    top: "237px",
    left: "1015px",
    opacity: 1,
    transform: "rotate(-90deg)",
    transformOrigin: "left top",
  }}
/> */}
    </div>
  );
}


// Import your three feature images here

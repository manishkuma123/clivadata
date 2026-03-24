import React from "react";
import secondvideo from "./new.mp4";

const VideoPage = () => {
  return (
    <div className="relative w-full h-[738px] overflow-hidden">
     
      <video
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-[738px] object-cover"
        src={secondvideo}
        autoPlay
        muted
        loop
      />

      {/* Heading */}
      <div className="absolute top-[87px] left-[1022px]">
        <h1
          className="text-white font-semibold"
          style={{
            fontFamily: "Inter",
            fontSize: "60px",
            lineHeight: "100%",
            letterSpacing: "-0.02em",
          }}
        >
          See It from Every Angle
        </h1>
      </div>

    
      <div className="absolute top-[224px] left-[1022px]">
        <button
          className=" border bg-[rgb(255,255,255)] rounded-full"
          style={{
            fontFamily: "Inter",
            fontSize: "17px",
            fontWeight: 400,
            lineHeight: "25px",
            letterSpacing: "-0.37px",
            padding: "11px 13px",
            
            color: "#000000"

          }}
        >
          Explore in 3D
        </button>
      </div>
    </div>
  );
};

export default VideoPage;
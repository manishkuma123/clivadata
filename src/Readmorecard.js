import { useState } from "react";
import Reactangle1 from "./Rectangle1.png"
import Reactangle2 from "./Rectangle2.png"
import Reactangle3 from "./Rectangle3.png"
const articles = [
  {
    id: 1,
    day: "25",
    month: "AUG",
    category: "Material Science",
    categoryStyle: "bg-purple-700 text-white",
    title: "Tech innovators: The minds behind the machines",
    image:Reactangle1
  },
  {
    id: 2,
    day: "20",
    month: "AUG",
    category: "Innovation",
    categoryStyle: "bg-white text-gray-700 border border-gray-300",
    title: "Tech innovators: The minds behind the machines",
    image:Reactangle2
  },
  {
    id: 3,
    day: "02",
    month: "AUG",
    category: "Smart Idea",
    categoryStyle: "bg-white text-gray-700 border border-gray-300",
    title: "Tech innovators: The minds behind the machines",
    image:Reactangle3
  },
];

export default function LatestInsights() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="w-full bg-white py-16 px-6 font-sans">

      <div className="text-center mb-12">
  <p className="text-[#59168B] text-[22px] font-semibold tracking-[1px] uppercase leading-[100%] mb-3 font-['Inter']">
    Our Latest Advances
  </p>

  <h2 className="text-[36px] font-semibold text-black leading-[46px] tracking-[0.3px] text-center font-['Inter']">
    Stay updated with our latest Insights
  </h2>
</div>

      {/* Cards Grid */}
      {/* <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"> */}
      <div className="w-full max-w-[1203px] min-h-[550px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article) => (
          <div
            key={article.id}
            className="flex flex-col group cursor-pointer"
            onMouseEnter={() => setHovered(article.id)}
            onMouseLeave={() => setHovered(null)}
          >
            
<div className="relative w-[370px] h-[214px] rounded-[12px] overflow-hidden mb-4">
  {/* Date Badge */}
<div className="absolute -top-[20px] left-[20px] z-10
  w-[85px] h-[85px]
  rounded-[8px]
  flex flex-col items-center justify-center
  shadow-[2px_2px_4px_rgba(0,0,0,0.25)]
  text-white
  bg-gradient-to-br from-[#0F172B] via-[#1C398E] to-[#59168B]"
>
  <div className="text-[28px] font-bold leading-none">
    {article.day}
  </div>
  <div className="text-[12px] font-semibold tracking-wider uppercase">
    {article.month}
  </div>
</div>
  {/* Image */}
  <img
    src={article.image}
    alt={article.title}
    className={`w-full h-full object-cover transition-transform duration-500 ${
      hovered === article.id ? "scale-105" : "scale-100"
    }`}
  />
</div>
            <div className="mb-3">
  <span
    className={`inline-flex items-center justify-center
    h-[24px] px-4 rounded-[30px]
    text-[14px] font-normal leading-[14px] tracking-[1px]
    font-['Poppins']
    ${
      article.id === 1
        ? "text-white bg-gradient-to-br from-[#0F172B] via-[#1C398E] to-[#59168B]"
        : "text-white bg-gray-400"
    }`}
  >
    {article.category}
  </span>
</div>
            {/* <div className="mb-3">
              <span
                className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${article.categoryStyle}`}
              >
                {article.category}
              </span>
            </div> */}

        
            {/* <h3 className="text-base font-semibold text-gray-900 leading-snug mb-4 group-hover:text-purple-700 transition-colors duration-200">
              {article.title}
            </h3> */}

       <h3 className="text-[20px] font-medium text-[#030303] leading-[106%] tracking-[-0.02em] mb-4 font-['Poppins'] group-hover:text-purple-700 transition-colors duration-200">
  {article.title}
</h3>
            <a
  href="#"
  className="text-[14px] font-semibold tracking-[1px] uppercase text-black underline leading-[14px] font-['Poppins'] flex items-center gap-1 transition-colors duration-200 hover:text-purple-700"
>
  Read More
 
</a>
          </div>
        ))}
      </div>
    </section>
  );
}
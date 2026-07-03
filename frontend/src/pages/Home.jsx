import React, { useEffect, useState } from "react";
import Background from "../components/Background.jsx";
import Hero from "../components/Hero";
import Product from "./Product.jsx";
import OurPolicy from "../components/OurPolicy.jsx";
import Footer from "../components/Footer.jsx";

const Home = () => {
  let heroData = [
    {
      text1: "Slim Fit Denim",
      text2:
        "Tailored perfection that hugs your curves without restriction. The modern classic for everyday elegance.",
    },
    {
      text1: "Vintage Straight",
      text2:
        "Timeless silhouette with a relaxed leg. Retro vibes meet contemporary comfort in these heritage-inspired jeans.",
    },
    {
      text1: "Skinny Jeans",
      text2:
        "Ultimate stretch, ultimate fit. Designed to move with you through every moment of your dynamic lifestyle.",
    },
    {
      text1: "Relaxed Fit",
      text2:
        "Effortless comfort meets rugged style. Ample room with a clean finish for all-day laid-back sophistication.",
    },
  ];

  let [heroCount, setHeroCount] = useState(0);
  useEffect(() => {
    let interval = setInterval(() => {
      setHeroCount((prevCount) => (prevCount === 3 ? 0 : prevCount + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="overflow-x-hidden relative top-[70px] bg-gradient-to-l from-[#141414] to-[#0c2025]">
      <div className="w-[99vw] lg:h-[100vh] md:h-[50vh] sm:h-[30vh]">
        <Background heroCount={heroCount} />
        <Hero
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          heroData={heroData[heroCount]}
        />
      </div>
      <Product/>
      <OurPolicy />
      <Footer />
    </div>
  );
};

export default Home;

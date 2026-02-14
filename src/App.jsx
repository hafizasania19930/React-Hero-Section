import { useEffect, useState } from "react";
import Background from "./Components/Background/Background";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";

const App = () => {
  const heroData = [
    { text1: "Dive Into", text2: "What you love" },
    { text1: "Indulge", text2: "Your passion" },
    { text1: "Give into", text2: "Your Passion" },
  ];

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

useEffect(() => {
  const interval = setInterval(() => {
    setHeroCount((count) =>
      count === heroData.length - 1 ? 0 : count + 1
    );
  }, 1500);

  return () => clearInterval(interval);
}, []);


  return (
    <div>
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar />
      <Hero
        setHeroCount={setHeroCount}
        setPlayStatus={setPlayStatus}
        heroData={heroData[heroCount]}
        heroCount={heroCount}
        playStatus={playStatus}
      />
    </div>
  );
};

export default App;

import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UpsideDown from "./components/UpsideDown";
import Characters from "./components/Characters";
import Villains from "./components/Villains";
import Timeline from "./components/Timeline";
import Footer from "./components/Footer";

function App() {
  const audioRef = useRef(
    new Audio("/audio/vecna-clock.mp3")
  );

  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  useEffect(() => {
    audioRef.current.loop = true;
    audioRef.current.volume = 0.25;
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <Navbar
        isPlaying={isPlaying}
        toggleMusic={toggleMusic}
      />

      <Hero />
      <UpsideDown />
      <Characters />
      <Villains />
      <Timeline />
      <Footer />
    </>
  );
}

export default App;
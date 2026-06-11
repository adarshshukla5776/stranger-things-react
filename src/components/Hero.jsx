import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./Hero.css";
import Navbar from "./Navbar";

const Hero = () => {
  const heroRef = useRef(null);
  const revealRef = useRef(null);

  const audioRef = useRef(
    new Audio("/audio/vecna-clock.mp3")
  );

  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const reveal = revealRef.current;

    let mouseX = 0;
    let mouseY = 0;
    let x = 0;
    let y = 0;
    let visible = false;

    const animate = () => {
      x += (mouseX - x) * 0.05;
      y += (mouseY - y) * 0.05;

      if (reveal) {
        reveal.style.setProperty("--x", `${x}px`);
        reveal.style.setProperty("--y", `${y}px`);
      }

      requestAnimationFrame(animate);
    };

    animate();

    const move = (e) => {
      const rect = hero.getBoundingClientRect();

      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      if (!visible) {
        visible = true;
        reveal.classList.add("active");
      }
    };

    const leave = () => {
      visible = false;
      reveal.classList.remove("active");
    };

    hero.addEventListener("mousemove", move);
    hero.addEventListener("mouseleave", leave);

    return () => {
      hero.removeEventListener("mousemove", move);
      hero.removeEventListener("mouseleave", leave);
    };
  }, []);

  useEffect(() => {
    audioRef.current.loop = true;
    audioRef.current.volume = 0.08;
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
    <div id="home" className="hero" ref={heroRef}>
      <Navbar
        isPlaying={isPlaying}
        toggleMusic={toggleMusic}
      />

      <div className="audio-hint">
        <h3>⚠ BEST EXPERIENCE</h3>
        <p>Turn On  Clock</p>
      </div>
<div className="left">
  <h1 className="st-title">
    STRANGER
    <br />
    THINGS
  </h1>

  <p className="st-desc">
    When the lights begin to flicker and reality bends,
    a hidden world awakens beneath Hawkins.
    Some doors, once opened, can never be closed.
  </p>

  <button
    className="st-btn"
    onClick={() =>
      document
        .getElementById("upside-down")
        ?.scrollIntoView({
          behavior: "smooth",
        })
    }
  >
    Enter The Upside Down
  </button>
</div>
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <div
        className="fire-reveal"
        ref={revealRef}
      ></div>
    </div>
  );
};

export default Hero;
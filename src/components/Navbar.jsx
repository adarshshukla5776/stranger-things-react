import React from "react";
import "./Navbar.css";

const Navbar = ({
  isPlaying,
  toggleMusic,
}) => {
  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <nav className="navbar">

      <div
        className="nav-logo"
        onClick={() => scrollToSection("home")}
      >
        STRANGER THINGS
      </div>

      <ul className="nav-links">

        <li onClick={() => scrollToSection("home")}>
          Home
        </li>

        <li onClick={() => scrollToSection("upside-down")}>
          Upside Down
        </li>

        <li onClick={() => scrollToSection("characters")}>
          Characters
        </li>

        <li onClick={() => scrollToSection("villains")}>
          Villains
        </li>

        <li onClick={() => scrollToSection("timeline")}>
          Timeline
        </li>

        <li
          className="clock-btn"
          onClick={toggleMusic}
        >
          {isPlaying ? "🔊" : "⏰"}
        </li>

      </ul>

    </nav>
  );
};

export default Navbar;
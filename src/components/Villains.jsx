import { useState } from "react";
import "./Villains.css";

function Villains() {
const [selectedVillain, setSelectedVillain] = useState(null);

const villains = [
{
name: "Vecna",
image: "/images/vecna.jpg",
threat: "Level 10",
type: "Psychic Entity",
firstAppearance: "Season 4",
quote: "Your suffering is almost at an end.",
description:
"The most powerful and intelligent threat Hawkins has ever faced. Vecna manipulates trauma, invades minds, and turns fear into a weapon. Every ticking clock signals the beginning of his nightmare."
},
{
name: "Mind Flayer",
image: "/images/mindflayer.jpg",
threat: "Level 9",
type: "Shadow Monster",
firstAppearance: "Season 2",
quote: "The darkness spreads.",
description:
"A colossal shadow entity that rules the Upside Down from the darkness. It controls armies of creatures and seeks to consume entire worlds under its influence."
},
{
name: "Demogorgon",
image: "/images/demogorgon.jpg",
threat: "Level 8",
type: "Predator",
firstAppearance: "Season 1",
quote: "Predator of the Upside Down.",
description:
"A terrifying hunter driven by instinct. Fast, ruthless, and nearly unstoppable, the Demogorgon became the first nightmare Hawkins ever faced."
}
];

return ( <section
  id="villains"
  className="villains"
><h1>THE DARKNESS AWAKENS</h1>

```
  <div className="villains-grid">
    {villains.map((villain) => (
      <div
        className="villain-card"
        key={villain.name}
       onClick={() => setSelectedVillain(villain)}
      >
        <img src={villain.image} alt={villain.name} />

        <div className="villain-overlay">
          <h2>{villain.name}</h2>
        </div>
      </div>
    ))}
  </div>

  {selectedVillain && (
    <div
      className="villain-modal"
      onClick={() => setSelectedVillain(null)}
    >
      <div
        className="villain-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="villain-image">
          <img
            src={selectedVillain.image}
            alt={selectedVillain.name}
          />
        </div>

        <div className="villain-info">
          <h2>{selectedVillain.name}</h2>

          <div className="villain-badges">
            <span className="threat-badge">
              {selectedVillain.threat}
            </span>

            <span className="type-badge">
              {selectedVillain.type}
            </span>
          </div>

          <div className="villain-stats">
            <div className="villain-stat">
              <span>First Appearance</span>
              <h4>{selectedVillain.firstAppearance}</h4>
            </div>

            <div className="villain-stat">
              <span>Threat</span>
              <h4>{selectedVillain.threat}</h4>
            </div>
          </div>

          <blockquote>
            "{selectedVillain.quote}"
          </blockquote>

          <p>{selectedVillain.description}</p>

          <button
            onClick={() => setSelectedVillain(null)}
          >
            Seal The Gate
          </button>
        </div>
      </div>
    </div>
  )}
</section>
);
}

export default Villains;

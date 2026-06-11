import { useState } from "react";
import "./Characters.css";

function Characters() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const characters = [
    {
      name: "Eleven",
      image: "/images/eleven.jpg",
      role: "Hero",
      status: "Alive",
      quote: "Friends don't lie.",
      description:
"Eleven is one of the most powerful and mysterious individuals ever connected to Hawkins. Raised inside Hawkins National Laboratory and subjected to cruel experiments from childhood, she developed extraordinary telekinetic and psychic abilities. After escaping the lab, she found friendship, family, and purpose among Mike and his friends. Throughout every battle against the Upside Down, Eleven repeatedly sacrifices her own safety to protect those she loves. Her journey is not only about defeating monsters, but also about overcoming trauma, discovering her identity, and learning what it truly means to belong."
    },
    {
      name: "Mike",
      image: "/images/mike.jpg",
      role: "Leader",
      status: "Alive",
      quote: "We never give up on each other.",
      description:
        "Mike Wheeler serves as the emotional leader of the Hawkins group. Loyal, brave, and deeply compassionate, he constantly brings his friends together during impossible situations. From searching for Will to supporting Eleven through every challenge, Mike never gives up on the people he cares about. His belief in friendship, loyalty, and hope often becomes the driving force that keeps the group moving forward when darkness threatens to consume them."
    },
    {
      name: "Dustin",
      image: "/images/dustin.jpg",
      role: "Inventor",
      status: "Alive",
      quote: "Science is the key to everything!",
      description:
"Dustin Henderson is the group's brilliant strategist and scientific thinker. His curiosity, intelligence, and optimism often provide solutions when no one else can see a way forward. Whether decoding mysterious signals, investigating supernatural threats, or uncovering secrets hidden within Hawkins, Dustin consistently proves that knowledge can be as powerful as strength. His humor and courage make him one of the most beloved members of the team."
    },
    {
      name: "Lucas",
      image: "/images/lucas.jpg",
      role: "Fighter",
      status: "Alive",
      quote: "We don't run from danger.",
      description:
        
"Lucas Sinclair is a fearless and practical member of the Hawkins crew. While others often act on emotion, Lucas brings logic and realism to the group's decisions. His bravery is matched by his willingness to confront danger head-on, whether facing creatures from the Upside Down or standing against impossible odds. Over time, Lucas grows into a dependable protector whose loyalty to his friends never wavers."
    },
    {
      name: "Max",
      image: "/images/max.jpg",
      role: "Survivor",
      status: "Alive",
      quote: "I’m still here, aren’t I?",
     description:
"Max Mayfield is one of the strongest survivors in Hawkins. Independent, determined, and emotionally resilient, she refuses to let fear define her. Despite facing personal loss, trauma, and Vecna's terrifying influence, Max continues fighting for herself and her friends. Her courage in the face of darkness makes her one of the most inspiring characters in the Stranger Things universe."
    },
    {
      name: "Will",
      image: "/images/will.jpg",
      role: "Connection",
      status: "Alive",
      quote: "Something is still out there...",
      description:
"Will Byers is the first person whose disappearance exposed Hawkins to the horrors of the Upside Down. His experiences left him deeply connected to the mysterious dimension and its creatures. Though often quiet and reserved, Will possesses incredible emotional strength. Having survived unimaginable terror, he serves as a constant reminder of the dangers hidden beyond reality while remaining one of the purest hearts in the group."
    },
    {
      name: "Steve",
      image: "/images/steve.jpg",
      role: "Protector",
      status: "Alive",
      quote: "I’m like babysitter number one.",
      description:
"Steve Harrington undergoes one of the most remarkable transformations in Stranger Things. Once known as a popular high school teenager, he evolves into a selfless hero willing to risk everything for others. Often referred to as the group's unofficial babysitter, Steve repeatedly places himself between danger and the younger kids. His growth, bravery, and loyalty make him one of Hawkins' greatest protectors."
    },
    {
      name: "Nancy",
      image: "/images/nancy.jpg",
      role: "Detective",
      status: "Alive",
      quote: "The truth always matters.",
      description:
"Nancy Wheeler is an intelligent and fearless investigator who refuses to ignore the truth. Determined to uncover the mysteries surrounding Hawkins, she constantly places herself in danger to expose hidden threats. Armed with sharp instincts and unwavering courage, Nancy becomes one of the group's most capable fighters. Her persistence and leadership help drive many of the victories against the forces of the Upside Down."
    },
    {
      name: "Jonathan",
      image: "/images/jonathan.jpg",
      role: "Observer",
      status: "Alive",
      quote: "I see things differently.",
     description:
"Jonathan Byers is a thoughtful observer who sees details others often miss. Deeply loyal to his family, he consistently sacrifices his own comfort to protect those he loves. Through photography, Jonathan captures moments that reveal hidden truths, and his calm, reflective nature helps balance the chaos surrounding Hawkins. Though quiet, his courage is undeniable when facing supernatural threats."
    },
    {
      name: "Robin",
      image: "/images/robin.jpg",
      role: "Thinker",
      status: "Alive",
      quote: "Words are my weapon.",
     description:
"Jonathan Byers is a thoughtful observer who sees details others often miss. Deeply loyal to his family, he consistently sacrifices his own comfort to protect those he loves. Through photography, Jonathan captures moments that reveal hidden truths, and his calm, reflective nature helps balance the chaos surrounding Hawkins. Though quiet, his courage is undeniable when facing supernatural threats."
    },
    {
      name: "Hopper",
      image: "/images/hopper.jpg",
      role: "Sheriff",
      status: "Alive",
      quote: "Not on my watch.",
      description:
"Hopper is the heart and shield of Hawkins. As the town's chief of police, he repeatedly places himself in harm's way to protect his community. Beneath his tough exterior lies a deeply caring father figure who values family above everything else. Whether confronting government conspiracies, Soviet operations, or creatures from another dimension, Hopper never backs down from a fight."
    },
    {
      name: "Joyce",
      image: "/images/joyce.jpg",
      role: "Mother",
      status: "Alive",
      quote: "I know my son is alive.",
     description:
"Joyce Byers is a symbol of determination and unconditional love. When everyone doubted her belief that Will was alive, Joyce refused to give up and ultimately uncovered the truth. Her courage, intuition, and fierce devotion to her family allow her to face impossible dangers without hesitation. Time and time again, Joyce proves that a mother's love can overcome even the darkest forces."
    },
    {
      name: "Murray",
      image: "/images/murray.jpg",
      role: "Strategist",
      status: "Alive",
      quote: "I told you I was right!",
      description:
"Murray Bauman is an eccentric investigator whose unconventional thinking often uncovers truths that others overlook. While many dismiss his theories as paranoia, Murray repeatedly proves himself right when facing conspiracies and hidden threats. His intelligence, resourcefulness, and surprising bravery make him an unlikely but vital ally in the fight against the Upside Down."
    },
    {
      name: "Eddie",
      image: "/images/eddie.jpg",
      role: "Rebel Hero",
      status: "Deceased",
      quote: "I didn’t run away this time.",
     description:
"Eddie Munson is a misunderstood outsider who becomes one of Hawkins' greatest heroes. Passionate, rebellious, and unapologetically himself, Eddie refuses to conform to the expectations of others. Despite being wrongly accused and hunted by his community, he ultimately proves his courage through self-sacrifice. His final stand against evil transforms him from an outcast into a legend."
    },
    {
      name: "Erica",
      image: "/images/erica.jpg",
      role: "Tactician",
      status: "Alive",
      quote: "You can’t spell America without Erica!",
      description:
"Erica Sinclair may be younger than most members of the group, but her intelligence and confidence make her impossible to ignore. Fearless, witty, and incredibly resourceful, she consistently proves that age does not determine capability. Erica's sharp thinking and refusal to back down often help the team succeed in situations where others would fail."
    },
    {
      name: "Karen",
      image: "/images/karen.jpg",
      role: "Guardian",
      status: "Alive",
      quote: "Family comes first.",
      description:
"Karen Wheeler serves as a stabilizing presence within the chaos surrounding Hawkins. Though unaware of many supernatural events occurring around her, she remains deeply devoted to protecting her family. Her compassion, patience, and concern for her children highlight the human side of a town constantly threatened by extraordinary dangers."
    },
    {
      name: "Mr. Clarke",
      image: "/images/mrclarke.jpg",
      role: "Scientist Mentor",
      status: "Alive",
      quote: "Science explains the unknown.",
      description:
"Mr. Clarke is Hawkins Middle School's beloved science teacher and one of the most influential mentors in the series. Through his passion for science and curiosity about the unknown, he unknowingly helps the young heroes understand concepts that later become essential in their fight against supernatural forces. His guidance inspires critical thinking and discovery."
    },
    {
      name: "Billy",
      image: "/images/billy.jpg",
      role: "Tragic Antagonist",
      status: "Deceased",
      quote: "I’m not a monster...",
      description:
"Billy Hargrove is a tragic figure whose anger and aggression hide years of pain and emotional abuse. Initially appearing as a dangerous antagonist, Billy's story gradually reveals a deeply damaged individual struggling with his past. Though manipulated by the Mind Flayer, he ultimately finds redemption by sacrificing himself to protect others. His journey remains one of the most emotional and heartbreaking arcs in Stranger Things."
    },
  ];

  return (
   <section
  id="characters"
  className="characters"
>
      <h1>HAWKINS LEGENDS</h1>

      <div className="characters-grid">
        {characters.map((character) => (
          <div
            className="character-card"
            key={character.name}
         onClick={() => setSelectedCharacter(character)}
          >
            <img src={character.image} alt={character.name} />
            <div className="character-overlay">
              <h2>{character.name}</h2>
            </div>
          </div>
        ))}
      </div>
      

{selectedCharacter && (
  <div
    className="character-modal"
    onClick={() => setSelectedCharacter(null)}
  >
    <div
      className="character-modal-content"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="character-image">
        <img
          src={selectedCharacter.image}
          alt={selectedCharacter.name}
        />
      </div>

      <div className="character-info">
        <h2>{selectedCharacter.name}</h2>

        <div className="character-badges">
          <span className="role-badge">
            {selectedCharacter.role}
          </span>

          <span
            className={
              selectedCharacter.status === "Alive"
                ? "alive-badge"
                : "dead-badge"
            }
          >
            {selectedCharacter.status}
          </span>
        </div>

        <blockquote>
          "{selectedCharacter.quote}"
        </blockquote>

        <p>{selectedCharacter.description}</p>

        <button
          onClick={() => setSelectedCharacter(null)}
        >
          Close Portal
        </button>
      </div>
    </div>
  </div>
)}
    </section>
  );
}

export default Characters;